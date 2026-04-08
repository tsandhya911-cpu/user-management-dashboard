
import { useState } from "react";
import { createUser } from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

const AddUser = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        age: ""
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

            await createUser(form);

            toast.success("User Added Successfully 🎉");

            navigate("/");
        } catch (error) {
            toast.error("Failed to add user ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <div className="flex justify-center items-center py-8 sm:py-12 px-4 sm:px-6">

                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-6 sm:p-8 shadow-lg rounded-xl w-full max-w-sm sm:max-w-md space-y-5 sm:space-y-6 border border-gray-200"
                >

                    <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-800">
                        Add User
                    </h2>

                    {/* Name */}
                    <div>
                        <label className="text-gray-600 text-xs sm:text-sm">Name</label>
                        <input
                            name="name"
                            placeholder="Enter Name"
                            onChange={handleChange}
                            className="mt-1 border border-gray-300 px-3 py-2.5 sm:py-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm sm:text-base"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-gray-600 text-xs sm:text-sm">Email</label>
                        <input
                            name="email"
                            placeholder="Enter Email"
                            onChange={handleChange}
                            className="mt-1 border border-gray-300 px-3 py-2.5 sm:py-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm sm:text-base"
                            required
                        />
                    </div>

                    {/* Age */}
                    <div>
                        <label className="text-gray-600 text-xs sm:text-sm">Age</label>
                        <input
                            name="age"
                            placeholder="Enter Age"
                            onChange={handleChange}
                            className="mt-1 border border-gray-300 px-3 py-2.5 sm:py-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm sm:text-base"
                            required
                        />
                    </div>

                    {/* Save Button */}
                    <button
                        disabled={loading}
                        className={`w-full py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition duration-200 ${
                            loading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-gray-800 text-white hover:bg-gray-700 hover:shadow-md active:scale-95"
                        }`}
                    >
                        {loading ? "Saving..." : "Save User"}
                    </button>

                    {/* Back Button */}
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="w-full border border-gray-300 text-gray-700 py-2.5 sm:py-3 rounded-lg 
                        hover:bg-gray-100 hover:shadow-sm active:scale-95 transition duration-200 
                        flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                        ⬅ Back
                    </button>

                </form>

            </div>

        </div>
    );
};

export default AddUser;