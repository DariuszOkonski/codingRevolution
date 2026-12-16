/* eslint-disable no-unused-vars */
import { useContext, use } from "react";
import { MyContext } from "../context";

const UserItem = () => {
  // const context = use(MyContext);
  const context = useContext(MyContext);

  return (
    <div>
      {context.activeState
        ? context.users.map((user) => {
            return (
              <div key={user.id}>
                <div>Name: {user.name}</div>
              </div>
            );
          })
        : null}
      <button onClick={context.setActive}>Toggle it!!!</button>
      <hr />
      <button onClick={() => context.addUser("Ron")}>Add user</button>
    </div>
  );
};

export default UserItem;
