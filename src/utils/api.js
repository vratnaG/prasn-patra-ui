import CONF from '../config.json'
function imgUrlResolver(url){
    if(url.substring(0,4)!="http" && url.length == 24)
        return CONF.imgBaseURL+url
    return url
}

export default imgUrlResolver
