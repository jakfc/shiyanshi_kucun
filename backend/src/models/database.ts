import { createConnection } from 'typeorm';
import { Equipment } from './equipment';

export const connectDB = async () => {
  try {
    const connection = await createConnection({
      type: 'sqlite',
      database: './data/equipment.db',
      entities: [Equipment],
      synchronize: true,
      logging: false,
    });
    console.log('Database connected successfully');
    return connection;
  } catch (error) {
    console.error('Error connecting to database:', error);
    throw error;
  }
};
