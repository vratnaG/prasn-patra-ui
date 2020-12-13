import React, { useEffect, useContext, useReducer } from "react";
import { useHistory } from "react-router";
import imgUrlResolver, { apiReducer } from "../../utilities/api";
import Loading from "../Loading";
import { UserContext } from "../../PrasnPatraRoutes";
import { useTranslation } from "react-i18next";
import CONF from '../../config.json';
import axios from "axios";
import { useToasts } from "react-toast-notifications";
import Popup from "reactjs-popup";
const initialState = {
  loading: true,
  error: null,
  data: [],
};

function QuizDetailPage(props) {
  const userProfile = useContext(UserContext)
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(apiReducer, initialState);

  var keyvalue = null;
  const { addToast } = useToasts();
  function tost(appearance, title, message) {
    // setProtected(true);
    addToast(
      <div>
        <div className="t4-3">{title}</div>
        {message}
      </div>,
      {
        appearance: appearance,
        autoDismiss: true,
      }
    );
  }

  function addProtectedQuiz(close) {
    console.log('value', keyvalue)
    const shelfUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra-shelf/"
    const headers = {
      "quiz-key": keyvalue,
    };
    axios
      .post(shelfUrl, {
        ppId: state.data.id,
      }, {
        headers: headers
      })
      .then((res) => {
        res.status==200 && tost("success", "Added", state.data.title)
        res.status==208 && tost("warning", "Already exist", state.data.title)
        res.status != 403 ? close() : null
        console.log('res:', res.status);
      })
      .catch((err) => {
        console.log('err:', err);
        err.response.status == 403 ? tost("error", "Invalid Key", "Please input correct key") : null
        //alert(JSON.stringify(err));
      });
  }

  function addToQuizshelf() {
    console.log('protected', state.data.published);
    const shelfUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra-shelf/"
    axios
      .post(shelfUrl, {
        ppId: state.data.id,
      }, {
        headers: {}
      })
      .then((res) => {
        //console.log(res.status);
        res.status==200 && tost("success", "Added", state.data.title)
        res.status==208 && tost("warning", "Already exist", state.data.title)

      })
      .catch((err) => {
        //console.log(err);
        //alert(JSON.stringify(err));
        tost("error", err.message, state.data.title)
      });
  }
  useEffect(() => {
    console.log("quiz_shelf:", state);
    const detailUrl = CONF.baseUrl + "user/" + userProfile.userId + "/overview/" + props.quizId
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
        <div
          id="pp-btn-icon-secondary"
          className="float-right"
          onClick={() =>
            props.close? props.close() : history.push("/")
          }
        >
          X
        </div>
      </div>
      {state.loading && <Loading/>}
      <div className="center-v-w100">{state.error}</div>
      {!state.loading && !state.error &&
        <div>
          <img className="logo-wh100" src={imgUrlResolver(state.data.logo)}/>
          <div>{state.data.title}</div>
          <div>{state.data.category}</div> 
          <div>{state.data.expire}</div> 
          <div className="vspace-1 nav">
          {!state.data.protected ? <div id="pp-btn-secondary" onClick={addToQuizshelf}> Add</div> : <Popup
                modal={true}
                trigger={<div id="pp-btn-secondary" >Add <i className="fa fa-lock" /></div>}
                closeOnDocumentClick={true}
              >
                {close => <div className="flex-col-1">
                  <button className="btn-circle-1" onClick={close}>X</button>
                  <div className="vspace-1"/>
                  <input type="text" maxLength='6' placeholder="input quiz key"
                  onChange={(e) => keyvalue = e.target.value} /> 
                  <div className="vspace-1"/>
                  <div id="pp-btn-secondary" onClick={() => addProtectedQuiz(close)}>Add</div></div>
                }
              </Popup>}   
          <div  id="pp-btn-primary" onClick={() => { const conf = confirm(" Ready to take test!"); if (!conf) return; history.push('/test/' + props.quizId) }} >START</div>  
          </div>  
        </div>
      }
    </div>
  );

}

export default QuizDetailPage;
