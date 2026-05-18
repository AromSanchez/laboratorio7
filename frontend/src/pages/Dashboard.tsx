import { useAuth } from "../auth/auth.context"

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <p>Usuario: {user?.email}</p>
      <p>Rol: {user?.role}</p>
    </div>
  )
}