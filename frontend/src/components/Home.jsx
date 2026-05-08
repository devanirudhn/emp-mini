import { useContext } from "react";
import { counterContextObj } from "../context/contextProvider";

function Home() {
  const { counter, increment, decrement } = useContext(counterContextObj);

  return (
    <div>
      <h1>Counter: {counter}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}

export default Home;