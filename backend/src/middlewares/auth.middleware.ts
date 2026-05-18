import { Request, Response, NextFunction } from "express"
import { verifyToken } from "../utils/jwt.js"

export interface AuthRequest extends Request {
  user?: any
}

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const header = req.headers.authorization

  if (!header) {
    return res.status(401).json({ message: "Token requerido" })
  }

  const token = header.split(" ")[1]

  try {
    const decoded = verifyToken(token)
    req.user = decoded
    next()
  } catch {
    return res.status(401).json({ message: "Token inválido" })
  }
}