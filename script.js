const verbs = [
  {base:"be",past:"was/were",participle:"been",meaning:"To exist or have a particular state.",example:"The stars were bright last night.",type:"irregular"},
  {base:"become",past:"became",participle:"become",meaning:"To begin to be something different.",example:"She became the captain of the ship.",type:"irregular"},
  {base:"begin",past:"began",participle:"begun",meaning:"To start doing something.",example:"The mission began at sunrise.",type:"irregular"},
  {base:"break",past:"broke",participle:"broken",meaning:"To separate into pieces or stop working.",example:"The robot broke a small antenna.",type:"irregular"},
  {base:"bring",past:"brought",participle:"brought",meaning:"To carry something to a place.",example:"I brought a map to the station.",type:"irregular"},
  {base:"build",past:"built",participle:"built",meaning:"To make something by joining parts.",example:"They built a new launch pad.",type:"irregular"},
  {base:"buy",past:"bought",participle:"bought",meaning:"To get something by paying for it.",example:"We bought a telescope yesterday.",type:"irregular"},
  {base:"catch",past:"caught",participle:"caught",meaning:"To take hold of something moving.",example:"The pilot caught the falling tool.",type:"irregular"},
  {base:"choose",past:"chose",participle:"chosen",meaning:"To decide which one you want.",example:"Maya chose the blue spacecraft.",type:"irregular"},
  {base:"come",past:"came",participle:"come",meaning:"To move toward a place or person.",example:"Our friends came to the launch.",type:"irregular"},
  {base:"do",past:"did",participle:"done",meaning:"To perform an action or task.",example:"We did the safety check together.",type:"irregular"},
  {base:"drink",past:"drank",participle:"drunk",meaning:"To take liquid into your mouth.",example:"The crew drank water after landing.",type:"irregular"},
  {base:"drive",past:"drove",participle:"driven",meaning:"To control a vehicle.",example:"Leo drove the rover across the sand.",type:"irregular"},
  {base:"eat",past:"ate",participle:"eaten",meaning:"To put food in your mouth and swallow it.",example:"We ate dinner under the stars.",type:"irregular"},
  {base:"fall",past:"fell",participle:"fallen",meaning:"To move downward without control.",example:"A meteor fell beyond the hills.",type:"irregular"},
  {base:"feel",past:"felt",participle:"felt",meaning:"To experience an emotion or sensation.",example:"I felt excited before the flight.",type:"irregular"},
  {base:"find",past:"found",participle:"found",meaning:"To discover something you were looking for.",example:"The explorer found a hidden cave.",type:"irregular"},
  {base:"fly",past:"flew",participle:"flown",meaning:"To move through the air.",example:"The shuttle flew over the ocean.",type:"irregular"},
  {base:"forget",past:"forgot",participle:"forgotten",meaning:"To fail to remember something.",example:"I forgot my notebook at home.",type:"irregular"},
  {base:"get",past:"got",participle:"got/gotten",meaning:"To receive or obtain something.",example:"The team got a new message.",type:"irregular"},
  {base:"give",past:"gave",participle:"given",meaning:"To hand something to someone.",example:"She gave the pilot a compass.",type:"irregular"},
  {base:"go",past:"went",participle:"gone",meaning:"To move from one place to another.",example:"We went to the observatory last night.",type:"irregular"},
  {base:"grow",past:"grew",participle:"grown",meaning:"To become bigger or develop.",example:"The plants grew in the space garden.",type:"irregular"},
  {base:"have",past:"had",participle:"had",meaning:"To own or experience something.",example:"They had enough fuel for the trip.",type:"irregular"},
  {base:"hear",past:"heard",participle:"heard",meaning:"To notice a sound.",example:"We heard a signal from Earth.",type:"irregular"},
  {base:"keep",past:"kept",participle:"kept",meaning:"To continue to have or hold something.",example:"I kept the old star chart.",type:"irregular"},
  {base:"know",past:"knew",participle:"known",meaning:"To have information or understanding.",example:"The captain knew the route well.",type:"irregular"},
  {base:"leave",past:"left",participle:"left",meaning:"To go away from a place.",example:"The crew left the station at noon.",type:"irregular"},
  {base:"make",past:"made",participle:"made",meaning:"To create or produce something.",example:"The engineer made a small robot.",type:"irregular"},
  {base:"meet",past:"met",participle:"met",meaning:"To come together with someone.",example:"We met the scientist on Mars.",type:"irregular"},
  {base:"read",past:"read",participle:"read",meaning:"To understand written words.",example:"I read the mission report twice.",type:"irregular"},
  {base:"run",past:"ran",participle:"run",meaning:"To move quickly on foot.",example:"The astronaut ran to the rover.",type:"irregular"},
  {base:"say",past:"said",participle:"said",meaning:"To speak words aloud.",example:"The pilot said the sky was clear.",type:"irregular"},
  {base:"see",past:"saw",participle:"seen",meaning:"To notice something with your eyes.",example:"We saw a comet from the window.",type:"irregular"},
  {base:"send",past:"sent",participle:"sent",meaning:"To cause something to go to a destination.",example:"Mission control sent a new plan.",type:"irregular"},
  {base:"sing",past:"sang",participle:"sung",meaning:"To make music with your voice.",example:"The crew sang on the way home.",type:"irregular"},
  {base:"sleep",past:"slept",participle:"slept",meaning:"To rest with your eyes closed.",example:"We slept after the long journey.",type:"irregular"},
  {base:"speak",past:"spoke",participle:"spoken",meaning:"To say words or talk.",example:"Nora spoke to the ground team.",type:"irregular"},
  {base:"take",past:"took",participle:"taken",meaning:"To pick up or carry something.",example:"I took a photo of the moon.",type:"irregular"},
  {base:"teach",past:"taught",participle:"taught",meaning:"To help someone learn.",example:"The guide taught us about planets.",type:"irregular"},
  {base:"think",past:"thought",participle:"thought",meaning:"To use your mind to consider something.",example:"She thought about the next mission.",type:"irregular"},
  {base:"write",past:"wrote",participle:"written",meaning:"To form words on a surface.",example:"I wrote a note in my logbook.",type:"irregular"},
  {base:"arrive",past:"arrived",participle:"arrived",meaning:"To reach a place.",example:"The shuttle arrived before dawn.",type:"regular"},
  {base:"ask",past:"asked",participle:"asked",meaning:"To request information or help.",example:"The pilot asked for the weather report.",type:"regular"},
  {base:"call",past:"called",participle:"called",meaning:"To speak to someone or give a name.",example:"We called our friends from orbit.",type:"regular"},
  {base:"clean",past:"cleaned",participle:"cleaned",meaning:"To remove dirt from something.",example:"They cleaned the rover after the trip.",type:"regular"},
  {base:"close",past:"closed",participle:"closed",meaning:"To shut something.",example:"She closed the airlock carefully.",type:"regular"},
  {base:"collect",past:"collected",participle:"collected",meaning:"To gather things together.",example:"The team collected rock samples.",type:"regular"},
  {base:"explore",past:"explored",participle:"explored",meaning:"To travel through a place to learn about it.",example:"We explored the crater yesterday.",type:"regular"},
  {base:"help",past:"helped",participle:"helped",meaning:"To make a task easier for someone.",example:"Mina helped repair the radio.",type:"regular"},
  {base:"jump",past:"jumped",participle:"jumped",meaning:"To push yourself off the ground.",example:"The astronaut jumped over a rock.",type:"regular"},
  {base:"land",past:"landed",participle:"landed",meaning:"To come down onto the ground.",example:"The spacecraft landed safely.",type:"regular"},
  {base:"learn",past:"learned",participle:"learned",meaning:"To gain knowledge or a skill.",example:"We learned three new verbs today.",type:"regular"},
  {base:"listen",past:"listened",participle:"listened",meaning:"To pay attention to a sound.",example:"I listened to the captain's message.",type:"regular"},
  {base:"look",past:"looked",participle:"looked",meaning:"To direct your eyes toward something.",example:"They looked at the distant stars.",type:"regular"},
  {base:"open",past:"opened",participle:"opened",meaning:"To move something so it is no longer shut.",example:"The engineer opened the hatch.",type:"regular"},
  {base:"paint",past:"painted",participle:"painted",meaning:"To cover a surface with color.",example:"We painted a star on the ship.",type:"regular"},
  {base:"play",past:"played",participle:"played",meaning:"To have fun or take part in a game.",example:"The crew played a word game.",type:"regular"},
  {base:"repair",past:"repaired",participle:"repaired",meaning:"To fix something that is damaged.",example:"Sam repaired the broken panel.",type:"regular"},
  {base:"start",past:"started",participle:"started",meaning:"To begin an activity.",example:"The countdown started at six.",type:"regular"},
  {base:"study",past:"studied",participle:"studied",meaning:"To spend time learning.",example:"She studied the map before launch.",type:"regular"},
  {base:"travel",past:"traveled",participle:"traveled",meaning:"To go from one place to another.",example:"They traveled across the planet.",type:"regular"},
  {base:"visit",past:"visited",participle:"visited",meaning:"To go to see a person or place.",example:"We visited the space museum.",type:"regular"},
  {base:"walk",past:"walked",participle:"walked",meaning:"To move on foot at a regular pace.",example:"I walked beside the rover.",type:"regular"},
  {base:"watch",past:"watched",participle:"watched",meaning:"To look at something for a period of time.",example:"The children watched the rocket launch.",type:"regular"},
  {base:"work",past:"worked",participle:"worked",meaning:"To do a job or task.",example:"The scientists worked all night.",type:"regular"}
];

