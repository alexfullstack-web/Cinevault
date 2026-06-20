import { useEffect, useState } from 'react'
import { Container, Nav, Navbar, Button } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

function Header() {
  const { usuario, logout } = useApp()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <Navbar
      className={`cv-navbar ${scrolled ? 'cv-navbar-solido' : ''}`}
      expand="md"
      variant="dark"
      sticky="top"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="cv-brand">
          🎬 CineVault
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="cv-navbar-nav" />
        <Navbar.Collapse id="cv-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/filmes">Catálogo</Nav.Link>
            <Nav.Link as={Link} to="/favoritos">Favoritos</Nav.Link>
            <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
          </Nav>
          <Nav className="align-items-md-center gap-2">
            {usuario ? (
              <>
                <span className="text-light small">Olá, {usuario.nome}</span>
                <Button size="sm" variant="outline-light" onClick={handleLogout}>
                  Sair
                </Button>
              </>
            ) : (
              <Button as={Link} to="/login" size="sm" className="cv-btn-red">
                Entrar
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header