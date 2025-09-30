import { Alert, Container } from 'react-bootstrap'

function Welcome() {
  return (
    <Container className="mt-4">
      <Alert style={{ backgroundColor: '#5E2D38', color: 'white' }}>
        <Alert.Heading>Benvenuti nel nostro EPICO Bookshop!</Alert.Heading>
        <p>Scopri la nostra incredibile collezione di libri unici.</p>
      </Alert>
    </Container>
  )
}

export default Welcome
