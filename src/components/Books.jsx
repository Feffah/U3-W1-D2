import { Container } from "react-bootstrap";
import SingleBook from "./SingleBook";
import fantasy from "../data/fantasy.json";

function Books() {
  return (
    <Container className="mt-3">
      <h2>Un singolo libro</h2>
      <SingleBook book={fantasy[0]} />
    </Container>
  );
}

export default Books;
