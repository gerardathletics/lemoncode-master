import axios from 'axios';
import type { CharacterDetailApi } from './character.api-model';

const url = '/api/character';

export const getCharacter = async (id: string): Promise<CharacterDetailApi> => {
  const { data } = await axios.get<CharacterDetailApi>(
    `${url}/${encodeURIComponent(id)}`
  );

  return data;
};

export const saveBestSentence = async (
  id: string,
  bestSentence: string
): Promise<void> => {
  await axios.put(`${url}/${encodeURIComponent(id)}`, { bestSentence });
};
