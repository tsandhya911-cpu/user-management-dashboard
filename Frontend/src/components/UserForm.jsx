
import { useState } from "react";
import { toast } from "react-toastify";

const UserForm = ({ onSubmit, initialData = {}, buttonText }) => {

  const [form, setForm] = useState({
    name: initialData.name || "",
    email: initialData.email || "",
    age: initialData.age || ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await onSubmit(form);
      toast.success("Success 🎉");
    } catch (error) {
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 sm:px-6 lg:px-8 py-8">

      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 shadow-xl p-6 sm:p-8 w-full max-w-sm sm:max-w-md space-y-5 sm:space-y-6 rounded-2xl"
      >

        <h2 className="text-xl sm:text-2xl font-bold text-center text-white">
          User Form
        </h2>

        {/* Name */}
        <div>
          <label className="text-gray-400 text-xs sm:text-sm">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            placeholder="Enter Name"
            onChange={handleChange}
            className="mt-1 bg-gray-900 border border-gray-700 text-white px-3 py-2.5 sm:py-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm sm:text-base"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-gray-400 text-xs sm:text-sm">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="Enter Email"
            onChange={handleChange}
            className="mt-1 bg-gray-900 border border-gray-700 text-white px-3 py-2.5 sm:py-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm sm:text-base"
            required
          />
        </div>

        {/* Age */}
        <div>
          <label className="text-gray-400 text-xs sm:text-sm">Age</label>
          <input
            type="number"
            name="age"
            value={form.age}
            placeholder="Enter Age"
            onChange={handleChange}
            className="mt-1 bg-gray-900 border border-gray-700 text-white px-3 py-2.5 sm:py-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm sm:text-base"
            required
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition duration-300 ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-black hover:bg-gray-700 text-white"
          }`}
        >
          {loading ? "Saving..." : buttonText}
        </button>

      </form>

    </div>
  );
};

export default UserForm;