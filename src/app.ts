import Fastify from 'fastify';
import 'dotenv/config';

const app = Fastify({ logger: true });

const start = async () => {
    try {
        const port = parseInt(process.env.PORT || '3000');
        await app.listen({ port });
        console.log(`Сервер запущен на http://localhost:${port}`);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

start();