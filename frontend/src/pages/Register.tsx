import { useState } from "react"
import { registerRequest } from "../auth/auth.service"
import { useNavigate } from "react-router-dom"

export default function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    try {
      setError("")
      setLoading(true)

      if (!name || !email || !password) {
        setError("Todos los campos son requeridos")
        setLoading(false)
        return
      }

      await registerRequest(name, email, password)
      navigate("/login")
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al registrarse")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h2>Register</h2>

      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}

      <input placeholder="name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister} disabled={loading}>
        {loading ? "Registrando..." : "Register"}
      </button>
    </div>
  )
}