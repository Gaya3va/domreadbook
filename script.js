/* script.js */
/*
  Script for admin.html
  - uses localStorage key "domBooks" to persist
  - maintains books array of objects:
    { id, title, author, category, imageUrl }
*/

(() => {
  const STORAGE_KEY = "domBooks";
  const DEFAULT_IMG = "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

  // State
  let books = loadBooks();
  let sortAsc = true; // true => A→Z; false => Z→A
  let currentFilter = "All";

  // Elements
  const form = document.getElementById("addBookForm");
  const titleInput = document.getElementById("title");
  const authorInput = document.getElementById("author");
  const categoryInput = document.getElementById("category");
  const booksGrid = document.getElementById("booksGrid");
  const sortBtn = document.getElementById("sortBtn");
  const filterSelect = document.getElementById("filterCategory");
  const clearStorageBtn = document.getElementById("clearStorage");

  // Initialize UI
  renderBooks();

  // Event listeners
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    addBook();
  });

  sortBtn.addEventListener("click", () => {
    sortAsc = !sortAsc;
    sortBtn.textContent = sortAsc ? "Sort by Title A → Z" : "Sort by Title Z → A";
    renderBooks();
  });

  filterSelect.addEventListener("change", (e) => {
    currentFilter = e.target.value;
    renderBooks();
  });

  clearStorageBtn && clearStorageBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (!confirm("Clear all books from storage?")) return;
    books = [];
    saveBooks();
    renderBooks();
  });

  // Functions
  function loadBooks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch {
      return [];
    }
  }

  function saveBooks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }

  function addBook() {
    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const category = categoryInput.value;
    if (!title || !author || !category) return;

    const newBook = {
      id: Date.now().toString(),
      title,
      author,
      category,
      imageUrl: DEFAULT_IMG
    };

    books.push(newBook);
    saveBooks();
    form.reset();
    titleInput.focus();
    renderBooks();
  }

  function deleteBook(id) {
    books = books.filter(b => b.id !== id);
    saveBooks();
    renderBooks();
  }

  function getFilteredSortedBooks() {
    let list = books.slice();

    // Filter
    if (currentFilter && currentFilter !== "All") {
      list = list.filter(b => b.category === currentFilter);
    }

    // Sort
    list.sort((a,b) => {
      const A = a.title.toLowerCase();
      const B = b.title.toLowerCase();
      if (A < B) return sortAsc ? -1 : 1;
      if (A > B) return sortAsc ? 1 : -1;
      return 0;
    });

    return list;
  }

  function renderBooks() {
    const list = getFilteredSortedBooks();
    booksGrid.innerHTML = "";

    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "card";
      empty.style.textAlign = "center";
      empty.textContent = "No books to show.";
      booksGrid.appendChild(empty);
      return;
    }

    for (const book of list) {
      const card = document.createElement("article");
      card.className = "book-card card";

      const img = document.createElement("img");
      img.src = book.imageUrl || DEFAULT_IMG;
      img.alt = book.title;

      const meta = document.createElement("div");
      meta.className = "book-meta";

      const t = document.createElement("div");
      t.className = "book-title";
      t.textContent = book.title;

      const a = document.createElement("div");
      a.className = "book-author";
      a.textContent = "By " + book.author;

      const c = document.createElement("div");
      c.className = "book-cat";
      c.textContent = book.category;

      meta.appendChild(t);
      meta.appendChild(a);
      meta.appendChild(c);

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const del = document.createElement("button");
      del.className = "delete-btn";
      del.textContent = "Delete";
      del.addEventListener("click", () => {
        if (!confirm(`Delete "${book.title}"?`)) return;
        deleteBook(book.id);
      });

      actions.appendChild(del);

      card.appendChild(img);
      card.appendChild(meta);
      card.appendChild(actions);

      booksGrid.appendChild(card);
    }
  }

})();
