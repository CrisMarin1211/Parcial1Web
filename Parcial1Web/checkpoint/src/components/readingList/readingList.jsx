import React from 'react';

const ReadingList = ({ readingList, setReadingList }) => {
  const removeBook = (key) => {
    const filteredList = readingList.filter(book => book.key !== key);
    setReadingList(filteredList);
  };

  if (readingList.length === 0) {
    return <p>La lista está vacía.</p>;
  }

  return (
    <div>
      {readingList.map(book => (
        <div key={book.key}>
          <h3>{book.title}</h3>
          <p>Autor: {book.author_name ? book.author_name[0] : 'No se encuentra'}</p>
          <p>Año: {book.first_publish_year || 'NN'}</p>
          <button onClick={() => removeBook(book.key)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
};

export default ReadingList;



