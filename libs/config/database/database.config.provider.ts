import { testDataSource } from './database.config';
import { DATABASE_SOURCE } from './database.constants';

export const databaseProviders = [
  {
    provide: DATABASE_SOURCE.TEST_DATASOURCE,
    useFactory: async () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      testDataSource;
      console.log(process.env);
      console.log('📦 DB 옵션 생성됨:', testDataSource);

      return testDataSource.initialize();
    },
  },
];
