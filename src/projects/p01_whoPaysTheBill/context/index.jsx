import { createContext, useState } from "react";

const MyContext = createContext();

const MyProvider = (props) => {
  const [stage, setStage] = useState(1);
  const [players, setPlayer] = useState([]);
  const [result, setResult] = useState("");

  const addPlayerHandler = (name) => {
    setPlayer((prevState) => [...prevState, name]);
  };

  return (
    <>
      <MyContext.Provider
        value={{
          // state
          stage: stage,
          players: players,
          result: result,
          // methods
          addPlayer: addPlayerHandler,
        }}
      >
        {props.children}
      </MyContext.Provider>
    </>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export { MyContext, MyProvider };
