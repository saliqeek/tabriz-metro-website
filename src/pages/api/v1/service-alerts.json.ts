import type { APIRoute } from 'astro';
import { json, serviceAlertsPayload } from '@/utils/api';

export const GET: APIRoute = () => json(serviceAlertsPayload());
