import React, { useState } from 'react';
import CardBooks from './components/cardbooks/cardbooks';
import ReadingList from './components/readingList/readingList';
import { searchBooks } from './data/databook';

const App = () => {
  const [books, setBooks] = useState([]);
  const [readingList, setReadingList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchBooks = async (query) => {
    if (!query) return;

    setLoading(true);
    setError('');
    setBooks([]);

    try {
      const results = await searchBooks(query);
      setBooks(results);
    } catch (err) {
      setError('Error al buscar libros.');
    } finally {
      setLoading(false);
    }
  };

  const addListbook = (book) => {
    if (!readingList.find((b) => b.key === book.key)) {
      setReadingList([...readingList, book]);
    } else {
      alert('El libro ya está en la lista.');
    }
  };

  return (
    <div>
      <h1>Libros</h1>

      <CardBooks
        books={books}
        loading={loading}
        error={error}
        fetchBooks={fetchBooks}
        addListbook={addListbook}
      />

    
      <h2>Lista de Lectura</h2>

      <ReadingList readingList={readingList} setReadingList={setReadingList} />
    
    </div>
  );
};

export default App;


