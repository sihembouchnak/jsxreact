import Card from 'react-bootstrap/Card';

const Player = ({
  name = 'Unknown Player',
  team = 'Unknown Team',
  nationality = 'Unknown',
  jerseyNumber = 0,
  age = 0,
  image = 'https://via.placeholder.com/300x400?text=No+Image'
}) => {
  const cardStyle = {
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    height: '100%'
  };

  const cardHoverStyle = {
    transform: 'translateY(-5px)',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)'
  };

  const titleStyle = {
    color: '#2c3e50',
    fontWeight: 'bold',
    fontSize: '1.25rem',
    marginBottom: '10px'
  };

  const textStyle = {
    color: '#555',
    marginBottom: '8px',
    fontSize: '0.95rem'
  };

  const jerseyStyle = {
    display: 'inline-block',
    backgroundColor: '#007bff',
    color: 'white',
    padding: '5px 12px',
    borderRadius: '50%',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    marginTop: '10px'
  };

  return (
    <Card
      style={cardStyle}
      onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
      onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
    >
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{ height: '300px', objectFit: 'cover' }}
      />
      <Card.Body>
        <Card.Title style={titleStyle}>{name}</Card.Title>
        <Card.Text style={textStyle}>
          <strong>Team:</strong> {team}
        </Card.Text>
        <Card.Text style={textStyle}>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>
        <Card.Text style={textStyle}>
          <strong>Age:</strong> {age} years old
        </Card.Text>
        <div style={jerseyStyle}>
          #{jerseyNumber}
        </div>
      </Card.Body>
    </Card>
  );
};

export default Player;
