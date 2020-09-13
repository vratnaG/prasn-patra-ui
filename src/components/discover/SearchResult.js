import React, { useState, useEffect } from "react";
import SearchDisplayCard from "./SearchDisplayCard";
import "../../styles/quizlist.css";

function SearchResult(props) {
  return props.data.length ? (
    <div className="quiz-list-container">
      {props.data.map((quizCard) => (
        <div className="quiz-item-len">
          <SearchDisplayCard data={quizCard} showDetails={props.showDetails}/>
       </div>
      ))}
    </div>
  ) : null;
}

export default SearchResult;
