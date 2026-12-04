import { useDispatch, useSelector, connect } from "react-redux";

function App(props) {

    console.log(props)

  const state = useSelector((state) => state);
  console.log(state);
  const dispatch = useDispatch();
  return (
    <>
      <h1>state? {state}</h1>
      <button onClick={() => dispatch({ type: "INCREMENTAR" })}>Add</button>
      <p>-----------------</p>
      <h1>Contador: {props.contador}</h1>
      <button onClick={() => props.decrementar()}>Add</button>

    </>
  );
}

const mapStateToProps = (state) => {
    return {contador: state, idade: 12}
}

const mapDispatchToProps = {
    incrementar: () => ({ type: "INCREMENTAR" }),
    decrementar: () => ({ type: "DECREMENTAR" })
}

export default connect(mapStateToProps, mapDispatchToProps)(App)
