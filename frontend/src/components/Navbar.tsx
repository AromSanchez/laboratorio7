import { Link } from "react-router-dom"
import { useAuth } from "../auth/auth.context"

export default function Navbar() {
  const { user, logout } = useAuth()

  if (!user) return null

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>

        {user.role === "ADMIN" && (
          <Link to="/admin" style={styles.link}>Admin</Link>
        )}

        {user.role === "MODERATOR" && (
          <Link to="/moderation" style={styles.link}>Moderación</Link>
        )}
      </div>

      <button onClick={logout} style={styles.btn}>
        Logout
      </button>
    </nav>
  )
}

const styles: any = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px",
    background: "#0f1511",
    borderBottom: "1px solid #1f3d2a",
  },
  left: {
    display: "flex",
    gap: "15px",
  },
  link: {
    color: "#19c37d",
    textDecoration: "none",
  },
  btn: {
    background: "#19c37d",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
}