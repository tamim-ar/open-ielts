import sample from "../../data/sample-reading.json";
export const sampleReading = sample;
export const skills = [
  { slug:"listening", name:"Listening", icon:"🎧", band:6.5, progress:62, tests:76, desc:"40 questions · 4 parts · one-play audio", href:"/practice", color:"bg-sky-100 text-sky-800", bar:"bg-sky-500" },
  { slug:"reading", name:"Reading", icon:"📖", band:7.0, progress:74, tests:76, desc:"Academic + General · all question types", href:"/practice/reading", color:"bg-emerald-100 text-emerald-800", bar:"bg-emerald-500" },
  { slug:"writing", name:"Writing", icon:"✒️", band:6.0, progress:48, tests:75, desc:"Task 1 + Task 2 · AI criterion feedback", href:"/writing", color:"bg-amber-100 text-amber-800", bar:"bg-amber-500" },
  { slug:"speaking", name:"Speaking", icon:"🎙️", band:6.5, progress:55, tests:75, desc:"Part 1/2/3 · recorder · AI feedback", href:"/speaking", color:"bg-rose-100 text-rose-800", bar:"bg-rose-500" },
];
export const mocks = Array.from({length:8},(_,i)=>({ n:i+1, title:`Open Mock ${i+1}`, type:i%3===2?"General Training":"Academic", mins:165, level:["Foundation","Standard","Standard","Advanced"][i%4], done:i<2, best:i===0?6.5:i===1?7.0:null }));
export const drills = ["Matching Headings","True / False / Not Given","Multiple Choice","Summary Completion","Map Labelling","Form Completion","Sentence Completion","Matching Features","Yes / No / Not Given","Diagram Labelling","Note Completion","Short Answers"];
export const week = [{d:"Sat",m:22},{d:"Sun",m:35},{d:"Mon",m:12},{d:"Tue",m:40},{d:"Wed",m:28},{d:"Thu",m:18},{d:"Fri",m:45}];
export const tasks = [
  {t:"Reading: Matching Headings drill", meta:"15 min · Weak area", xp:40, done:true},
  {t:"Vocabulary: Environment topic (20 words)", meta:"10 min · SRS review", xp:30, done:true},
  {t:"Writing Task 2 + AI feedback", meta:"40 min · Band 6.0 → 6.5", xp:80, done:false},
  {t:"Speaking Part 2 cue card recording", meta:"5 min · Fluency", xp:40, done:false},
];
export const leaders = [["Ayesha R.",7.5,4820],["Tanvir H.",7.0,4510],["Mehedi S.",7.0,4305],["Nusrat J.",6.5,3980],["You",6.5,1240]];
export const officialLinks = [
  { name:"IELTS.org sample questions", url:"https://ielts.org/take-a-test/preparation-resources/sample-test-questions" },
  { name:"British Council free practice", url:"https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests" },
  { name:"British Council IELTS Ready (2 free mocks)", url:"https://takeielts.britishcouncil.org/prepare/ielts-ready" },
  { name:"IDP familiarisation tests", url:"https://ielts.idp.com/about/ielts-familiarisation-tests" },
  { name:"Cambridge Write & Improve", url:"https://writeandimprove.com/testzone-ielts" },
];
