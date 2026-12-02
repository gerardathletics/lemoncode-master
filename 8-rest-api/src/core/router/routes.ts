import { generatePath } from 'react-router';

export const switchRoutes = {
  root: '/',
  characterCollection: '/characters',
  character: '/characters/:id',
};

export const linkRoutes = {
  ...switchRoutes,
  character: (id: string) => generatePath(switchRoutes.character, { id }),
};
