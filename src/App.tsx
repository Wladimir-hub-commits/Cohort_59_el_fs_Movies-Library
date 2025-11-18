// src/App.tsx
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import MovieCreation from './Movies/MovieCreation';
import Movies from './Movies/Movie';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <div style={{ padding: '20px' }}>
        <h1>Библиотека фильмов</h1>
        <MovieCreation />
        <Movies />
      </div>
    </Provider>
  );
};

export default App;
