import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, getToken, setToken } from '../services/api'

interface Auth {
  username: string | null
  login: (username: string, password: string) => Promise<void>
  register: (username: string, password: string) => Promise<void>
  logout: () => void
}

const Ctx = createContext<Auth>({
  username: null,
  login: async () => {},
  register: async () => {},
  logout: () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState<string | null>(null)

  // При открытии сайта проверяем сохранённый вход. Если он устарел, просто остаёмся гостем.
  useEffect(() => {
    if (!getToken()) return
    api.me().then((s) => setUsername(s.username)).catch(() => setToken(''))
  }, [])

  const finish = useCallback((s: { token: string; username: string }) => {
    setToken(s.token)
    setUsername(s.username)
  }, [])

  const value = useMemo<Auth>(() => ({
    username,
    login: async (u, p) => finish(await api.login(u, p)),
    register: async (u, p) => finish(await api.register(u, p)),
    logout: () => {
      setToken('')
      setUsername(null)
      window.location.assign('/') // чистая перезагрузка, чтобы убрать данные аккаунта с экрана
    },
  }), [username, finish])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
