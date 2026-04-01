import express from 'express'
import helmet from 'helmet'
import 'dotenv/config'


//import routes
import packageRouter from './routes/package.routes.js'
import { responseInterceptor } from './core/response.interceptors.js'

const APIPREFIX = /api/v1

const app = express()

// middlewares
app.use(express.json())
app.use(helmet())

// custom middlewares
app.use(responseInterceptor)

// routes
app.get(`${APIPREFIX}/`, (req, res) => {
    res.send('Welcome to GhumNepal API')
})

app.use(`${APIPREFIX}/packages`, packageRouter)


// start server
const server = app.listen(process.env.PORT || 8000, () => {
    console.log(`server listening on PORT: ${process.env.PORT}`)
})
