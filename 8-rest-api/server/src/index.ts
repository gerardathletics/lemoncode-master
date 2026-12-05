import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';
import { characters } from './mock-data.js';
import { CharacterListResponse } from './model.js';

let db = {
  characters,
};

const app = new Hono();
app.use(logger());

app.use('/api/*', cors());

app.get('/api/character', (context) => {
  const page = Number(context.req.query('page') ?? '1');

  if (!Number.isSafeInteger(page) || page < 1) {
    return context.json(
      { error: 'La página debe ser un entero positivo.' },
      400
    );
  }

  const pageSize = 4;
  const count = db.characters.length;
  const start = (page - 1) * pageSize;

  const response: CharacterListResponse = {
    info: {
      count,
      pages: Math.ceil(count / pageSize),
    },
    results: db.characters.slice(start, start + pageSize),
  };

  return context.json(response);
});

app.get('/api/character/:id', (context) => {
  return context.json(
    db.characters.find((c) => c.id === Number(context.req.param('id')))
  );
});

app.put('/api/character/:id', async (context) => {
  const id = Number(context.req.param('id'));
  const character = await context.req.json();
  db.characters = db.characters.map((c) =>
    c.id === id ? { ...c, ...character } : c
  );
  return context.body(null, 204);
});

serve({ fetch: app.fetch, port: 3000 }, (info) => {
  console.log(`API running on ${info.port}`);
});
