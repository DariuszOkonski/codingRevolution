import Users from "./components/Users";
import { MyProvider } from "./context";

const AppContextComponent = () => {
  return (
    <>
      <MyProvider>
        <Users />
      </MyProvider>
    </>
  );
};

export default AppContextComponent;
