import React, { useState, useEffect } from "react";
import SearchDisplayCard from "./SearchDisplayCard";
import "../../styles/quizlist.css";

function SearchResult(props) {
  return props.data.length ? props.data.map((quizCard) => (
          <SearchDisplayCard data={quizCard} showDetails={props.showDetails}/>
      )
  ) : null;
}

export default SearchResult;
