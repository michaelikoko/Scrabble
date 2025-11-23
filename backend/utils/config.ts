import dotenv from 'dotenv'
dotenv.config()

const isProduction: boolean = process.env['NODE_ENV'] === 'production'

export const PORT: number = parseInt(process.env['PORT'] || '3000', 10)
export const MONGODB_URI_DEV: string | undefined = isProduction ? process.env['MONGODB_URI_PROD'] : process.env['MONGODB_URI_DEV']