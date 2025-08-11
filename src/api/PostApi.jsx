import axios from "axios";

const Api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getPost = () => {
  return Api.get("/posts");
};

export const deletePost = (id) => {
  return Api.delete(`/Posts/${id}`);
};

export const PostData = (post) => {
  return Api.post("/Posts", post);
};

export const updataData = (id, post) =>{
  return Api.put(`/Posts/${id}`, post)
}