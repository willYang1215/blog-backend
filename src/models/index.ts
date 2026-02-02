import { sequelize } from '../config/db';
import User from './User';
import Post from './Post';

// Sync all models
const syncModels = async (): Promise<void> => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database models synchronized successfully.');
  } catch (error) {
    console.error('Error synchronizing database models:', error);
    process.exit(1);
  }
};

export {
  sequelize,
  syncModels,
  User,
  Post
};