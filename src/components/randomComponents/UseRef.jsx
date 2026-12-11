import { useRef } from "react";

const UseRef = () => {
  const textInput = useRef();

  const triggerHandler = () => {
    console.log(textInput.current.value);
  };

  return (
    <div>
      <h1>form:</h1>
      {/* <input ref={textInput} type="text" /> */}
      <InputComponent ref={textInput} />
      <button onClick={triggerHandler}>Trigger</button>
    </div>
  );
};

const InputComponent = ({ ref }) => {
  return <input type="text" ref={ref} />;
};

export default UseRef;
