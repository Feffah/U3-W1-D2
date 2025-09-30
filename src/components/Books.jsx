import { Container, Row, Col, Card } from 'react-bootstrap';
import books from '../data/fantasy.json';
function Books() {
  return (
    <Container className="mt-4">
      <Row>
        {books.map(book => (
          <Col xs={12} md={4} lg={3} key={book.asin} className="mb-4">
            <Card>
              <Card.Img variant="top" src={book.img} alt={book.title} />
              <Card.Body>
                <Card.Title>{book.title}</Card.Title>
                <Card.Text>€ {book.price}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Books;
