import React, { useState } from "react";
import QcPage from "../quiz_create/QcPage";

function QbStatisticsPage() {
  const [createquiz, setCreateQuiz] = useState(false);
  const fullquiz = {
    id: null,
    quiz: {
      language: "English",
      logo: "",
      title: "",
      subTitle: "",
      sections: [],
      type: "quiz",
      maxTimeSec: 0,
      protected: "",
      shuffle: false,
      autoEvaluate: false,
    },
    published: false,
    expire: null,
    scheduledResult: null,
  };

  function createQuiz() {
    setCreateQuiz(true);
  }
  return (
    <div>
      {createquiz ? (
        <QcPage data={fullquiz} />
      ) : (
        <div>
          <button onClick={createQuiz}>create</button>
          <button>edit</button>
        </div>
      )}
    </div>
  );
}

export default QbStatisticsPage;
