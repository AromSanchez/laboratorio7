import app from "./app.js"
import { sequelize } from "./config/db.js"

const PORT = process.env.PORT || 3000

async function start() {
  try {
    await sequelize.authenticate()
    console.log("DB conectada")

    await sequelize.sync()

    app.listen(PORT, () => {
      console.log(`Servidor en puerto ${PORT}`)
    })
  } catch (err) {
    console.error(err)
  }
}

start()