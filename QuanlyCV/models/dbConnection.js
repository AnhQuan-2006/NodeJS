
const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const dbName = 'quanlycv';

const client = new MongoClient(url);

let db;

// Kết nối cơ sở dữ liệu
async function connectDB() {
    try {
        await client.connect();

        db = client.db(dbName);

        console.log('Connected to MongoDB!');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
}

// Lấy cơ sở dữ liệu
function getDB() {
    if (!db) {
        throw new Error('Database chưa được kết nối');
    }

    return db;
}

module.exports = {
    connectDB,
    getDB
};