const passages = [
  "We flew past the moon and saw a bright new star. Our captain smiled and wrote the discovery in her logbook.",
  "The crew built a small rover, tested its wheels, and sent it across the red desert. It returned with a curious rock.",
  "I have learned that practice changes everything. Yesterday I made mistakes, but today I typed with more confidence.",
  "The astronaut opened the hatch and stepped outside. She looked up, saw Earth, and felt grateful for the journey.",
  "We chose a quiet planet to explore. The team walked through a blue forest and found a stream of clear water.",
  "Mission control called at dawn. The pilot listened, checked the engine, and started the next part of the flight."
];

const $ = id => document.getElementById(id);
const random = items => items[Math.floor(Math.random() * items.length)];
const shuffle = items => [...items].sort(() => Math.random() - 0.5);
const settings = {
  cadet: {speed:5.6, interval:2600, max:4},
  pilot: {speed:8.2, interval:2100, max:5},
  ace: {speed:11.2, interval:1600, max:6}
};

const levels = [
  {name:"Cadet", goal:0},
  {name:"Pilot", goal:15},
  {name:"Navigator", goal:40},
  {name:"Commander", goal:75},
  {name:"Ace", goal:120}
];
const progressKey = "galactictype.correctWords.v1";
let storageAvailable = true;
let correctWords = readSavedProgress();

