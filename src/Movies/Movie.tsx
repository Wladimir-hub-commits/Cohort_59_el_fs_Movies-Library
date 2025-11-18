// src/Movies/Movies.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import MovieEdit from './MovieEdit';

const Movies: React.FC = () => {
  const movies = useSelector((state: RootState) => state.movies);
  const dispatch = useDispatch();

  const handleDelete = (id: string) => {
    dispatch({ type: 'movies/delete', payload: id });
  };

  return (
    <div>
      <h2>Список фильмов</h2>
      {movies.map((movie: { id: any; title: any; country?: any; genre?: any; releaseDate?: any; }) => (
        <div
          key={movie.id}
          style={{
            border: '1px solid #ccc',
            padding: '10px',
            marginBottom: '10px',
            position: 'relative',
          }}
        >
          <h3>{movie.title}</h3>
          <p>
            Страна: {movie.country} | Жанр: {movie.genre} | Дата выхода:{' '}
            {movie.releaseDate}
          </p>
          <button onClick={() => handleDelete(movie.id)}>Удалить</button>
          <MovieEdit movie={movie} />
        </div>
      ))}
    </div>
  );
};

export default Movies;