import axios from 'axios';
import type { CharacterDetailApi } from './character.api-model';

const url = 'https://rickandmortyapi.com/api/character';

export const getCharacter = async (id: string): Promise<CharacterDetailApi> => {
  const { data } = await axios.get<CharacterDetailApi>(
    `${url}/${encodeURIComponent(id)}`
  );

  return data;
};
