import express from "express";
import router from "./Router/Router.js";
import connectToMongo from "./Connection/Connection.js";
import dotenv from "dotenv";
import RateLimiter from "./Middleware/RateLimiter.js";
const app = express();
dotenv.config();
app.set("trust proxy", true);
app.use(express.urlencoded({ extended: true }));
app.use(RateLimiter);
app.use(express.json());

app.use("/api/notes", router);
connectToMongo().then(() => {
  app.listen(process.env.PORT, () => {
    console.log("running on port 5001");
  });
});
