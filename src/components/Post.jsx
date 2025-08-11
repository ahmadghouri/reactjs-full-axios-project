import React, { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostApi";
import "../App.css";
import Form from "./Form";

function Post() {
  const [data, setData] = useState([]);
  const [updataDataApi, setUpdataDataApi] = useState({});
  const getPostData = async () => {
    const res = await getPost();
    //   console.log(res.data);

    setData(res.data);
    console.log(data);
  };

  useEffect(() => {
    getPostData();
  }, []);

  const handleDeletePost = async (id) => {
    try {
      const res = await deletePost(id);
      if (res.status === 200) {
        const newUpdate = data.filter((curPost) => {
          return curPost.id !== id;
        });

        setData(newUpdate);
      }
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdatePost = (curElem) => {
    setUpdataDataApi(curElem);
  };

  return (
    <>
      <section className="section-form">
        <Form
          data={data}
          setData={setData}
          updataDataApi={updataDataApi}
          setUpdataDataApi={setUpdataDataApi}
        />
      </section>
      <section className="section-post">
        <ol>
          {data.map((curElem) => {
            const { id, body, title } = curElem;
            return (
              <li key={id}>
                <p>Title: {title}</p>
                <p>Body: {body}</p>
                <button onClick={() => handleUpdatePost(curElem)}>Edit</button>
                <button
                  className="btn-delete"
                  onClick={() => handleDeletePost(id)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}

export default Post;
