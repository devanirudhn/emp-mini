import exp from "express";
import { connect } from "mongoose";
import { empRoute } from "./API/empRoute.js";
import cors from "cors";

const app = exp();

app.use(cors({ origin: ["http://localhost:5173"] }));
app.use(exp.json());

// This makes your URL: http://localhost:4000/emp-api/employees
app.use("/emp-api", empRoute);

const connectDB = async () => {
  try {
    await connect("mongodb://localhost:27017/empdb");
    console.log("DB connected");
    app.listen(4000, () => console.log(" Server listening on port 4000.."));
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