import type { APIRoute, GetStaticPaths } from 'astro';
import { json, linePayload, networkLines } from '@/utils/api';

export const getStaticPaths: GetStaticPaths = () => networkLines.map((l) => ({ params: { id: l.id } }));

export const GET: APIRoute = ({ params }) => {
  const data = linePayload(params.id ?? '');
  return data ? json(data) : json({ error: 'line-not-found', id: params.id ?? null }, 404);
};
