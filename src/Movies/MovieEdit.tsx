// src/Movies/MovieEdit.tsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import EditIcon from '@mui/icons-material/Edit';

interface MovieProps {
  movie: {
    id: string;
    title: string;
  };
}

const MovieEdit: React.FC<MovieProps> = ({ movie }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim()) {
      dispatch({
        type: 'movies/editTitle',
        payload: { id: movie.id, newTitle: newTitle.trim() },
      });
      setIsEditing(false);
      setNewTitle('');
    }
  };

  return (
    <div style={{ display: 'inline-block', marginLeft: '10px' }}>
      {isEditing ? (
        <form onSubmit={handleSubmit} style={{ display: 'inline' }}>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            autoFocus
          />
          <button type="submit">Сохранить</button>
        </form>
      ) : (
        <button onClick={() => setIsEditing(true)} style={{ border: 'none', background: 'none' }}>
          <EditIcon />
        </button>
      )}
    </div>
  );
};

export default MovieEdit;