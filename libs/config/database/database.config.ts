import { DataSource } from 'typeorm';
import { DataBaseConfigService } from './database.config.service';

const testDataConfig = new DataBaseConfigService();
export const testDataSource = new DataSource(
  testDataConfig.createDataSourceOptions(),
);
