const dimensions = {
  stability: { label: "稳定锚点", result: "更靠近体制内", short: "稳定秩序型" },
  autonomy: { label: "自主驱动", result: "更靠近体制外", short: "自主增长型" },
  collaboration: { label: "组织协同", result: "两边都能适配", short: "组织共创型" },
  experiment: { label: "试验倾向", result: "先试再选更适合", short: "阶段探索型" },
};

const questions = [
  {
    scene: "路线 01 · 发展节奏",
    text: "如果未来三年的晋升与收入增长相对缓慢，但路径清楚、结果可预期，你会？",
    dimension: "stability",
    options: ["很难接受，我更想抓住增长更快的机会", "可以做一阵，但会持续寻找新出口", "只要规则透明，我愿意稳步积累", "这正是让我能长期投入的节奏"],
  },
  {
    scene: "路线 02 · 规则密度",
    text: "面对一套明确但比较繁琐的工作流程，你通常是什么感受？",
    dimension: "stability",
    options: ["会觉得束手束脚，想绕开流程直接解决", "必要时遵守，但希望尽量减少步骤", "有流程反而省心，我会按要求完成", "越清楚越安心，我擅长在规则里做到稳定"],
  },
  {
    scene: "路线 03 · 长期保障",
    text: "选择工作时，长期保障与短期收入上限相比，对你有多重要？",
    dimension: "stability",
    options: ["重要性较低，我更在意当下机会和上限", "会考虑，但不会让它压过发展空间", "很重要，它会明显影响我的选择", "是首要条件，稳定会让我更敢规划生活"],
  },
  {
    scene: "路线 04 · 职责边界",
    text: "当岗位职责、考核方式和晋升条件都写得很清楚时，你更接近哪种反应？",
    dimension: "stability",
    options: ["觉得发挥空间有限，容易被框住", "有参考价值，但我不想完全照着走", "会更踏实，也知道怎样投入", "非常适合我，我喜欢清楚地长期积累"],
  },
  {
    scene: "路线 05 · 价值回声",
    text: "如果工作的成果更多体现在公共服务和长期维护，而不是即时业绩，你会？",
    dimension: "stability",
    options: ["很难获得反馈，我会慢慢失去动力", "能理解价值，但仍需要阶段性结果", "愿意接受，长期影响本身就有意义", "会很有认同感，我喜欢做持续而稳定的事"],
  },
  {
    scene: "路线 06 · 自主空间",
    text: "领导只给目标、不规定方法，让你自己决定节奏和路径时，你会？",
    dimension: "autonomy",
    options: ["容易不安，希望先得到清楚指引", "可以推进，但会频繁确认方向", "会更投入，我喜欢自己拆解和决定", "状态最好，我愿意对方法和结果一起负责"],
  },
  {
    scene: "路线 07 · 收入波动",
    text: "如果收入与市场表现、项目结果强相关，可能更高也可能波动，你怎么看？",
    dimension: "autonomy",
    options: ["难以接受，我需要稳定的收入预期", "短期可以，但不想长期承受波动", "只要规则公平，我愿意用结果换上限", "这会激发我，我喜欢回报与贡献直接关联"],
  },
  {
    scene: "路线 08 · 变化速度",
    text: "行业方向突然变化，原来熟悉的方法需要快速推倒重来，你会？",
    dimension: "autonomy",
    options: ["很消耗，希望环境不要频繁变化", "能配合，但需要较长适应期", "会先行动再调整，变化让我保持敏锐", "反而兴奋，我擅长在不确定里找机会"],
  },
  {
    scene: "路线 09 · 主动争取",
    text: "一项资源不会自动分配，需要你主动表达、谈判甚至竞争时，你会？",
    dimension: "autonomy",
    options: ["不太适应，希望规则能自然给出结果", "必要时会争取，但过程很耗能", "愿意准备证据并主动谈判", "很自然，我习惯为机会和资源负责"],
  },
  {
    scene: "路线 10 · 职业流动",
    text: "为了更好的成长机会，隔几年更换团队、城市或赛道，对你意味着什么？",
    dimension: "autonomy",
    options: ["成本太高，我更看重长期扎根", "除非必要，否则不主动变化", "可以接受，变化是职业积累的一部分", "很正常，我愿意持续迁移到更合适的位置"],
  },
  {
    scene: "路线 11 · 大型协作",
    text: "一个项目需要跨部门推进，个人发挥和组织规则同样重要，你会？",
    dimension: "collaboration",
    options: ["更想独立做完，复杂协作让我分心", "能配合，但希望接口尽量简单", "愿意理解各方限制，再推动共识", "很擅长，我能在复杂关系里找到共同解法"],
  },
  {
    scene: "路线 12 · 规则与改进",
    text: "你发现现有流程有问题，但改变它需要耐心沟通和逐步试点，你会？",
    dimension: "collaboration",
    options: ["会直接绕开，先把自己的事做完", "提一次建议，没有回应就算了", "愿意找关键人、小范围验证再推动", "会持续协调，我喜欢让成熟系统慢慢变好"],
  },
  {
    scene: "路线 13 · 团队关系",
    text: "对你来说，在同一个团队里长期建立信任与默契，有多大吸引力？",
    dimension: "collaboration",
    options: ["吸引力不大，我更看重任务本身", "有帮助，但不会影响去留", "很重要，默契能让我发挥更稳定", "非常重要，我愿意长期经营共同体"],
  },
  {
    scene: "路线 14 · 决策方式",
    text: "重要决定需要充分讨论、照顾多方影响，速度因此变慢，你会？",
    dimension: "collaboration",
    options: ["很难忍受，我更偏好快速拍板", "能理解，但会觉得效率受损", "如果影响面大，我愿意为共识多花时间", "我认可这种方式，也擅长组织不同意见"],
  },
  {
    scene: "路线 15 · 组织平台",
    text: "在一个资源丰富、分工成熟的大组织里工作，你最看重什么？",
    dimension: "collaboration",
    options: ["我不太依赖平台，更想自己掌控全局", "能借资源就好，不想投入太多组织关系", "希望借助平台做成个人难以完成的事", "喜欢把个人能力嵌进系统，形成长期合力"],
  },
  {
    scene: "路线 16 · 尚未定向",
    text: "当你还不能确定体制内外哪边更适合时，你更愿意怎么做？",
    dimension: "experiment",
    options: ["尽快选一个方向，选错也比悬着好", "继续搜集信息，等把握更大再决定", "先做一项低成本体验，再根据感受调整", "同时设计两条小试验，用真实反馈比较"],
  },
  {
    scene: "路线 17 · 九十天验证",
    text: "如果可以用九十天验证一条职业路线，你会如何安排？",
    dimension: "experiment",
    options: ["不太想试，短期体验说明不了什么", "先观察别人，再决定是否参与", "设定一个具体目标，边做边记录", "会明确假设、成本和退出条件，再亲自验证"],
  },
  {
    scene: "路线 18 · 可逆选择",
    text: "面对一个信息不完整的重要选择，你对“先走可回头的一小步”怎么看？",
    dimension: "experiment",
    options: ["不喜欢，我希望一次想清楚再行动", "可以，但容易担心小步浪费时间", "很实用，行动能补足纸面信息", "这是我的习惯，我会优先保留调整空间"],
  },
  {
    scene: "路线 19 · 一手信息",
    text: "比起看经验帖，你愿意花多少精力获得一手职业信息？",
    dimension: "experiment",
    options: ["更愿意看总结，省时也更全面", "会问熟人，但通常停留在了解阶段", "愿意访谈从业者，并核对日常细节", "会争取实习、短项目或跟岗，用体验校准判断"],
  },
  {
    scene: "路线 20 · 转辙时刻",
    text: "当现实条件暂时不允许你直接换路线时，你更可能怎么做？",
    dimension: "experiment",
    options: ["先不动，等条件自然成熟", "继续准备，但不设明确时间点", "保留主业，同时安排固定的小步探索", "设里程碑和止损线，让探索逐渐变成可执行计划"],
  },
];

