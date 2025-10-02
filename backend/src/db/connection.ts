import {connect, disconnect} from 'mongoose';
async function connectToDatabase() {
    try {
        await connect(process.env.MONGODB_URL);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        throw new Error('MongoDB connection error');
    }
}


async function disconnectFromDatabase() {
    try {
        await disconnect();
        console.log('MongoDB disconnected successfully');
    } catch (error) {
        console.error('MongoDB disconnection error:', error);
        throw new Error('MongoDB disconnection error');
    }
}

export {connectToDatabase, disconnectFromDatabase};