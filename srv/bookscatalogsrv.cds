using { db.books as MyBooks } from '../db/books';

service LibraryService {
    entity BooksSet as projection on MyBooks.Books;
}