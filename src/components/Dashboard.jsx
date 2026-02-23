import { Container, Row, Col, Badge } from 'react-bootstrap'
import './Dashboard.css'

function Dashboard() {
  const userName = "Sihem Bouchnak"
  const userRole = "Student"
  const projectName = "JSX and React Components"
  const communityUsers = 4
  const moreUsers = 999

  return (
    <div className="dashboard-header">
      <Container fluid className="header-content py-4">
        {/* Back Button */}
        <div className="back-button mb-4">
          <a href="#" className="back-link">
            ← Back To My Project List
          </a>
        </div>

        {/* Main Header */}
        <Row className="align-items-center mb-5">
          <Col lg={8}>
            <div className="header-info">
              <h1 className="dashboard-title">Dashboard</h1>
              <h2 className="user-name">{userName}</h2>
              <Badge bg="primary" className="role-badge">{userRole}</Badge>
            </div>
          </Col>
          <Col lg={4} className="text-end">
            <div className="community-section">
              <p className="community-text">Join the GOMYCODE Community</p>
              <div className="user-avatars">
                <span className="avatar avatar-1">👩</span>
                <span className="avatar avatar-2">👨</span>
                <span className="avatar avatar-3">👩</span>
                <span className="avatar avatar-4">👨</span>
                <span className="avatar-more">+{moreUsers}</span>
              </div>
            </div>
          </Col>
        </Row>

        {/* Project Section */}
        <Row className="project-section">
          <Col>
            <div className="project-info">
              <h3 className="project-title">{projectName}</h3>
              <p className="project-subtitle">JSX And React Components Checkpoint</p>
              <Badge bg="success" className="status-badge">Submitted</Badge>
              <p className="deadline">Deadline: 19.01.2026</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Dashboard
