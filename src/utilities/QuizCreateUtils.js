import qcQuizData from "../mocs/quizsample.json";
import { Switch } from "react-router";

export function qcDeleteQuestion(questionId, sectionId, quizdata) {
  let sections = quizdata.quiz.sections;
  let questions = sections[sectionId].questions.filter(
    (_, index) => index !== questionId
  );
  var newquizdata = quizdata;
  newquizdata.quiz.sections[sectionId].questions = questions;
  //update questionId
  var qId = 0;
  for (var i = 0; i < sections.length; i++) {
    if (newquizdata.quiz.sections[i].questions.length > 0)
      for (var j = 0; j < newquizdata.quiz.sections[i].questions.length; j++) {
        console.log("ques", newquizdata.quiz.sections[i].questions[j]);
        newquizdata.quiz.sections[i].questions[j].id = qId;
        qId++;
      }
  }
  return newquizdata;
}
export function qcDeleteOption(optionId, questionId, sectionId, quizdata) {
  console.log("Delete Option");
  let questions = quizdata.quiz.sections[sectionId].questions;
  let options = questions[questionId].options.filter(
    (_, index) => index !== optionId
  );
  var newquizdata = quizdata;
  newquizdata.quiz.sections[sectionId].questions[questionId].options = options;

  const optionLen =
    newquizdata.quiz.sections[sectionId].questions[questionId].options.length;
  for (var j = 0; j < optionLen; j++) {
    console.log(
      "option",
      newquizdata.quiz.sections[sectionId].questions[questionId].options[j]
    );
    newquizdata.quiz.sections[sectionId].questions[questionId].options[
      j
    ].id = j;
  }
  return newquizdata;
}
export function qcDeleteSection(sectionId, quizdata) {
  let sections = quizdata.quiz.sections;
  sections = sections.filter((_, index) => index !== sectionId);
  let newquizdata = quizdata;
  newquizdata.quiz.sections = sections;
  return newquizdata;
}

export function qcAddSection(quizdata) {
  const section = {
    id: quizdata.quiz.sections.length,
    description: {
      text: "",
      attachments: [],
    },
    questions: [],
  };
  let newquizdata = quizdata;
  newquizdata.quiz.sections.push(section);
  return newquizdata;
}

export function qcAddQuestion(sectionId, quizdata) {
  const quesLen = quizdata.quiz.sections[sectionId].questions.length;
  const evaluationScheme =
    quesLen > 0
      ? quizdata.quiz.sections[sectionId].questions[quesLen-1].evaluationScheme
      : {
          negMarkFraction: 0,
          partialScore: false,
          maxScore: 1,
        };
  const question = {
    id: 1,
    type: "single-select-mcq",
    questionDescription: {
      text: "",
      attachments: [],
    },
    options: [],
    answerDescription: { text: "", attachments: [] },
    evaluationScheme: evaluationScheme,
  };
  let newquizdata = quizdata;
  newquizdata.quiz.sections[sectionId].questions.push(question);
  return newquizdata;
}

export function qcAddOption(questionId, sectionId, quizdata) {
  console.log("qd-1", quizdata);
  const option = {
    id: quizdata.quiz.sections[sectionId].questions[questionId].options.length,
    optionDescription: { text: "", attachments: [] },
    correctAnswer: "no",
    optionSpeech: null,
    answerDescription: [],
  };

  quizdata.quiz.sections[sectionId].questions[questionId].options.push(option);
  return quizdata;
}

export function qcState(
  displayPage = "home",
  secId = "NA",
  quesId = "NA",
  optionId = "NA",
  quizdata = qcQuizData
) {
  return {
    nav: {
      page: displayPage,
      sectionId: secId,
      questionId: quesId,
      optionId: optionId,
    },
    quizdata: quizdata,
  };
}
