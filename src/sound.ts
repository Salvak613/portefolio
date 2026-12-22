// Les sons de Windows 95 (propriété de Microsoft, voir le README).
// Seul le claquement de l'interrupteur, qui n'est pas un son Windows, est synthétisé ici.
import chimesUrl from "./assets/sounds/chimes.wav";
import dingUrl from "./assets/sounds/ding.wav";
import startupUrl from "./assets/sounds/the-microsoft-sound.wav";

const MUTED_KEY = "jules95.muted";
const VOLUME_KEY = "jules95.volume";
const FILES = { startup: startupUrl, shutdown: chimesUrl, ding: dingUrl };
/** Niveau réel quand le curseur est à fond : le baisser rend tout le site plus discret. */
const MAX_GAIN = 0.35;
/** Position du curseur à la première visite (0 à 100). */
const DEFAULT_VOLUME = 70;

export type SoundName = keyof typeof FILES | "power";

let muted = localStorage.getItem(MUTED_KEY) === "1";
let volume = Number(localStorage.getItem(VOLUME_KEY) ?? DEFAULT_VOLUME);

let context: AudioContext | null = null;
let master: GainNode | null = null;
let playing: AudioBufferSourceNode | null = null;
let request = 0;
const buffers = new Map<string, Promise<AudioBuffer>>();
const listeners = new Set<() => void>();

// Courbe au carré : à l'oreille, le curseur paraît alors progresser régulièrement.
const gain = () => (muted ? 0 : MAX_GAIN * (volume / 100) ** 2);

export const isMuted = () => muted;
export const getVolume = () => volume;

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function apply() {
  localStorage.setItem(MUTED_KEY, muted ? "1" : "0");
  localStorage.setItem(VOLUME_KEY, String(volume));
  if (master) master.gain.value = gain();
  listeners.forEach((listener) => listener());
}

export function setMuted(value: boolean) {
  muted = value;
  apply();
}

export function setVolume(value: number) {
  volume = value;
  apply();
}

// Web Audio plutôt que <audio> : sur iPhone, le volume d'une balise <audio> n'est pas réglable.
function load(audio: AudioContext, url: string) {
  let buffer = buffers.get(url);
  if (!buffer) {
    buffer = fetch(url)
      .then((response) => response.arrayBuffer())
      .then((data) => audio.decodeAudioData(data));
    buffers.set(url, buffer);
  }
  return buffer;
}

function powerClick(audio: AudioContext, output: AudioNode) {
  /** [fréquence Hz, début s, durée s, volume] : le claquement, puis le sifflement du tube. */
  const notes = [[70, 0, 0.18, 0.7], [9000, 0.02, 0.35, 0.02]];
  for (const [frequency, delay, duration, level] of notes) {
    const start = audio.currentTime + delay;
    const oscillator = audio.createOscillator();
    const envelope = audio.createGain();
    oscillator.frequency.value = frequency;
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(level, start + 0.01);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(envelope).connect(output);
    oscillator.start(start);
    oscillator.stop(start + duration);
  }
}

export function play(name: SoundName) {
  // Le "ding" du réglage se superpose au reste. Tout autre son coupe le précédent :
  // éteindre l'ordinateur interrompt ainsi la musique de démarrage.
  if (name !== "ding") {
    request++;
    playing?.stop();
    playing = null;
  }
  // Les navigateurs interdisent le son tant que le visiteur n'a rien touché.
  if (muted || volume === 0 || navigator.userActivation?.hasBeenActive === false) return;

  context ??= new AudioContext();
  void context.resume();
  if (!master) {
    master = context.createGain();
    master.gain.value = gain();
    master.connect(context.destination);
  }
  if (name === "power") return powerClick(context, master);

  const audio = context;
  const output = master;
  const asked = request;
  load(audio, FILES[name])
    .then((buffer) => {
      if (asked !== request) return; // un autre son a été demandé pendant le chargement
      const source = audio.createBufferSource();
      source.buffer = buffer;
      source.connect(output);
      source.start();
      if (name !== "ding") playing = source;
    })
    .catch(() => {}); // fichier illisible : le site marche aussi sans le son
}
