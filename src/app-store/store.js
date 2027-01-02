import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../pages/counter/counter.slice'

const store = configureStore(
    {
        reducer:{
            counter : counterReducer,
        }
    }
)

export default store