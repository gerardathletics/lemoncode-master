import * as React from 'react';
import { getCharacterCollection } from './api/character-collection.api';
import type { CharacterSummaryApi } from './api/character-collection.api-model';
import { CharacterCollectionComponent } from './character-collection.component';

export const CharacterCollectionContainer = () => {
  const [characters, setCharacters] = React.useState<
    CharacterSummaryApi[] | null
  >(null);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    const loadCharacters = async () => {
      try {
        const result = await getCharacterCollection();
        setCharacters(result);
      } catch {
        setHasError(true);
      }
    };

    loadCharacters();
  }, []);

  if (hasError) {
    return <p role="alert">No se han podido cargar los personajes.</p>;
  }

  if (characters === null) {
    return <p role="status">Cargando personajes…</p>;
  }

  return <CharacterCollectionComponent characters={characters} />;
};
