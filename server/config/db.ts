import mongoose from "mongoose";
import dns from "dns";

//use this line of code if MongoDb sever is not connected

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
  mongoose.connection.on("connected", () => console.log("MongoDB connected"));

  await mongoose.connect(process.env.MONGODB_URI!);
};

export default connectDB;
