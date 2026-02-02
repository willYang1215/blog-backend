import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import config from './config';
import { testConnection } from './config/db';
import { syncModels } from './models';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

// Create Express application
const app: express.Application = express();

// Middleware setup
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined'));

// Serve static files for uploads
app.use('/uploads', express.static(config.upload.dir));

// Routes setup
app.use('/api', routes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Blog backend service is running' });
});

// Error handling middleware
app.use(notFoundHandler);
app.use(errorHandler);

// Start the server with database connection
const startServer = async () => {
  try {
    // Test database connection
    await testConnection();
    
    // Sync database models
    await syncModels();
    
    // Start the server
    const PORT = config.server.port;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

export default app;
