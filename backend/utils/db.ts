import { MONGODB_URI_DEV } from './config'
import mongoose from 'mongoose'

export async function connectToDatabase() {
	try {
		if (!MONGODB_URI_DEV) {
			throw new Error('MONGODB_URI_DEV is not defined in environment variables')
		}
		await mongoose.connect(MONGODB_URI_DEV)
		console.log('Connected to MongoDB database')
	} catch (error) {
		throw new Error(`Failed to connect to MongoDB --> ${error instanceof Error ? error.message : error}`)
	}
}