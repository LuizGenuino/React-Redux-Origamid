import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import ForgotPass from "./ForgotPass";
import ResetPass from "./ResetPass";
import styles from "./Auth.module.css";
import NotFound from "../NotFound";
import { useSelector } from "react-redux";
import Loading from "../../helpers/Loading";

const Auth = () => {
  // const context = useContext(UserContext)
  const { data, loading } = useSelector((state) => state.user);

  // if (context && context.login) {
  //     return <Navigate to="/conta" />
  // }

  if(loading) return <Loading />
  if (data) {
    return <Navigate to="/conta" />;
  }

  return (
    <section className={styles.auth}>
      <div className={styles.forms}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="registrar" element={<Register />} />
          <Route path="esqueci" element={<ForgotPass />} />
          <Route path="resetar" element={<ResetPass />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </section>
  );
};

export default Auth;
