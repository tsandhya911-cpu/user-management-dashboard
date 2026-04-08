// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api/users"
// });

// export const getUsers = () => API.get("/");
// export const createUser = (data) => API.post("/", data);
// export const updateUser = (id, data) => API.put(`/${id}`, data);
// export const deleteUser = (id) => API.delete(`/${id}`);

// export default API;


import axios from "axios";



const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/users`
});

export const getUsers = () => API.get("/");
export const createUser = (data) => API.post("/", data);
export const updateUser = (id, data) => API.put(`/${id}`, data);
export const deleteUser = (id) => API.delete(`/${id}`);

export default API;