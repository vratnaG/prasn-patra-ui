import React, { useState, useEffect, useReducer, useContext } from "react";
import { useHistory } from "react-router-dom";
import QuizDisplayCardBank from "./QuizDisplayCardBank";
import "../../styles/quizlist.css";
import CONF from "../../config.json";
import Loading from "../Loading";
import { useTranslation } from "react-i18next";
import axios from "axios"
import { UserContext } from '../../routes';

// import QuizFullBody from "./QuizFullBody";

function QuizListContainer(props) {
  //   data.push(...data);
  //   data.push(...data);

  return props.data.length
    ? props.data.map((quizCard) => (
      <div className="quiz-item-len">
        <QuizDisplayCardBank data={quizCard} delQuiz={props.delFromQuizshelf} cloneCreate={props.cloneCreate} />
      </div>
    ))
    : (
      <div className="center-v-w100"><div>{"Create Your first Question Paper"}</div></div>
    );
}


const initialState = {
  loading: true,
  error: null,
  data: [],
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


function QuizBank() {
  const userProfile = useContext(UserContext)
  const [addquizbutton, setAddQuizButton] = useState(false);
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(reducer, initialState);
  //const [reload, setReload] = useState(true);
  const [skip, setSkip] = useState(0);

  function setLimit() {
    setSkip(skip + 10);
  }
  function removeItem(Id) {
    const data = state.data.filter(data => Id != data.id)
    dispatch({ type: "FETCH_SUCCESS", payload: data });
  }

  function createNewQuizClone(data) {
    let newData = { ...data }
    newData.quiz.title = newData.quiz.title + " clone (xyz)";
    delete newData.id
    delete newData.quiz.code
    delete newData.published;
    console.log("cloninig", newData);
    const url = `${CONF.baseUrl}user/${userProfile.profile.profile.userId}/quizbank`
    axios
      .post(
        url,
        newData
      )
      .then((res) => {
        console.log("clone", res.status);
        history.push("edit/" + res.data.id)
      })
      .catch((err) => {
        //console.log(err);
        alert(JSON.stringify(err));
      });
  }
  function cloneCreate(quiz_id) {
    axios
      .get(`${CONF.baseUrl}user/${userProfile.profile.profile.userId}/quizbank/${quiz_id}`)
      .then((data) => {
        createNewQuizClone(data.data)
        console.log(data)
      })
      .catch((err) => {
        //console.log(err);
        alert("ERROR: " + JSON.stringify(err));
      });
  }

  useEffect(() => {
    console.log("quiz_bank:", state);
    const bankUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra/?skip=" + skip + "&limit=10"
    axios
      .get(bankUrl)
      .then((response) => {
        dispatch({ type: "FETCH_SUCCESS", payload: [...state.data, ...response.data] });
      })
      .catch((error) => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, [skip]);

  function delFromQuizshelf(quesId) {

    if (!confirm("Are you sure you want to delete \n" + quesId)) return;

    const bankUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra/" + quesId
    axios
      .delete(bankUrl)
      .then((res) => {
        removeItem(quesId);
        //setReload(!reload);
        //console.log(res.status);
        // alert(JSON.stringify(res.data));
      })
      .catch((err) => {
        //console.log(err);
        alert(JSON.stringify(err));
      });
  }

  function addButtonStatus() {
    setAddQuizButton(!addquizbutton);
  }
  console.log('data', state);
  return (
    <div className="center-v-1">
      <div className="vspace-0" />
      <button
        className="btn-round-1"
        onClick={() => {
          addButtonStatus(), history.push("/create");
        }}
      >
        {t("create_quiz")}
      </button>
      <div className="vspace-0" />
      {state.loading ? (
        <div className="quiz-item-loading-container">
          <Loading />
        </div>
      ) : (<div>
        <div className="quiz-list-container">
          <QuizListContainer data={state.data} delFromQuizshelf={delFromQuizshelf} cloneCreate={cloneCreate} />
        </div>
        <div className="center-h-1"><button onClick={() => setLimit()}>Show more</button></div>
      </div>
        )}
      {state.error ? state.error : null}
    </div>
  );
}

export default QuizBank;