const reports = {
  stability: {
    summary: "你对清晰规则、长期保障和可预期积累的需求最突出。相比追逐短期上限，你更容易在边界明确、节奏稳定、价值能长期沉淀的环境里发挥。",
    insight: "你需要的不是“轻松”，而是一条能看见里程碑、也能安排生活的长期路线。",
    detail: "这让你更靠近体制内，但真正关键的不是编制本身，而是规则是否透明、职责是否清楚、长期投入是否有回声。若一个体制内岗位长期混乱、边界模糊，它同样可能不适合你。",
    reminder: "体制内是一类组织环境，不是稳定的自动保证；岗位、地区与团队差异仍需逐一核验。",
    actions: ["列出你不能妥协的三项稳定条件：收入预期、城市、作息或保障。", "找两位具体岗位从业者，核对日常工作、晋升节奏与真实压力。", "用一次完整备考或岗位材料研究，验证自己是否能接受这条路线的进入成本。"],
  },
  autonomy: {
    summary: "你对自主决策、变化速度和贡献回报的需求最突出。相比按既定路径稳步推进，你更容易在能自己拆解问题、快速试错、直接承担结果的环境里进入状态。",
    insight: "你想争取的不是“自由散漫”，而是方法、节奏与回报之间更直接的控制感。",
    detail: "这让你更靠近体制外，但真正适合你的也不是任何市场化岗位，而是授权清楚、反馈及时、回报规则相对公平的团队。若工作只剩波动和内耗，没有真实自主，它同样会消耗你。",
    reminder: "体制外的上限通常伴随波动；把自主权、收入结构和风险缓冲一起看，才是完整选择。",
    actions: ["写下你最想自主决定的三件事：方法、时间、地点、合作对象或收入。", "核对目标岗位的收入构成、试用期、离职成本与真实授权范围。", "先用一个有明确结果的小项目，验证自己是否享受对结果直接负责。"],
  },
  collaboration: {
    summary: "你对组织规模本身没有强烈排斥，真正影响你的，是能否在规则中协作、借助平台完成更大的事。体制内外你都可能适配，团队机制比标签更重要。",
    insight: "你不是站在两条路线中间，而是更看重组织能否把个人能力变成长期合力。",
    detail: "成熟的大厂、事业单位、国企、专业机构或协作密集的成长型公司，都可能给你发挥空间。你需要重点分辨决策机制、跨部门成本、直接上级和团队信任，而不是只看单位属性。",
    reminder: "“两边都能适配”不等于随便选；你对具体组织质量的敏感度，可能比别人更高。",
    actions: ["面试或访谈时，追问一个真实跨部门项目是如何推进和复盘的。", "比较两个具体岗位的决策权、协作对象与反馈链路，而不是只比较单位名称。", "回看过去最有成就感的一次合作，提炼你需要的团队条件。"],
  },
  experiment: {
    summary: "你现在最强的能力不是立刻站队，而是通过低成本试验获得一手信息。与其在想象中反复比较，你更适合先保留可逆性，再用真实体验逐步定向。",
    insight: "你缺的可能不是答案，而是一段足够具体、能被复盘的路线体验。",
    detail: "这不是逃避选择。体制内外都包含巨大差异，只靠标签很难判断。对你而言，短项目、备考体验、职业访谈或可控副业，比继续收集泛泛观点更能减少误判。",
    reminder: "试验必须有期限、问题和退出条件；没有边界的“再看看”只是延迟决定。",
    actions: ["给自己设一个 30—90 天验证期，只回答一个最关键的问题。", "为体制内外各安排一项一手行动，例如岗位访谈与真实项目体验。", "提前写下继续、转向和停止的判断标准，到期按证据复盘。"],
  },
};

