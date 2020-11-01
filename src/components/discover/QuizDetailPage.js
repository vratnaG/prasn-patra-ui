import React, { useEffect, useContext, useReducer } from "react";
import { useHistory } from "react-router";
import imgUrlResolver, { apiReducer } from "../../utilities/api";
import Loading from "../Loading";
import { UserContext } from "../../routes";
import { useTranslation } from "react-i18next";
import CONF from '../../config.json';
import axios from "axios";
const initialState = {
  loading: true,
  error: null,
  data: [],
};

function QuizDetailPage(props) {
  const userProfile = useContext(UserContext)
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(apiReducer, initialState);
  useEffect(() => {
    console.log("quiz_shelf:", state);
    const detailUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/overview/" + props.quizId
    axios
      .get(detailUrl)
      .then((response) => {
        dispatch({ type: "FETCH_SUCCESS", payload: response.data });
      })
      .catch((error) => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, []);

  return (
    <div className="slide-up">
      <div className="display-t4-1">Quiz Details
        <button
          className="btn-circle-1 float-right"
          onClick={() =>
            props.close()
          }
        >
          X
        </button>
      </div>
      {state.loading && <Loading/>}
      <div className="center-v-w100">{state.error}</div>
      {!state.loading && !state.error &&
        <div>
          <img className="logo-wh100" src={imgUrlResolver(state.data.logo)}/>
          <div>{state.data.title}</div>
          <div>{state.data.subTitle}</div> 
          <div>{state.data.expire}</div> 
          <div className="vspace-1 nav">
          <button className="btn-round-1">Add for Later</button>    

          <button className="btn-round-1">Take Test Now</button>  
          </div>  
        </div>
      }
    </div>
  );

}

export default QuizDetailPage;
