import mongoose from "mongoose";


const connectMongoDB = async () => {
    try {
        
        await mongoose.connect('con_url');
    
        console.log('Mongodb connected successfully');
        
    } catch (error) {
        console.log('mongodb connection failed');
        console.log(error);
        
    }
}

export default connectMongoDB;