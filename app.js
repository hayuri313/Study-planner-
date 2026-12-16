const plans = {
  thu: {
    title: "周四 · 自主复习",
    tasks: [
      ["07:20–08:50","英语","阅读理解 2 篇","逐题分析错因，不只对答案。"],
      ["08:50–09:30","数学","基础公式、函数基础题","先保证会做的题不丢分。"],
      ["10:00–11:30","数学","函数、导数基础专项","以基础题和常见设问为主。"],
      ["11:30–12:20","语文","文言文＋古诗文默写","整理易错字词与句式。"],
      ["14:20–15:50","物理","力学基础、常见模型","受力分析、运动过程和基本规律。"],
      ["16:05–17:30","化学","离子方程式、氧化还原、基础反应","注意条件、配平和现象。"],
      ["17:30–18:00","地理","地球运动＋大气运动","昼夜长短、正午太阳高度；热力环流、风向和气压带风带。"],
      ["18:50–20:20","数学","选择填空基础题限时训练","做完标记卡住的题，及时复盘。"],
      ["20:35–21:35","英语","完形填空 1–2 篇","积累熟词生义和上下文线索。"],
      ["21:35–22:10","六科","整理当天错题、回顾知识","每科只抓最值得记住的 1–2 个点。"]
    ]
  },
  fri: {
    title: "周五 · 自主复习",
    tasks: [
      ["07:20–08:50","数学","基础题二刷、错题订正","优先处理反复出错的题型。"],
      ["08:50–09:30","英语","高频词汇、长难句","少量精读，确保真正理解。"],
      ["10:00–11:30","数学","概率、立体几何基础题","梳理条件转化和常用结论。"],
      ["11:30–12:20","语文","现代文阅读＋作文审题","练习概括和审题立意。"],
      ["14:20–15:50","物理","实验题＋选择题","关注实验原理、读数和误差分析。"],
      ["16:05–17:30","化学","工业流程＋有机推断","练习陌生信息提取、方程式书写。"],
      ["17:30–18:00","地理","水文、地貌、土壤与植被","河流特征、地貌成因、土壤和植被分布。"],
      ["18:50–20:20","英语","阅读＋完形限时训练","控制节奏，错题回到原文定位。"],
      ["20:35–21:35","地理","自然地理综合题＋错题订正","天气系统、气候、水循环、河流、洋流、内外力和整体性。"],
      ["21:35–22:10","六科","重点知识清单回顾","收尾即可，不熬夜硬塞新内容。"]
    ]
  },
  sat: {
    title: "周六 · 正常上课",
    tasks: [
      ["白天","学校课程","跟随学校正常上课","课堂上优先跟紧老师，记下不懂的点。"],
      ["晚间","轻量回顾","看一遍周四、周五的错题标记","不额外安排大任务，给大脑留点余量。"]
    ]
  },
  sun: {
    title: "周日 · 休息日",
    tasks: [
      ["全天","好好休息","今天不安排复习任务","去玩、放松、做喜欢的事。"],
      ["睡前（可选）","轻松准备","整理考试文具和证件","只做生活准备，不把休息日变成补课日。"]
    ]
  },
  exam: {
    title: "考试周 · 12.21–12.23",
    tasks: [
      ["12月21日 · 周一","第一天考试","按学校考场安排参加考试","考完不反复对答案，先吃饭、休息。"],
      ["12月22日 · 周二","第二天考试","按学校考场安排参加考试","两场之间只看自己整理的轻量提醒。"],
      ["12月23日 · 周三","第三天考试","完成期末 / 一模考试","结束后好好休息。"]
    ]
  }
};
const subjectColors = {英语:"#e9aeb5",数学:"#d8b2e8",语文:"#e7bd8c",物理:"#9fc7d8",化学:"#a9cbb2",地理:"#9dbca9",六科:"#c7b2d9",学校课程:"#d7c1aa",轻量回顾:"#e9c2a5",好好休息:"#e8b0bd",轻松准备:"#e8b0bd",第一天考试:"#e9aeb5",第二天考试:"#e9aeb5",第三天考试:"#e9aeb5"};
const stateKey = "soft-study-planner-v1";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(stateKey) || "{}"); } catch(e) {}
let currentDay = "thu";
const list = document.getElementById("task-list");
const memo = document.getElementById("memo");
function persist(){ localStorage.setItem(stateKey, JSON.stringify(saved)); }
function keyFor(day,i){ return `${day}-${i}`; }
function render(){
  const plan = plans[currentDay];
  document.getElementById("day-title").textContent = plan.title;
  list.innerHTML = "";
  plan.tasks.forEach((task,i)=>{
    const [time,subject,name,detail] = task;
    const checked = !!saved[keyFor(currentDay,i)];
    const el = document.createElement("label");
    el.className = "task" + (checked ? " done" : "");
    el.innerHTML = `<input type="checkbox" ${checked?"checked":""} aria-label="完成任务"><div class="task-content"><div class="task-time">${time}</div><div class="task-name"><span class="subject-dot" style="background:${subjectColors[subject]||"#e8b6ba"}"></span>${name}</div><div class="task-detail">${detail}</div></div>`;
    el.querySelector("input").addEventListener("change", e=>{
      saved[keyFor(currentDay,i)] = e.target.checked; persist(); renderProgress();
      el.classList.toggle("done",e.target.checked);
    });
    list.appendChild(el);
  });
  memo.value = saved[`memo-${currentDay}`] || "";
  renderProgress();
  document.querySelectorAll(".day-tab").forEach(b=>b.classList.toggle("active",b.dataset.day===currentDay));
}
function renderProgress(){
  const total = plans[currentDay].tasks.length;
  const done = plans[currentDay].tasks.filter((_,i)=>!!saved[keyFor(currentDay,i)]).length;
  document.getElementById("progress-label").textContent = `${done} / ${total}`;
  document.getElementById("progress-fill").style.width = `${total ? done/total*100 : 0}%`;
  const notes = done===0 ? "先从最容易开始的一项吧 ☁️" : done===total ? "今天的安排完成啦！给自己一个大大的夸奖 ✿" : ["一点一点来，已经在往前走啦。","做完一项，就离目标近一点。","保持自己的节奏，不用和别人比。"];
  document.getElementById("progress-note").textContent = Array.isArray(notes) ? notes[done%notes.length] : notes;
}
document.querySelectorAll(".day-tab").forEach(b=>b.addEventListener("click",()=>{currentDay=b.dataset.day;render();}));
memo.addEventListener("input",()=>{saved[`memo-${currentDay}`]=memo.value;persist();});
document.getElementById("reset-day").addEventListener("click",()=>{
  if(!confirm("要清空这一天的完成记录吗？")) return;
  plans[currentDay].tasks.forEach((_,i)=>delete saved[keyFor(currentDay,i)]);
  persist();render();
});
const examDate = new Date("2026-12-21T00:00:00");
const today = new Date(); today.setHours(0,0,0,0);
const days = Math.ceil((examDate-today)/86400000);
document.getElementById("countdown").textContent = days>0 ? `还有 ${days} 天` : days===0 ? "今天开考" : "考试周";
let installPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;document.getElementById("install-btn").hidden=false;});
document.getElementById("install-btn").addEventListener("click",async()=>{
  if(!installPrompt)return; installPrompt.prompt(); await installPrompt.userChoice; installPrompt=null; document.getElementById("install-btn").hidden=true;
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
render();
