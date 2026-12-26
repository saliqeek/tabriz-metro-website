import type { APIRoute } from 'astro';
import { json, linesPayload } from '@/utils/api';

export const GET: APIRoute = () => json(linesPayload());
