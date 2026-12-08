import createAsyncSlice from "./helper/createAsyncSlice";

const slice = createAsyncSlice({
    name: 'photosCache',
    fetchConfig: () => ({
        url: 'https://dogsapi.origamid.dev/json/api/photo/?_page=1&_total=12&_user=0',
        options: {
            method: 'GET',
            cache: 'no-store'
        }
    }),

    asyncAction: (payload) => async (dispatch) => {
        try {
            // dispatch(this.fetchStarted())
            const { url, options } = this.fetchConfig(payload)
            const response = await fetch(url, options)
            const data = await response.json()
            dispatch(slice.actions.updateTime(Date.now()))
            return dispatch(this.fetchSuccess(data))
        } catch (error) {
            return dispatch(this.fetchError(error.message))
        }
    }
})

export const fetchPhotos = slice.asyncAction

// não modifica o estado do redux, apenas filtra na selecao dos dados
export const fetOverFiveKg = (state) => state?.
    photosCache.data?.filter(({ peso }) => peso >= 5)
    .map(dog => ({ ...dog, peso: dog.peso + ' kg' }))

export default slice.reducer