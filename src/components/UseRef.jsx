import { useRef } from "react";

const UseRef = () => {
  const textInput = useRef();

  const triggerHandler = () => {
    console.log(textInput.current.value);
  };

  return (
    <div>
      <h1>form:</h1>
      <input ref={textInput} type="text" />
      <button onClick={triggerHandler}>Trigger</button>
    </div>
  );
};

export default UseRef;
