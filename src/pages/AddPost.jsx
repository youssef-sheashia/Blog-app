import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import { postData } from "../utils/fetchApi";

export default function AddPost() {
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [details, setDetails] = useState("");

  const handleAddPost = async (e) => {
    e.preventDefault();

    try {
      await postData("posts", {
        userId: user.id,
        title,
        image,
        details,
      });

      alert("Post added successfully");

      navigate("/");
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <form
        onSubmit={handleAddPost}
        className="fieldset bg-base-200 border-base-300 rounded-box w-md border p-6"
      >
        <legend className="fieldset-legend text-2xl font-bold">Add Post</legend>

        <label className="label">Title</label>

        <input
          type="text"
          className="input w-full"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label className="label mt-3">Image URL</label>

        <input
          type="text"
          className="input w-full"
          placeholder="https://example.com/image.jpg"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        <label className="label mt-3">Description</label>

        <textarea
          className="textarea textarea-bordered w-full h-32"
          placeholder="Write post details..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          required
        ></textarea>

        <button type="submit" className="btn btn-neutral mt-5">
          Add Post
        </button>
      </form>
    </div>
  );
}
