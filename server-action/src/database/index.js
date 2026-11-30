import mongoose from "mongoose";


const connectToDb = async ()=> {
    const connectionUrl = process.env.MONGO_URI

    if(!connectionUrl) {
        throw new Error("MONG_URI is not defined in .env local file")
    }
    // 1 = connected, 2= connecting

    //if(mongoose.connection.readyState>=1) return;


    try{
        await mongoose.connect(connectionUrl);
        console.log("Database connected successfully")
        
    }catch(err){
        console.log("Database failed to connect");
        throw new err
    }
}

export default connectToDb;