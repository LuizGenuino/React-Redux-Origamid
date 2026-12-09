import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import Footer from "./components/Footer"
import Header from "./components/Header"
import Home from "./pages/Home"
import Login from "./pages/Auth/Auth"
// import { UserStorage } from "./contexts/UserContext"
import User from "./pages/User/User"
import ProtectedRouter from "./helpers/ProtectedRouter"
import Photo from "./pages/Photo"
import UserProfile from "./pages/UserProfile"
import NotFound from "./pages/NotFound"
import { useDispatch } from "react-redux"
import { useEffect } from "react"
import { autoLogin } from "./store/user"

const App = () => {

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(autoLogin())
    }, [dispatch])

    return (
        <div className="app">
            <BrowserRouter>
                {/* <UserStorage> */}
                    <Header />
                    <main className="appBody">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="login/*" element={<Login />} />
                        <Route path="conta/*" element={<ProtectedRouter><User /></ProtectedRouter>} />
                        <Route path="foto/:id" element={<Photo />} />
                        <Route path="perfil/:user" element={<UserProfile />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                    </main>
                    <Footer />
                {/* </UserStorage> */}
            </BrowserRouter>
        </div>
    )
}

export default App
