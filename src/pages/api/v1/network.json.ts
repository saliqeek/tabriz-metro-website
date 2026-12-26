import type { APIRoute } from 'astro';
import { json, networkPayload } from '@/utils/api';

export const GET: APIRoute = () => json(networkPayload());
