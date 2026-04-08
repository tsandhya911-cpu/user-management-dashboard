import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/api";
import UserTable from "../components/UserTable";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { toast } from "react-toastify";

const Dashboard = () => {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div className="text-sm">
          <p className="mb-2">Delete this user?</p>

          <div className="flex gap-2 justify-end">
            <button
              onClick={async () => {
                await deleteUser(id);
                toast.success("User Deleted 🗑️");
                fetchUsers();
                closeToast();
              }}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Yes
            </button>

            <button
              onClick={closeToast}
              className="bg-gray-300 px-3 py-1 rounded"
            >
              No
            </button>
          </div>
        </div>
      ),
      { autoClose: false, closeOnClick: false }
    );
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSort = () => {
    const sortedUsers = [...users].sort((a, b) =>
      sortAsc ? a.age - b.age : b.age - a.age
    );
    setUsers(sortedUsers);
    setSortAsc(!sortAsc);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();

    const tableColumn = ["Name", "Email", "Age"];
    const tableRows = [];

    users.forEach(user => {
      tableRows.push([user.name, user.email, user.age]);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows
    });

    doc.save("users.pdf");
    toast.success("PDF Downloaded 📄");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* 🔥 STATS BAR */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

          <div className="bg-white shadow-md p-5 rounded-xl border text-center">
            <h5 className="text-gray-500 text-sm">Total Users</h5>
            <h2 className="text-2xl font-bold text-gray-800">
              {users.length}
            </h2>
          </div>

          <div className="bg-white shadow-md p-5 rounded-xl border text-center">
            <h5 className="text-gray-500 text-sm">Average Age</h5>
            <h2 className="text-2xl font-bold text-gray-800">
              {
                users.length > 0
                  ? Math.round(
                    users.reduce((total, user) => total + Number(user.age), 0) /
                    users.length
                  )
                  : 0
              }
            </h2>
          </div>

        </div>

        {/* 🔥 SEARCH + BUTTONS */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

          {/* Search */}
          <input
            type="text"
            placeholder="Search user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-4 py-2 rounded-lg shadow-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-gray-400"
          />

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-2">

            <button
              onClick={downloadPDF}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow hover:bg-gray-700 transition"
            >
              Export PDF
            </button>

            <button
              onClick={() => {
                toast.info("Redirecting to Add User ➕");
                setTimeout(() => navigate("/add"), 500);
              }}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow hover:bg-gray-700 transition"
            >
              Add User
            </button>

          </div>

        </div>

        {/* Table */}
        <UserTable
          users={filteredUsers}
          handleDelete={handleDelete}
          handleSort={handleSort}
        />

      </div>

    </div>
  );
};

export default Dashboard;