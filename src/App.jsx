import { useDispatch, useSelector } from "react-redux";
import { decrementar, incrementar, somar } from "./store/contador";
import { close, open } from "./store/modal";
import { useEffect, useState } from "react";
import { autoLogin, loginAsync } from "./store/login";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const state = useSelector((state) => state);
  const dispatch = useDispatch();

  function onSubmit(e) {
    e.preventDefault();
    // dispatch(login({ username, password }));
    dispatch(loginAsync({ username, password }));
  }

  useEffect(() => {
    dispatch(autoLogin())
  }, [dispatch])

  console.log(state);
  return (
    <>
      <h1>state? {state.contador.total}</h1>
      <h1>modal? {state.modal.toString()}</h1>
      <button onClick={() => dispatch(decrementar())}>reducer</button>
      <span> </span>
      <button onClick={() => dispatch(incrementar())}>Add</button>
      <span> </span>
      <button onClick={() => dispatch(somar(5))}>Somar</button>
      <br></br><br></br>
      <button onClick={() => dispatch(open())}>open</button>
      <span> </span>
      <button onClick={() => dispatch(close())}>close</button>

      <br />
      <br />
      <br />
    {state?.login?.user?.data?.id && <p>Usuario Logado: {state.login.user.data.email}</p>}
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
      <p>{state.login.data?.message}</p>
      {JSON.stringify(state.login)}
    </>
  );
}

export default App;
