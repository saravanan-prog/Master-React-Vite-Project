import axios from "axios";

const apiEndpoint = axios.create(
    {
        baseURL: import.meta.env.VITE_BASE_ENOINT_URL,
        timeout : 5000
    }
)


export const axiosGetApicall = async (pathname,signal) => {

    const resposne = await apiEndpoint.get(pathname,{signal})
    return await resposne?.data
}

export const axiosPostApicall = async (pathname,payload,signal) => {

    const resposne = await apiEndpoint.post(pathname,payload,{signal})
    return await resposne?.data
}

