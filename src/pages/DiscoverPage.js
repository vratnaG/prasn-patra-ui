import react, { useState, useEffect, useContext } from "react";
import SearchResult from "../components/discover/SearchResult";
import axios from "axios";
import CONF from "../config.json";
import { useHistory } from "react-router";
import { UserContext } from "../routes";
import QuizDetailPage from "../components/discover/QuizDetailPage";
import { Language } from "./LanguagePage";
import Loading from "../components/Loading";

function DiscoverPage() {
  const userProfile = useContext(UserContext);
  const [searchText, setSearchText] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [searchStatus, setSearchStatus] = useState(0);
  const [skip, setSkip] = useState(0);
  const [detail, setDetail] = useState(false);
  const history = useHistory();
  const _inactive = 0;
  const _loading = 1;
  const _noResultFound = 2;
  const _finished = 3;
  const _limit = 5;
  var _clearResultFirst = false;
  // useEffect(() => {
  //   console.debug("updated search bar");
  //   if (skip) {
  //     getSearchResult();
  //   }
  //   return () => {
  //     console.debug("cleanup search bar");
  //   };
  // }, [skip, searchText]);

  function getSearchResult() {
    if (searchStatus === _loading ) return;
    setSearchStatus(_loading);

    console.log(skip);
    
    let skipping = 0
    if(!_clearResultFirst){
      skipping = skip;
    }else{
      setSkip(0)
    }

    const discUrl = `${CONF.baseUrl}user/${userProfile.profile.profile.userId}/prasn-patra-search/?search=${searchText}&limit=${_limit}&skip=${skipping}`;
    axios
      .get(discUrl)
      .then((res) => {
        if (res.status == 204 && searchResult.length == 0) {
          setSearchStatus(_noResultFound);
        } else {
          if(_clearResultFirst){
            console.log("result cleard")
            setSearchResult(res.data)
            _clearResultFirst = !_clearResultFirst;
          }else{
            setSearchResult([...searchResult, ...res.data])
          }
          res.data.length < _limit
            ? setSearchStatus(_finished)
            : setSearchStatus(_inactive);
            const _skip = skipping + res.data.length;
            setSkip(_skip)
            console.log("skip", skip);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }
  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      _clearResultFirst = true;
      getSearchResult();
    }
  };

  function closeDetail() {
    setDetail(false);
  }
  return detail == false ? (
    <div className="page-container">
      <div className="nav header-1">
        <button
          onClick={(e) => {
            history.push("/");
          }}
        >
          <i className="fa fa-chevron-left" />
        </button>
        <div className="center-h-w100">
          <input
            type="text"
            className="search-input-box"
            placeholder="Discover..."
            onKeyPress={handleKeyPress}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            onClick={(e) => {
              _clearResultFirst = true;
              getSearchResult();
            }}
          >
            <i className="fa fa-search" />
          </button>
        </div>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className="main-content">
          {searchResult.length ? (
            <div>
              <SearchResult data={searchResult} showDetails={setDetail} />
              {(searchStatus != _finished && searchStatus != _loading && searchStatus != _noResultFound) ? (
                <button
                  className="btn-round-1"
                  onClick={(e) => {
                    getSearchResult();
                  }}
                >
                  Load more
                </button>
              ) : null}
            </div>
          ) : null}
          {searchStatus == _noResultFound && "No search result found"}
          {searchStatus == _loading && <Loading />}
        </div>
        <div className="right-content"></div>
      </div>
      <div className="footer-1 center-v-1">
        <Language />
      </div>
    </div>
  ) : (
    <QuizDetailPage close={closeDetail} quizId={detail} />
  );
}
export default DiscoverPage;
