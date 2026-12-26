import type { APIRoute, GetStaticPaths } from 'astro';
import { stations } from '@/data/line';
import { json, stationPayloadById } from '@/utils/api';

export const getStaticPaths: GetStaticPaths = () => stations.map((s) => ({ params: { id: s.id } }));

export const GET: APIRoute = ({ params }) => {
  const data = stationPayloadById(params.id ?? '');
  return data ? json(data) : json({ error: 'station-not-found', id: params.id ?? null }, 404);
};
