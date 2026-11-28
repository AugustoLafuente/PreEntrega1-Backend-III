import express from 'express'
import { config } from './config/env.config.js'
import { connectDB } from './config/db.config.js'
import usersRouter from './routes/users.router.js'
import productsRouter from './routes/products.router.js'
import { errorHandler } from './middlewares/error.middleware.js'

const app = express()

app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a ShipNow API' })
})

app.use('/api/users', usersRouter)
app.use('/api/products', productsRouter)

app.use(errorHandler)

const startServer = async () => {
  await connectDB()
  app.listen(config.port, () => {
    console.log(`Servidor ShipNow ejecutándose en el puerto ${config.port}`)
  })
}

startServer().catch((error) => {
  console.error('No se pudo iniciar el servidor ShipNow:', error.message)
  process.exit(1)
})
