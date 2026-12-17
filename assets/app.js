/* CodeLab shared data and behavior — progress is shared by all three pages. */
(() => {
"use strict";
const STORAGE_KEY = "codelab-shared-progress-v4";
const blocks = [
 {id:"start",name:"La pornirea programului",cat:"event",group:"Evenimente",desc:"Pornește secvența de instrucțiuni când rulezi programul."},
 {id:"key",name:"Când apăs tasta spațiu",cat:"event",group:"Evenimente",desc:"Declanșează o acțiune la apăsarea tastei spațiu."},
 {id:"say",name:"Spune „Salut!”",cat:"looks",group:"Aspect",desc:"Afișează mesajul Salut!."},
 {id:"say2",name:"Spune „Bravo!”",cat:"looks",group:"Aspect",desc:"Afișează mesajul Bravo!."},
 {id:"hide",name:"Ascunde personajul",cat:"looks",group:"Aspect",desc:"Face personajul invizibil."},
 {id:"show",name:"Arată personajul",cat:"looks",group:"Aspect",desc:"Face personajul vizibil."},
 {id:"move10",name:"Mergi 10 pași",cat:"motion",group:"Mișcare",desc:"Mută personajul înainte cu 10 pași."},
 {id:"turn15",name:"Rotește 15°",cat:"motion",group:"Mișcare",desc:"Rotește personajul cu 15 grade."},
 {id:"wait1",name:"Așteaptă 1 secundă",cat:"control",group:"Control",desc:"Pune programul în pauză timp de o secundă."},
 {id:"repeat",name:"Repetă de 3 ori",cat:"control",group:"Control",desc:"Repetă instrucțiunile următoare de trei ori."},
 {id:"forever",name:"Repetă la nesfârșit",cat:"control",group:"Control",desc:"Repetă continuu instrucțiunile următoare."},
 {id:"if",name:"Dacă ... atunci",cat:"control",group:"Control",desc:"Execută instrucțiunile următoare numai dacă o condiție este adevărată."},
 {id:"touch",name:"Dacă ating marginea",cat:"sensing",group:"Detectare",desc:"Verifică dacă personajul atinge marginea scenei."},
 {id:"set",name:"Setează scorul la 0",cat:"variable",group:"Variabile",desc:"Inițializează variabila scor cu valoarea zero."},
 {id:"change",name:"Schimbă scorul cu 1",cat:"variable",group:"Variabile",desc:"Adaugă un punct la valoarea scorului."}
];
const challenges = [
 {title:"Primul salut",short:"Afișează primul mesaj.",instruction:"Când programul pornește, personajul trebuie să afișeze mesajul „Salut!”.",goal:"La rulare, în rezultat trebuie să apară mesajul „Salut!”.",hint:"Adaugă mai întâi blocul „La pornirea programului”, apoi blocul care afișează mesajul.",solution:["start","say"],level:0},
 {title:"Primii pași",short:"Pune personajul în mișcare.",instruction:"Când programul pornește, personajul trebuie să se deplaseze înainte cu 10 pași.",goal:"Programul pornește și execută o mișcare de 10 pași.",hint:"Blocul de pornire se adaugă primul. După el, adaugă blocul „Mergi 10 pași”.",solution:["start","move10"],level:0},
 {title:"O mică rotire",short:"Schimbă direcția personajului.",instruction:"La pornirea programului, personajul trebuie să se rotească spre dreapta cu 15 grade.",goal:"După pornire, programul execută o rotire de 15 grade.",hint:"Folosește blocul „La pornirea programului”, apoi blocul „Rotește 15°”.",solution:["start","turn15"],level:0},
 {title:"Pauză de program",short:"Afișează două mesaje cu o pauză.",instruction:"Când programul pornește, personajul trebuie să spună „Salut!”, să aștepte o secundă, apoi să spună „Bravo!”.",goal:"Mesajele apar în ordinea cerută, cu o pauză de o secundă între ele.",hint:"Așază blocul de așteptare între cele două blocuri de mesaj.",solution:["start","say","wait1","say2"],level:0},
 {title:"Apariție și dispariție",short:"Controlează vizibilitatea personajului.",instruction:"Când programul pornește, personajul trebuie mai întâi să dispară, apoi să reapară.",goal:"Blocul „Ascunde personajul” trebuie executat înainte de „Arată personajul”.",hint:"Folosește cele două blocuri din categoria Aspect, după blocul de pornire.",solution:["start","hide","show"],level:0},
 {title:"Repetă mișcarea",short:"Folosește o instrucțiune repetitivă.",instruction:"Când programul pornește, personajul trebuie să execute de trei ori mișcarea de 10 pași.",goal:"Programul începe, apoi repetă instrucțiunea de mișcare de trei ori.",hint:"Adaugă blocul de repetare înaintea blocului de mișcare.",solution:["start","repeat","move10"],level:1},
 {title:"Dansatorul",short:"Combină repetarea cu rotirea.",instruction:"Când programul pornește, personajul trebuie să repete de trei ori o rotire de 15 grade.",goal:"Blocul de repetare vine înaintea blocului de rotire.",hint:"Folosește blocul „Repetă de 3 ori” și apoi blocul „Rotește 15°”.",solution:["start","repeat","turn15"],level:1},
 {title:"Mișcare continuă",short:"Creează o mișcare continuă.",instruction:"Când programul pornește, personajul trebuie să se deplaseze continuu înainte.",goal:"Folosește blocul de repetare la nesfârșit înaintea blocului de mișcare.",hint:"O buclă fără sfârșit repetă instrucțiunile până când programul este oprit.",solution:["start","forever","move10"],level:1},
 {title:"Detectivul marginii",short:"Folosește o condiție de detectare.",instruction:"Când programul pornește, verifică dacă personajul atinge marginea scenei.",goal:"Programul trebuie să pornească, să verifice condiția și să folosească blocul de detectare a marginii.",hint:"Pune blocul „Dacă ... atunci” înaintea blocului „Dacă ating marginea”.",solution:["start","if","touch"],level:1},
 {title:"Scorul inițial",short:"Inițializează scorul jocului.",instruction:"Când programul pornește, valoarea variabilei „scor” trebuie setată la 0.",goal:"După pornire, scorul este inițializat cu valoarea zero.",hint:"Alege blocul „Setează scorul la 0”.",solution:["start","set"],level:1},
 {title:"Adună puncte",short:"Modifică valoarea unei variabile.",instruction:"Când programul pornește, setează scorul la 0, apoi adaugă un punct.",goal:"Inițializează scorul înainte să îi modifici valoarea.",hint:"Ordinea corectă este: pornire, setare la zero, adăugare punct.",solution:["start","set","change"],level:2},
 {title:"Reacție la tastă",short:"Răspunde la apăsarea unei taste.",instruction:"Când utilizatorul apasă tasta spațiu, personajul trebuie să se deplaseze înainte cu 10 pași.",goal:"Folosește evenimentul pentru tasta spațiu, urmat de blocul de mișcare.",hint:"Pentru acest exercițiu nu folosi blocul de pornire generală. Folosește evenimentul pentru tasta spațiu.",solution:["key","move10"],level:2},
 {title:"Condiția isteață",short:"Combină o condiție cu un mesaj.",instruction:"Când programul pornește, verifică o condiție și, dacă aceasta este îndeplinită, afișează mesajul „Bravo!”.",goal:"Folosește blocul de condiție înaintea blocului care afișează mesajul.",hint:"Alege blocul „Dacă ... atunci”, apoi blocul „Spune Bravo!”.",solution:["start","if","say2"],level:2},
 {title:"Mini-animație",short:"Construiește o succesiune repetitivă.",instruction:"Când programul pornește, personajul trebuie să repete de trei ori următoarele acțiuni: să meargă 10 pași și să se rotească 15 grade.",goal:"Folosește pornirea, repetarea, mișcarea și rotirea, în această ordine.",hint:"Mai întâi vine blocul de repetare. Apoi adaugă cele două acțiuni în ordinea din cerință.",solution:["start","repeat","move10","turn15"],level:2},
 {title:"Creator de joc",short:"Construiește un program cu scor și mișcare.",instruction:"Când programul pornește, setează scorul la 0. Apoi repetă de trei ori următoarele acțiuni: deplasează personajul cu 10 pași și adaugă un punct la scor.",goal:"Programul trebuie să pornească, să inițializeze scorul, apoi să repete mișcarea și adăugarea punctului.",hint:"Urmează pașii în ordine: pornire, setare scor, repetare, mișcare, schimbare scor.",solution:["start","set","repeat","move10","change"],level:2}
];
const $ = id => document.getElementById(id);
let state = {
 current:0, placed:[], done:[], quizDone:[],
 quizIndex:0, quizRunCorrect:0, quizEarnedThisRun:0, quizStarted:false,
 quizSelected:null, quizCurrentCorrect:false, quizCurrentAwarded:false,
 xp:0, streak:0, page:"dashboard", lastBonus:0, lastAward:0, lastCompleted:-1
};
let dragSourceIndex = null;
const pageName = document.body.dataset.page || "dashboard";
const quizQuestions = [
 {id:"cyber-password",topic:"cyber",question:"Care dintre aceste parole este cea mai sigură?",options:["Mara2012","12345678","O parolă lungă, greu de ghicit și diferită pentru fiecare cont."],correct:2,explain:"O parolă lungă și diferită pentru fiecare cont este mai greu de ghicit. Nu o împărtăși cu alte persoane."},
 {id:"cyber-link",topic:"cyber",question:"Primești un mesaj de la un necunoscut, cu un link pe care nu îl recunoști. Ce faci?",options:["Deschid linkul ca să văd unde duce.","Nu deschid linkul și verific mesajul cu o persoană de încredere.","Trimit mesajul mai departe tuturor prietenilor."],correct:1,explain:"Linkurile necunoscute pot duce la pagini false sau periculoase. Nu le deschide și cere ajutor dacă nu ești sigur."},
 {id:"cyber-private",topic:"cyber",question:"Care dintre aceste informații trebuie păstrate private?",options:["Parola și adresa de acasă.","Culoarea mea preferată.","Numele unui film care îmi place."],correct:0,explain:"Parola, adresa, numărul de telefon și alte date personale nu trebuie publicate sau trimise necunoscuților."},
 {id:"cyber-message",topic:"cyber",question:"Primești un mesaj care spune că ți-ai câștigat un premiu, dar îți cere parola. Ce faci?",options:["Trimit parola, ca să primesc premiul.","Dau click pe toate linkurile din mesaj.","Nu trimit parola. Un serviciu serios nu ar trebui să ți-o ceară prin mesaj."],correct:2,explain:"Nu trimite niciodată parola prin mesaje. Oprește conversația și verifică situația cu un adult sau cu serviciul oficial."},
 {id:"ai-meaning",topic:"ai",question:"Ce înseamnă inteligență artificială (AI)?",options:["Un robot care este întotdeauna omenește inteligent.","O tehnologie care poate analiza informații și ajuta la anumite sarcini.","Un program care funcționează numai fără internet."],correct:1,explain:"AI este o tehnologie care poate găsi tipare în informații și poate ajuta la sarcini precum traducerea sau generarea de idei."},
 {id:"ai-mistakes",topic:"ai",question:"Poate un instrument AI să ofere informații greșite?",options:["Nu, AI are întotdeauna dreptate.","Da. Este bine să verific informațiile importante.","Nu, pentru că AI știe absolut tot."],correct:1,explain:"AI poate face greșeli sau poate inventa detalii. Verifică informațiile importante în surse de încredere."},
 {id:"ai-privacy",topic:"ai",question:"O aplicație AI îți cere parola sau adresa de acasă. Ce faci?",options:["Introduc toate datele cerute.","Trimit parola, dar nu și adresa.","Nu ofer date personale și cer sfatul unei persoane de încredere dacă nu sunt sigur."],correct:2,explain:"Nu introduce parole, adrese sau alte date private într-un instrument AI. Folosește aplicațiile cu grijă."},
 {id:"ai-homework",topic:"ai",question:"Cum este cel mai bine să folosești AI pentru o temă?",options:["Copiez răspunsul fără să îl citesc.","Îl folosesc pentru explicații și idei, apoi verific și scriu cu propriile cuvinte.","Cred automat tot ce spune."],correct:1,explain:"AI poate fi un ajutor pentru învățare. Este important să înțelegi răspunsul, să îl verifici și să lucrezi cu propriile cuvinte."}
];

function normalizeState(data){
 const done = Array.isArray(data.done) ? [...new Set(data.done.filter(n=>Number.isInteger(n)&&n>=0&&n<15))].sort((a,b)=>a-b) : [];
 const firstIncomplete = challenges.findIndex((c,i)=>!done.includes(i));
 const savedCurrent = Number.isInteger(data.current) ? Math.max(0, Math.min(14, data.current)) : 0;
 const current = firstIncomplete === -1 ? 14 : Math.min(savedCurrent, firstIncomplete);
 const placed = Array.isArray(data.placed) ? data.placed.filter(id=>blocks.some(b=>b.id===id)).slice(0,60) : [];
 const quizDone = Array.isArray(data.quizDone) ? [...new Set(data.quizDone.filter(id=>quizQuestions.some(q=>q.id===id)))] : [];
 // Versiunile anterioare aveau întrebări separate, nu un joc pe rând.
 // La prima deschidere a jocului nou, începe de la întrebarea 1; punctele vechi rămân păstrate.
 const quizIndex = Number.isInteger(data.quizIndex) ? Math.max(0,Math.min(quizQuestions.length,data.quizIndex)) : 0;
 return {
  current, placed, done, quizDone,
  quizIndex,
  quizRunCorrect:Number.isFinite(data.quizRunCorrect)?Math.max(0,Math.min(quizQuestions.length,data.quizRunCorrect)):0,
  quizEarnedThisRun:Number.isFinite(data.quizEarnedThisRun)?Math.max(0,data.quizEarnedThisRun):0,
  quizStarted:Boolean(data.quizStarted),
  quizSelected:Number.isInteger(data.quizSelected)?data.quizSelected:null,
  quizCurrentCorrect:Boolean(data.quizCurrentCorrect),
  quizCurrentAwarded:Boolean(data.quizCurrentAwarded),
  xp:Number.isFinite(data.xp)?Math.max(0,data.xp):done.length*10,
  streak:Number.isFinite(data.streak)?Math.max(0,data.streak):done.length,
  page:["dashboard","editor","guide"].includes(data.page)?data.page:"dashboard",
  lastBonus:Number.isFinite(data.lastBonus)?data.lastBonus:0,
  lastAward:Number.isFinite(data.lastAward)?data.lastAward:0,
  lastCompleted:Number.isInteger(data.lastCompleted)?data.lastCompleted:-1
 };
}
function loadState(){
 try{
  const raw=localStorage.getItem(STORAGE_KEY);
  if(raw){state=normalizeState(JSON.parse(raw));return;}
  // Migrează progresul creat de versiunea anterioară CodeLab v3.
  const legacy=localStorage.getItem("codelab-informatica-state-v3");
  if(legacy){
   state=normalizeState(JSON.parse(legacy));
   state.streak=state.done.length;
   saveState();
  }
 }catch(e){/* Site-ul rămâne funcțional și dacă stocarea locală nu este disponibilă. */}
}
function saveState(){
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
 catch(e){toast("Browserul nu a permis salvarea progresului.");}
}
function levelName(n){return ["Începător","Explorator","Creator"][n]||"Creator";}
function currentChallenge(){return challenges[state.current];}
function firstIncomplete(){return challenges.findIndex((c,i)=>!state.done.includes(i));}
function badgeForXp(xp){
 if(xp>=150)return {name:"Maestru",className:"rank-master",next:null};
 if(xp>=100)return {name:"Expert",className:"rank-expert",next:150};
 if(xp>=50)return {name:"Constructor",className:"rank-builder",next:100};
 if(xp>=20)return {name:"Explorator",className:"rank-explorer",next:50};
 return {name:"Începător",className:"",next:20};
}
function updateHeader(){
 const badge=badgeForXp(state.xp);
 document.querySelectorAll("[data-xp]").forEach(el=>el.textContent=state.xp);
 document.querySelectorAll("[data-streak]").forEach(el=>el.textContent=state.streak);
 document.querySelectorAll("[data-badge]").forEach(el=>{
  el.className="rank-badge "+badge.className;
  el.innerHTML='<span class="rank-dot"></span><span>'+badge.name+'</span>';
  el.title=badge.next?"Următoarea insignă se deblochează la "+badge.next+" XP":"Ai deblocat toate insignele!";
 });
}
function toast(message){
 let el=document.querySelector(".toast");
 if(!el){el=document.createElement("div");el.className="toast";document.body.appendChild(el);}
 el.textContent=message;
 clearTimeout(toast.timer);
 toast.timer=setTimeout(()=>el.remove(),3000);
}
function setActiveNav(){
 document.querySelectorAll(".nav a").forEach(a=>{
  const href=a.getAttribute("href");
  const active=(pageName==="dashboard"&&href==="index.html")||
   (pageName==="editor"&&href==="editor.html")||
   (pageName==="guide"&&href==="guide.html")||
   (pageName==="cyber-ai"&&href==="cybersecurity-ai.html");
  a.classList.toggle("active",active);
  if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
}
function updateDashboard(){
 const total=state.done.length,pct=Math.round(total/15*100);
 if($("summaryDone"))$("summaryDone").textContent=total+" / 15";
 if($("summaryPercent"))$("summaryPercent").textContent=pct+"%";
 if($("summaryXp"))$("summaryXp").textContent=state.xp+" XP";
 if($("summaryStreak"))$("summaryStreak").textContent=state.streak;
 for(let l=0;l<3;l++){
  const n=state.done.filter(i=>challenges[i].level===l).length;
  if($("levelCount"+l))$("levelCount"+l).textContent=n+" / 5";
  if($("levelBar"+l))$("levelBar"+l).style.width=(n/5*100)+"%";
 }
 const next=firstIncomplete();
 const index=next===-1?14:next,c=challenges[index];
 if($("currentMeta"))$("currentMeta").textContent=next===-1?"CURS COMPLETAT":"PROVOCAREA "+(index+1)+" · "+levelName(c.level).toUpperCase();
 if($("currentTitle"))$("currentTitle").textContent=next===-1?"Ai terminat CodeLab!":c.title;
 if($("currentDescription"))$("currentDescription").textContent=next===-1?"Ai rezolvat toate cele 15 provocări. Felicitări!":c.short;
 if($("continueBtn"))$("continueBtn").textContent=next===-1?"Revizuiește ultima provocare":"Continuă lecția →";
 const badge=badgeForXp(state.xp);
 if($("badgeProgress"))$("badgeProgress").textContent=badge.next?Math.max(0,badge.next-state.xp)+" XP până la următoarea insignă":"Toate insignele deblocate";
 if($("badgeName"))$("badgeName").textContent=badge.name;
}
function goToEditor(){
 const next=firstIncomplete();
 if(next!==-1 && state.current!==next){
  state.current=next;
  state.placed=[];
 }
 saveState();
 window.location.href="editor.html";
}
function paletteForCurrent(){
 const level=currentChallenge().level;
 return blocks.filter(b=>{
  if(level===0)return ["start","say","say2","hide","show","move10","turn15","wait1"].includes(b.id);
  if(level===1)return b.cat!=="variable" || b.id==="set";
  return true;
 });
}
function renderPalette(){
 const host=$("blockPalette");if(!host)return;
 const items=paletteForCurrent(),groups=[...new Set(items.map(b=>b.group))];
 host.innerHTML=groups.map(group=>{
  const list=items.filter(b=>b.group===group);
  return '<div class="block-group"><div class="group-name">'+group+'</div><div class="block-options">'+list.map(b=>
   '<button class="code-block palette-block '+b.cat+'" type="button" data-block="'+b.id+'" title="'+b.desc+'">'+b.name+'</button>'
  ).join("")+'</div></div>';
 }).join("");
 host.querySelectorAll("[data-block]").forEach(button=>button.addEventListener("click",()=>addBlock(button.dataset.block)));
}
function renderStack(){
 const host=$("workspace");if(!host)return;
 $("blockCount").textContent=state.placed.length+" "+(state.placed.length===1?"bloc":"blocuri");
 if(state.placed.length===0){
  host.innerHTML='<div class="empty-state"><div><b>Zona de programare este goală</b>Adaugă primul bloc din biblioteca din stânga.</div></div>';
  return;
 }
 host.innerHTML='<div class="stack">'+state.placed.map((id,index)=>{
  const block=blocks.find(b=>b.id===id);
  return '<div class="stack-item" draggable="true" data-index="'+index+'">'+
   '<button class="code-block '+block.cat+'" type="button" tabindex="-1">'+block.name+'</button>'+
   '<div class="stack-tools">'+
    '<button type="button" data-action="up" data-index="'+index+'" aria-label="Mută blocul în sus" title="Mută în sus" '+(index===0?"disabled":"")+'>↑</button>'+
    '<button type="button" data-action="down" data-index="'+index+'" aria-label="Mută blocul în jos" title="Mută în jos" '+(index===state.placed.length-1?"disabled":"")+'>↓</button>'+
    '<button type="button" class="remove" data-action="remove" data-index="'+index+'" aria-label="Elimină blocul" title="Elimină">×</button>'+
   '</div></div>';
 }).join("")+'</div>';
 host.querySelectorAll("[data-action]").forEach(button=>button.addEventListener("click",()=>{
  const i=Number(button.dataset.index),action=button.dataset.action;
  if(action==="up"&&i>0)[state.placed[i-1],state.placed[i]]=[state.placed[i],state.placed[i-1]];
  if(action==="down"&&i<state.placed.length-1)[state.placed[i+1],state.placed[i]]=[state.placed[i],state.placed[i+1]];
  if(action==="remove")state.placed.splice(i,1);
  afterEdit();
 }));
 host.querySelectorAll(".stack-item").forEach(item=>{
  item.addEventListener("dragstart",e=>{
   dragSourceIndex=Number(item.dataset.index);item.classList.add("dragging");
   e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",String(dragSourceIndex));
  });
  item.addEventListener("dragend",()=>{dragSourceIndex=null;item.classList.remove("dragging");host.querySelectorAll(".drop-target").forEach(x=>x.classList.remove("drop-target"));});
  item.addEventListener("dragover",e=>{e.preventDefault();item.classList.add("drop-target");e.dataTransfer.dropEffect="move";});
  item.addEventListener("dragleave",()=>item.classList.remove("drop-target"));
  item.addEventListener("drop",e=>{
   e.preventDefault();e.stopPropagation();item.classList.remove("drop-target");
   const from=dragSourceIndex,to=Number(item.dataset.index);
   if(from===null||from===to)return;
   const moved=state.placed.splice(from,1)[0];state.placed.splice(to,0,moved);afterEdit();
  });
 });
}
function afterEdit(){
 saveState();renderStack();
 if($("feedback")){$("feedback").textContent="";$("feedback").className="feedback";}
 if($("consoleState"))$("consoleState").textContent="Program modificat";
 if($("consoleBody"))$("consoleBody").innerHTML='<div class="console-placeholder"><span class="console-prompt">›_</span><span>Rulează programul pentru a vedea rezultatul aici.</span></div>';
}
function addBlock(id){state.placed.push(id);afterEdit();}
function renderChallenge(){
 if(!$("taskTitle"))return;
 const c=currentChallenge();
 $("taskTag").textContent="NIVEL "+(c.level+1)+" · PROVOCAREA "+(state.current+1);
 $("taskTitle").textContent=c.title;$("taskInstruction").textContent=c.instruction;$("taskGoal").textContent=c.goal;$("taskHint").textContent=c.hint;
 $("taskState").textContent=state.done.includes(state.current)?"Finalizată":"În lucru";
 $("progressCount").textContent=state.done.length+" din 15 provocări finalizate";
 $("courseProgress").style.width=(state.done.length/15*100)+"%";
 $("progressLabel").textContent="PROGRESUL CURSULUI · "+levelName(c.level).toUpperCase();
 renderPalette();renderStack();renderCompletion();
}
function renderCompletion(){
 const panel=$("completionPanel");if(!panel)return;
 const done=state.done.includes(state.current),isLast=state.current===14;
 panel.classList.toggle("show",done);
 if(done){
  $("completionTitle").textContent=isLast?"Ai terminat CodeLab!":"Provocare rezolvată!";
  $("completionText").textContent=isLast?"Ai finalizat toate cele 15 provocări.":"Următoarea provocare este acum deblocată.";
  $("nextChallengeBtn").textContent=isLast?"Înapoi la parcurs":"Următoarea provocare →";
  const bonusNote=$("bonusNote");
  if(bonusNote){
   bonusNote.hidden=!(state.lastCompleted===state.current && state.lastBonus>0);
   bonusNote.textContent=bonusNote.hidden?"":"Bonus de serie obținut: +"+state.lastBonus+" XP.";
  }
 }
}
function outputLine(number,message,type=""){
 return '<div class="console-line"><span class="console-step">'+String(number).padStart(2,"0")+'</span><span class="console-message '+type+'">'+message+'</span></div>';
}
function runProgram(){
 if(!$("consoleBody"))return;
 if(!state.placed.length){
  $("consoleState").textContent="Lipsesc blocurile";
  $("consoleBody").innerHTML='<div class="console-line"><span class="console-step">!</span><span class="console-message warning">Adaugă cel puțin un bloc înainte să rulezi programul.</span></div>';
  return;
 }
 const messages={
  start:"Programul a pornit.",key:"Se așteaptă apăsarea tastei spațiu.",
  say:'Personajul afișează: „Salut!”.',say2:'Personajul afișează: „Bravo!”.',
  move10:"Personajul se deplasează înainte cu 10 pași.",turn15:"Personajul se rotește cu 15 grade.",
  wait1:"Programul așteaptă 1 secundă.",repeat:"Începe o repetiție de 3 ori.",
  forever:"Începe o buclă fără sfârșit.",if:"Se verifică o condiție.",
  touch:"Se verifică atingerea marginii.",set:"Variabila scor este setată la 0.",
  change:"Variabila scor crește cu 1.",hide:"Personajul devine invizibil.",show:"Personajul devine vizibil."
 };
 $("consoleBody").innerHTML=state.placed.map((id,i)=>outputLine(i+1,messages[id]||"Se execută "+id+".",["say","say2"].includes(id)?"output":"")).join("");
 $("consoleState").textContent="Simulare finalizată";
}
function checkSolution(){
 const expected=currentChallenge().solution;
 const correct=state.placed.length===expected.length&&state.placed.every((id,i)=>id===expected[i]);
 if(correct){
  const wasDone=state.done.includes(state.current);
  let award=0,bonus=0;
  if(!wasDone){
   state.done.push(state.current);state.done.sort((a,b)=>a-b);
   state.streak+=1;award=10;bonus=state.streak%3===0?5:0;
   state.xp+=award+bonus;state.lastAward=award+bonus;state.lastBonus=bonus;state.lastCompleted=state.current;
  }
  $("feedback").textContent=wasDone?"Soluție corectă. Lecția este deja finalizată.":"Corect! +"+(award+bonus)+" XP";
  $("feedback").className="feedback good";$("taskState").textContent="Finalizată";
  updateHeader();updateDashboard();renderCompletion();saveState();
  if(!$("consoleBody").querySelector(".console-line"))runProgram();
  if(!wasDone){
   const msg=bonus?("Provocare rezolvată: +10 XP și bonus de serie +5 XP! Serie: "+state.streak+"."):"Provocare rezolvată: +10 XP. Serie: "+state.streak+".";
   toast(msg);
   if(bonus){const b=$("bonusNote");if(b){b.textContent="Bonus de serie: +5 XP pentru 3 provocări consecutive.";b.hidden=false;}}
  }
 }else{
  $("feedback").textContent="Soluția nu este încă exactă. Verifică instrucțiunile și ordinea blocurilor.";
  $("feedback").className="feedback bad";
 }
}
function goNext(){
 if(!state.done.includes(state.current))return;
 if(state.current<14)state.current++;
 state.placed=[];saveState();renderChallenge();updateDashboard();
 if($("feedback")){$("feedback").textContent="";$("feedback").className="feedback";}
 if($("consoleState"))$("consoleState").textContent="Așteaptă rularea";
 if($("consoleBody"))$("consoleBody").innerHTML='<div class="console-placeholder"><span class="console-prompt">›_</span><span>Rulează programul pentru a vedea rezultatul aici.</span></div>';
 window.scrollTo({top:0,behavior:"smooth"});
}
function renderGuide(){
 const host=$("guideGrid");if(!host)return;
 host.innerHTML=blocks.map(b=>'<article class="guide-card"><span class="code-block '+b.cat+'">'+b.name+'</span><h3>'+b.group+'</h3><p>'+b.desc+'</p></article>').join("");
}
function initDashboard(){
 updateHeader();updateDashboard();
 if($("continueBtn"))$("continueBtn").addEventListener("click",goToEditor);
}
function initEditor(){
 updateHeader();
 renderChallenge();
 if($("runBtn"))$("runBtn").addEventListener("click",runProgram);
 if($("checkBtn"))$("checkBtn").addEventListener("click",checkSolution);
 if($("clearBtn"))$("clearBtn").addEventListener("click",()=>{state.placed=[];afterEdit();});
 if($("nextChallengeBtn"))$("nextChallengeBtn").addEventListener("click",()=>{
  if(state.current===14&&state.done.includes(14)){window.location.href="index.html";return;}
  goNext();
 });
 const workspace=$("workspace");
 if(workspace){
  workspace.addEventListener("dragover",e=>{e.preventDefault();workspace.classList.add("drag-over");e.dataTransfer.dropEffect="move";});
  workspace.addEventListener("dragleave",e=>{if(e.target===workspace)workspace.classList.remove("drag-over");});
  workspace.addEventListener("drop",e=>{
   e.preventDefault();workspace.classList.remove("drag-over");
   const from=dragSourceIndex;if(from===null)return;
   const moved=state.placed.splice(from,1)[0];state.placed.push(moved);afterEdit();
  });
 }
 if(state.done.includes(state.current))renderCompletion();
}
function initGuide(){updateHeader();renderGuide();}
function renderQuizGame(){
 const host=$("quizGame");
 if(!host)return;
 const total=quizQuestions.length;
 const mastered=state.quizDone.length;
 if($("quizMastery"))$("quizMastery").textContent=mastered+" / "+total;
 if(!state.quizStarted){
  host.innerHTML='<section class="game-intro">'+
   '<div class="game-intro-mark">8</div><div class="game-intro-copy">'+
   '<div class="eyebrow">JOC DE VERIFICARE</div><h2>Ești pregătit pentru provocare?</h2>'+
   '<p>Răspunde la 8 întrebări scurte despre siguranța online și inteligența artificială. Primești feedback după fiecare răspuns și 5 XP pentru fiecare întrebare rezolvată corect pentru prima dată.</p>'+
   '<div class="game-facts"><span>8 întrebări</span><span>2 teme</span><span>5 XP / răspuns nou corect</span></div></div>'+
   '<div class="game-intro-action"><div class="mastery-mini"><strong>'+mastered+' / '+total+'</strong><span>întrebări stăpânite</span></div><button class="btn btn-primary" id="startQuizBtn">'+(mastered?'Joacă din nou':'Începe jocul')+' →</button></div></section>';
  $("startQuizBtn").addEventListener("click",startQuiz);
  return;
 }
 if(state.quizIndex>=total){
  const score=state.quizRunCorrect;
  const perfect=score===total;
  host.innerHTML='<section class="game-result">'+
   '<div class="result-icon">'+(perfect?'★':'✓')+'</div><div class="eyebrow">JOC ÎNCHEIAT</div>'+
   '<h2>'+(perfect?'Excelent! Ai răspuns corect la toate întrebările.':'Ai terminat provocarea!')+'</h2>'+
   '<p class="result-subtitle">Ai repetat noțiuni importante despre siguranța online și AI.</p>'+
   '<div class="result-score"><strong>'+score+'<span> / '+total+'</span></strong><small>răspunsuri corecte în această rundă</small></div>'+
   '<div class="result-stats"><div><strong>'+state.quizEarnedThisRun+'</strong><span>XP câștigate acum</span></div><div><strong>'+mastered+' / '+total+'</strong><span>întrebări stăpânite</span></div></div>'+
   '<div class="result-actions"><button class="btn btn-primary" id="replayQuizBtn">Joacă din nou</button><a class="btn btn-secondary" href="index.html">Înapoi la parcurs</a></div>'+
   '<p class="result-footnote">La repetarea jocului poți exersa din nou, dar XP se acordă o singură dată pentru fiecare întrebare.</p></section>';
  $("replayQuizBtn").addEventListener("click",replayQuiz);
  return;
 }
 const q=quizQuestions[state.quizIndex];
 const alreadyMastered=state.quizDone.includes(q.id);
 const answered=state.quizCurrentCorrect;
 const letters=["A","B","C"];
 const optionMarkup=q.options.map((option,i)=>{
  let cls="game-option";
  if(answered&&i===q.correct)cls+=" is-correct";
  else if(answered)cls+=" is-muted";
  else if(state.quizSelected===i)cls+=" is-wrong";
  return '<button type="button" class="'+cls+'" data-quiz-answer="'+i+'" '+(answered?'disabled':'')+'>'+
   '<span class="game-option-letter">'+letters[i]+'</span><span class="game-option-text">'+option+'</span>'+
   (answered&&i===q.correct?'<span class="game-option-mark">✓</span>':'')+'</button>';
 }).join('');
 const topic=q.topic==="cyber"?"CYBERSECURITY":"INTELIGENȚĂ ARTIFICIALĂ";
 const feedback=answered?'<div class="answer-feedback correct"><strong>Răspuns corect!</strong><p>'+q.explain+'</p>'+(state.quizCurrentAwarded?'<small>Ai primit 5 XP pentru acest răspuns.</small>':'<small>Ai rezolvat deja această întrebare. XP nu se acordă din nou.</small>')+'</div>':
  (state.quizSelected!==null?'<div class="answer-feedback wrong"><strong>Nu chiar. Mai încearcă.</strong><p>Citește variantele încă o dată și alege răspunsul care ți se pare cel mai potrivit.</p></div>':'<div class="answer-placeholder">Selectează un răspuns pentru a continua.</div>');
 host.innerHTML='<section class="game-play">'+
  '<div class="game-progress-head"><div><span class="eyebrow">'+topic+'</span><h2>Întrebarea '+(state.quizIndex+1)+'</h2></div><div class="game-score"><strong>'+state.quizRunCorrect+'</strong><span> / '+total+' corecte</span></div></div>'+
  '<div class="game-progress-track"><span style="width:'+((state.quizIndex+(answered?1:0))/total*100)+'%"></span></div>'+
  '<div class="game-question-panel"><div class="question-number">ÎNTREBAREA '+String(state.quizIndex+1).padStart(2,"0")+' DIN '+total+'</div><h3>'+q.question+'</h3>'+
  '<div class="game-options">'+optionMarkup+'</div>'+feedback+
  '<div class="game-controls"><span class="game-mastered">'+(alreadyMastered?'Întrebare rezolvată anterior':'Valoare: 5 XP')+'</span><button class="btn btn-primary" id="nextQuizBtn" '+(!answered?'disabled':'')+'>'+(state.quizIndex===total-1?'Vezi rezultatul':'Următoarea întrebare')+' →</button></div></div>'+
  '<div class="game-bottom-note">Sfat: citește explicația după fiecare răspuns. Scopul jocului este să înțelegi, nu doar să ghicești.</div></section>';
 host.querySelectorAll("[data-quiz-answer]").forEach(button=>button.addEventListener("click",()=>answerQuiz(Number(button.dataset.quizAnswer))));
 const nextButton=$("nextQuizBtn");
 if(nextButton)nextButton.addEventListener("click",nextQuizQuestion);
}
function startQuiz(){
 state.quizStarted=true;
 if(state.quizIndex>=quizQuestions.length)state.quizIndex=0;
 state.quizRunCorrect=0;state.quizEarnedThisRun=0;state.quizSelected=null;state.quizCurrentCorrect=false;state.quizCurrentAwarded=false;
 saveState();renderQuizGame();
}
function replayQuiz(){
 state.quizIndex=0;state.quizRunCorrect=0;state.quizEarnedThisRun=0;state.quizSelected=null;state.quizCurrentCorrect=false;state.quizCurrentAwarded=false;state.quizStarted=true;
 saveState();renderQuizGame();
}
function answerQuiz(answer){
 if(state.quizCurrentCorrect)return;
 const q=quizQuestions[state.quizIndex];
 if(!q||!Number.isInteger(answer)||answer<0||answer>=q.options.length)return;
 state.quizSelected=answer;
 if(answer!==q.correct){
  saveState();renderQuizGame();return;
 }
 state.quizCurrentCorrect=true;
 state.quizRunCorrect+=1;
 state.quizCurrentAwarded=!state.quizDone.includes(q.id);
 if(state.quizCurrentAwarded){
  const previousBadge=badgeForXp(state.xp).name;
  state.quizDone.push(q.id);state.xp+=5;state.quizEarnedThisRun+=5;
  saveState();updateHeader();
  const nextBadge=badgeForXp(state.xp).name;
  if(nextBadge!==previousBadge)toast("Insignă nouă deblocată: "+nextBadge+"!");
 }else saveState();
 renderQuizGame();
}
function nextQuizQuestion(){
 if(!state.quizCurrentCorrect)return;
 state.quizIndex+=1;state.quizSelected=null;state.quizCurrentCorrect=false;state.quizCurrentAwarded=false;
 saveState();renderQuizGame();
}
function initCyberAi(){updateHeader();renderQuizGame();}
loadState();setActiveNav();
if(pageName==="dashboard")initDashboard();
if(pageName==="editor")initEditor();
if(pageName==="guide")initGuide();
if(pageName==="cyber-ai")initCyberAi();
})();