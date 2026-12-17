import "bootstrap/dist/css/bootstrap.min.css";
import "./style/whoPaysTheBill.css";
import Stage1 from "./components/stage_one";
import Stage2 from "./components/stage_two";

const WhoPaysTheBill = () => {
  return (
    <div>
      <h1>WhoPaysTheBill</h1>
      <Stage1 />
      <Stage2 />
    </div>
  );
};

export default WhoPaysTheBill;