let currentQuestion = 0;
let answers = Array(questions.length).fill(null);
let analysisTimer = null;

const screens = [...document.querySelectorAll(".screen")];
const siteHeader = document.querySelector(".site-header");
const questionPanel = document.querySelector("#question-panel");
const backButton = document.querySelector("#back-button");

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("is-active", screen.id === id));
  siteHeader.style.display = id === "home" ? "flex" : "none";
  window.scrollTo({ top: 0, behavior: "instant" });
}

function startQuiz(reset = false) {
  if (reset) {
    currentQuestion = 0;
    answers = Array(questions.length).fill(null);
  } else {
    const firstEmpty = answers.findIndex((answer) => answer === null);
    currentQuestion = firstEmpty === -1 ? 0 : firstEmpty;
  }
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion(animate = false) {
  const question = questions[currentQuestion];
  const number = currentQuestion + 1;
  const percent = Math.round((number / questions.length) * 100);
  const progressTrack = document.querySelector(".progress-track");

  document.querySelector("#question-number").textContent = String(number).padStart(2, "0");
  document.querySelector("#question-scene").textContent = question.scene;
  document.querySelector("#question-title").textContent = question.text;
  document.querySelector("#progress-label").textContent = `${String(number).padStart(2, "0")} / ${questions.length}`;
  document.querySelector("#progress-percent").textContent = `${percent}%`;
  document.querySelector("#progress-bar").style.width = `${percent}%`;
  progressTrack.setAttribute("aria-valuenow", number);
  progressTrack.setAttribute("aria-valuemax", questions.length);
  backButton.style.visibility = currentQuestion === 0 ? "hidden" : "visible";

  const options = document.querySelector("#options");
  options.innerHTML = question.options.map((option, index) => `
    <button class="option-button${answers[currentQuestion] === index ? " is-selected" : ""}" type="button" role="radio" aria-checked="${answers[currentQuestion] === index}" data-answer="${index}">
      <span class="option-letter">${String.fromCharCode(65 + index)}</span>
      <span class="option-text">${option}</span>
      <span class="option-marker" aria-hidden="true"></span>
    </button>
  `).join("");

  options.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer), button));
  });

  if (animate) {
    questionPanel.classList.remove("is-changing");
    void questionPanel.offsetWidth;
    questionPanel.classList.add("is-changing");
  }
}

