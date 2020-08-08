import react, { useState, useEffect } from "react";
import "../../styles/search_bar.css";
import SearchResult from "./SearchResult";
import "../../styles/buttons.css";
import axios from "axios";
import "../../styles/buttons.css";
import Conf from "../../config.json";
import { useHistory } from "react-router";

function DiscoverPage() {
  const [searchText, setSearchText] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [skip, setSkip] = useState(0);
  const history = useHistory();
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
        <button
            className="button button4"
            onClick={(e) => {
              history.push('/')
            }}
          >
            Close
          </button>
          <hr/>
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
        </div>
      ) : null}
    </div>
  );
}
export default DiscoverPage;

