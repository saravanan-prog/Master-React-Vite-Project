import { createSlice } from "@reduxjs/toolkit";
import { productListThunk } from "./dashboard.thunk";
import { customerListThunk } from "./dashboard.thunk";

const DashboardSlice = createSlice(
    {
        name: "Dashboard",
        initialState: {

            loading: true,
            error: null,
            products: [],
            customers:[]
        },
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(productListThunk.pending, (state, action) => {
                    state.loading = true,
                    state.error = null,
                    state.products = []
                })
                .addCase(productListThunk.fulfilled,(state,action)=>{
                    state.loading = false,
                    state.error = null,
                    state.products = action.payload
                })
                 .addCase(productListThunk.rejected,(state,action)=>{
                  
                    state.loading = false,
                    state.error = action.error.message,
                    state.products = []
                })
                /* customer Thunk */
                .addCase(customerListThunk.pending, (state, action) => {
                    state.loading = true,
                    state.error = null,
                    state.customers = []
                })
                .addCase(customerListThunk.fulfilled,(state,action)=>{
                    state.loading = false,
                    state.error = null,
                    state.customers = action.payload
                })
                 .addCase(customerListThunk.rejected,(state,action)=>{
                  
                    state.loading = false,
                    state.error = action.error.message,
                    state.customers = []
                })
        }

    }

)

export default DashboardSlice.reducer