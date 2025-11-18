// src/types/Action.ts
import type { Movie } from './Movie';

export type Action =
  | { type: 'movies/add'; payload: Movie }
  | { type: 'movies/delete'; payload: string } // id
  | { type: 'movies/editTitle'; payload: { id: string; newTitle: string } };