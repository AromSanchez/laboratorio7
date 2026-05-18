import { useState } from "react"
import { loginRequest } from "../auth/auth.service"
import { useAuth } from "../auth/auth.context"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    try {
      setError("")
      setLoading(true)
      

      if (!email || !password) {
        setError("Email y contraseña son requeridos")
        setLoading(false)
        return
      }

      const data = await loginRequest(email, password)
      console.log("LOGIN RESPONSE:", data)
      login(data)
      navigate("/dashboard")
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al iniciar sesión")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h2>Login</h2>

      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}

      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin} disabled={loading}>
        {loading ? "Iniciando sesión..." : "Login"}
      </button>
    </div>
  )
}