function readSavedProgress() {
  try {
    const saved = Number(localStorage.getItem(progressKey));
    return Number.isSafeInteger(saved) && saved >= 0 ? saved : 0;
  } catch {
    storageAvailable = false;
    return 0;
  }
}

function levelIndex(words) {
  return levels.findLastIndex(level => words >= level.goal);
}

function recordCorrectWords(count) {
  if (!count) return;
  const previousLevel = levelIndex(correctWords);
  correctWords = Math.max(correctWords, readSavedProgress()) + count;
  try {
    localStorage.setItem(progressKey, String(correctWords));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  renderProgress();
  const newLevel = levelIndex(correctWords);
  if (newLevel > previousLevel) {
    $("levelAnnouncement").textContent = `Level ${newLevel + 1} reached: ${levels[newLevel].name}.`;
  }
}

function renderProgress() {
  const index = levelIndex(correctWords);
  const current = levels[index];
  const next = levels[index + 1];
  const label = `Level ${index + 1} · ${current.name}`;
  $("levelTabSummary").textContent = label;
  if ($("levelsMode").hidden) return;

  $("currentLevel").textContent = label;
  $("correctWordTotal").textContent = String(correctWords);
  const bar = $("levelProgress");
  bar.max = next ? next.goal - current.goal : 1;
  bar.value = next ? correctWords - current.goal : 1;
  bar.setAttribute("aria-label", next ? "Progress toward the next level" : "All levels reached");
  const remaining = next ? next.goal - correctWords : 0;
  $("nextLevelGoal").textContent = next
    ? `${remaining} ${remaining === 1 ? "word" : "words"} to Level ${index + 2}.`
    : "You reached the highest level.";
  $("progressStorageNote").textContent = storageAvailable
    ? "Progress is saved in this browser."
    : "Progress stays in this session because browser storage is unavailable.";

  $("levelList").replaceChildren(...levels.map((level, i) => {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    const goal = document.createElement("span");
    title.textContent = `${i + 1} · ${level.name}`;
    goal.textContent = i === index ? "Current level" : i < index ? "Completed" : `${level.goal} correct words`;
    if (i === index) item.setAttribute("aria-current", "step");
    item.append(title, goal);
    return item;
  }));
}

window.addEventListener("storage", event => {
  if (event.key !== progressKey && event.key !== null) return;
  if (!storageAvailable) return;
  correctWords = readSavedProgress();
  renderProgress();
});

let audioEnabled = false;
let audioContext;
function sound(frequency=600, duration=.09, wave="sine") {
  if (!audioEnabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(80,frequency/2), audioContext.currentTime+duration);
    gain.gain.setValueAtTime(.06, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime+duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(); oscillator.stop(audioContext.currentTime+duration);
  } catch (_) { /* Audio is optional. */ }
}

const speech = typeof window.SpeechSynthesisUtterance === "function" ? window.speechSynthesis : null;
let voiceEnabled = Boolean(speech);
const voiceButton = $("voiceButton");

function speakWord(word) {
  if (!voiceEnabled) return;
  const utterance = new SpeechSynthesisUtterance(word);
  const voices = speech.getVoices().filter(voice => /^en(?:-|$)/i.test(voice.lang));
  const voice = voices.find(option => option.localService && option.lang === "en-US")
    || voices.find(option => option.localService)
    || voices.find(option => option.lang === "en-US")
    || voices[0];
  utterance.lang = voice?.lang || "en-US";
  if (voice) utterance.voice = voice;
  utterance.rate = 0.9;
  speech.speak(utterance);
}

function verbSpeech(word, form) {
  // The written forms of “read” are identical, but their sounds differ.
  if (word === "read") return form === "base" ? "reed" : "red";
  if (word === "close" && form === "base") return "cloze";
  return word;
}

if (speech) {
  speech.getVoices();
  voiceButton.setAttribute("aria-label", "English pronunciation");
  voiceButton.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    if (!voiceEnabled) speech.cancel();
    voiceButton.setAttribute("aria-pressed", String(voiceEnabled));
    voiceButton.textContent = voiceEnabled ? "VOICE ON" : "VOICE OFF";
    if (game.running) $("shootInput").focus({preventScroll:true});
    if (sprint.running) $("sprintInput").focus({preventScroll:true});
  });
} else {
  voiceButton.disabled = true;
  voiceButton.setAttribute("aria-pressed", "false");
  voiceButton.title = "English pronunciation is unavailable in this browser";
  voiceButton.textContent = "VOICE OFF";
}

