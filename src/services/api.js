const BASE_URL = 'http://localhost:3001'

async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`)
  }
  return response.json()
}

// ---------- Filmes ----------

export async function getFilmes() {
  const response = await fetch(`${BASE_URL}/filmes`)
  return handleResponse(response)
}

export async function getFilmeById(id) {
  const response = await fetch(`${BASE_URL}/filmes/${id}`)
  return handleResponse(response)
}

// ---------- Usuários / Autenticação ----------

export async function autenticarUsuario(email, senha) {
  const response = await fetch(
    `${BASE_URL}/usuarios?email=${encodeURIComponent(email)}&senha=${encodeURIComponent(senha)}`
  )
  const usuarios = await handleResponse(response)
  return usuarios.length > 0 ? usuarios[0] : null
}

// ---------- Favoritos ----------

export async function getFavoritosPorUsuario(usuarioId) {
  const response = await fetch(`${BASE_URL}/favoritos?usuarioId=${usuarioId}`)
  return handleResponse(response)
}

export async function adicionarFavorito(usuarioId, filmeId) {
  const response = await fetch(`${BASE_URL}/favoritos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuarioId, filmeId })
  })
  return handleResponse(response)
}

export async function removerFavorito(favoritoId) {
  const response = await fetch(`${BASE_URL}/favoritos/${favoritoId}`, {
    method: 'DELETE'
  })
  return handleResponse(response)
}
