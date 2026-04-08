import dotenv from 'dotenv';
import bunian from 'bunyan';
import cloudinary from 'cloudinary';

dotenv.config();

class Config {
  public readonly DATABASE_URL: string | undefined;
  public readonly JWT_TOKEN: string | undefined;
  public readonly NODE_ENV: string | undefined;
  public readonly SECRET_KEY_ONE: string | undefined;
  public readonly SECRET_KEY_TWO: string | undefined;
  public readonly CLIENT_URL: string | undefined;
  public readonly SERVER_PORT: number;
  public readonly REDIS_HOST: string | undefined;
  public readonly CLOUD_NAME: string | undefined;
  public readonly CLOUD_API_KEY: string | undefined;
  public readonly CLOUD_API_SECRET: string | undefined;

  // private readonly DEFAULT_DATABASE_URL = 'mongodb+srv://chatty_user:yBwBPMPh376rYr8D@chatty.tu0mxxw.mongodb.net/?appName=Chatty';
  private readonly DEFAULT_DATABASE_URL = 'mongodb+srv://chatty_user:yBwBPMPh376rYr8D@chatty.tu0mxxw.mongodb.net/';
  constructor() {
    this.DATABASE_URL = process.env.DATABASE_URL || this.DEFAULT_DATABASE_URL;
    this.JWT_TOKEN = process.env.JWT_TOKEN || '1234';
    this.NODE_ENV = process.env.NODE_ENV || '';
    this.SECRET_KEY_ONE = process.env.SECRET_KEY_ONE || '';
    this.SECRET_KEY_TWO = process.env.SECRET_KEY_TWO || '';
    this.CLIENT_URL = process.env.CLIENT_URL || '';
    this.SERVER_PORT = parseInt(process.env.SERVER_PORT || '5000', 10);
    this.REDIS_HOST = process.env.REDIS_HOST || '';
    this.CLOUD_NAME = process.env.CLOUD_NAME || '';
    this.CLOUD_API_KEY = process.env.CLOUD_API_KEY || '';
    this.CLOUD_API_SECRET = process.env.CLOUD_API_SECRET || '';
  }

  public createLogger(name: string): bunian {
    return bunian.createLogger({ name, level: 'debug' });
  }

  public validateConfig(): void {
    for (const [key, value] of Object.entries(this)) {
      if (value === undefined) {
        throw new Error(`Configuration ${key} is undefined`);
      }
    }
  }

  public cloudinaryConfig(): void {
    cloudinary.v2.config({
      cloud_name: this.CLOUD_NAME,
      api_key: this.CLOUD_API_KEY,
      api_secret: this.CLOUD_API_SECRET
    });
  }
}
export default new Config();