function selectAnswer(index, button) {
  if (questionPanel.dataset.locked === "true") return;
  questionPanel.dataset.locked = "true";
  answers[currentQuestion] = index;
  document.querySelectorAll(".option-button").forEach((option) => {
    const selected = option === button;
    option.classList.toggle("is-selected", selected);
    option.setAttribute("aria-checked", selected);
  });

  window.setTimeout(() => {
    if (currentQuestion < questions.length - 1) {
      currentQuestion += 1;
      renderQuestion(true);
      questionPanel.dataset.locked = "false";
    } else {
      questionPanel.dataset.locked = "false";
      runAnalysis();
    }
  }, 260);
}

function calculateScores(answerSet) {
  const dimensionKeys = Object.keys(dimensions);
  const totals = Object.fromEntries(dimensionKeys.map((key) => [key, 0]));
  const maximums = Object.fromEntries(dimensionKeys.map((key) => [key, 0]));
  questions.forEach((question, index) => {
    totals[question.dimension] += answerSet[index] ?? 0;
    maximums[question.dimension] += question.options.length - 1;
  });
  return Object.fromEntries(dimensionKeys.map((key) => [key, maximums[key] === 0 ? 0 : Math.round((totals[key] / maximums[key]) * 100)]));
}

function sortScores(scores) {
  const dimensionOrder = Object.keys(dimensions);
  return Object.entries(scores).sort(([keyA, valueA], [keyB, valueB]) =>
    valueB - valueA || dimensionOrder.indexOf(keyA) - dimensionOrder.indexOf(keyB));
}

