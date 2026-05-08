import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Component for creating a new employee record.
 * Handles form submission and communicates with the backend API.
 */
function CreateEmp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  /**
   * Handles form submission.
   * Sends a POST request to the backend with the new employee details.
   */
  const onFormSubmit = async (newEmpObj) => {
    try {
      setLoading(true);
      setError(""); // Clear previous errors

      const response = await fetch("http://localhost:4000/employee-api/employee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEmpObj),
      });

      if (response.status === 201) {
        // Success: redirect to the employee list
        navigate("/list");
      } else {
        const errorData = await response.json();
        console.error("API Error Response:", errorData);
        throw new Error(errorData.message || "Failed to create employee");
      }
    } catch (err) {
      console.error("Catch Error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Render loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-4xl text-gray-500 animate-pulse">Processing...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-gray-700 mb-10">Create New Employee</h1>
      
      {/* Error message display */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 text-center">
          {error}
        </div>
      )}

      {/* Employee Creation Form */}
      <form className="space-y-4" onSubmit={handleSubmit(onFormSubmit)}>
        <input
          type="text"
          placeholder="Full Name"
          {...register("name", { required: true })}
          className="border-2 p-3 w-full rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
        />
        
        <input
          type="email"
          placeholder="Email Address"
          {...register("email", { required: true })}
          className="border-2 p-3 w-full rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <input
          type="number"
          placeholder="Mobile Number"
          {...register("mobile", { required: true })}
          className="border-2 p-3 w-full rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <input
          type="text"
          placeholder="Designation"
          {...register("designation", { required: true })}
          className="border-2 p-3 w-full rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <input
          type="text"
          placeholder="Company Name"
          {...register("companyName", { required: true })}
          className="border-2 p-3 w-full rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <button 
          type="submit" 
          className="w-full text-xl font-semibold bg-gray-700 hover:bg-gray-800 text-white py-3 rounded-xl transition-colors shadow-md"
        >
          Add Employee
        </button>
      </form>
    </div>
  );
}

export default CreateEmp;