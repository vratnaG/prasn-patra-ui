import qcQuizData from "../mocs/quizsample.json";
const waitUntilElementExists = (selector, callback) => {
  // const el = document.querySelector(selector);
  const el = document.getElementById(selector);
  
  if (el){
      return callback(el);
  }
  
  setTimeout(() => waitUntilElementExists(selector, callback), 500);
  }
  
  
export function scrollDivByIdToTop(id){
  waitUntilElementExists(id, (el) => {
    // console.log(el); 
    el.scrollIntoView()});
  
}

export function validateOption(type, data){
  if(type == 'single-select-mcq' || type == 'multi-select-mcq'){
    if(!(data.optionsDescription.text && data.optionsDescription.attachments.length)) return {error: 'option_desc_required'}

  }
  if(type == 'input-text' || type == 'input-number'){
    if(!data.correctAnswer) return {error: 'correct_answer_required'}
  }
  return null
}
export function validateOptions(type, data){
  if(type == 'single-select-mcq' || type == 'multi-select-mcq'){
    if(data.options.length < 2) return {error: 'min_two_option_required'}
    let corrAnsCount = 0
    data.options.forEach(element => {
      element.correctAnswer == 'yes'? corrAnsCount++ : null
    });
    if(corrAnsCount==0) return {error: 'correct_answer_required'}
  }
  if(type == 'input-text' || type == 'input-number'){
    if(!data.options[0].correctAnswer) return {error: 'correct_answer_required'}
  }
  return 
}
export function refactorIds(prasnPatra){
  var pp = {...prasnPatra}
  var quesCount = 0
  for(let i=0; i < pp.sections.length; i++){
    pp.sections[i].id = i+1;
    for(let j=0; j < pp.sections[i].questions.length; j++){
      quesCount = quesCount +1;
      pp.sections[i].questions[j].id = quesCount;
    }
  }
  return pp
}

export function qcDeleteQuestion(questionId, sectionId, prasnPatra) {
  let sections = prasnPatra.sections;
  let questions = sections[sectionId].questions.filter(
    (_, index) => index !== questionId
  );
  var newPrasnPatra = prasnPatra;
  newPrasnPatra.sections[sectionId].questions = questions;
  //update questionId
  var qId = 0;
  for (var i = 0; i < sections.length; i++) {
    if (newPrasnPatra.sections[i].questions.length > 0)
      for (var j = 0; j < newPrasnPatra.sections[i].questions.length; j++) {
        //console.log("ques", newPrasnPatra.sections[i].questions[j]);
        newPrasnPatra.sections[i].questions[j].id = qId;
        qId++;
      }
  }
  return newPrasnPatra;
}
export function qcDeleteOption(optionId, questionId, sectionId, prasnPatra) {
  //console.log("Delete Option");
  let questions = prasnPatra.sections[sectionId].questions;
  let options = questions[questionId].options.filter(
    (_, index) => index !== optionId
  );
  var newPrasnPatra = prasnPatra;
  newPrasnPatra.sections[sectionId].questions[questionId].options = options;

  const optionLen =
    newPrasnPatra.sections[sectionId].questions[questionId].options.length;
  for (var j = 0; j < optionLen; j++) {
    //console.log(
    //   "option",
    //   newPrasnPatra.sections[sectionId].questions[questionId].options[j]
    // );
    newPrasnPatra.sections[sectionId].questions[questionId].options[
      j
    ].id = j;
  }
  return newPrasnPatra;
}
export function qcDeleteSection(sectionId, prasnPatra) {
  let sections = prasnPatra.sections;
  sections = sections.filter((_, index) => index !== sectionId);
  let newPrasnPatra = prasnPatra;
  newPrasnPatra.sections = sections;
  return newPrasnPatra;
}

export function qcAddSection(prasnPatra) {
  const section = {
    id: prasnPatra.sections.length,
    description: {
      text: "",
      attachments: [],
    },
    questions: [],
  };
  let newPrasnPatra = prasnPatra;
  newPrasnPatra.sections.push(section);
  return newPrasnPatra;
}

export function qcAddQuestion(sectionId, prasnPatra) {
  const quesLen = prasnPatra.sections[sectionId].questions.length;
  const evaluationScheme =
    quesLen > 0
      ? prasnPatra.sections[sectionId].questions[quesLen - 1].evaluationScheme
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
  let newPrasnPatra = prasnPatra;
  newPrasnPatra.sections[sectionId].questions.push(question);
  return newPrasnPatra;
}

export function qcAddOption(questionId, sectionId, prasnPatra) {
  //console.log("qd-1", prasnPatra);
  const option = {
    id: prasnPatra.sections[sectionId].questions[questionId].options.length,
    optionDescription: { text: "", attachments: [] },
    correctAnswer: "no",
    optionSpeech: null,
    answerDescription: [],
  };

  prasnPatra.sections[sectionId].questions[questionId].options.push(option);
  return prasnPatra;
}

export function qcState(
  displayPage = "home",
  secId = "NA",
  quesId = "NA",
  optionId = "NA",
  prasnPatra = qcQuizData
) {
  return {
    nav: {
      page: displayPage,
      sectionId: secId,
      questionId: quesId,
      optionId: optionId,
    },
    prasnPatra: prasnPatra,
  };
}
