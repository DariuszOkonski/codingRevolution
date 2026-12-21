import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../components/05_react_router/home";
import Posts from "../components/05_react_router/posts";
import Profile from "../components/05_react_router/profile";

const AppSandbox = () => {
  return (
    <BrowserRouter>
      <header>Header</header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppSandbox;
