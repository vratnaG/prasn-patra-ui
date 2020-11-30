import react, { useState, useEffect, useContext } from "react";
import SearchResult from "../components/discover/SearchResult";
import axios from "axios";
import CONF from "../config.json";
import { useHistory } from "react-router";
import { UserContext } from "../routes";
import QuizDetailPage from "../components/discover/QuizDetailPage";
import { Language } from "./LanguagePage";
import Loading from "../components/Loading";
const discoverTiles =[{logo: "http://picsum.photos/200", text: "GATE"}, 
{logo: "http://picsum.photos/200", text: "RANDOM"}, 
{logo: "http://picsum.photos/200", text: "NEET"},
{logo: "http://picsum.photos/200", text: "UPSC"}, 
{logo: "http://picsum.photos/200", text: "UPSC"},
{logo: "http://picsum.photos/200", text: "UPSC"}, 
{logo: "http://picsum.photos/200", text: "UPSC"}]


function DiscoverTiles(props){
  return discoverTiles.map((item)=> <div id="pp-discover-tiles">
  <div onClick={()=>props.onClick(item.text)} className="pp-discover-tile">{item.text}</div>
</div>)
}
function DiscoverPage() {
  // const userProfile = useContext(UserContext);
  const userProfile = {
    userId: "5f4f81e2f7bb967caa4c6a46",
    sourceUserId: "guest",
    name: "Anand",
    avatarUrl: "5f831e91ffdbacb6d859cd6c",
  };

  let _searchText = ""
  // const [searchText, setSearchText] = useState("");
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
  var _clearResultFirst = true;

  function getSearchResult(searchText) {
    if (searchStatus === _loading) return;
    setSearchStatus(_loading);

    console.log(skip);

    let skipping = 0;
    if (!_clearResultFirst) {
      skipping = skip;
    } else {
      setSkip(0);
    }

    const discUrl = `${CONF.baseUrl}user/${userProfile.userId}/prasn-patra-search/?search=${searchText}&limit=${_limit}&skip=${skipping}`;
    axios
      .get(discUrl)
      .then((res) => {
        if (res.status == 204 && searchResult.length == 0) {
          setSearchStatus(_noResultFound);
        } else {
          if (_clearResultFirst) {
            console.log("result cleard");
            setSearchResult(res.data);
            _clearResultFirst = !_clearResultFirst;
          } else {
            setSearchResult([...searchResult, ...res.data]);
          }
          res.data.length < _limit
            ? setSearchStatus(_finished)
            : setSearchStatus(_inactive);
          const _skip = skipping + res.data.length;
          setSkip(_skip);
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
    <div className="home_tab_panel">
      <div id="pp-discover">
        <div id="pp-discover-bar">
        <input
          type="text"
          style={{width: "strech"}}
          className="search-input-box"
          placeholder="Discover..."
          onKeyPress={handleKeyPress}
          onChange={(e) => {
            _searchText = e.target.valu
            // setSearchText(e.target.value);
          }}
        />
        <button
          onClick={(e) => {
            _clearResultFirst = true;
            getSearchResult(_searchText);
          }}
        >
          <i className="fa fa-search" />
        </button>
        </div>
      </div>

      <div id="pp-discover-tiles-container">
          <DiscoverTiles 
            onClick={(text)=>{
              _clearResultFirst = true;
              getSearchResult(text); }}/>
      </div>
      {searchResult.length ? (
        <SearchResult data={searchResult} showDetails={setDetail} />
      ) : null}
      {searchResult.length &&
      searchStatus != _finished &&
      searchStatus != _loading &&
      searchStatus != _noResultFound ? (
        <div id="pp-discover">
          <div className="vspace-1"/>
          <button
            onClick={(e) => {
              getSearchResult(_searchText);
            }}
          >
            Load more
          </button>
        </div>
      ) : null}
      {searchStatus == _noResultFound && "No search result found"}
      {searchStatus == _loading && <Loading />}
    </div>
  ) : (
    <QuizDetailPage close={closeDetail} quizId={detail} />
  );
}
export default DiscoverPage;
