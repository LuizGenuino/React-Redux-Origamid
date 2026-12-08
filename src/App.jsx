import { useEffect, useState } from "react";
import { autoLogin } from "./store/login";
import { useDispatch } from "react-redux";
import { Header } from "./components/Header";
import Content from "./components/Content";
import "./App.css";
import { adicionarDatas } from "./store/date";
import PhotosCache from "./components/PhotosCache";

function App() {
  const [partida, setPartida] = useState("");
  const [retorno, setRetorno] = useState("");
  const [toggle, setToggle] = useState(true);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(autoLogin());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(adicionarDatas({ partida, retorno }));
  };

  return (
    <div className="container">
      <Header />
      <Content />
      <br />
      <br />
      <h1>Redux in Forms</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="partida">Partida</label>
        <input
          type="date"
          id="partida"
          value={partida}
          onChange={({ target }) => setPartida(target.value)}
        />
        <br />
        <br />
        <label htmlFor="retorno">Retorno</label>
        <input
          type="date"
          id="retorno"
          value={retorno}
          onChange={({ target }) => setRetorno(target.value)}
        />
        <button>Enviar</button>
      </form>
      <br />
      <br />
      <h1>Redux in Manual Cache</h1>
      <button onClick={() => setToggle(!toggle)}>Toggle</button>
      {toggle && <PhotosCache />}
    </div>
  );
}

export default App;
