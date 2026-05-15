import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Footer from "./components/Footer";
import AddPost from "./pages/AddPost";
import SignUp from "./pages/SignUp";
import EditPost from "./pages/EditPost";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/addPost" element={<AddPost />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/editPost/:id" element={<EditPost />} />
      </Routes>
      <Footer />
    </>
  );
}
