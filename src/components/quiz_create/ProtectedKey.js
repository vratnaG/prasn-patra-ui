import React, { useEffect, useReducer, useState, useContext } from "react";
import CONF from "../../config.json";
import { useHistory } from "react-router";
import Loading from "../Loading";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { UserContext } from "../../PrasnPatraRoutes";
import {authFetch} from "../../authProvider.tsx"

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
  //console.log(userProfile)
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => {
    if(!userProfile){dispatch({ type: "FETCH_ERROR" }); return}
    //console.log("quiz_shelf:", state);
    const keyUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.userId +
      "/prasn-patra/" +
      props.ppId +
      "/key/";
    authFetch(keyUrl)
    .then(res=>res.json())
      .then((data) => {
        dispatch({
          type: "FETCH_SUCCESS",
          payload: data,
        });
      })
      .catch((error) => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, [userProfile]);

  return (
    <div>
      {state.loading && <Loading />}
      {state.data && <div className="pp-key">{state.data.key}</div>}
      {state.error}
    </div>
  );
}

export default ProtectedKey;
