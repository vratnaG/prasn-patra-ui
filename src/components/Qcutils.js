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

export function qcDeleteSection(sectionId, quizdata) {
  let sections = quizdata.quiz.sections;
  sections = sections.filter((_, index) => index !== sectionId);
  let newquizdata = quizdata;
  newquizdata.quiz.sections = sections;
  return newquizdata;
}
