import { createContext, useContext, useEffect, useState } from 'react'
import {
  autenticarUsuario,
  getFavoritosPorUsuario,
  adicionarFavorito,
  removerFavorito
} from '../services/api.js'

const AppContext = createContext(null)

const STORAGE_KEY = 'cinevault_usuario'

export function AppProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [favoritos, setFavoritos] = useState([])
  const [carregandoFavoritos, setCarregandoFavoritos] = useState(false)

  // Restaura sessão simulada do localStorage ao iniciar a aplicação
  useEffect(() => {
    const usuarioSalvo = localStorage.getItem(STORAGE_KEY)
    if (usuarioSalvo) {
      setUsuario(JSON.parse(usuarioSalvo))
    }
  }, [])

  // Sempre que o usuário muda, recarrega a lista de favoritos dele
  useEffect(() => {
    if (usuario) {
      carregarFavoritos(usuario.id)
    } else {
      setFavoritos([])
    }
  }, [usuario])

  async function carregarFavoritos(usuarioId) {
    setCarregandoFavoritos(true)
    try {
      const lista = await getFavoritosPorUsuario(usuarioId)
      setFavoritos(lista)
    } catch (err) {
      console.error('Erro ao carregar favoritos:', err)
    } finally {
      setCarregandoFavoritos(false)
    }
  }

  async function login(email, senha) {
    const usuarioEncontrado = await autenticarUsuario(email, senha)
    if (!usuarioEncontrado) {
      throw new Error('E-mail ou senha inválidos.')
    }
    setUsuario(usuarioEncontrado)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarioEncontrado))
    return usuarioEncontrado
  }

  function logout() {
    setUsuario(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  function isFavorito(filmeId) {
    return favoritos.some((fav) => fav.filmeId === Number(filmeId))
  }

  async function toggleFavorito(filmeId) {
    if (!usuario) return

    const favoritoExistente = favoritos.find((fav) => fav.filmeId === Number(filmeId))

    if (favoritoExistente) {
      await removerFavorito(favoritoExistente.id)
      setFavoritos((prev) => prev.filter((fav) => fav.id !== favoritoExistente.id))
    } else {
      const novoFavorito = await adicionarFavorito(usuario.id, Number(filmeId))
      setFavoritos((prev) => [...prev, novoFavorito])
    }
  }

  const value = {
    usuario,
    login,
    logout,
    favoritos,
    carregandoFavoritos,
    isFavorito,
    toggleFavorito
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp deve ser usado dentro de um AppProvider')
  }
  return context
}
