import react, { useState, useEffect, useContext } from "react";
import SearchResult from "../components/discover/SearchResult";
import axios from "axios";
import CONF from "../config.json";
import { useHistory } from "react-router";
import { UserContext } from "../routes";

function DiscoverPage() {
  const userProfile = useContext(UserContext)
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
    const discUrl = `${CONF.baseUrl}user/${userProfile.profile.profile.userId}/quizsearch?q=${searchText}&limit=5&skip=${skip}`
    axios
      .get(discUrl)
      .then((res) => {
        console.log(res.data);
        setSearchResult([...searchResult, ...res.data]);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div className="page-container">
      <div className="nav header-1">
        <button
          onClick={(e) => {
            history.push('/')
          }}
        >
          <i className="fa fa-chevron-left" />
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className='main-content'>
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
          {
            searchResult.length ? (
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
            ) : null
          }
        </div >
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}
export default DiscoverPage;