function runAnalysis() {
  showScreen("analysis");
  const statuses = [`正在整理你的 ${questions.length} 次选择…`, `校准 ${Object.keys(dimensions).length} 条路线信号…`, "对照你的工作环境偏好…", "生成职业路线勘测报告…"];
  const steps = document.querySelector("#analysis-steps");
  steps.innerHTML = Object.values(dimensions).map((dimension, index) =>
    `<span class="${index === 0 ? "is-running" : ""}">${dimension.label}</span>`).join("");
  const stepNodes = [...steps.querySelectorAll("span")];
  const numberNode = document.querySelector("#analysis-number");
  let value = 0;

  clearInterval(analysisTimer);
  analysisTimer = setInterval(() => {
    value += 2;
    numberNode.textContent = value;
    const statusStep = Math.min(statuses.length - 1, Math.floor(value / (100 / statuses.length)));
    const dimensionStep = Math.min(stepNodes.length - 1, Math.floor(value / (100 / stepNodes.length)));
    document.querySelector("#analysis-status").textContent = statuses[statusStep];
    stepNodes.forEach((node, index) => node.classList.toggle("is-running", index === dimensionStep));
    if (value >= 100) {
      clearInterval(analysisTimer);
      window.setTimeout(renderResult, 240);
    }
  }, 32);
}

function renderResult() {
  const scores = calculateScores(answers);
  const sorted = sortScores(scores);
  const primary = sorted[0][0];
  const report = reports[primary];

  document.querySelector("#result-title").textContent = dimensions[primary].result;
  document.querySelector("#primary-score").textContent = scores[primary];
  document.querySelector("#result-summary").textContent = report.summary;
  document.querySelector("#result-insight").textContent = report.insight;
  document.querySelector("#result-detail").textContent = report.detail;
  document.querySelector("#result-reminder").textContent = report.reminder;
  document.querySelector("#report-date").textContent = new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  document.querySelector("#action-list").innerHTML = report.actions.map((action) => `<li>${action}</li>`).join("");
  document.querySelector("#score-list").innerHTML = sorted.map(([key, value]) => `
    <div class="score-route${key === primary ? " is-primary" : ""}">
      <div class="score-route-top"><span>${dimensions[key].label}<small>${dimensions[key].short}</small></span><strong>${value}</strong></div>
      <div class="score-line" aria-label="${dimensions[key].label} ${value} 分">
        <span class="score-marker" style="--score: ${value}%"><i></i></span>
      </div>
    </div>
  `).join("");

  showScreen("result");
}

function copyResult() {
  const scores = calculateScores(answers);
  const primary = sortScores(scores)[0][0];
  const text = `我的职业路线勘测结果：${dimensions[primary].result}（${dimensions[primary].short}）\n${reports[primary].insight}\n四条信号：${Object.entries(scores).map(([key, value]) => `${dimensions[key].label} ${value}`).join("、")}\n结果用于自我观察，不是职业定论。`;
  const button = document.querySelector("#copy-result");
  let copyFinished = false;

  const done = () => {
    if (copyFinished) return;
    copyFinished = true;
    button.textContent = "已复制结果";
    window.setTimeout(() => { button.textContent = "复制结果摘要"; }, 1800);
  };

  const useFallback = () => {
    if (!copyFinished) fallbackCopy(text, done);
  };

  if (navigator.clipboard?.writeText) {
    const fallbackTimer = window.setTimeout(useFallback, 500);
    navigator.clipboard.writeText(text)
      .then(() => {
        window.clearTimeout(fallbackTimer);
        done();
      })
      .catch(() => {
        window.clearTimeout(fallbackTimer);
        useFallback();
      });
  } else {
    useFallback();
  }
}

function fallbackCopy(text, callback) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  try {
    area.focus();
    area.select();
    document.execCommand("copy");
  } finally {
    area.remove();
    callback();
  }
}

document.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "start") startQuiz();
  if (action === "home") showScreen("home");
  if (action === "restart") startQuiz(true);
});

backButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion(true);
  }
});

document.querySelector("#copy-result").addEventListener("click", copyResult);

window.__assessment = { dimensions, questions, reports, calculateScores, sortScores };
