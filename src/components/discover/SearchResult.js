import React, { useState, useEffect } from "react";
import SearchDisplayCard from "./SearchDisplayCard";
import "../../styles/search_display_card.css";

function SearchResult(props) {
  return props.data.length ? (
    <div className="search-quiz-list-container">
      {props.data.map((quizCard) => (
        <div className={"search-quiz-item-len"}>
          <SearchDisplayCard data={quizCard} />
        </div>
      ))}
    </div>
  ) : null;
}

export default SearchResult;
