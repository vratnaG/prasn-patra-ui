import react, { useState, useEffect } from "react";
import "../../styles/search_bar.css";
import SearchResult from "./SearchResult";
import axios from "axios";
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
    <div >
      <div className="nav">
      <button
            onClick={(e) => {
              history.push('/')
            }}
          >
            <i className="fa fa-chevron-left" />
          </button>
      </div>
        
      <div className="center-hv-1">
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
          <button className="btn-square-1" onClick={(e) => getSearchResult()}>
            search
          </button>
        </div>
      </div>
      {searchResult.length ? (
        <div className="center-hv-1">
          <SearchResult data={searchResult} />
          <button
            className="btn-round-1"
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

