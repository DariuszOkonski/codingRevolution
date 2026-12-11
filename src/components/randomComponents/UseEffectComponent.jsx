import { useEffect, useState } from "react";
import Blocks from "./Blocks";

const UseEffectComponent = () => {
  const [count, setCount] = useState(0);
  const [animal, setAnimal] = useState("dog");
  const [block, setBlock] = useState(false);

  const addOne = () => setCount(count + 1);
  const subtOne = () => setCount(count - 1);
  const reset = () => setCount(0);

  // const doSomething = () => {
  //   console.log("do something");
  // };

  useEffect(() => {
    console.log("run once");
  }, []);

  useEffect(() => {
    console.log(count);
  }, [count]);

  useEffect(() => {
    console.log(animal);
  }, [animal]);

  return (
    <div>
      <h3>Count: {count}</h3>

      <button onClick={addOne}>+1</button>
      <button onClick={subtOne}>-1</button>
      <button onClick={reset}>Set to zero</button>
      <hr />
      <h3>{animal}</h3>
      <button onClick={() => setAnimal("cat")}>Change animal</button>
      <hr />

      {block ? <Blocks /> : null}
      <button onClick={() => setBlock(!block)}>Block</button>
    </div>
  );
};

export default UseEffectComponent;
