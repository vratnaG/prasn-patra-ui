import React, { useState } from "react";
import "../../styles/search_display_card.css";
import axios from "axios";
import Conf from "../../config.json";
import { useHistory } from "react-router";

function SearchDisplayCard(props) {
  const [infoactive, setInfoActive] = useState(false);
  const onClick = () => history.push("detail/"+props.data.id);
  const onClickPop = () => setInfoActive(false);
  const history = useHistory();
  function addToQuizshelf() {
    //console.log(props.data.id);
    axios
      .post(`${Conf.basURL}/quizshelf`, {
        quizId: props.data.id,
      })
      .then((res) => {
        //console.log(res.status);
        alert(JSON.stringify(res.data));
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
