import type { APIRoute } from 'astro';
import { json, stationsPayload } from '@/utils/api';

export const GET: APIRoute = () => json(stationsPayload());
