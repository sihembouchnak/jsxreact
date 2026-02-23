import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Player from './Player';
import players from '../players';

const PlayersList = () => {
  const containerStyle = {
    paddingTop: '40px',
    paddingBottom: '40px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };

  const titleStyle = {
    textAlign: 'center',
    marginBottom: '40px',
    color: '#2c3e50',
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)'
  };

  return (
    <Container style={containerStyle}>
      <h1 style={titleStyle}>⚽ FIFA Players</h1>
      <Row xs={1} sm={2} lg={3} className="g-4">
        {players.map((player, index) => (
          <Col key={index}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;
