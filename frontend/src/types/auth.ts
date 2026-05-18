export interface User {
  id: number
  email: string
  role: "USER" | "ADMIN" | "MODERATOR"
  name?: string
}