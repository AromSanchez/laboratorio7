import { Request, Response } from "express"
import * as authService from "../services/auth.service.js"

export async function register(req: Request, res: Response) {
  try {
    const user = await authService.register(
      req.body.name,
      req.body.email,
      req.body.password
    )

    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    })
  } catch (error: any) {
    console.error("Register error:", error)
    res.status(400).json({ message: error.message })
  }
}

export async function login(req: Request, res: Response) {
  console.log("🔥 LOGIN HIT")
  console.log("BODY:", req.body)

  try {
    const result = await authService.login(
      req.body.email,
      req.body.password
    )

    return res.json(result)
  } catch (error: any) {
    console.error("Login error:", error)
    return res.status(400).json({ message: error.message })
  }
}