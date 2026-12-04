import { useDispatch, useSelector } from "react-redux";
import { decrementar, incrementar } from "./store/contador";
import { close, open } from "./store/modal";

function App() {
  const state = useSelector((state) => state);
  const dispatch = useDispatch();

  console.log(state);
  console.log(dispatch);
  return (
    <>
      <h1>state? {state.contador.total}</h1>
      <h1>modal? {state.modal.toString()}</h1>
      <button onClick={() => dispatch(decrementar())}>reducer</button>
      <span> </span>
      <button onClick={() => dispatch(incrementar())}>Add</button>
      <span> </span>
      <button onClick={() => dispatch(open())}>open</button>
      <span> </span>
      <button onClick={() => dispatch(close())}>close</button>
    </>
  );
}

export default App;
