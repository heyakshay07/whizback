import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToDatabase } from './src/config/db.js';
import cookieParser from 'cookie-parser';
import { createTables } from './src/utils.js/dbUtils.js';
import { authRouter } from './src/routes/authRoutes.js';

dotenv.config();

const app = express();

// ✅ Allow specific origin and cookies
app.use(
  cors({
    origin: ['http://localhost:5174', 'https://chimerical-zabaione-6d93bd.netlify.app/'], // change to frontend URL in prod
    credentials: true, // allows cookies to be sent
  })
);

app.use(express.json());
app.use(cookieParser());

// ✅ Routes
app.use('/api/auth', authRouter);

// ✅ Port and DB setup
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectToDatabase();
    await createTables();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error creating tables:', error.message);
    process.exit(1);
  }
};

startServer();
