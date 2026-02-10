// Form submission automation
document.getElementById("supportForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("formMsg").innerText =
    "Thank you. Your request has been recorded and will be reviewed shortly.";
});

// FAQ Chatbot Logic (AI Concept)
function getAnswer() {
  const question = document.getElementById("userQuestion").value.toLowerCase();
  let answer = "Sorry, I could not understand. Please contact support.";

  if (question.includes("appointment")) {
    answer = "You can request an appointment through the patient support form.";
  } 
  else if (question.includes("volunteer")) {
    answer = "Volunteers can register by contacting the NGO team.";
  }
  else if (question.includes("emergency")) {
    answer = "For emergencies, please contact your nearest healthcare provider immediately.";
  }

  document.getElementById("botReply").innerText = answer;
}