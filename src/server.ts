import createApp from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';

const bootstrap = async (): Promise<void> => {
  const app = createApp();

  try {
    await connectDatabase();
    app.listen(env.PORT, () => {
      console.info(`Crewbella CRM backend running on http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error('Failed to start backend', error);
    process.exit(1);
  }
};

bootstrap();
