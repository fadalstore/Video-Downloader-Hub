import { z } from 'zod';
import { insertDownloadSchema } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  badRequest: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  downloads: {
    process: {
      method: 'POST' as const,
      path: '/api/process-video',
      input: z.object({
        url: z.string().url("Fadlan geli URL sax ah (Please enter a valid URL)"),
      }),
      responses: {
        200: z.object({
          id: z.string(),
          title: z.string(),
          cover: z.string(),
          play: z.string(),
          wmplay: z.string(),
          music: z.string(),
          author: z.object({
            nickname: z.string(),
            avatar: z.string(),
          }),
          stats: z.object({
            plays: z.number(),
            likes: z.number(),
            comments: z.number(),
            shares: z.number(),
          }),
        }),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/downloads',
      responses: {
        200: z.array(insertDownloadSchema.extend({
          id: z.number(),
          downloadedAt: z.string().or(z.date()).nullable(),
        })),
      },
    }
  },
};

// ============================================
// TYPE HELPERS
// ============================================
export type ProcessVideoInput = z.infer<typeof api.downloads.process.input>;
export type ProcessVideoResponse = z.infer<typeof api.downloads.process.responses[200]>;
