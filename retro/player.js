const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
const frame = ctx.createImageData(256, 240),
  pixels = new Uint32Array(frame.data.buffer);
const statusLine = document.querySelector("#status"),
  pause = document.querySelector("#pause");
let machine = null,
  timer = null,
  sound = null,
  nextAudio = 0,
  samples = [],
  loadId = 0;
function audioSample(left, right) {
  if (!sound || sound.state !== "running") return;
  samples.push((left + right) / 2);
  if (samples.length < 1024) return;
  const buffer = sound.createBuffer(1, samples.length, sound.sampleRate);
  buffer.copyToChannel(Float32Array.from(samples), 0);
  samples = [];
  const source = sound.createBufferSource();
  source.buffer = buffer;
  source.connect(sound.destination);
  nextAudio = Math.max(sound.currentTime, nextAudio);
  source.start(nextAudio);
  nextAudio += buffer.duration;
}
function stop() {
  clearInterval(timer);
  timer = null;
  samples = [];
  nextAudio = 0;
  pause.textContent = "Reprendre";
  for (let i = 0; i < 8; i++) machine?.buttonUp(1, i);
}
function run() {
  stop();
  sound?.resume().catch(() => {});
  timer = setInterval(() => {
    try {
      machine.frame();
    } catch {
      stop();
      machine = null;
      pause.disabled = true;
      statusLine.textContent = "Ce jeu ne peut pas être exécuté.";
    }
  }, 1000 / 60);
  pause.textContent = "Pause";
}
async function load(read, name) {
  const id = ++loadId;
  stop();
  machine = null;
  pause.disabled = true;
  try {
    sound ??= new AudioContext();
    sound.resume().catch(() => {});
    const data = new Uint8Array(await read());
    if (id !== loadId) return;
    if (
      data.length < 16 ||
      data[0] !== 78 ||
      data[1] !== 69 ||
      data[2] !== 83 ||
      data[3] !== 26
    )
      throw Error();
    const nes = new jsnes.NES({
      sampleRate: sound.sampleRate,
      onAudioSample: audioSample,
      onFrame: (values) => {
        for (let i = 0; i < values.length; i++)
          pixels[i] = 0xff000000 | values[i];
        ctx.putImageData(frame, 0, 0);
      },
    });
    let rom = "";
    for (let i = 0; i < data.length; i += 8192)
      rom += String.fromCharCode(...data.subarray(i, i + 8192));
    nes.loadROM(rom);
    machine = nes;
    pause.disabled = false;
    statusLine.textContent = name;
    run();
  } catch {
    if (id === loadId)
      statusLine.textContent =
        "Chargement impossible. Vérifie le fichier .nes et sa compatibilité.";
  }
}
document.querySelector("#demo").onclick = () =>
  load(async () => {
    const r = await fetch("croom.nes");
    if (!r.ok) throw Error();
    return r.arrayBuffer();
  }, "Concentration Room");
document.querySelector("#rom").onchange = (e) => {
  const file = e.target.files[0];
  if (file) load(() => file.arrayBuffer(), file.name);
  e.target.value = "";
};
pause.onclick = () => (timer ? stop() : run());
const controls = [
  ["←", "ArrowLeft", 6],
  ["↑", "ArrowUp", 4],
  ["↓", "ArrowDown", 5],
  ["→", "ArrowRight", 7],
  ["B", "KeyZ", 1],
  ["A", "KeyX", 0],
  ["Select", "ShiftLeft", 2],
  ["Start", "Enter", 3],
];
for (const [label, key, id] of controls) {
  const button = document.createElement("button");
  button.className = "action";
  button.textContent = label;
  document.querySelector(".pad").append(button);
  button.onpointerdown = (e) => {
    button.setPointerCapture(e.pointerId);
    if (timer) machine.buttonDown(1, id);
  };
  button.onlostpointercapture = () => machine?.buttonUp(1, id);
}
function keyEvent(e) {
  const control = controls.find((c) => c[1] === e.code);
  if (!timer || !control) return;
  e.preventDefault();
  machine[e.type === "keydown" ? "buttonDown" : "buttonUp"](1, control[2]);
}
window.addEventListener("keydown", keyEvent);
window.addEventListener("keyup", keyEvent);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && timer) stop();
});
