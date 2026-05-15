import exp from "express";
import { connect } from "mongoose";
import { empRoute } from "./API/empRoute.js";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = exp();

app.use(cors({ origin: [process.env.CLIENT_URL || "http://localhost:5173"] }));
app.use(exp.json());

// This makes your URL: http://localhost:4000/emp-api/employees
app.use("/emp-api", empRoute);

const connectDB = async () => {
  try {
    await connect(process.env.MONGO_URI);
    console.log("DB connected");
    const port = process.env.PORT || 4000;
    app.listen(port, () => console.log(` Server listening on port ${port}..`));
  } catch (err) {
    console.log(" err in DB connection", err.message);
  }
};

connectDB();

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: "error",
    reason: err.message,
  });
});