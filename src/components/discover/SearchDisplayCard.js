import React, { useState , useContext} from "react";
import "../../styles/search_display_card.css";
import axios from "axios";
import CONF from "../../config.json";
import { useHistory } from "react-router";
import {UserContext} from '../../routes';

function SearchDisplayCard(props) {
  const userProfile = useContext(UserContext)
  const [infoactive, setInfoActive] = useState(false);
  const onClick = () => history.push("detail/"+props.data.id);
  const onClickPop = () => setInfoActive(false);
  const history = useHistory();

  function addToQuizshelf() {
    //console.log(props.data.id);
    const shelfUrl = CONF.baseUrl +"user/"+ userProfile.profile.profile.userId + "/quizshelf"

    axios
      .post(shelfUrl, {
        quizId: props.data.id,
      }, {
        headers: {}})
      .then((res) => {
        //console.log(res.status);
        alert("Added\n"+res.data.title)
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
              <button onClick={addToQuizshelf}>Add</button>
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
