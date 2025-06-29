import { Injectable } from '@nestjs/common';
import { DataSourceOptions } from 'typeorm';

@Injectable()
export class DataBaseConfigService {
  createDataSourceOptions(): DataSourceOptions {
    return {
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: process.env.DATABASE_USER_NAME,
      password: process.env.DATABASE_USER_PASSWORD,
      database: process.env.DATABASE_DATABASE,
      entities: [],
      synchronize: false,
    };
  }
}
