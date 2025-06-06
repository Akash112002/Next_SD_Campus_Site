import axios from 'axios';

console.log(process.env.NEXT_PUBLIC_API_BASE,"tesst env read var");
// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL, // Set your API base URL from environment variables
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the authentication token
axiosInstance.interceptors.request.use(
  (config) => {
    // if (typeof window !== 'undefined') {
      // const token = localStorage.getItem('authToken');
      const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdHVkZW50SWQiOiI2MDgxMDhjMC0xZjcxLTExZjAtYTc4Ni04OTY0NzI2ZjdhNTIiLCJpYXQiOjE3NDkyMTM4NDUsImV4cCI6MTc4MDc0OTg0NX0.AcDyXgSnMoQxJPBMPL8G9-7iqAe7PLLlVwrDLpfqSpI";
      console.log("server token",token)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    // }
    return config;
  },
  (error) => {
    console.log(error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Handle unauthorized access (e.g., redirect to login page)
      console.error('Unauthorized access. Redirecting to login...');
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;