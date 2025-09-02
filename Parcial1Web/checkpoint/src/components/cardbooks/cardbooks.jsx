import React, { useState } from 'react';

const CardBooks = ({ books, loading, error, fetchBooks, addListbook }) => {
  const [query, setQuery] = useState('');

  return (
    <div>
      <input
        type="text"
        placeholder="Nombre del libro"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={() => fetchBooks(query)}>Buscar</button>

      {loading && <p>Cargando...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && books.length === 0 && query && <p>No hay resultados</p>}

      <div>
        {books.map((book, index) => (
          <div key={book.key || index}>
            <h3>{book.title}</h3>
            <p>Autor: {book.author_name ? book.author_name[0] : 'anonimo'}</p>
            <p>Año: {book.first_publish_year || 'no tiene'}</p>
            <button onClick={() => addListbook(book)}>Agregar a Lista</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardBooks;
