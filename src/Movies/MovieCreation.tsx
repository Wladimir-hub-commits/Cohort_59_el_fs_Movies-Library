// src/Movies/MovieCreation.tsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

const MovieCreation: React.FC = () => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [country, setCountry] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleCreate = () => {
    if (!title || !genre || !country || !releaseDate) {
      setError('Все поля должны быть заполнены');
      return;
    }
    const newMovie = { title, genre, country, releaseDate };
    dispatch({ type: 'movies/add', payload: newMovie });
    setTitle('');
    setGenre('');
    setCountry('');
    setReleaseDate('');
    setError(null);
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Добавить фильм</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input
        placeholder="Название"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Жанр"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <input
        placeholder="Страна"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />
      <input
        type="date"
        placeholder="Дата выхода"
        value={releaseDate}
        onChange={(e) => setReleaseDate(e.target.value)}
      />
      <button onClick={handleCreate}>Создать</button>
    </div>
  );
};

export default MovieCreation;