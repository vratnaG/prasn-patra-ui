import react, { useState, useEffect, useContext } from "react";
import SearchResult from "../components/discover/SearchResult";
import axios from "axios";
import CONF from "../config.json";
import { useHistory } from "react-router";
import { UserContext } from "../PrasnPatraRoutes";
import QuizDetailPage from "../components/discover/QuizDetailPage";
import { Language } from "./LanguagePage";
import Loading from "../components/Loading";
const discoverTiles =[{logo: "http://picsum.photos/200", text: "Basic Skill"}, 
{logo: "http://picsum.photos/200", text: "RRB"}, 
{logo: "http://picsum.photos/200", text: "SSC"},
{logo: "http://picsum.photos/200", text: "UPSC"}]


function DiscoverTiles(props){
  return discoverTiles.map((item)=> <div id="pp-discover-tiles">
  <div onClick={()=>props.onClick(item.text)} className="pp-discover-tile">{item.text}</div>
</div>)
}
function DiscoverPage() {
  const userProfile = useContext(UserContext);
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };

  let _searchText = ""
  // const [searchText, setSearchText] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [searchStatus, setSearchStatus] = useState(0);
  const [detail, setDetail] = useState(false);
  const history = useHistory();
  const _inactive = 0;
  const _loading = 1;
  const _noResultFound = 2;
  const _finished = 3;
  const _limit = CONF.itemPerPage;
  let _skip = 0;
  var _clearResultFirst = true;
useEffect(() => {
  getSearchResult("")
  return () => {
    //Console.log("Disover cleaned up")
  }
}, [])
  function getSearchResult(searchText) {
    if (searchStatus === _loading) return;
    setSearchStatus(_loading);

    //console.log(_skip);

    if (_clearResultFirst) {
      //console.log("result cleard");
      _skip = 0
    } else {
      _skip += searchResult.length
      //console.log("skipping", _skip);

    }

    const discUrl = `${CONF.baseUrl}user/${userProfile.userId}/prasn-patra-search/?search=${searchText}&limit=${_limit}&skip=${_skip}`;
    axios
      .get(discUrl)
      .then((res) => {
        if (res.status == 204 && searchResult.length == 0) {
          setSearchStatus(_noResultFound);
        } else {
          if (_clearResultFirst) {
            //console.log("result cleard");
            _clearResultFirst = !_clearResultFirst;
            setSearchResult(res.data);
          } else {
            setSearchResult([...searchResult, ...res.data]);
          }
          res.data.length < _limit
            ? setSearchStatus(_finished)
            : setSearchStatus(_inactive);
        }
      })
      .catch((err) => {
        //console.log(err);
      });
  }
  const handleKeyPress = (event) => {
      _clearResultFirst = true;
      getSearchResult(_searchText);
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
          // onKeyPress={handleKeyPress}
          onChange={(e) => {
            _searchText = e.target.value;
            _clearResultFirst = true;
            getSearchResult(_searchText);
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
      searchStatus == _inactive ? (
        <div id="pp-discover">
          <div className="vspace-1"/>
          <button
            onClick={(e) => {
              _clearResultFirst = false;
              getSearchResult(_searchText);
            }}
          >
            Load more
          </button>
        </div>
      ) : null}
      {searchStatus == _noResultFound && "No search result found"}
      {searchStatus == _loading && <div className="center-h-1" style={{width: "100%"}}><Loading /></div>}
    </div>
  ) : (
    <QuizDetailPage close={closeDetail} ppId={detail} />
  );
}
export default DiscoverPage;
