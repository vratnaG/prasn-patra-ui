import React from "react";
import { useHistory } from "react-router";

function QuizDetailPage() {
  const history = useHistory();
  return (
    <div>
      <div className="nav">
        <button onClick={() => history.goBack()}>
          <i className="fa fa-chevron-left" />
        </button>
      </div>
      <div className="display-t4-1">Quiz Details</div>
    </div>
  );
}

export default QuizDetailPage;
