import { useEffect, useMemo, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { getFilmes } from '../services/api.js'
import MovieCard from '../components/MovieCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'

function MoviesPage() {
  const [filmes, setFilmes] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  const [busca, setBusca] = useState('')
  const [genero, setGenero] = useState('')
  const [ano, setAno] = useState('')

  useEffect(() => {
    async function carregar() {
      setLoading(true)
      try {
        const dados = await getFilmes()
        setFilmes(dados)
      } catch (err) {
        setErro('Não foi possível carregar o catálogo. Verifique se o JSON Server está rodando.')
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [])

  const generos = useMemo(
    () => [...new Set(filmes.map((f) => f.genero))].sort(),
    [filmes]
  )
  const anos = useMemo(
    () => [...new Set(filmes.map((f) => f.ano))].sort((a, b) => b - a),
    [filmes]
  )

  const filmesFiltrados = useMemo(() => {
    return filmes.filter((filme) => {
      const combinaBusca = filme.titulo.toLowerCase().includes(busca.toLowerCase())
      const combinaGenero = genero ? filme.genero === genero : true
      const combinaAno = ano ? String(filme.ano) === String(ano) : true
      return combinaBusca && combinaGenero && combinaAno
    })
  }, [filmes, busca, genero, ano])

  return (
    <Container className="py-4">
      <h1 className="h3 mb-4">Catálogo de Filmes</h1>

      <Row className="g-2 mb-4 align-items-center">
        <Col md={6}>
          <SearchBar value={busca} onChange={setBusca} />
        </Col>
        <Col md={6}>
          <FilterPanel
            generos={generos}
            anos={anos}
            generoSelecionado={genero}
            anoSelecionado={ano}
            onGeneroChange={setGenero}
            onAnoChange={setAno}
          />
        </Col>
      </Row>

      {erro && <p className="text-danger">{erro}</p>}

      {loading ? (
        <LoadingSpinner texto="Carregando catálogo..." />
      ) : filmesFiltrados.length === 0 ? (
        <div className="cv-empty">Nenhum filme encontrado com esses filtros.</div>
      ) : (
        <Row className="g-4">
          {filmesFiltrados.map((filme) => (
            <Col key={filme.id} xs={12} sm={6} md={4} lg={3}>
              <MovieCard filme={filme} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default MoviesPage
