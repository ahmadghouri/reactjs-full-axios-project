import React, { useState } from "react";
import { PostData, updataData } from "../api/PostApi";
import { useEffect } from "react";

function Form({ data, setData, updataDataApi, setUpdataDataApi }) {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  let isEmply = Object.keys(updataDataApi).length === 0;
  // get the updated Data and add into input field

  useEffect(() => {
    console.log(updataDataApi);
    updataDataApi &&
      setAddData({
        title: updataDataApi.title || "",
        body: updataDataApi.body || "",
      });
  }, [updataDataApi]);

  const addPostData = async () => {
    const res = await PostData(addData);
    console.log("res", res);

    if (res.status === 201) {
      setData([...data, res.data]);
      setAddData({
        title: "",
        body: "",
      });
    }
  };

  // updataDataApi

  const updataPostData = async () => {
    try {
      const res = await updataData(updataDataApi.id, addData);
      console.log(res);

      if (res.status === 200) {
        setData((prev) => {
          return prev.map((curElem) => {
            return curElem.id === res.data.id ? res.data : curElem;
          });
        });
        setAddData({
          title: "",
          body: "",
        });

        setUpdataDataApi({})
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if (action === "Add") {
      addPostData();
    } else if (action === "Edit") {
      updataPostData();
    }
  };
  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setAddData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };
  return (
    <div>
      <form onSubmit={handleFormSubmit}>
        <div>
          <label htmlFor="title"></label>
          <input
            type="text"
            autoComplete="off"
            id="title"
            name="title"
            placeholder="Add Title"
            value={addData.title}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <label htmlFor="body"></label>
          <input
            type="text"
            autoComplete="off"
            placeholder="Add Post"
            id="body"
            name="body"
            value={addData.body}
            onChange={handleInputChange}
          />
        </div>
        <button type="submit" value={isEmply ? "Add" : "Edit"}>
          {isEmply ? "Add" : "Edit"}
        </button>
      </form>
    </div>
  );
}
// value={isEmpty ? "Add" : "Edit"}
// {isEmpty ? "Add" : "Edit"}

export default Form;
