import { useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { getFilmes } from '../services/api.js'
import LoadingSpinner from '../components/LoadingSpinner.jsx'

function DashboardPage() {
  const [filmes, setFilmes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function carregar() {
      setLoading(true)
      try {
        const dados = await getFilmes()
        setFilmes(dados)
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [])

  if (loading) {
    return (
      <Container className="py-5">
        <LoadingSpinner texto="Calculando estatísticas..." />
      </Container>
    )
  }

  const totalFilmes = filmes.length
  const porGenero = filmes.reduce((acc, filme) => {
    acc[filme.genero] = (acc[filme.genero] || 0) + 1
    return acc
  }, {})
  const mediaNotas = totalFilmes
    ? (filmes.reduce((soma, f) => soma + f.nota, 0) / totalFilmes).toFixed(1)
    : 0
  const maisBemAvaliado = filmes.reduce(
    (melhor, atual) => (!melhor || atual.nota > melhor.nota ? atual : melhor),
    null
  )

  return (
    <Container className="py-4">
      <h1 className="h3 mb-4">Painel de Estatísticas</h1>

      <Row className="g-3 mb-4">
        <Col xs={12} sm={6} lg={3}>
          <div className="cv-stat-card">
            <h2>{totalFilmes}</h2>
            <span>Total de Filmes</span>
          </div>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <div className="cv-stat-card">
            <h2>{Object.keys(porGenero).length}</h2>
            <span>Gêneros Catalogados</span>
          </div>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <div className="cv-stat-card">
            <h2>{mediaNotas}</h2>
            <span>Nota Média</span>
          </div>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <div className="cv-stat-card">
            <h2>{maisBemAvaliado ? maisBemAvaliado.nota.toFixed(1) : '-'}</h2>
            <span>{maisBemAvaliado ? maisBemAvaliado.titulo : 'Maior Nota'}</span>
          </div>
        </Col>
      </Row>

      <h2 className="h5 mb-3">Filmes por Gênero</h2>
      <Row className="g-3">
        {Object.entries(porGenero).map(([genero, quantidade]) => (
          <Col xs={12} sm={6} lg={3} key={genero}>
            <div className="cv-stat-card">
              <h2>{quantidade}</h2>
              <span>{genero}</span>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default DashboardPage
