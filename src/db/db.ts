import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';
import type { Database } from '../types/database';

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'booking_ipkir',
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
};

export const db = new Kysely<Database>({
    dialect: new PostgresDialect({
        pool: new Pool(dbConfig)
    })
});

export const testConnection = async () => {
    try {
        await db.selectFrom('bookings').select('id').limit(1).execute();
        console.log('Подключение к БД установлено');
        return true;
    } catch (error) {
        console.error('Отсутсвует подключение к БД, ошибка:', error);
        return false;
    }
};