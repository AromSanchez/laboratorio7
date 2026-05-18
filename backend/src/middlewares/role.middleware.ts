import { Response, NextFunction } from "express"
import { AuthRequest } from "./auth.middleware.js"

export function roleMiddleware(roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "No autorizado" })
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Prohibido" })
    }

    next()
  }
}