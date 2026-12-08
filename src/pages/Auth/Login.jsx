// import React, { useContext, useEffect, useState } from "react";
import Input from "../../components/Forms/Input";
import Button from "../../components/Forms/Button";
import useForm from "../../hooks/useForm";
// import { TOKEN_POST, USER_GET } from "../../../api";
// import { UserContext } from "../../contexts/UserContext";
import Error from "../../helpers/Error";
import { Link } from "react-router-dom";
import styles from "./Login.module.css";
import stylesBtn from "../../components/Forms/Button.module.css";
import Head from "../../helpers/Head";
import { useDispatch, useSelector } from "react-redux";
import { userLogin } from "../../store/user";

const Login = () => {
  //   const context = useContext(UserContext);
  const username = useForm("text");
  const password = useForm("pass");

  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state);
  const loading = token.loading || user.loading;
  const error = token.error || user.error;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.validate() || !password.validate()) {
      return;
    }

    //  context.userLogin(username.value, password.value)
    dispatch(userLogin({ username: username.value, password: password.value }));
  };

  return (
    <section className="animeLeft">
      <Head title="Login" description="" />
      <h1 className="title">Login</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <Input label="Usuário" type="text" name="username" {...username} />
        <Input label="Senha" type="password" name="password" {...password} />
        <Button disabled={loading}>
          {loading ? "Carregando..." : "Entrar"}
        </Button>
        {error && <Error error={error} />}
      </form>
      <Link className={styles.esqueci} to="/login/esqueci">
        Esqueci minha senha
      </Link>
      <div className={styles.cadastro}>
        <h2 className={styles.subtitle}>Cadastre-se</h2>
        <p>Ainda não possui conta? Cadastre-se no site.</p>
        <Link className={stylesBtn.button} to="/login/registrar">
          Cadastre-se
        </Link>
      </div>
    </section>
  );
};

export default Login;
