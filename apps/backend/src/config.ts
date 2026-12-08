import 'dotenv/config';
import {PrismaClient} from '@prisma/client';
export const db=new PrismaClient();
export const env=process.env;
export const production=env.NODE_ENV==='production';
export const frontend=env.FRONTEND_URL||'http://localhost:5173';
export const secret=env.JWT_ACCESS_SECRET||'development-only-local-secret-change-me';
if(production&&(!env.JWT_ACCESS_SECRET||secret.length<32||secret.includes('change-this')))throw new Error('Set a strong JWT_ACCESS_SECRET before production use');
