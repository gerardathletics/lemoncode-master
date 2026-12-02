import * as React from 'react';
import { useParams } from 'react-router-dom';
import { getCharacter, saveBestSentence } from './api/character.api';
import { BestSentenceForm } from './best-sentence-form.component';
import type { CharacterDetailApi } from './api/character.api-model';

export const CharacterContainer = () => {
  const { id } = useParams();
  const [detail, setDetail] = React.useState<{
    id: string;
    character: CharacterDetailApi | null;
  } | null>(null);

  React.useEffect(() => {
    if (!id) {
      return;
    }

    let active = true;

    const loadCharacter = async () => {
      try {
        const character = await getCharacter(id);
        if (active) {
          setDetail({ id, character });
        }
      } catch {
        if (active) {
          setDetail({ id, character: null });
        }
      }
    };

    loadCharacter();

    return () => {
      active = false;
    };
  }, [id]);

  if (!id) {
    return <p role="alert">Falta el identificador del personaje.</p>;
  }

  if (!detail || detail.id !== id) {
    return <p role="status">Cargando personaje…</p>;
  }

  if (!detail.character) {
    return <p role="alert">No se ha podido cargar el personaje.</p>;
  }

  const { name, image, status, species } = detail.character;

  return (
    <article>
      <h1>{name}</h1>
      <img src={image} alt={name} width={300} height={300} />
      <p>Estado: {status}</p>
      <p>Especie: {species}</p>
      <BestSentenceForm
        key={id}
        initialSentence={detail.character.bestSentence ?? ''}
        onSave={(sentence) => saveBestSentence(id, sentence)}
      />
    </article>
  );
};
