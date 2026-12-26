import type { APIRoute } from 'astro';
import { json, timetablesPayload } from '@/utils/api';

export const GET: APIRoute = () => json(timetablesPayload());
