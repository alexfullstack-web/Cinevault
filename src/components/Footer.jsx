function Footer() {
  const ano = new Date().getFullYear()
  return (
    <footer className="cv-footer">
      🎬 CineVault — Catálogo e Favoritos de Filmes &copy; {ano}
    </footer>
  )
}

export default Footer
