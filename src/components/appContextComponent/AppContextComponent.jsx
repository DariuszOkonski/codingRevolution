import Users from "./components/Users";

const AppContextComponent = () => {
  const users = [
    { id: 1, name: "Francis" },
    { id: 2, name: "Steve" },
    { id: 3, name: "Miles" },
  ];

  return (
    <div>
      <Users users={users} />
    </div>
  );
};

export default AppContextComponent;
