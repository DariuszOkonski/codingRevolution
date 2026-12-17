import { createContext, useState } from "react";

const MyContext = createContext();

const MyProvider = (props) => {
  const [stage, setStage] = useState(1);
  const [players, setPlayers] = useState([]);
  const [result, setResult] = useState("");

  return (
    <>
      <MyContext.Provider
        value={{
          stage,
          players,
          result,
        }}
      >
        {props.children}
      </MyContext.Provider>
    </>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export { MyContext, MyProvider };
