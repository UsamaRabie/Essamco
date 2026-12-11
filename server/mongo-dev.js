// Local throwaway MongoDB for development/verification only (never the owner's database).
const { MongoMemoryServer } = require('mongodb-memory-server');
(async () => {
  const m = await MongoMemoryServer.create({
    instance: { port: 27017, dbName: 'essamco', dbPath: '/tmp/mongo-data' },
  });
  console.log('MONGO_URI', m.getUri());
})().catch((e) => {
  console.error('MONGO_ERR', e.message);
  process.exit(1);
});
