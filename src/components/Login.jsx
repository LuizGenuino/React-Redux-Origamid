import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginAsync } from "../store/login";

const Login = () => {
      const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  function onSubmit(e) {
    e.preventDefault();
    dispatch(loginAsync({ username, password }));
  }
  return (
    <form onSubmit={onSubmit}>
      <label style={{ display: "block" }} htmlFor="username">
        Usuario
      </label>
      <input
        type="text"
        id="username"
        value={username}
        onChange={({ target }) => setUsername(target.value)}
      />
      <br />
      <br />
      <label style={{ display: "block" }} htmlFor="password">
        senha
      </label>
      <input
        type="password"
        id="password"
        value={password}
        onChange={({ target }) => setPassword(target.value)}
      />
      <br />
      <br />
      <button>Enviar</button>
    </form>
  );
};

export default Login;
