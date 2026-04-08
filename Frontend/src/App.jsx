// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Dashboard from "./pages/Dashboard";
// import AddUser from "./pages/AddUser";
// import EditUser from "./pages/EditUser";


// function App() {
//   return (
//     <BrowserRouter>

//       <Routes>

//         <Route path="/" element={<Dashboard />} />

//         <Route path="/add" element={<AddUser />} />

//         <Route path="/edit/:id" element={<EditUser />} />

//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";

// 🔥 Toast imports
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<AddUser />} />
        <Route path="/edit/:id" element={<EditUser />} />
      </Routes>

      {/* 🔥 Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

    </BrowserRouter>
  );
}

export default App;