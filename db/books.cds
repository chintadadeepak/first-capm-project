namespace db.books;

entity Books {
    key Id: UUID;
    Name: String;
    Author: String;
    Price: Decimal(10, 2);
    PublishedDate: DateTime;
    DigitalCopyAvailable: Boolean
}