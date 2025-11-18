// src/Movies/moviesReducer.ts
import type { Action } from '../types/Action';
import type { Movie } from '../types/Movie';
import { v4 as uuidv4 } from 'uuid';

const initialState: Movie[] = [
  {
    id: uuidv4(),
    title: 'Inception',
    genre: 'Sci-Fi',
    country: 'USA',
    releaseDate: '2010-07-16',
  },
];

export const moviesReducer = (
  state = initialState,
  action: Action
): Movie[] => {
  switch (action.type) {
    case 'movies/add':
      return [...state, { ...action.payload, id: uuidv4() }];
    case 'movies/delete':
      return state.filter((movie) => movie.id !== action.payload);
    case 'movies/editTitle':
      return state.map((movie) =>
        movie.id === action.payload.id
          ? { ...movie, title: action.payload.newTitle }
          : movie
      );
    default:
      return state;
  }
};