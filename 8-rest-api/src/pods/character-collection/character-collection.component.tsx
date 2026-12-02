import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import type { CharacterSummaryApi } from './api/character-collection.api-model';
import * as classes from './hotel-collection.styles';
import CardActionArea from '@mui/material/CardActionArea';
import { Link } from 'react-router-dom';
import { linkRoutes } from '#core/router';

interface Props {
  characters: CharacterSummaryApi[];
}

export const CharacterCollectionComponent = ({ characters }: Props) => (
  <ul className={classes.list}>
    {characters.map((character) => (
      <li key={character.id}>
        <Card>
          <CardActionArea
            component={Link}
            to={linkRoutes.character(String(character.id))}
          >
            <CardMedia component="img" image={character.image} alt="" />
            <CardHeader title={character.name} />
          </CardActionArea>
        </Card>
      </li>
    ))}
  </ul>
);
