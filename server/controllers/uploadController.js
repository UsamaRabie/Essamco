const cloudinary = require('../config/cloudinary');
const { validateImageBuffer } = require('../utils/sanitize');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Cloudinary is optional. Without credentials the admin must still be able to
// replace a photograph, so uploads are written to server/uploads and served from
// /uploads. Whichever store is used, the response shape is the same.
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || '';
const PRESET = process.env.CLOUDINARY_UPLOAD_PRESET || '';
const cloudinaryReady = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET
);
const presetReady = Boolean(CLOUD_NAME && PRESET);

/**
 * Unsigned upload preset: no secret ever leaves the Cloudinary account, which is
 * the preferred path for a client dashboard. Trade-off, and it belongs in the
 * README: anyone who knows the cloud name and the preset name can upload into
 * that folder, so it is fine for this admin-only tool and wrong for a public form.
 */
async function uploadWithPreset(buffer, format) {
  const form = new FormData();
  form.append('file', new Blob([buffer], { type: `image/${format === 'jpeg' ? 'jpeg' : format}` }), `upload.${format}`);
  form.append('upload_preset', PRESET);
  form.append('folder', 'essamco');
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, { method: 'POST', body: form });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.secure_url) {
    const reason = data?.error?.message || `Cloudinary responded ${res.status}`;
    throw new Error(reason);
  }
  return { url: data.secure_url, public_id: data.public_id, format: data.format, bytes: data.bytes, storage: 'cloudinary-preset' };
}

function saveLocally(buffer, format, req) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const ext = format === 'jpeg' ? 'jpg' : format;
  const name = `${Date.now().toString(36)}-${crypto.randomBytes(8).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, name), buffer);
  const base = process.env.PUBLIC_API_URL || `${req.protocol}://${req.get('host')}`;
  return { url: `${base}/uploads/${name}`, public_id: name, format: ext, bytes: buffer.length };
}

// @desc    Upload image to Cloudinary (Protected Admin, strictly validated)
// @route   POST /api/upload
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image file.',
      });
    }

    // 1. Verify actual file buffer magic bytes (prevents extension spoofing / polyglots)
    const detectedFormat = validateImageBuffer(req.file.buffer);
    if (!detectedFormat) {
      return res.status(400).json({
        success: false,
        message: 'Invalid image format. Only authentic JPEG, PNG, and WEBP files are permitted.',
      });
    }

    // Unsigned preset first: it needs no API secret, which is the least we can
    // ask a client to hand over.
    if (presetReady) {
      try {
        const uploaded = await uploadWithPreset(req.file.buffer, detectedFormat);
        return res.status(200).json({ success: true, ...uploaded });
      } catch (err) {
        console.error('[Cloudinary Preset Upload Error]', err.message || err);
        if (!cloudinaryReady) {
          return res.status(502).json({ success: false, message: 'تعذر رفع الصورة إلى Cloudinary. تحقق من إعدادات الرفع.' });
        }
      }
    }

    if (!cloudinaryReady) {
      // Local disk is a development convenience only. On a deployed host this
      // filesystem is ephemeral, so production must have Cloudinary configured.
      const saved = saveLocally(req.file.buffer, detectedFormat, req);
      return res.status(200).json({ success: true, ...saved, storage: 'local' });
    }

    // 2. Upload to Cloudinary with secure constraints
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'essamco/products',
        resource_type: 'image',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
        transformation: [
          { quality: 'auto:good' },
          { fetch_format: 'auto' },
          { max_bytes: 5 * 1024 * 1024 }, // 5MB cap
        ],
      },
      (error, result) => {
        if (error) {
          console.error('[Cloudinary Upload Error]', error.message || error);
          return res.status(500).json({
            success: false,
            message: 'Cloudinary upload processing failed.',
          });
        }

        res.status(200).json({
          success: true,
          url: result.secure_url,
          public_id: result.public_id,
          format: result.format,
          bytes: result.bytes,
          storage: 'cloudinary',
        });
      }
    );

    // End stream with file buffer
    uploadStream.end(req.file.buffer);
  } catch (error) {
    console.error('[Upload Controller Error]', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing file upload.',
    });
  }
};
