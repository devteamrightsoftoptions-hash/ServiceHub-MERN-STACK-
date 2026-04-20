import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
async function main() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB');
    const db = mongoose.connection.db;
    const result = await db.collection('workers').updateMany(
        { 'location.type': { $exists: false } },
        { $unset: { 'location': 1 } }
    );
    console.log(`Cleaned up ${result.modifiedCount} workers with faulty locations.`);
    await mongoose.disconnect();
}
main().catch(console.error);
