import type { APIRoute } from 'astro';
import { json, configPayload } from '@/utils/api';

export const GET: APIRoute = () => json(configPayload());
