import React, { useEffect, useReducer, useState, useContext } from "react";
import CONF from "../../config.json";
import { useHistory } from "react-router";
import Loading from "../Loading";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { UserContext } from "../../routes";

const reducer = (state, action) => {
  switch (action.type) {
    case "FETCH_SUCCESS":
      return { loading: false, data: action.payload, error: null };
    case "FETCH_ERROR":
      return { loading: false, data: null, error: "something went wrong" };
    default:
      state;
  }
};
const initialState = { loading: true, data: null, error: null };
function ProtectedKey(props) {
  const userProfile = useContext(UserContext);
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => {
    console.log("quiz_shelf:", state);
    const keyUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.profile.profile.userId +
      "/prasn-patra/" +
      props.ppId +
      "/key/";
    axios
      .get(keyUrl)
      .then((response) => {
        dispatch({
          type: "FETCH_SUCCESS",
          payload: response.data,
        });
      })
      .catch((error) => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, []);

  return (
    <div>
      {state.loading && <Loading />}
      {state.data && <div className="pp-key">{state.data.key}</div>}
      {state.error}
    </div>
  );
}

export default ProtectedKey;
