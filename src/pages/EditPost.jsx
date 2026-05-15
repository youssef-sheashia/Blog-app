import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOnePost, updatePost } from "../utils/fetchApi";
import { AuthContext } from "../context/AuthContext";

export default function EditPost() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    const getPost = async () => {
      try {
        const res = await getOnePost(id);

        const post = res.data;
        if (!user || user.id !== post.userId) {
          navigate("/");

          return;
        }

        setTitle(post.title);
        setImage(post.image);
        setDetails(post.details);
      } catch (error) {
        console.log(error);
      }
    };

    getPost();
  }, [id, user, navigate]);

  const handleEditPost = async (e) => {
    e.preventDefault();

    try {
      await updatePost(id, {
        title,
        image,
        details,
      });

      alert("Post updated successfully");

      navigate("/");
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <form
        onSubmit={handleEditPost}
        className="fieldset bg-base-200 border-base-300 rounded-box w-md border p-6"
      >
        <legend className="fieldset-legend text-2xl font-bold">
          Edit Post
        </legend>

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
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        <label className="label mt-3">Description</label>

        <textarea
          className="textarea textarea-bordered w-full h-32"
          placeholder="Post Description"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          required
        ></textarea>

        <button type="submit" className="btn btn-neutral mt-5">
          Update Post
        </button>
      </form>
    </div>
  );
}
