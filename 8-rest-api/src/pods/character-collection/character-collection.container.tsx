import * as React from 'react';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { getCharacterCollection } from './api/character-collection.api';
import type { CharacterCollectionResponse } from './api/character-collection.api-model';
import { CharacterCollectionComponent } from './character-collection.component';

export const CharacterCollectionContainer = () => {
  const [page, setPage] = React.useState(1);
  const [collection, setCollection] =
    React.useState<CharacterCollectionResponse | null>(null);
  const [status, setStatus] = React.useState<'loading' | 'ready' | 'error'>(
    'loading'
  );

  React.useEffect(() => {
    const controller = new AbortController();

    const loadCharacters = async () => {
      try {
        const result = await getCharacterCollection(page, controller.signal);
        setCollection(result);
        setStatus('ready');
      } catch {
        if (!controller.signal.aborted) {
          setStatus('error');
        }
      }
    };

    loadCharacters();
    return () => controller.abort();
  }, [page]);

  const pages = collection?.info.pages ?? 0;

  return (
    <Stack spacing={2}>
      {pages > 1 && (
        <Pagination
          aria-label="Páginas de personajes"
          count={pages}
          page={page}
          onChange={(_, nextPage) => {
            if (nextPage !== page) {
              setStatus('loading');
              setPage(nextPage);
            }
          }}
        />
      )}

      {status === 'loading' && <p role="status">Cargando personajes…</p>}
      {status === 'error' && (
        <p role="alert">No se han podido cargar los personajes.</p>
      )}
      {status === 'ready' && collection && (
        <CharacterCollectionComponent characters={collection.results} />
      )}
    </Stack>
  );
};
