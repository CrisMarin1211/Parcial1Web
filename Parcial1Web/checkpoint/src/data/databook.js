export const searchBooks = async (query) => {
  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    return data.docs;
  } catch (error) {
    console.error("Error al buscar libro:", error);
    throw error;
  }
};
