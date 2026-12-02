export interface CharacterSummaryApi {
  id: number;
  name: string;
  image: string;
}

export interface CharacterCollectionResponse {
  results: CharacterSummaryApi[];
}
