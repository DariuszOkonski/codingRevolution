import { createContext, useState } from "react";

const MyContext = createContext();

const MyProvider = (props) => {
  const [stage, setStage] = useState(1);
  const [players, setPlayers] = useState([]);
  const [result, setResult] = useState("");

  const addPlayerHandler = (name) => {
    setPlayers((prevState) => [...prevState, name]);
  };

  const removePlayerHandler = (idx) => {
    let newArray = [...players];
    newArray.splice(idx, 1);

    setPlayers(newArray);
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
          removePlayer: removePlayerHandler,
        }}
      >
        {props.children}
      </MyContext.Provider>
    </>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export { MyContext, MyProvider };
