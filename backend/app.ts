import express from 'express'

// Import middlewares
import morgan from 'morgan'

// Import routes

// Import openapi docs

// Setup express app
const app = express()

// User middlewares
app.use(express.json()) // Parse JSON request bodies
app.use(morgan('dev')) // Log HTTP requests to the console

// Setup routes
app.get('/', (_, res) => {
  res.send('Welcome to the Scrabble Backend API')
})


export default app // Export the app for use in other modules