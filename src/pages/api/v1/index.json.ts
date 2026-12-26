import type { APIRoute } from 'astro';
import { apiIndexPayload, json } from '@/utils/api';

export const GET: APIRoute = () => json(apiIndexPayload());
