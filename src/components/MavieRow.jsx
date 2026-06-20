import { useRef, useState } from 'react'
import MovieCard from './MovieCard.jsx'

function MovieRow({ titulo, filmes }) {
  const trilhoRef = useRef(null)
  const [podeVoltar, setPodeVoltar] = useState(false)
  const [podeAvancar, setPodeAvancar] = useState(true)

  function atualizarSetas() {
    const trilho = trilhoRef.current
    if (!trilho) return
    setPodeVoltar(trilho.scrollLeft > 4)
    setPodeAvancar(trilho.scrollLeft + trilho.clientWidth < trilho.scrollWidth - 4)
  }

  function scroll(direcao) {
    const trilho = trilhoRef.current
    if (!trilho) return
    const distancia = trilho.clientWidth * 0.85
    trilho.scrollBy({ left: direcao * distancia, behavior: 'smooth' })
    setTimeout(atualizarSetas, 350)
  }

  if (!filmes || filmes.length === 0) return null

  return (
    <section className="cv-row">
      <h2 className="cv-row-titulo">{titulo}</h2>

      <div className="cv-row-wrapper">
        {podeVoltar && (
          <button
            type="button"
            className="cv-row-seta cv-row-seta-esq"
            onClick={() => scroll(-1)}
            aria-label="Voltar"
          >
            ‹
          </button>
        )}

        <div className="cv-row-trilho" ref={trilhoRef} onScroll={atualizarSetas}>
          {filmes.map((filme) => (
            <div className="cv-row-item" key={filme.id}>
              <MovieCard filme={filme} />
            </div>
          ))}
        </div>

        {podeAvancar && (
          <button
            type="button"
            className="cv-row-seta cv-row-seta-dir"
            onClick={() => scroll(1)}
            aria-label="Avançar"
          >
            ›
          </button>
        )}
      </div>
    </section>
  )
}

export default MovieRow