import { useEffect, useRef, useState } from 'react';

const SOUND_KEY = 'minios.clickSounds';
const PRESS = { duration: 0.022, ring: 690, decay: 270, level: 0.18 };
const RELEASE = { duration: 0.017, ring: 1050, decay: 340, level: 0.11 };

function readClickSounds() {
  try {
    return window.localStorage.getItem(SOUND_KEY) !== 'off';
  } catch {
    return true;
  }
}

function createClick(context, { duration, ring, decay, level }) {
  const frameCount = Math.ceil(context.sampleRate * duration);
  const buffer = context.createBuffer(1, frameCount, context.sampleRate);
  const samples = buffer.getChannelData(0);
  let seed = 1234567;
  let previousNoise = 0;

  for (let frame = 0; frame < frameCount; frame += 1) {
    const time = frame / context.sampleRate;
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1;
    const snap = noise - previousNoise * 0.65;
    previousNoise = noise;
    const resonance = Math.sin(2 * Math.PI * ring * time);
    const attack = Math.min(time * 4200, 1);
    const tail = (frameCount - 1 - frame) / (frameCount - 1);
    samples[frame] = level * attack * tail * (
      0.66 * snap * Math.exp(-decay * 1.75 * time) +
      0.34 * resonance * Math.exp(-decay * time)
    );
  }

  return buffer;
}

export function useDesktopSound() {
  const [areClickSoundsEnabled, setClickSoundsEnabled] = useState(readClickSounds);
  const audioRef = useRef(null);

  useEffect(() => () => {
    const audio = audioRef.current;
    audioRef.current = null;
    if (audio && audio.context.state !== 'closed') {
      void audio.context.close().catch(() => {});
    }
  }, []);

  function toggleClickSounds() {
    const nextValue = !areClickSoundsEnabled;
    setClickSoundsEnabled(nextValue);

    try {
      window.localStorage.setItem(SOUND_KEY, nextValue ? 'on' : 'off');
    } catch {
      // The toggle still works for this session when storage is unavailable.
    }
  }

  async function playClick(phase) {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    if (!areClickSoundsEnabled || !AudioContext) return;

    try {
      if (!audioRef.current) {
        const context = new AudioContext();
        audioRef.current = {
          context,
          press: createClick(context, PRESS),
          release: createClick(context, RELEASE),
        };
      }

      const audio = audioRef.current;
      const { context } = audio;
      if (context.state !== 'running') await context.resume();
      if (audioRef.current !== audio || context.state !== 'running') return;

      const source = context.createBufferSource();
      source.buffer = audio[phase];
      source.connect(context.destination);
      source.addEventListener('ended', () => source.disconnect(), { once: true });
      source.start();

    } catch {
      // Audio can be blocked when MiniOs is embedded.
    }
  }

  return { areClickSoundsEnabled, toggleClickSounds, playClick };
}