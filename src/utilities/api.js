import CONF from '../config.json'
export function DateUTC(date){
  return new Date(date+"Z")
}
export const apiReducer = (state, action) => {
    switch (action.type) {
      case "FETCH_SUCCESS":
        return { loading: false, data: action.payload, error: null };
      case "FETCH_ERROR":
        return { loading: false, data: [], error: "something went wrong" };
      default:
        state;
    }
  };
function imgUrlResolver(url){
    if(url.substring(0,4)!="http" && url.length == 24)
        return CONF.imgBaseURL+url
    return url
}

export default imgUrlResolver
