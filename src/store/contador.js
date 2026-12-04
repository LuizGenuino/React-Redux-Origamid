import { createAction, createSlice } from "@reduxjs/toolkit";


// Forma atual
const slice = createSlice({
    name: 'contador',
    initialState: {
        total: 0
    },
    reducers: {
        incrementar(state, action) {
            console.log(action)
            state.total++
        },
        decrementar(state) {
            state.total--
        },
        somar: {
           reducer: (state, action) => state + action.payload,
           prepare: (payload) => ({payload, meta: 'local'})
        }
    }
})

export const { incrementar, decrementar, somar } = slice.actions
export default slice.reducer

// // ---> Forma antiga de Fazer
export const incrementar1 = createAction('INCREMENTAR')
export const decrementar1 = createAction('DECREMENTAR')

export function contador(state = 0, action) {
    switch (action.type) {
        case incrementar1.type:
            return state + 1;
        case decrementar1.type:
            return state - 1;
        default:
            return state;
    }
}


