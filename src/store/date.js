import { createSlice } from "@reduxjs/toolkit";


const slice = createSlice({
    name: 'date',
    initialState: {
        partida: '',
        retorno: ''
    },
    reducers: {
        adicionarDatas(state, actions) {
            state.partida = actions.payload.partida
            state.retorno = actions.payload.retorno
        }
    }
})

export const { adicionarDatas } = slice.actions

export default slice.reducer