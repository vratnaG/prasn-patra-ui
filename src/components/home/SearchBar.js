import react, { useState, useEffect } from "react";
import "../../styles/search_bar.css";
import SearchResult from "./SearchResult";
import "../../styles/buttons.css";
import axios from "axios";
import "../../styles/buttons.css";
import Conf from "../../config.json";

function SearchBar() {
  const [searchText, setSearchText] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [skip, setSkip] = useState(0);
  useEffect(() => {
    console.debug("updated search bar");
    if (skip) {
      getSearchResult();
    }
    return () => {
      console.debug("cleanup search bar");
    };
  }, [skip, searchText]);

  function getSearchResult() {
    console.log(searchText);
    console.log(skip);
    axios
      .get(`${Conf.basURL}/quizsearch?q=${searchText}&limit=5&skip=${skip}`)
      .then((res) => {
        console.log(res.data);
        setSearchResult([...searchResult, ...res.data]);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div>
      <div className="container">
        <div className="search-form">
          <input
            type="text"
            id="search-box"
            placeholder="Discover..."
            onChange={(e) => {
              setSearchText(e.target.value);
              setSkip(0);
              setSearchResult([]);
            }}
          />
          <button className="button button4" onClick={(e) => getSearchResult()}>
            search
          </button>
        </div>
      </div>
      {searchResult.length ? (
        <div>
          <SearchResult data={searchResult} />
          <button
            className="button button4"
            onClick={(e) => {
              setSkip(skip + 5);
            }}
          >
            Load more
          </button>
          <button
            className="button button4"
            onClick={(e) => {
              setSearchResult([]);
            }}
          >
            Close
          </button>
          <hr></hr>
        </div>
      ) : null}
    </div>
  );
}
export default SearchBar;

// var form = document.querySelector("#search-form");
// var searchbox = document.querySelector(".searchbox");

// // Allows you to submit when you press Enter
// form.addEventListener("submit", function (e) {
//   e.preventDefault();
//   //Insert code here
// });

// // Adds the placeholder when the searchbox is in focus
// searchbox.addEventListener("focus", function (e) {
//   searchbox.setAttribute("placeholder", "Search...");
// });

// // Removes Text and the placeholder when the search box is out of focus
// searchbox.addEventListener("focusout", function (e) {
//   searchbox.value = null;
//   searchbox.removeAttribute("placeholder");
// });
