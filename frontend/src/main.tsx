import ReactDOM from "react-dom/client"
import AppRouter from "./routes/AppRouter"
import { AuthProvider } from "./auth/auth.context"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <AppRouter />
  </AuthProvider>
)