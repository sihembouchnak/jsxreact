import 'bootstrap/dist/css/bootstrap.min.css'
import { Card, Container, Row, Col } from 'react-bootstrap'
import Name from './components/Name'
import Price from './components/Price'
import Description from './components/Description'
import Image from './components/Image'
import './App.css'

const firstName = "Sihem"

function App() {
  const greeting = firstName ? `Hello, ${firstName}!` : "Hello, there!"
  
  return (
    <Container className="app-container py-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="product-card shadow-lg">
            <Card.Body>
              <div className="product-image-wrapper mb-4">
                <Image />
              </div>
              <Name />
              <Price />
              <Description />
            </Card.Body>
          </Card>
          
          <div className="greeting-section text-center mt-5">
            <h3 className="greeting-text">{greeting}</h3>
            {firstName && (
              <div className="user-badge mt-3">
                <span className="badge-emoji">👋</span>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default App
