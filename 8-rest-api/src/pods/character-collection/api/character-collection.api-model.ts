export interface CharacterSummaryApi {
  id: number;
  name: string;
  image: string;
}

export interface CharacterCollectionResponse {
  info: {
    count: number;
    pages: number;
  };
  results: CharacterSummaryApi[];
}
