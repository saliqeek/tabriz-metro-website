import type { APIRoute } from 'astro';
import { json, meta, API_VERSION } from '@/utils/api';

/** OpenAPI 3.1 description of the static public API. */
const doc = {
  openapi: '3.1.0',
  info: {
    title: 'Tabriz Metro public data API',
    version: API_VERSION,
    description:
      'Read-only, static JSON endpoints generated at build time from the shared Tabriz Metro Line 1 data. No authentication, no write operations. Times are timetable estimates, not live positions.',
    license: { name: 'MIT', url: 'https://opensource.org/license/mit' },
  },
  servers: [{ url: '/', description: 'Same origin' }],
  paths: {
    '/api/v1/network.json': {
      get: {
        summary: 'Whole network: lines, stations, edges and metadata',
        responses: { '200': { description: 'Network document', content: { 'application/json': { schema: { type: 'object' } } } } },
      },
    },
    '/api/v1/lines.json': {
      get: {
        summary: 'All lines with ordered stations',
        responses: { '200': { description: 'Line list', content: { 'application/json': { schema: { type: 'object' } } } } },
      },
    },
    '/api/v1/lines/{id}.json': {
      get: {
        summary: 'One line by id (line-1)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', enum: ['line-1'] } }],
        responses: {
          '200': { description: 'Line document', content: { 'application/json': { schema: { type: 'object' } } } },
          '404': { description: 'Unknown line' },
        },
      },
    },
    '/api/v1/stations.json': {
      get: {
        summary: 'All 18 stations with neighbours, geo, closures and page links',
        responses: { '200': { description: 'Station list', content: { 'application/json': { schema: { type: 'object' } } } } },
      },
    },
    '/api/v1/stations/{id}.json': {
      get: {
        summary: 'One station by stable id (e.g. meydan-saat)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Station document', content: { 'application/json': { schema: { type: 'object' } } } },
          '404': { description: 'Unknown station' },
        },
      },
    },
    '/api/v1/timetables.json': {
      get: {
        summary: 'Weekday and holiday timetables for both directions',
        responses: { '200': { description: 'Timetable document', content: { 'application/json': { schema: { type: 'object' } } } } },
      },
    },
    '/api/v1/service-alerts.json': {
      get: {
        summary: 'Sourced planned full-day closures (no live disruption feed)',
        responses: { '200': { description: 'Alert list', content: { 'application/json': { schema: { type: 'object' } } } } },
      },
    },
    '/api/v1/config.json': {
      get: {
        summary: 'Service facts (hours, fares), site links and data version',
        responses: { '200': { description: 'Configuration document', content: { 'application/json': { schema: { type: 'object' } } } } },
      },
    },
  },
  components: {
    schemas: {
      Meta: {
        type: 'object',
        description: 'Included in every response as `meta`.',
        properties: {
          apiVersion: { type: 'string', const: 'v1' },
          dataVersion: { type: 'string', description: 'Source data commit hash' },
          lastUpdated: { type: 'string', format: 'date' },
          generatedAt: { type: 'string', format: 'date' },
          sources: { type: 'array', items: { type: 'object' } },
        },
        required: ['apiVersion', 'dataVersion'],
      },
    },
  },
};

export const GET: APIRoute = () => json({ ...doc, 'x-api-meta': meta() });
