import axios from "axios";
export const getData = async (resourses) => {
  const data = await axios.get(`http://localhost:3000/${resourses}`);
  return data.data;
};
export const postData = async (resourses, options) => {
  await axios.post(`http://localhost:3000/${resourses}`, options);
};

export const deletePost = async (postId) => {
  await axios.delete(`http://localhost:3000/posts/${postId}`);
};
export const getOnePost = async (postId) => {
  return await axios.get(`http://localhost:3000/posts/${postId}`);
};
export const updatePost = async (id, options) => {
  await axios.patch(`http://localhost:3000/posts/${id}`, options);
};
