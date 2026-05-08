import { Schema, model } from "mongoose";

/**
 * Mongoose schema for the Employee entity.
 * Defines the structure, data types, and validation rules for employee documents.
 */
const employeeSchema = new Schema({
    // Full name of the employee
    name: {
        type: String,
        required: [true, "Employee name is required"],
    },
    // Unique email address for the employee
    email: {
        type: String,
        required: [true, "Email address is required"],
        unique: [true, "Email address already exists"]
    },
    // Unique mobile number for the employee
    mobile: {
        type: Number,
        required: [true, "Mobile number is required"],
        unique: [true, "Mobile number already exists"]
    },
    // Job designation/role
    designation: {
        type: String,
        required: [true, "Designation is required"]
    },
    // Name of the company the employee belongs to
    companyName: {
        type: String,
        required: [true, "Company name is required"]   
    }
}, {
    // Prevent additional fields from being saved (throws error if present)
    strict: "throw",
    // Automatically manage createdAt and updatedAt fields
    timestamps: true,
    // Disable the __v version key
    versionKey: false
});

// Create and export the Employee model
export const employeeModel = model("employee", employeeSchema);