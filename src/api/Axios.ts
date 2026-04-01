import axios from "axios";

const API = axios.create({
  baseURL:  "http://localhost:8000/api",
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if(token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8000/api", 
//   withCredentials: true,
// });

// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token"); // token li ghadi tjib men login
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default API;