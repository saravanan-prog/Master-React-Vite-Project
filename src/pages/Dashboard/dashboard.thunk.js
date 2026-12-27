
import { createAsyncThunk } from "@reduxjs/toolkit"
import { getApiCall } from "../../services/axios.api.service"

export const productListThunk = createAsyncThunk(
    "api/productlist",
    async () =>{
        const products = await getApiCall('products')
        return products
    }
)


export const customerListThunk = createAsyncThunk(
    "api/users",
    async () =>{
        const customers = await getApiCall('users')
        return customers
    }
)