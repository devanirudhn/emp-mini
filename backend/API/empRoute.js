import exp from "express";
// Path matches your screenshot: models folder and the .js.js extension
import { EmpModel } from "../models/EmpModel.js"; 

export const empRoute = exp.Router();

// Create emp
empRoute.post("/employees", async (req, res) => {
  try {
    const newEmp = req.body;
    const empDoc = new EmpModel(newEmp);
    await empDoc.save();
    res.status(201).json({ message: "Emp created" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Read all emps
empRoute.get("/employees", async (req, res) => {
  try {
    let empList = await EmpModel.find(); 
    res.status(200).json({ message: "list of emps", payload: empList });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update emp by id
empRoute.put("/employees/:id", async (req, res) => {
  try {
    const modifiedEmp = req.body;
    let updatedEmp = await EmpModel.findByIdAndUpdate(
      req.params.id,
      { $set: { ...modifiedEmp } },
      { new: true } 
    );
    if (!updatedEmp) return res.status(404).json({ message: "emp not found" });
    res.status(200).json({ message: "employee updated", payload: updatedEmp });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete emp by id
empRoute.delete("/employees/:id", async (req, res) => {
  try {
    // Fixed: Changed employeeModel to EmpModel to match your import
    let deletedEmp = await EmpModel.findByIdAndDelete(req.params.id);
    if (!deletedEmp) return res.status(404).json({ message: "emp not found" });
    res.status(200).json({ message: "employee deleted", payload: deletedEmp });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});