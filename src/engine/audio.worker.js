import { synthSoundtrack } from './audio.js';

self.onmessage = () => {
  const { sampleRate, left, right } = synthSoundtrack();
  self.postMessage({ sampleRate, left, right }, [left.buffer, right.buffer]);
};
