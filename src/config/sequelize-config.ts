import {
  SequelizeModuleAsyncOptions,
  SequelizeModuleOptions,
} from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';

const models = [];

export const sequelizeRootConfig = (): SequelizeModuleAsyncOptions => {
  return {
    imports: [ConfigModule],
    useFactory: (configService: ConfigService): SequelizeModuleOptions => {
      return {
        dialect: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: Number(configService.get<number>('DB_PORT')),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        models,
        define: {
          timestamps: true,
        },
        logging:
          configService.get<string>('DB_LOGS_SHOW') === 'true'
            ? console.log
            : false,
      };
    },
    inject: [ConfigService],
  };
};
