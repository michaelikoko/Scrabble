import app from './app.js'
import { PORT } from './utils/config.js'
import { connectToDatabase } from './utils/db.js'

// Start the server
async function start() {
    try {
        await connectToDatabase()
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    } catch (error) {
        console.error(`Failed to start the server: ${error instanceof Error ? error.message : error}`)
    }
}

start()