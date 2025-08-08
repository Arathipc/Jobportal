import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
import authRoutes from './routes/authRoutes';

dotenv.config();
const app = express();
connectDB();
app.use(cors({ origin: ['http://localhost:5174', 'http://localhost:5173'], credentials: true }));

//app.use(cors());
app.use(express.json());
app.use('/api', authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
