import axios from 'axios';
import type {
  CharacterCollectionResponse,
  CharacterSummaryApi,
} from './character-collection.api-model';

const url = 'https://rickandmortyapi.com/api/character';

export const getCharacterCollection = async (): Promise<
  CharacterSummaryApi[]
> => {
  const { data } = await axios.get<CharacterCollectionResponse>(url);
  return data.results;
};
