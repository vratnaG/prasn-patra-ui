import React, { useState } from "react";
import QcPage from "../quiz_create/QcPage";
import { useTranslation } from "react-i18next";

function QbStatisticsPage() {
  const {t} = useTranslation();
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
          <button onClick={createQuiz}>{t("create")}</button>
          <button>{t("edit")}</button>
        </div>
      )}
    </div>
  );
}

export default QbStatisticsPage;
