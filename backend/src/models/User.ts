import { DataTypes, Model } from "sequelize"
import { sequelize } from "../config/db.js"

export interface UserAttributes {
  id: number
  name: string
  email: string
  password: string
  role: string
}

export class User extends Model<UserAttributes> implements UserAttributes {
  public id!: number
  public name!: string
  public email!: string
  public password!: string
  public role!: string
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: DataTypes.STRING,
    email: {
      type: DataTypes.STRING,
      unique: true
    },
    password: DataTypes.STRING,
    role: {
      type: DataTypes.STRING,
      defaultValue: "USER"
    }
  },
  {
    sequelize,
    modelName: "User"
  }
)