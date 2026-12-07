import { combineReducers, configureStore } from "@reduxjs/toolkit";
import contador from "./contador";
import modal from "./modal"
import login from "./login"
import photos from "./photos"
import logger from "./middlewares/loggers";
import localStorage from "./middlewares/localStorage";


const reducer = combineReducers({ contador, modal, login, photos })

const store = configureStore({
    reducer, middleware: (mid) => mid().concat(logger, localStorage)
});

export default store