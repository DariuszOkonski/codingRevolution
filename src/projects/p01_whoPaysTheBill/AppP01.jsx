import { MyProvider } from "./context";
import WhoPaysTheBill from "./WhoPaysTheBill";

const AppP01 = () => {
  return (
    <MyProvider>
      <WhoPaysTheBill />
    </MyProvider>
  );
};

export default AppP01;
