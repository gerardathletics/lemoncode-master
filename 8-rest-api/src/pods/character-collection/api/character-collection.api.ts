import axios from 'axios';
import type { CharacterCollectionResponse } from './character-collection.api-model';

const url = '/api/character';

export const getCharacterCollection = async (
  page: number,
  signal: AbortSignal
): Promise<CharacterCollectionResponse> => {
  const { data } = await axios.get<CharacterCollectionResponse>(url, {
    params: { page },
    signal,
  });

  return data;
};
