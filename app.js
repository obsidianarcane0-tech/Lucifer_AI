const replyEl=document.getElementById("reply");
const mic=document.getElementById("mic");
const listening=document.getElementById("listening");
const heardEl=document.getElementById("heard");
const userMessage=document.getElementById("user-message");
const input=document.getElementById("text-input");
const form=document.getElementById("chat-form");
const synth=window.speechSynthesis;
const history=[];

function speak(text){
  if(!synth)return;
  synth.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang=/[\u0900-\u097F]/.test(text)?"hi-IN":"en-IN";
  synth.speak(u);
}
function showAnswer(text,voice=true){
  replyEl.textContent=text;
  if(voice)speak(text);
}
async function askLucifer(message){
  heardEl.textContent=message; userMessage.hidden=false;
  showAnswer("LUCIFER soch raha hai...",false);
  try{
    const response=await fetch("/.netlify/functions/chat",{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({message,history:history.slice(-8)})
    });
    const data=await response.json();
    if(!response.ok)throw new Error(data.error||"Request failed ("+response.status+")");
    const answer=data.reply||"Mujhe jawab nahi mila.";
    history.push({role:"user",content:message},{role:"assistant",content:answer});
    showAnswer(answer,true);
  }catch(err){
    showAnswer("Connection error: "+err.message+". Netlify function aur OPENAI_API_KEY setting check kijiye.",false);
  }
}
function localCommand(raw){
  const s=raw.toLowerCase();
  if(/\b(time|samay|kitne baje)\b/.test(s)){
    showAnswer("Abhi "+new Date().toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"})+" baj rahe hain.");return true;
  }
  if(/\b(date|today|tareekh|tarikh)\b/.test(s)){
    showAnswer("Aaj "+new Date().toLocaleDateString("en-IN",{weekday:"long",year:"numeric",month:"long",day:"numeric"})+" hai.");return true;
  }
  if(s.includes("open youtube")||s.includes("youtube kholo")){showAnswer("YouTube khol raha hoon.");window.open("https://m.youtube.com","_blank");return true;}
  if(s.includes("open google")||s.includes("google kholo")){showAnswer("Google khol raha hoon.");window.open("https://google.com","_blank");return true;}
  return false;
}
function submitMessage(raw){
  const message=raw.trim();if(!message)return;
  input.value="";
  if(!localCommand(message))askLucifer(message);
}
form.addEventListener("submit",e=>{e.preventDefault();submitMessage(input.value)});
document.querySelectorAll("[data-command]").forEach(b=>b.addEventListener("click",()=>submitMessage(b.dataset.command)));
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){
 const recognition=new SR();recognition.lang="hi-IN";recognition.interimResults=false;recognition.maxAlternatives=1;
 recognition.onstart=()=>{document.querySelector(".core").classList.add("active");listening.textContent="LISTENING...";};
 recognition.onend=()=>{document.querySelector(".core").classList.remove("active");listening.textContent="TAP TO SPEAK";};
 recognition.onerror=()=>{listening.textContent="MIC ERROR · TRY AGAIN";};
 recognition.onresult=e=>submitMessage(e.results[0][0].transcript);
 mic.addEventListener("click",()=>{try{recognition.start()}catch(e){}});
}else{mic.addEventListener("click",()=>showAnswer("Is browser mein voice recognition available nahi hai. Chrome mein try kijiye."));}
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
