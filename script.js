async function searchBooks() {
  const query = document.getElementById('searchInput').value;
  const filter = document.getElementById('filterType').value;
  const resultsContainer = document.getElementById('results');
  resultsContainer.innerHTML = '';

  const url = `https://openlibrary.org/search.json?${filter}=${encodeURIComponent(query)}`;
  const response = await fetch(url);
  const data = await response.json();

  const books = data.docs.slice(0, 10); // Show top 10 results

  books.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';

    const coverId = book.cover_i;
    const img = coverId
      ? `<img src="https://covers.openlibrary.org/b/id/${coverId}-M.jpg" alt="${book.title}" />`
      : `<div>No Cover</div>`;

    card.innerHTML = `
      ${img}
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author_name?.join(', ') || 'Unknown'}</p>
      <p><strong>Published:</strong> ${book.first_publish_year || 'N/A'}</p>
    `;

    resultsContainer.appendChild(card);
  });
}