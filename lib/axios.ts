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
    console.log(config,"test configuration");
    // Retrieve the token from wherever it's stored (e.g., localStorage, cookies, etc.)
    // const token = localStorage.getItem('authToken'); // Replace with your token retrieval logic
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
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