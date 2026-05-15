import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getData, deletePost } from "../utils/fetchApi";
import PostList from "../components/PostList";

import { AuthContext } from "../context/AuthContext";

export default function Posts() {
  const [post, setPost] = useState([]);
  const [user, setuser] = useState([]);

  const { user: currentUser } = useContext(AuthContext);

  function handeldelete(id) {
    const isConfirm = confirm("you sure to delete this post");

    if (isConfirm) {
      deletePost(id);

      setPost((prev) => prev.filter((p) => p.id !== id));
    }
  }

  useEffect(() => {
    const getpost = async function () {
      const data = await getData("posts");

      setPost(data);

      console.log(data);
    };

    const getuser = async function () {
      const data = await getData("users");

      setuser(data);

      console.log(data);
    };

    getpost();
    getuser();
  }, []);

  return (
    <>
      {currentUser && (
        <div>
          <Link to="/addPost">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="blue"
              viewBox="0 0 24 24"
              strokeWidth={1}
              stroke="white"
              className="size-20 fixed right-2 z-20 bottom-2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </Link>
        </div>
      )}

      <PostList posts={post} users={user} handeldelete={handeldelete} />
    </>
  );
}
