import bcrypt from "bcrypt"
import { User } from "../models/User.js"
import { ROLES } from "../constants/roles.js"
import jwt from "jsonwebtoken"

export async function register(name: string, email: string, password: string) {
  const hash = await bcrypt.hash(password, 10)

  const user = await User.create({
    name,
    email,
    password: hash,
    role: ROLES.USER
  } as any)

  return user
}

import { signToken } from "../utils/jwt.js"

export async function login(email: string, password: string) {

  const user = await User.findOne({
    where: { email },
    attributes: ["id", "name", "email", "password", "role"]
  })

  if (!user) throw new Error("Usuario no existe")

  const plainUser = user.get ? user.get({ plain: true }) : user

  const valid = await bcrypt.compare(password, plainUser.password)

  if (!valid) throw new Error("Contraseña incorrecta")

  const token = jwt.sign(
    {
      id: plainUser.id,
      email: plainUser.email,
      role: plainUser.role,
    },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1d" }
  )

  return {
    token, // 🔥 OBLIGATORIO
    user: {
      id: plainUser.id,
      name: plainUser.name,
      email: plainUser.email,
      role: plainUser.role,
    },
  }
}