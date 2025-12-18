import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRouter from './routes/user.route';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use('/api/v1/users', userRouter);

const connect = () => {
    try {
        mongoose.connect(process.env.MONGODB_URI || '');
        console.log("Connected to MongoDB");
    } catch (error) {
        throw error;
    }
};

app.listen(PORT, () => {
    connect();
    console.log(`Server is running on port ${PORT}`);
});

mongoose.connection.on("disconnected", () => {
    console.log("MongoDB disconnected");
});

mongoose.connection.on("connected", () => {
    console.log("MongoDB connected");
});

export default app;