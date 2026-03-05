import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/users`);
    console.log("mongoDB connected sucessfully");
  } catch (error) {
    console.log(error.message);
  }
};

export default connectDB;
