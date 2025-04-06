import  axios from "axios";

export const axiosMessages = axios.create({
    baseURL: 'http://localhost:8000'
})

