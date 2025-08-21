import mongoose from "mongoose";

const connectToMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL).then(() => {
      console.log("connected to mongo");
    });
  } catch (error) {
    console.error("Error In Mongo Connection is : ", error);
    process.exit(1);
  }
};
export default connectToMongo;
