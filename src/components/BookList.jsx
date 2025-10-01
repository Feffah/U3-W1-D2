import { useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import SingleBook from "./SingleBook";
import "../App.css"; // se vuoi aggiungere margini/padding

function BookList({ books }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container className="mt-3">
      {/* Campo di ricerca */}
      <Form.Control
        type="text"
        placeholder="Cerca un libro..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="mb-3"
      />

      {/* Griglia dei libri */}
      <Row>
        {filteredBooks.map((book) => (
          <Col key={book.asin} xs={12} sm={6} md={4} lg={3} className="d-flex mb-3">
  <SingleBook book={book} />
</Col>
        ))}
      </Row>
    </Container>
  );
}

export default BookList;
