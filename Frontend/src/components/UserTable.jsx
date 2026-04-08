
import { Link } from "react-router-dom";

const UserTable = ({ users, handleDelete, handleSort }) => {
  return (
    <div className="bg-white shadow-md rounded-xl mt-6 border border-gray-200 overflow-hidden">

      {/* 🔥 Scroll Wrapper */}
      <div className="w-full overflow-x-auto">

        <table className="min-w-[600px] w-full text-sm">

          {/* Header */}
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="p-3 sm:p-4 text-left">Name</th>
              <th className="p-3 sm:p-4 text-left">Email</th>

              <th
                className="p-3 sm:p-4 text-left cursor-pointer hover:text-black transition"
                onClick={handleSort}
              >
                Age ⬍
              </th>

              <th className="p-3 sm:p-4 text-center">Actions</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>

            {users.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No Users Found 😢
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user._id}
                  className="border-t hover:bg-gray-50 transition duration-200"
                >
                  <td className="p-3 sm:p-4 font-medium text-gray-800 whitespace-nowrap">
                    {user.name}
                  </td>

                  <td className="p-3 sm:p-4 text-gray-600 whitespace-nowrap">
                    {user.email}
                  </td>

                  <td className="p-3 sm:p-4 text-gray-700 whitespace-nowrap">
                    {user.age}
                  </td>

                  {/* Actions */}
                  <td className="p-3 sm:p-4">

                    <div className="flex flex-col sm:flex-row justify-center gap-2">

                      <Link
                        to={`/edit/${user._id}`}
                        className="px-3 py-1 rounded-md bg-yellow-400 hover:bg-yellow-500 text-white text-xs font-semibold shadow-sm transition text-center"
                      >
                        ✏ Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(user._id)}
                        className="px-3 py-1 rounded-md bg-red-500 hover:bg-red-600 text-white text-xs font-semibold shadow-sm transition active:scale-95"
                      >
                        🗑 Delete
                      </button>

                    </div>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default UserTable;