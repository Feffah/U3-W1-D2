import { Component } from "react";
import { Card } from "react-bootstrap";

class SingleBook extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: false
    };
  }

  render() {
    const { book } = this.props;
    const { selected } = this.state;

    return (
      <Card
        style={{
          width: "18rem",
          border: selected ? "3px solid red" : "1px solid #ddd",
          cursor: "pointer",
          marginBottom: "1rem"
        }}
        onClick={() => this.setState({ selected: !selected })}
      >
        <Card.Img variant="top" src={book.img} alt={book.title} />
        <Card.Body>
          <Card.Title>{book.title}</Card.Title>
          <Card.Text>Prezzo: €{book.price}</Card.Text>
        </Card.Body>
      </Card>
    );
  }
}

export default SingleBook;
