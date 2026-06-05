"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const logger = new common_1.Logger('EurekaRegistration');
async function registerWithEureka(port) {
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
        fetch(instanceUrl, { method: 'PUT' }).catch((error) => logger.warn(`Eureka heartbeat failed: ${error.message}`));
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
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe());
    app.setGlobalPrefix('auth');
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Auth Service')
        .setDescription('The Auth Service API description')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('swagger', app, document);
    const port = parseInt(process.env.PORT || '3000', 10);
    await app.listen(port);
    await registerWithEureka(port).catch((error) => logger.warn(`Eureka registration failed: ${error.message}`));
}
bootstrap();
//# sourceMappingURL=main.js.map