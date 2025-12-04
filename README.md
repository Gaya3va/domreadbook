# domreadbook


A simple DOM-based Book Management Application using HTML, CSS, and JavaScript.

## Live Demo
Add your deployed link here.

## Repository Link
Add your GitHub repository link here.

## Features

### Home Page (index.html)
- Displays a welcome message.
- Button to navigate to the Admin Page.

### Admin Page (admin.html)
- Add Book (Title, Author, Category)
- Display books as cards
- Sort books (A→Z and Z→A)
- Filter books by category (All, Fiction, Comedy, Technical)
- Delete books
- Data persistence using localStorage

## Book Object Format
```js
{
  id: "unique-id",
  title: "Book Title",
  author: "Author Name",
  category: "Fiction",
  imageUrl: "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg"
}

