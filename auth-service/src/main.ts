import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const logger = new Logger('EurekaRegistration');

async function registerWithEureka(port: number) {
  const eurekaUrl = process.env.EUREKA_URL || 'http://localhost:8761/eureka/';
  const hostName = process.env.HOSTNAME || 'localhost';
  const appName = 'auth-service';
  const instanceId = `${hostName}:${appName}:${port}`;
  const baseUrl = eurekaUrl.replace(/\/$/, '');
  const appUrl = `${baseUrl}/apps/${appName.toUpperCase()}`;
  const instanceUrl = `${appUrl}/${instanceId}`;

  const instance = {
    instance: {
      instanceId,
      hostName,
      app: appName.toUpperCase(),
      ipAddr: process.env.INSTANCE_IP || '127.0.0.1',
      status: 'UP',
      port: { '$': port, '@enabled': true },
      vipAddress: appName,
      secureVipAddress: appName,
      dataCenterInfo: {
        '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
        name: 'MyOwn',
      },
    },
  };

  await fetch(appUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(instance),
  });

  const heartbeat = setInterval(() => {
    fetch(instanceUrl, { method: 'PUT' }).catch((error) =>
      logger.warn(`Eureka heartbeat failed: ${error.message}`),
    );
  }, 30000);

  const unregister = async () => {
    clearInterval(heartbeat);
    await fetch(instanceUrl, { method: 'DELETE' }).catch(() => undefined);
  };

  process.once('SIGINT', unregister);
  process.once('SIGTERM', unregister);
  logger.log(`Registered ${instanceId} with Eureka at ${baseUrl}`);
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.enableCors(); // Disabled because Gateway handles CORS
  app.useGlobalPipes(new ValidationPipe());
  app.setGlobalPrefix('auth');
  
  const config = new DocumentBuilder()
    .setTitle('Auth Service')
    .setDescription('The Auth Service API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  const port = parseInt(process.env.PORT || '3000', 10);
  await app.listen(port);
  await registerWithEureka(port).catch((error) =>
    logger.warn(`Eureka registration failed: ${error.message}`),
  );
}
bootstrap();
