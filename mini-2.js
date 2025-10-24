function Book(title, author, year) {
  this.title = title;
  this.author = author;
  this.year = year;
}

const library = [];

function addBook(title, author, year) {
  const newBook = new Book(title, author, year);
  library.push(newBook);
  console.log(`Added: "${title}" by ${author} (${year})`);
}

function displayBooks() {
  console.log("Library Catalog:");
  console.table(library);
}

function searchBookByTitle(searchTitle) {
  const results = library.filter(book =>
    book.title.toLowerCase().includes(searchTitle.toLowerCase())
  );

  if (results.length > 0) {
    console.log(`Search results for "${searchTitle}":`);
    console.table(results);
  } else {
    console.log(`No books found with title containing "${searchTitle}".`);
  }
}


addBook("The Alchemist", "Paulo Coelho", 1988);
addBook("Atomic Habits", "James Clear", 2018);
addBook("Deep Work", "Cal Newport", 2016);

displayBooks();              
searchBookByTitle("Atomic");  
searchBookByTitle("Zen"); 
