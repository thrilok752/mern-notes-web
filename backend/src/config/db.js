import mongoose from 'mongoose'
export const connection_db = async () => {
    try {
        await mongoose.connect(process.env.mongo_url);
        console.log('connected to db successfully')
    } catch (error) {
        console.error("connection is not occured",error)
        process.exit(1)
    }
    
}

