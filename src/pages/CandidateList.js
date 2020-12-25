import React, { useState, useEffect } from "react";
import CONF from "../config.json";
import axios from "axios";
import imgUrlResolver from "../utilities/api";
import styled from "styled-components";
import { authFetch } from "../authProvider.tsx";

function CandidateList(props) {
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    const start_date = props.date;
    const end_date = new Date(start_date);
    end_date.setDate(end_date.getDate() + 1);
    //console.log(CONF)
    //console.log('can-list:', start_date)
    //console.log('can-list:',  end_date)
    const url = `${CONF.baseUrl}user/${props.userId}/prasn-patra/${
      props.ppId
    }/candidate-list/?limit=20&start_time=${start_date.toISOString()}&end_time=${end_date.toISOString()}`;
    //console.log(url);
    authFetch(url)
      .then((res) => res.json())
      .then((data) => {
        setDetail(data);
        //console.log(data)
      })
      .catch((err) => {
        props.error(err.message);
      });
  }, []);

  return (
    <div>
      <button className="btn-circle-1" onClick={props.close}>
        X
      </button>
      {detail ? (
        <div id="home_tab_panel">
          <div className="home_tab_panel">
            {detail.map((detailinfo) => (
              <div id="pp-display-card">
                <div
                  className="flex-col-1 basic-card"
                  onClick={() =>
                    detailinfo.completed && props.report(detailinfo)
                  }
                >
                  <div className="flex-row-1">
                    <div className="logo-container">
                      <img
                        className="logo-wh100"
                        src={imgUrlResolver(detailinfo.userAvatarUrl)}
                      />
                    </div>
                    <div className="li-content-1">
                      <label
                        id={detailinfo.completed ? "pp-tag-1" : "pp-tag-0"}
                      >
                        {detailinfo.completed ? "Completed" : "Not Completed"}
                      </label>
                      <div className="title">{detailinfo.userName}</div>
                      <div className="category">{detailinfo.id}</div>
                      <div>
                        Date:
                        {new Date(detailinfo.initiatedAt).toLocaleDateString()}
                      </div>
                      <div>
                        TIme:
                        {new Date(detailinfo.initiatedAt).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default CandidateList;
