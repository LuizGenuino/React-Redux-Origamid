import { combineReducers, configureStore } from "@reduxjs/toolkit";
import contador from "./contador";
import modal from "./modal"
import logger from "./middlewares/loggers";


const reducer = combineReducers({ contador, modal })

const store = configureStore({
    reducer, middleware: (mid) => mid().concat(logger)
});

export default store