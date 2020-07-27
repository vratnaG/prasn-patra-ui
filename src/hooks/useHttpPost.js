import React, { useReducer, useEffect } from "react";
import axios from "axios";

const initialState = {
  loading: true,
  error: null,
  data: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "FETCH_SUCCESS":
      return { loading: false, data: action.payload, error: null };
    case "FETCH_ERROR":
      return { loading: false, data: [], error: "something went wrong" };
    default:
      state;
  }
};

function useHttpPost(url, data, dependencies = []) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    axios
      .post(url, data)
      .then((response) => {
        dispatch({ type: "FETCH_SUCCESS", payload: response.data });
      })
      .catch((error) => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, dependencies);

  return state;
}

export default useHttpPost;
