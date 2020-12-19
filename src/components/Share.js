import React from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { FacebookShareButton, WhatsappShareButton } from "react-share";

const style = {
  display: "flex",
  justifyContent: "center",
  width: "100%",
};
function Share(props) {
  const shareUrl = props.link;
  const title = props.title;
  return (
    <div style={style}>
      <WhatsappShareButton
        url={shareUrl}
        title={title}
        // className="share-button-whatsapp"
      >
        <label className="share-button">
          <i className="fa fa-whatsapp" />
        </label>
      </WhatsappShareButton>
      <FacebookShareButton
        url={shareUrl}
        quote={title}
        // className="share-button-facebook"
      >
        <label className="share-button">
          <i className="fa fa-facebook" />
        </label>
      </FacebookShareButton>
      <CopyToClipboard text={shareUrl}>
        <label className="share-button">
          <i className="fa fa-copy share-button" />
        </label>
      </CopyToClipboard>
    </div>
  );
}

export default Share;
