import { useForm } from "react-hook-form";
import { useState } from "react";

/**
 * FormTask component demonstrates form validation and dynamic data management.
 * Users can enter their details, and upon submission, the data is added to a live table.
 */
function FormTask() {
  // Initialize react-hook-form for efficient form handling and validation
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  // Local state to keep track of the list of submitted users
  const [userList, setUserList] = useState([]);

  /**
   * Callback function for form submission.
   * Adds the new user object to the existing list.
   */
  const onFormSubmit = (data) => {
    console.log("New submission:", data);
    setUserList([...userList, data]);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-8 mb-10">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8 border-b pb-4">
          User Registration Form
        </h1>

        {/* Registration Form */}
        <form className="space-y-6" onSubmit={handleSubmit(onFormSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Firstname Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="username" className="font-medium text-gray-700">First Name</label>
              <input
                type="text"
                id="username"
                {...register("username", {
                  required: "First name is required",
                  validate: (v) => v.trim().length !== 0 || "Whitespace is not allowed",
                  minLength: { value: 4, message: "Minimum 4 characters required" },
                  maxLength: { value: 7, message: "Maximum 7 characters allowed" }
                })}
                className={`border-2 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all ${
                  errors.username ? "border-red-500" : "border-gray-200"
                }`}
                placeholder="Enter first name"
              />
              {errors.username && (
                <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                id="email"
                {...register("email", {
                  required: "Email is required",
                  minLength: { value: 5, message: "Email is too short" }
                })}
                className={`border-2 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all ${
                  errors.email ? "border-red-500" : "border-gray-200"
                }`}
                placeholder="example@mail.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Date of Birth Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="dob" className="font-medium text-gray-700">Date of Birth</label>
              <input
                type="text"
                id="dob"
                {...register("dob", {
                  required: "Date of birth is required",
                  minLength: { value: 5, message: "Format should include day, month, and year" }
                })}
                className={`border-2 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all ${
                  errors.dob ? "border-red-500" : "border-gray-200"
                }`}
                placeholder="DD-MM-YYYY"
              />
              {errors.dob && (
                <p className="text-red-500 text-sm mt-1">{errors.dob.message}</p>
              )}
            </div>
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              Add to Table
            </button>
          </div>
        </form>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
        <h2 className="text-xl font-semibold bg-gray-50 p-4 border-b text-gray-700">
          Registered Users
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                <th className="py-3 px-6 font-bold">First Name</th>
                <th className="py-3 px-6 font-bold">Email</th>
                <th className="py-3 px-6 font-bold">Date of Birth</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm font-light">
              {userList.length > 0 ? (
                userList.map((user, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-6 font-medium text-gray-900">{user.username}</td>
                    <td className="py-3 px-6">{user.email}</td>
                    <td className="py-3 px-6">{user.dob}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="py-10 text-center text-gray-400 italic">
                    No users added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default FormTask;