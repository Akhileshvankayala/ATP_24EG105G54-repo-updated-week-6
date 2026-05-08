import exp from 'express';
import { connect } from 'mongoose';
import { employeeApp } from './APIs/employeeApi.js';
import { config } from 'dotenv';
import cors from 'cors';

// Load environment variables from .env file
config();

const app = exp();

/**
 * Middleware setup
 */
// Enable CORS to allow requests from the frontend
app.use(cors({
    origin: ['http://localhost:5173']
}));

// Parse incoming JSON requests
app.use(exp.json());

/**
 * Route Handlers
 */
// Employee-related API routes
app.use('/employee-api', employeeApp);

/**
 * Database Connection & Server Initialization
 */
const port = process.env.PORT || 4000;

async function connectDB() {
    try {
        // Attempt to connect to MongoDB using the URL from environment variables
        await connect(process.env.DB_URL);
        console.log("Database connected successfully");

        // Start the HTTP server only after a successful database connection
        app.listen(port, () => console.log(`Server started on port ${port}`));
    } catch (err) {
        console.error("Error in database connection:", err);
    }
}

// Initialize database connection
connectDB();

/**
 * Global Error Handling Middleware
 */
app.use((err, req, res, next) => {
    console.error("Global Error Handler:", err.message);

    // Specific handling for Mongoose validation errors
    if (err.name === "ValidationError") {
        return res.status(400).json({ message: "Validation error occurred", error: err.message });
    }

    // Specific handling for Mongoose cast errors (e.g., invalid ID format)
    if (err.name === "CastError") {
        return res.status(400).json({ message: "Invalid data format (CastError)", error: err.message });
    }
    
    // Fallback for all other internal server errors
    return res.status(500).json({ message: "An internal server error occurred", error: "server side error" });
});