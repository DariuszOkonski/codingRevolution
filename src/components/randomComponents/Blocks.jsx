import { useEffect } from "react";

const Blocks = () => {
  useEffect(() => {
    console.log("Blocks created");

    return () => {
      console.log("Blocks removed");
    };
  }, []);

  return (
    <div>
      <div
        style={{
          background: "red",
          color: "white",
          padding: "10px",
          margin: "10px",
        }}
      >
        I am a block
      </div>
    </div>
  );
};

export default Blocks;
