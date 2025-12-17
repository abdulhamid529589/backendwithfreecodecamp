import app from "./scr/app.js";
import { configDotenv } from "dotenv";
configDotenv({ path: "./.env" });
import connectDB from "./scr/config/db.js";

const startServer = async () => {
  try {
    await connectDB();
    app.on("error", (error) => {
      console.log("Error", error);
      throw error;
    });
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port : ${process.env.PORT}`);
    });
  } catch (error) {
    console.log("MongoDB connection error");
  }
};

startServer();
