import { createContext, useState } from "react";

const MyContext = createContext();

const MyProvider = (props) => {
  const [active, setActive] = useState(true);
  const [users, setUsers] = useState([
    { id: "1", name: "Francis" },
    { id: "2", name: "Steve" },
    { id: "3", name: "Miles" },
  ]);

  const addUser = (name) => {
    setUsers((prevState) => [...prevState, { id: crypto.randomUUID(), name }]);
  };

  return (
    <MyContext.Provider
      value={{
        users,
        addUser,
        activeState: active,
        setUsers,
        setActive: () => setActive(!active),
      }}
    >
      {props.children}
    </MyContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export { MyContext, MyProvider };
