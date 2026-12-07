import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginAsync } from "../store/login";
import styles from "./Login.module.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  function onSubmit(e) {
    e.preventDefault();
    dispatch(loginAsync({ username, password }));
  }
  return (
    <form onSubmit={onSubmit} className="anime">
      <label
        style={{ display: "block" }}
        className={styles.label}
        htmlFor="username"
      >
        Usuario
      </label>
      <input
        type="text"
        id="username"
        value={username}
        className={styles.input}
        onChange={({ target }) => setUsername(target.value)}
      />

      <label
        style={{ display: "block" }}
        htmlFor="password"
        className={styles.label}
      >
        senha
      </label>
      <input
        className={styles.input}
        type="password"
        id="password"
        value={password}
        onChange={({ target }) => setPassword(target.value)}
      />

      <button className={styles.button}>Enviar</button>
    </form>
  );
};

export default Login;
