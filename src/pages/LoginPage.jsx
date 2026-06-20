import { useState } from 'react'
import { Form, Button, Alert } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

function LoginPage() {
  const { login } = useApp()
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', senha: '' })
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  function handleChange(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      await login(form.email, form.senha)
      navigate('/')
    } catch (err) {
      setErro(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="cv-login-card">
      <h2 className="text-center mb-1">🎬 CineVault</h2>
      <p className="text-center text-muted mb-4">Entre para acessar seus favoritos</p>

      {erro && <Alert variant="danger">{erro}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>E-mail</Form.Label>
          <Form.Control
            type="email"
            placeholder="demo@cinevault.com"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label>Senha</Form.Label>
          <Form.Control
            type="password"
            placeholder="••••••••"
            value={form.senha}
            onChange={(e) => handleChange('senha', e.target.value)}
            required
          />
        </Form.Group>

        <Button type="submit" className="cv-btn-red w-100" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </Button>
      </Form>

      <p className="text-muted small text-center mt-4 mb-0">
        Use demo@cinevault.com / 123456 para testar.
      </p>
    </div>
  )
}

export default LoginPage