function showVerb(verb) {
  if (!verb) return;
  $("verbType").textContent = `${verb.type.toUpperCase()} VERB`;
  $("verbWord").textContent = verb.base;
  $("baseForm").textContent = verb.base;
  $("pastForm").textContent = verb.past;
  $("participleForm").textContent = verb.participle;
  $("verbMeaning").textContent = verb.meaning;
  $("verbExample").textContent = `“${verb.example}”`;
}
showVerb(verbs.find(v => v.base === "go"));

let mode = "arcade";
const gameSections = {
  arcade: {tab:$("arcadeTab"), panel:$("arcadeMode")},
  typing: {tab:$("typingTab"), panel:$("typingMode")},
  levels: {tab:$("levelsTab"), panel:$("levelsMode")}
};
function changeMode(next, focusInput = true) {
  if (mode === next) return;
  speech?.cancel();
  if (mode === "arcade" && game.running) pauseGame();
  if (mode === "typing" && sprint.running) pauseSprint();
  mode = next;
  $("contentGrid").classList.toggle("show-levels", next === "levels");
  $("learningColumn").hidden = next === "levels";
  for (const [name, {tab, panel}] of Object.entries(gameSections)) {
    const active = name === next;
    panel.hidden = !active;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  if (next === "levels") renderProgress();
  if (next === "arcade" && game.paused) showOverlay("MISSION PAUSED", "Welcome back, pilot.", "Your ships are waiting.", "RESUME MISSION");
  if (next === "arcade" && game.ships[0]) showVerb(game.ships[0].verb);
  if (next === "typing") {
    showVerb(sprint.verbSegments[0]?.verb || sprint.passageVerb);
    if (focusInput) $("sprintInput").focus({preventScroll:true});
  }
}
for (const [name, {tab}] of Object.entries(gameSections)) {
  tab.addEventListener("click", () => changeMode(name));
}
$("gameTabs").addEventListener("keydown", event => {
  const sections = Object.keys(gameSections);
  const index = sections.indexOf(mode);
  const destinations = {
    ArrowLeft: (index + sections.length - 1) % sections.length,
    ArrowRight: (index + 1) % sections.length,
    Home: 0,
    End: sections.length - 1
  };
  const destination = destinations[event.key];
  if (destination === undefined) return;
  event.preventDefault();
  const next = sections[destination];
  changeMode(next, false);
  gameSections[next].tab.focus();
});
$("decoderToggle").addEventListener("click", event => {
  const open = $("decoder").classList.toggle("decoder-open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
  event.currentTarget.textContent = open ? "Hide details" : "Show details";
});
document.addEventListener("keydown", event => {
  const toggle = $("decoderToggle");
  if (event.key === "Escape" && toggle.offsetWidth && $("decoder").classList.contains("decoder-open")) {
    toggle.click();
  }
});
$("soundButton").addEventListener("click", () => {
  audioEnabled = !audioEnabled;
  $("soundButton").querySelector("span").textContent = audioEnabled ? "ON" : "OFF";
  $("soundButton").setAttribute("aria-label", audioEnabled ? "Disable sound effects" : "Enable sound effects");
  sound(750);
});

const game = {running:false, paused:false, score:0, streak:0, hull:3, ships:[], lastFrame:0, spawnElapsed:0, nextId:0};
function gameSettings() { return settings[$("difficultySelect").value]; }
function updateHud(status) {
  $("scoreValue").textContent = String(game.score).padStart(4,"0");
  $("streakValue").innerHTML = `${game.streak} <span>×</span>`;
  $("hullValue").textContent = "♥ ".repeat(game.hull).trim() || "—";
  $("gameStatus").textContent = status;
}
function showOverlay(kicker,title,description,button) {
  const overlay = $("arenaOverlay");
  overlay.hidden = false;
  overlay.querySelector(".overlay-kicker").textContent = kicker;
  overlay.querySelector("h2").textContent = title;
  overlay.querySelector("p").textContent = description;
  $("startButton").textContent = button;
}
function clearShips() {
  game.ships.forEach(ship => ship.el.remove());
  game.ships = [];
  $("beamLayer").replaceChildren();
}
function startGame() {
  if (game.paused) {
    game.paused = false;
  } else {
    speech?.cancel();
    clearShips();
    Object.assign(game,{score:0,streak:0,hull:3,spawnElapsed:0,nextId:0});
    $("shootInput").value = "";
    $("shootInput").classList.remove("bad-input");
    spawnShip();
  }
  game.running = true;
  game.lastFrame = performance.now();
  $("arenaOverlay").hidden = true;
  updateHud("IN FLIGHT");
  $("shootInput").focus({preventScroll:true});
  requestAnimationFrame(gameFrame);
}
function pauseGame() {
  game.running = false;
  game.paused = true;
  updateHud("PAUSED");
}
function endGame() {
  game.running = false;
  game.paused = false;
  updateHud("MISSION OVER");
  showOverlay("MISSION COMPLETE", "Game over, pilot.", `You scored ${game.score} points. Ready for another flight?`, "PLAY AGAIN");
  sound(170,.28,"sawtooth");
}
function possibleTargets() {
  const set = $("wordSetSelect").value;
  return set === "mixed" || set === "participle" ? verbs : verbs.filter(v => v.type === set);
}
function targetForms() {
  const set = $("wordSetSelect").value;
  return set === "participle" ? ["participle"] : ["base","past","participle"];
}
function spawnShip() {
  // With automatic fire, two active targets cannot share a complete prefix.
  const forms = targetForms();
  const targets = possibleTargets().flatMap(verb => forms.flatMap(form =>
    verb[form].split("/").map(word => ({verb,form,word}))
  ));
  const available = targets.filter(({word}) =>
    game.ships.every(ship => !word.startsWith(ship.word) && !ship.word.startsWith(word))
  );
  if (!available.length) return;
  const {verb,form,word} = random(available);
  const el = document.createElement("div");
  el.className = "alien";
  el.innerHTML = `<div class="alien-body"><div class="alien-eye"></div></div><span class="alien-label"></span><small></small>`;
  el.querySelector(".alien-label").textContent = word;
  el.querySelector("small").textContent = form === "base" ? "BASE FORM" : form === "past" ? "PAST SIMPLE" : "PARTICIPLE";
  const inset = Math.min(25, 60 / $("spaceArena").clientWidth * 100);
  const x = inset + Math.random() * (100 - 2 * inset);
  const ship = {id:++game.nextId,verb,form,word,x,y:15,el};
  el.style.left = `${x}%`;
  el.style.top = `${ship.y}%`;
  el.addEventListener("mouseenter", () => showVerb(verb));
  el.addEventListener("click", () => {showVerb(verb); $("shootInput").focus({preventScroll:true});});
  $("shipsLayer").appendChild(el);
  game.ships.push(ship);
  if (game.ships.length === 1) {
    game.spawnElapsed = 0;
    showVerb(verb);
  }
}
function gameFrame(now) {
  if (!game.running) return;
  const delta = Math.min((now-game.lastFrame)/1000,.08);
  game.lastFrame = now;
  game.spawnElapsed += delta*1000;
  const config = gameSettings();
  if (game.spawnElapsed >= config.interval && game.ships.length < config.max) {
    game.spawnElapsed = 0;
    spawnShip();
  }
  for (const ship of [...game.ships]) {
    ship.y += config.speed*delta;
    ship.el.style.top = `${ship.y}%`;
    if (ship.y >= 83) {
      ship.el.remove();
      game.ships = game.ships.filter(s => s !== ship);
      game.hull--;
      game.streak = 0;
      updateHud(game.hull > 0 ? "HULL HIT!" : "MISSION OVER");
      sound(150,.22,"sawtooth");
      if (game.hull <= 0) {endGame(); return;}
      if (game.ships[0]) showVerb(game.ships[0].verb);
      else spawnShip();
    }
  }
  requestAnimationFrame(gameFrame);
}
function fire(ship) {
  const arena = $("spaceArena").getBoundingClientRect();
  const fromX = arena.width/2, fromY = arena.height-53;
  const toX = arena.width*ship.x/100, toY = arena.height*ship.y/100;
  const length = Math.hypot(toX-fromX,toY-fromY);
  const beam = document.createElement("div");
  beam.className = "beam";
  beam.style.cssText = `left:${fromX}px;top:${fromY-length}px;height:${length}px;transform:rotate(${Math.atan2(toX-fromX,fromY-toY)}rad)`;
  $("beamLayer").appendChild(beam);
  setTimeout(() => beam.remove(),260);
  ship.el.classList.add("blast");
  setTimeout(() => ship.el.remove(),300);
  game.ships = game.ships.filter(s => s !== ship);
  game.streak++;
  game.score += 100 + Math.min(game.streak-1,9)*20;
  recordCorrectWords(1);
  updateHud("TARGET DESTROYED");
  showVerb(ship.verb);
  sound(850,.13,"triangle");
  speakWord(verbSpeech(ship.word,ship.form));
  $("shootInput").value = "";
  game.ships.forEach(target => target.el.classList.remove("targeted"));
  if (!game.ships.length) spawnShip();
}
$("startButton").addEventListener("click",startGame);
function updateTarget(event) {
  if (!game.running || event.isComposing) return;
  const input = event.currentTarget;
  const typed = input.value.toLowerCase();
  const matches = typed ? game.ships.filter(ship => ship.word.startsWith(typed)) : [];
  const exact = matches.find(ship => ship.word === typed);
  input.classList.toggle("bad-input", Boolean(typed && !matches.length));
  if (exact) {
    fire(exact);
    return;
  }
  game.ships.forEach(ship => ship.el.classList.toggle("targeted",matches.includes(ship)));
  if (matches.length === 1) showVerb(matches[0].verb);
}
$("shootInput").addEventListener("input",updateTarget);
$("shootInput").addEventListener("compositionend",updateTarget);
$("difficultySelect").addEventListener("change",() => {if (game.running) game.spawnElapsed=0;});
$("wordSetSelect").addEventListener("change",() => {
  if (!game.running && !game.paused) return;
  speech?.cancel();
  $("shootInput").value = "";
  $("shootInput").classList.remove("bad-input");
  clearShips();
  spawnShip();
});
document.addEventListener("visibilitychange",() => {
  if (document.hidden) speech?.cancel();
  if (document.hidden && game.running) pauseGame();
  if (!document.hidden && mode === "arcade" && game.paused) showOverlay("MISSION PAUSED", "Welcome back, pilot.", "Your ships are waiting.", "RESUME MISSION");
  if (document.hidden && sprint.running) pauseSprint();
});

const sprint = {running:false, paused:false, finished:false, duration:60, remaining:60, timer:null, startedAt:0, prompt:"", words:[], verbSegments:[], passageVerb:null, currentVerbBase:"", previousInput:"", keyStrokes:0, goodStrokes:0, completedCorrect:0, completedTyped:0, drill:0};
function sprintPool() {
  const set = $("sprintSetSelect").value;
  return set === "mixed" || set === "participle" ? verbs : verbs.filter(v => v.type === set);
}
function makePrompt() {
  const set = $("sprintSetSelect").value;
  if (set === "passage") {
    sprint.verbSegments = [];
    const passage = passages[sprint.drill % passages.length];
    const related = verbs.find(v => [v.base,v.past,v.participle].some(form => !form.includes("/") && new RegExp(`\\b${form}\\b`,"i").test(passage)));
    sprint.passageVerb = related;
    if (mode === "typing" && related) showVerb(related);
    return passage;
  }
  const pool = shuffle(sprintPool()).slice(0,5);
  sprint.passageVerb = null;
  let offset = 0;
  sprint.verbSegments = pool.map(v => {
    const participle = v.participle.replace("/", " or ");
    const text = set === "participle" ? participle : `${v.base} ${v.past.replace("/", " or ")} ${participle}`;
    const segment = {start:offset,end:offset+text.length,verb:v,text};
    offset += text.length+1;
    return segment;
  });
  sprint.currentVerbBase = pool[0].base;
  if (mode === "typing") showVerb(pool[0]);
  return sprint.verbSegments.map(segment => segment.text).join(" ");
}

function processCompletedWords(typed) {
  let earned = 0;
  for (const word of sprint.words) {
    const hasBoundary = word.end === sprint.prompt.length
      ? typed.length === word.end
      : typed[word.end] === " ";
    const complete = hasBoundary && (word.start === 0 || typed[word.start - 1] === " ")
      && typed.slice(word.start, word.end) === word.text;
    if (complete && !word.complete) speakWord(word.pronunciation);
    if (complete && !word.credited) {
      word.credited = true;
      earned++;
    }
    word.complete = complete;
  }
  recordCorrectWords(earned);
}

function renderPrompt() {
  const typed = $("sprintInput").value;
  const segment = sprint.verbSegments.find(item => typed.length <= item.end) || sprint.verbSegments.at(-1);
  if (mode === "typing" && segment && segment.verb.base !== sprint.currentVerbBase) {
    sprint.currentVerbBase = segment.verb.base;
    showVerb(segment.verb);
  }
  const fragment = document.createDocumentFragment();
  let word;
  let current;
  for (let i=0;i<sprint.prompt.length;i++) {
    const span = document.createElement("span");
    span.textContent = sprint.prompt[i];
    if (i < typed.length) span.className = typed[i] === sprint.prompt[i] ? "correct" : "incorrect";
    else if (i === typed.length) {
      span.className = "current";
      current = span;
    }
    if (sprint.prompt[i] === " ") {
      fragment.appendChild(span);
      word = null;
    } else {
      if (!word) {
        word = document.createElement("span");
        word.className = "prompt-word";
        fragment.appendChild(word);
      }
      word.appendChild(span);
    }
  }
  const prompt = $("promptText");
  prompt.replaceChildren(fragment);
  if (current) {
    const bounds = prompt.getBoundingClientRect();
    const caret = current.getBoundingClientRect();
    if (caret.bottom > bounds.bottom) prompt.scrollTop += caret.bottom - bounds.bottom + 8;
    if (caret.top < bounds.top) prompt.scrollTop -= bounds.top - caret.top + 8;
  }
  $("progressValue").textContent = `${Math.round(typed.length/sprint.prompt.length*100)}%`;
}
function formatTime(seconds) {return `${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;}
function updateSprintStats() {
  const typed = $("sprintInput").value;
  const correct = [...typed].filter((c,i) => c === sprint.prompt[i]).length;
  const totalCorrect = sprint.completedCorrect + correct;
  const elapsed = Math.max(1,sprint.duration-sprint.remaining);
  $("timeValue").textContent = formatTime(sprint.remaining);
  $("wpmValue").textContent = sprint.running || sprint.finished ? Math.round(totalCorrect/5/(elapsed/60)) : 0;
  $("accuracyValue").textContent = sprint.keyStrokes ? Math.round(sprint.goodStrokes/sprint.keyStrokes*100) : 100;
}
function newSprintPrompt() {
  sprint.prompt = makePrompt();
  const participlesOnly = $("sprintSetSelect").value === "participle";
  sprint.words = Array.from(sprint.prompt.matchAll(/\S+/g), match => {
    const text = match[0];
    const start = match.index;
    const segment = sprint.verbSegments.find(item => start >= item.start && start < item.end);
    const form = segment && !participlesOnly && start === segment.start ? "base" : "participle";
    return {
      text,
      start,
      end: start + text.length,
      pronunciation: segment ? verbSpeech(text,form) : text,
      complete: false,
      credited: false
    };
  });
  $("sprintInput").value = "";
  sprint.previousInput = "";
  $("sprintInput").maxLength = sprint.prompt.length;
  $("passageNumber").textContent = `${$("sprintSetSelect").value === "passage" ? "TEXT" : "DRILL"} ${String(sprint.drill+1).padStart(2,"0")}`;
  renderPrompt();
}
function resetSprint() {
  clearInterval(sprint.timer);
  if (mode === "typing") speech?.cancel();
  Object.assign(sprint,{running:false,paused:false,finished:false,duration:Number($("durationSelect").value),remaining:Number($("durationSelect").value),startedAt:0,completedCorrect:0,completedTyped:0,drill:0,currentVerbBase:"",previousInput:"",keyStrokes:0,goodStrokes:0});
  $("sprintInput").disabled = false;
  $("sprintResult").hidden = true;
  $("sprintStage").classList.remove("sprint-finished");
  $("sprintStatus").textContent = "READY TO TYPE";
  $("sprintFeedback").textContent = "Your timer begins on the first keystroke.";
  newSprintPrompt();
  updateSprintStats();
}
function startSprint() {
  sprint.running = true;
  sprint.paused = false;
  sprint.startedAt = Date.now() - (sprint.duration-sprint.remaining)*1000;
  $("sprintStatus").textContent = "TIMER RUNNING";
  clearInterval(sprint.timer);
  sprint.timer = setInterval(() => {
    sprint.remaining = Math.max(0,sprint.duration-Math.floor((Date.now()-sprint.startedAt)/1000));
    updateSprintStats();
    if (sprint.remaining === 0) finishSprint();
  },100);
}
function pauseSprint() {
  sprint.running = false;
  sprint.paused = true;
  clearInterval(sprint.timer);
  $("sprintStatus").textContent = "PAUSED";
  $("sprintFeedback").textContent = "Type to resume the timer.";
}
function finishSprint() {
  clearInterval(sprint.timer);
  sprint.running = false;
  sprint.finished = true;
  $("sprintInput").disabled = true;
  $("sprintStatus").textContent = "COMPLETE";
  updateSprintStats();
  const unit = $("sprintSetSelect").value === "passage" ? "text" : "drill";
  $("resultSummary").textContent = `You typed at ${$("wpmValue").textContent} WPM with ${$("accuracyValue").textContent}% accuracy and completed ${sprint.drill} full ${sprint.drill === 1 ? unit : `${unit}s`}.`;
  $("sprintResult").hidden = false;
  $("sprintStage").classList.add("sprint-finished");
  sound(950,.2,"triangle");
}
function handleSprintInput(event) {
  if (sprint.finished || event.isComposing) return;
  const typed = $("sprintInput").value;
  let samePrefix = 0;
  while (samePrefix < typed.length && samePrefix < sprint.previousInput.length && typed[samePrefix] === sprint.previousInput[samePrefix]) samePrefix++;
  for (let i=samePrefix;i<typed.length;i++) {
    sprint.keyStrokes++;
    if (typed[i] === sprint.prompt[i]) sprint.goodStrokes++;
  }
  sprint.previousInput = typed;
  if (!sprint.running && $("sprintInput").value.length) startSprint();
  processCompletedWords(typed);
  renderPrompt();
  updateSprintStats();
  if ($("sprintInput").value === sprint.prompt) {
    sprint.completedCorrect += sprint.prompt.length;
    sprint.completedTyped += sprint.prompt.length;
    sprint.drill++;
    $("sprintFeedback").textContent = "Perfect! Next drill loaded.";
    sound(780,.12,"triangle");
    newSprintPrompt();
    updateSprintStats();
  } else if ($("sprintInput").value.length === sprint.prompt.length) {
    $("sprintFeedback").textContent = "Fix the highlighted characters to continue.";
  } else {
    $("sprintFeedback").textContent = sprint.running ? "Keep going, pilot." : "Your timer begins on the first keystroke.";
  }
}
$("sprintInput").addEventListener("input", handleSprintInput);
$("sprintInput").addEventListener("compositionend", handleSprintInput);
$("restartSprintButton").addEventListener("click",() => {resetSprint();$("sprintInput").focus();});
$("againButton").addEventListener("click",() => {resetSprint();$("sprintInput").focus();});
$("sprintSetSelect").addEventListener("change",resetSprint);
$("durationSelect").addEventListener("change",resetSprint);
resetSprint();
renderProgress();
