/* =========================================================
   FOR YOU, ALWAYS — PAGE INTERACTIONS
   File: script.js
   Purpose: snowfall, letter modal, sound and small feedback.
   ========================================================= */


/* ---------------------------------------------------------
   01. ELEMENT REFERENCES
   Find the HTML elements that JavaScript needs to control.
   --------------------------------------------------------- */

const snowContainer = document.querySelector("#snow");
const soundButton = document.querySelector("#soundButton");
const soundLabel = document.querySelector("#soundLabel");
const openLetterButton = document.querySelector("#openLetter");
const openLetterSecondary = document.querySelector("#openLetterSecondary");
const closeLetterButton = document.querySelector("#closeLetter");
const letterModal = document.querySelector("#letterModal");
const toast = document.querySelector("#toast");


/* ---------------------------------------------------------
   02. ATMOSPHERIC SNOW
   JavaScript creates each flake; CSS animates its journey.
   --------------------------------------------------------- */

function createSnowfall(numberOfFlakes = 42) {
  if (!snowContainer) return;

  const fragment = document.createDocumentFragment();

  for (let index = 0; index < numberOfFlakes; index += 1) {
    const flake = document.createElement("span");
    const size = Math.random() * 5 + 2;
    const duration = Math.random() * 15 + 12;

    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.72 ? "✳" : "·";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${size}px`;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${Math.random() * -duration}s`;
    flake.style.setProperty("--drift", `${Math.random() * 100 - 50}px`);

    fragment.appendChild(flake);
  }

  snowContainer.appendChild(fragment);
}


/* ---------------------------------------------------------
   03. LETTER MODAL
   The modal is hidden by default. The "is-open" class makes
   CSS animate it into view.
   --------------------------------------------------------- */

function openLetter() {
  if (!letterModal) return;

  letterModal.classList.add("is-open");
  letterModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  if (closeLetterButton) closeLetterButton.focus();
  showToast("A little note, made just for you.");
}

function closeLetter() {
  if (!letterModal) return;

  letterModal.classList.remove("is-open");
  letterModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (openLetterButton) openLetterButton.focus();
}


/* ---------------------------------------------------------
   04. ORIGINAL BELL-LIKE MUSIC
   Web Audio API generates the notes in the browser.
   No external MP3 or paid music service is required.
   --------------------------------------------------------- */

let audioContext = null;
let melodyTimer = null;
let musicIsPlaying = false;
let noteIndex = 0;

const melody = [
  659.25, 659.25, 659.25, 0,
  659.25, 659.25, 659.25, 0,
  659.25, 783.99, 523.25, 587.33,
  659.25, 0, 0, 0,
  698.46, 698.46, 698.46, 698.46,
  698.46, 659.25, 659.25, 659.25,
  659.25, 587.33, 587.33, 659.25,
  587.33, 783.99
];

function playBellNote(frequency) {
  if (!frequency || !audioContext) return;

  const now = audioContext.currentTime;
  const fundamental = audioContext.createOscillator();
  const overtone = audioContext.createOscillator();
  const fundamentalGain = audioContext.createGain();
  const overtoneGain = audioContext.createGain();
  const masterGain = audioContext.createGain();

  fundamental.type = "sine";
  overtone.type = "sine";

  fundamental.frequency.setValueAtTime(frequency, now);
  overtone.frequency.setValueAtTime(frequency * 2.01, now);

  fundamentalGain.gain.setValueAtTime(0.0001, now);
  fundamentalGain.gain.exponentialRampToValueAtTime(0.10, now + 0.012);
  fundamentalGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);

  overtoneGain.gain.setValueAtTime(0.0001, now);
  overtoneGain.gain.exponentialRampToValueAtTime(0.025, now + 0.01);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

  masterGain.gain.setValueAtTime(0.65, now);

  fundamental.connect(fundamentalGain);
  overtone.connect(overtoneGain);
  fundamentalGain.connect(masterGain);
  overtoneGain.connect(masterGain);
  masterGain.connect(audioContext.destination);

  fundamental.start(now);
  overtone.start(now);
  fundamental.stop(now + 1.1);
  overtone.stop(now + 0.45);
}

async function startMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    showToast("This browser does not support the music feature.");
    return;
  }

  audioContext = audioContext || new AudioContextClass();
  await audioContext.resume();

  musicIsPlaying = true;
  soundButton.setAttribute("aria-pressed", "true");
  soundLabel.textContent = "SOUND ON";

  playBellNote(melody[noteIndex]);

  melodyTimer = window.setInterval(() => {
    noteIndex = (noteIndex + 1) % melody.length;
    playBellNote(melody[noteIndex]);
  }, 440);
}

function stopMusic() {
  window.clearInterval(melodyTimer);
  melodyTimer = null;
  musicIsPlaying = false;

  soundButton.setAttribute("aria-pressed", "false");
  soundLabel.textContent = "SOUND OFF";
}

function toggleMusic() {
  if (musicIsPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
}


/* ---------------------------------------------------------
   05. TOAST FEEDBACK
   A short message that appears briefly and then fades away.
   --------------------------------------------------------- */

let toastTimer = null;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(toastTimer);

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}


/* ---------------------------------------------------------
   06. EVENT LISTENERS
   Connect user actions to the functions above.
   --------------------------------------------------------- */

if (openLetterButton) {
  openLetterButton.addEventListener("click", openLetter);
}

if (openLetterSecondary) {
  openLetterSecondary.addEventListener("click", openLetter);
}

if (closeLetterButton) {
  closeLetterButton.addEventListener("click", closeLetter);
}

if (soundButton) {
  soundButton.addEventListener("click", toggleMusic);
}

if (letterModal) {
  letterModal.addEventListener("click", (event) => {
    if (event.target.matches("[data-close-modal]")) {
      closeLetter();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && letterModal?.classList.contains("is-open")) {
    closeLetter();
  }
});


/* ---------------------------------------------------------
   07. PAGE INITIALISATION
   Run the visual setup once the deferred script is executed.
   --------------------------------------------------------- */

createSnowfall();
