import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}`,
    );
    console.log(`\n Connected to MongoDB database !!!
            ${connectionInstance.connection.host}`);
  } catch (error) {
    console.log("Connnection to MongoDB failed", error);
    process.exit(1);
  }
};

export default connectDB;
