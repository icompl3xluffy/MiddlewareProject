import dns from 'node:dns';
import mongoose from 'mongoose';

dns.setServers(['1.1.1.1', '8.8.8.8']);

mongoose.connect(process.env.MONGO_URI);

export default mongoose.connection;