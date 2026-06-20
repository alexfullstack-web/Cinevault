import { useEffect, useMemo, useState } from 'react'
import { Container, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { getFilmes } from '../services/api.js'
import MovieRow from '../components/MavieRow.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import { useApp } from '../context/AppContext.jsx'

function HomePage() {
  const { usuario, isFavorito, toggleFavorito } = useApp()
  const navigate = useNavigate()

  const [filmes, setFilmes] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregar() {
      setLoading(true)
      try {
        const dados = await getFilmes()
        setFilmes(dados)
      } catch (err) {
        setErro('Não foi possível carregar os filmes. Verifique se o JSON Server está rodando.')
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [])

  const destaque = useMemo(() => {
    if (filmes.length === 0) return null
    return [...filmes].sort((a, b) => b.nota - a.nota)[0]
  }, [filmes])

  const linhasPorGenero = useMemo(() => {
    const generos = [...new Set(filmes.map((f) => f.genero))]
    return generos.map((genero) => ({
      genero,
      filmes: filmes.filter((f) => f.genero === genero).sort((a, b) => b.nota - a.nota)
    }))
  }, [filmes])

  const maisBemAvaliados = useMemo(
    () => [...filmes].sort((a, b) => b.nota - a.nota).slice(0, 10),
    [filmes]
  )

  function handleFavoritarDestaque() {
    if (!usuario) {
      navigate('/login')
      return
    }
    toggleFavorito(destaque.id)
  }

  if (loading) {
    return (
      <Container className="py-5">
        <LoadingSpinner texto="Buscando filmes em destaque..." />
      </Container>
    )
  }

  if (erro) {
    return (
      <Container className="py-5">
        <p className="text-danger">{erro}</p>
      </Container>
    )
  }

  return (
    <>
      {destaque && (
        <div
          className="cv-hero"
          style={{ backgroundImage: `url(${destaque.capa})` }}
        >
          <div className="cv-hero-overlay" />
          <Container className="cv-hero-conteudo">
            <span className="cv-hero-tag">Em destaque</span>
            <h1>{destaque.titulo}</h1>
            <p className="cv-hero-meta">
              <span className="cv-hero-nota">★ {destaque.nota.toFixed(1)}</span>
              <span>{destaque.ano}</span>
              <span>{destaque.genero}</span>
              <span>{destaque.duracao} min</span>
            </p>
            <p className="cv-hero-sinopse">{destaque.sinopse}</p>
            <div className="d-flex gap-2 flex-wrap">
              <Button
                className="cv-btn-red cv-hero-btn"
                size="lg"
                onClick={() => navigate(`/filmes/${destaque.id}`)}
              >
                ▶ Assistir
              </Button>
              <Button
                variant="outline-light"
                size="lg"
                className="cv-hero-btn"
                onClick={handleFavoritarDestaque}
              >
                {isFavorito(destaque.id) ? '✓ Na Minha Lista' : '+ Minha Lista'}
              </Button>
            </div>
          </Container>
        </div>
      )}

      <div className="cv-rows pb-5">
        {usuario && (
          <Container>
            <p className="cv-saudacao">{`Bem-vindo de volta, ${usuario.nome.split(' ')[0]}!`}</p>
          </Container>
        )}

        <MovieRow titulo="Os mais bem avaliados" filmes={maisBemAvaliados} />

        {linhasPorGenero.map(({ genero, filmes: filmesGenero }) => (
          <MovieRow key={genero} titulo={genero} filmes={filmesGenero} />
        ))}
      </div>
    </>
  )
}

export default HomePage