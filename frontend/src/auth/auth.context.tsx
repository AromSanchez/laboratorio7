import { createContext, useContext, useState, useEffect } from "react"
import { jwtDecode } from "jwt-decode"
import { type User } from "../types/auth"

interface AuthContextType {
  user: User | null
  token: string | null
  login: (data: { user: User; token: string }) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export function AuthProvider({ children }: any) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)

  // 🔥 AUTO LOGIN (RECUPERA SESIÓN)
 useEffect(() => {
  const savedToken = localStorage.getItem("token")

  if (!savedToken || savedToken === "undefined") {
    return
  }

  try {
    const decoded: any = jwtDecode(savedToken)

    setToken(savedToken)
    setUser({
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
      name: decoded.email,
    })
  } catch (err) {
    console.log("Token inválido eliminado")
    localStorage.removeItem("token")
  }
}, [])

  const login = (data: { user: User; token: string }) => {
    setUser(data.user)
    setToken(data.token)
    localStorage.setItem("token", data.token)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("token")
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)