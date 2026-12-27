import axios from "axios";

const apiEndpoint = axios.create(
    {
        baseURL: import.meta.env.VITE_API_URL,
        timeout:5000
    }
)


export const  getApiCall = async (pathname) => {
    try{
        const response = await apiEndpoint.get(pathname)
        return response?.data
    }
    catch(error){
        throw error.message
    }
}