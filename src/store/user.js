import { TOKEN_POST, USER_GET } from "../../api";
import createAsyncSlice from "./helpers/createAsyncSlice";
import { fetchToken, resetTokenState } from "./token";

const slice = createAsyncSlice({
    name: 'user',
    fetchConfig: (token) => USER_GET(token)
})

// renomeia a função resetState para resetUserState
export const {resetState: resetUserState} = slice.actions

export const fetchUser = slice.asyncAction


export const userLogin = (user) => async (dispatch) => {
    const { payload } = await dispatch(fetchToken(user))
    if (!payload.token) throw new Error('Erro no Login')
    window.localStorage.setItem('token', payload.token)
    await dispatch(fetchUser(payload.token))
}

export const userLogout = () => async (dispatch) => {
    dispatch(resetUserState())
    dispatch(resetTokenState())
    window.localStorage.removeItem('token')
}

export default slice.reducer