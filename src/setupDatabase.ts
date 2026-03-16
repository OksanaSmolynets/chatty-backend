import mongoose from 'mongoose';
import Logger from 'bunyan';
import config from '@root/config';

const log: Logger = config.createLogger('setupDatabase');

export default () => {
  const connect = () => {
    mongoose
      .connect(`${config.DATABASE_URL}`)
      .then(() => {
        log.info('Database connected successfully');
      })
      .catch((error) => {
        log.error('Database connection failed. Retrying...');
        log.error(error);
        return process.exit(1);
      });
  };
  connect();
  mongoose.connection.on('disconnected', connect);
};
