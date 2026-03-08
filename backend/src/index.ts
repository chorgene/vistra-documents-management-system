import express from 'express'
import cors from 'cors'
import itemsRouter from './routes/items.js'

const app = express()
const PORT = process.env.PORT ?? 4000

app.use(cors({ origin: 'http://localhost:3000' }))
app.use(express.json())

app.use('/items', itemsRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
