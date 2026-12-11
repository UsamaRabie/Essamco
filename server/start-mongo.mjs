import { MongoMemoryServer } from 'mongodb-memory-server';
const s = await MongoMemoryServer.create({ instance: { port: 27017, dbName: 'essamco', dbPath: '/tmp/mongo-data' } });
console.log('mongo up', s.getUri());
process.on('SIGTERM', async () => { await s.stop(); process.exit(0); });
setInterval(() => {}, 1 << 30);
