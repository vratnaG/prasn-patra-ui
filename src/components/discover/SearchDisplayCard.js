import React, { useState, useContext } from "react";
import "../../styles/search_display_card.css";
import axios from "axios";
import CONF from "../../config.json";
import { useHistory } from "react-router";
import { UserContext } from '../../routes';
import Popup from "reactjs-popup";
import { useToasts } from "react-toast-notifications";
function SearchDisplayCard(props) {
  const userProfile = useContext(UserContext)
  const [infoactive, setInfoActive] = useState(false);
  const onClick = () => history.push("detail/" + props.data.id);
  const onClickPop = () => setInfoActive(false);
  const history = useHistory();
  var keyvalue = null;
  const { addToast } = useToasts();

  function failedQuizKey() {
    // setProtected(true);
    addToast(
      <div>
        <div className="t4-3">Invalid Key</div> Please provide correct key
      </div>,
      {
        appearance: "error",
        autoDismiss: true,
      }
    );
  }
  function addProtectedQuiz(close) {
    console.log('value', keyvalue)
    const shelfUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/quizshelf"
    const headers = {
      "quiz-key": keyvalue,
    };
    axios
      .post(shelfUrl, {
        quizId: props.data.id,
      }, {
        headers: headers
      })
      .then((res) => {
        //console.log(res.status);
        alert("Added\n" + res.data.title)
        res.status == 200 ? close() : null
        console.log('res:', res.status);
      })
      .catch((err) => {
        console.log('err:', err);
        err ? failedQuizKey() : null
        //alert(JSON.stringify(err));
      });
  }

  function addToQuizshelf() {
    console.log('protected', props.data.published);
    const shelfUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/quizshelf"
    axios
      .post(shelfUrl, {
        quizId: props.data.id,
      }, {
        headers: {}
      })
      .then((res) => {
        //console.log(res.status);
        alert("Added\n" + res.data.title)
      })
      .catch((err) => {
        //console.log(err);
        alert(JSON.stringify(err));
      });
  }

  return (
    <div>
      <div className="li-body-1 quiz-display-card" id={props.data.id}>
        <div className="center-hv-1">
          <img className="square-round-1" src={props.data.logo} alt="" />
        </div>
        <div className="li-content-1">
          <div className="t4-2">{props.data.title}</div>
          <div className="t4-3">{props.data.subTitle}</div>
          <div className="quiz-lang">{props.data.language}</div>
          <div className="search-add-info">
            <div className="search-add">
              {!props.data.protected ? <button onClick={addToQuizshelf}>Add</button> : <Popup
                modal={true}
                trigger={<button className="btn-round-1">Add <i className="fa fa-lock" /></button>}
                closeOnDocumentClick={true}
              >
                {close => <div height='400px' width='100px'><input type="text" maxLength='6' placeholder="input quiz key"
                  onChange={(e) => keyvalue = e.target.value} /> <button onClick={() => addProtectedQuiz(close)}>Add</button><button onClick={close}>exit</button></div>}
              </Popup>}
            </div>
            <div className="search-info">
              <button onClick={onClick}>Info</button>
              {infoactive ? <p>info not available</p> : null}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchDisplayCard;
