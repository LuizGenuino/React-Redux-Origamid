import { useDispatch, useSelector } from "react-redux";
import { decrementar, incrementar } from "./store/contador";

function App() {
  const state = useSelector((state) => state);
  const dispatch = useDispatch();
  console.log(state);
  return (
    <>
      <h1>state? {state}</h1>
      <button onClick={() => dispatch(incrementar())}>Add</button>
      <button onClick={() => dispatch(decrementar())}>reducer</button>
    </>
  );
}

export default App;
