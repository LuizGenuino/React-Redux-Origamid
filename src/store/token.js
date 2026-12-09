import { TOKEN_POST } from "../../api";
import createAsyncSlice from "./helpers/createAsyncSlice";

const slice = createAsyncSlice({
    name: 'token',
    initialState: {
        data: {
            token: window.localStorage.getItem('dog@token') || null,
            loading: false,
            error: null
        },
    },
    fetchConfig: (user) => TOKEN_POST(user)
})

// renomeia a função resetState para resetTokenState
export const {resetState: resetTokenState} = slice.actions
export const fetchToken = slice.asyncAction

export default slice.reducer