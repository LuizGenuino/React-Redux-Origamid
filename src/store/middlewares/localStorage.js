const localStorage = (store) => (next) => (action) => {
    console.log(store)
    const response = next(action)
    const { meta } = action
    if (meta && meta.localStorage) {
        const { key, value } = meta.localStorage
        window.localStorage.setItem(key, JSON.stringify(value))
    }
    return response
}

export default localStorage