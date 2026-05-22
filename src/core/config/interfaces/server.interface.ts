export enum Environment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

export interface ServerConfig {
  nodeEnv: Environment;
  port: number;
  host: string;
  cors: string;
}
