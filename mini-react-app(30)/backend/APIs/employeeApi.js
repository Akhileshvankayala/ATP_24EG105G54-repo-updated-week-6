import exp from 'express';
import { employeeModel } from '../models/employeeModel.js';

// Initialize the router for employee-related endpoints
export const employeeApp = exp.Router();

/**
 * @route   GET /employee-api/employee
 * @desc    Retrieve a list of all employees from the database
 */
employeeApp.get('/employee', async (req, res) => {
    try {
        const empList = await employeeModel.find();
        res.status(200).json({ message: "List of employees fetched successfully", payload: empList });
    } catch (error) {
        res.status(500).json({ message: "Error fetching employees", error: error.message });
    }
});

/**
 * @route   POST /employee-api/employee
 * @desc    Create a new employee record
 */
employeeApp.post('/employee', async (req, res) => {
    try {
        const empData = req.body;
        const newEmployee = new employeeModel(empData);
        const result = await newEmployee.save();
        res.status(201).json({ message: "Employee created successfully", payload: result });
    } catch (error) {
        res.status(400).json({ message: "Error creating employee", error: error.message });
    }
});

/**
 * @route   PUT /employee-api/employee/:email
 * @desc    Update an existing employee's details by their email
 */
employeeApp.put('/employee/:email', async (req, res) => {
    try {
        const { email } = req.params;
        const modifiedDetails = req.body;
        
        const result = await employeeModel.findOneAndUpdate(
            { email: email },
            { $set: { ...modifiedDetails } },
            { returnDocument: "after", runValidators: true }
        );

        if (!result) {
            return res.status(404).json({ message: "Employee not found" });
        }
        
        res.status(200).json({ message: "Employee details updated successfully", payload: result });
    } catch (error) {
        res.status(400).json({ message: "Error updating employee", error: error.message });
    }
});

/**
 * @route   DELETE /employee-api/employee/:email
 * @desc    Delete an employee record by their email
 */
employeeApp.delete('/employee/:email', async (req, res) => {
    try {
        const { email } = req.params;
        const result = await employeeModel.findOneAndDelete({ email: email });

        if (!result) {
            return res.status(404).json({ message: "Employee not found" });
        }
        
        res.status(200).json({ message: "Employee deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting employee", error: error.message });
    }
});