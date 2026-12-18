/*
  Axios, which is a popular library is mainly used to send asynchronous 
  HTTP requests(GET,POST,PUT,DELETE) to REST endpoints.
   
This library is very useful to perform CRUD operations.
This popular library is used to communicate with the backend. 
Axios supports the Promise API, native to JS ES6.
Using Axios we make API requests in our application. 
Once the request is made we get the data in Return, and then we use this data in our React APPL. 

> npm install axios

*/
//This file centralizes your API URL and attaches the JWT to requests automatically.
import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:8088/producthive",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT to every API request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jwtToken");
    console.log(token);
    console.log("JWT token available:", Boolean(token));

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


export default api;