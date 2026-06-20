import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

function MovieCard({ filme }) {
  const navigate = useNavigate()
  const { usuario, isFavorito, toggleFavorito } = useApp()
  const favoritado = isFavorito(filme.id)

  function handleToggleFavorito(e) {
    e.stopPropagation()
    if (!usuario) {
      navigate('/login')
      return
    }
    toggleFavorito(filme.id)
  }

  return (
    <div
      className="cv-tile"
      onClick={() => navigate(`/filmes/${filme.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/filmes/${filme.id}`)}
    >
      <div className="cv-tile-media">
        <img src={filme.capa} alt={filme.titulo} loading="lazy" />
        <span className="cv-tile-nota-canto">★ {filme.nota.toFixed(1)}</span>
      </div>

      <div className="cv-tile-overlay">
        <div className="cv-tile-actions">
          <button
            type="button"
            className="cv-tile-btn cv-tile-btn-play"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/filmes/${filme.id}`)
            }}
            title="Assistir"
          >
            ▶
          </button>
          <button
            type="button"
            className={`cv-tile-btn cv-tile-btn-add ${favoritado ? 'is-active' : ''}`}
            onClick={handleToggleFavorito}
            title={favoritado ? 'Remover da Minha Lista' : 'Adicionar à Minha Lista'}
          >
            {favoritado ? '✓' : '+'}
          </button>
        </div>

        <p className="cv-tile-title">{filme.titulo}</p>
        <p className="cv-tile-meta">
          <span className="cv-tile-meta-nota">★ {filme.nota.toFixed(1)}</span>
          <span>{filme.ano}</span>
          <span>{filme.genero}</span>
        </p>
        {filme.sinopse && <p className="cv-tile-sinopse">{filme.sinopse}</p>}
      </div>
    </div>
  )
}

export default MovieCard