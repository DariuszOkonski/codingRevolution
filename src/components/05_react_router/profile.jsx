import { useNavigate } from "react-router";

const Profile = () => {
  const navigate = useNavigate();

  return (
    <>
      <h1>Profile</h1>

      <button onClick={() => navigate("/")}>Go to home</button>
    </>
  );
};

export default Profile;
