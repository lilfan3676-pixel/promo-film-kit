// In-browser export: every frame rendered with 6-sample motion blur, H.264 via WebCodecs,
// the synthesised soundtrack encoded to AAC, muxed into an mp4 by mediabunny. No render server.
import { FPS, FRAMES, W, H } from './film.js';

const VIDEO_BITRATE = 14_000_000, AUDIO_BITRATE = 256_000;

// What this browser can do. Returns { ok, audioCodec, reason }.
export async function checkExportSupport() {
  if (typeof VideoEncoder === 'undefined') return { ok: false, reason: '這個瀏覽器沒有 WebCodecs 影像編碼器' };
  if (typeof AudioEncoder === 'undefined') return { ok: false, reason: '這個瀏覽器沒有 WebCodecs 音訊編碼器' };
  const { canEncodeVideo, canEncodeAudio } = await import('mediabunny');
  const video = await canEncodeVideo('avc', { width: W, height: H, bitrate: VIDEO_BITRATE }).catch(() => false);
  if (!video) return { ok: false, reason: '這個瀏覽器不能把 1080p 畫面編成 H.264' };
  if (await canEncodeAudio('aac', { numberOfChannels: 2, sampleRate: 48000, bitrate: AUDIO_BITRATE }).catch(() => false)) return { ok: true, audioCodec: 'aac' };
  if (await canEncodeAudio('opus', { numberOfChannels: 2, sampleRate: 48000, bitrate: AUDIO_BITRATE }).catch(() => false)) return { ok: true, audioCodec: 'opus', note: '這個瀏覽器不能編 AAC，配樂會用 Opus；部分播放器（例如 QuickTime）可能沒有聲音' };
  return { ok: false, reason: '這個瀏覽器不能編碼配樂（AAC／Opus）' };
}

/**
 * @param film     createFilm() instance (already configured)
 * @param audio    { sampleRate, left, right } from synthSoundtrack
 * @param opts     { audioCodec, samples = 6, onProgress(frame, total), signal }
 * @returns Blob (video/mp4)
 */
export async function exportMp4(film, audio, { audioCodec = 'aac', samples = 6, onProgress, signal } = {}) {
  const { Output, Mp4OutputFormat, BufferTarget, CanvasSource, AudioBufferSource } = await import('mediabunny');
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const video = new CanvasSource(film.canvas, { codec: 'avc', bitrate: VIDEO_BITRATE, keyFrameInterval: 2, latencyMode: 'quality' });
  output.addVideoTrack(video, { frameRate: FPS });
  const sound = new AudioBufferSource({ codec: audioCodec, bitrate: AUDIO_BITRATE });
  output.addAudioTrack(sound);
  await output.start();
  try {
    const buf = new AudioBuffer({ length: audio.left.length, numberOfChannels: 2, sampleRate: audio.sampleRate });
    buf.copyToChannel(audio.left, 0); buf.copyToChannel(audio.right, 1);
    await sound.add(buf);
    sound.close();
    for (let i = 0; i < FRAMES; i++) {
      if (signal?.aborted) throw new DOMException('已取消', 'AbortError');
      film.renderFrame(i, samples);
      await video.add(i / FPS, 1 / FPS);
      onProgress?.(i + 1, FRAMES);
    }
    video.close();
    await output.finalize();
  } catch (e) {
    await output.cancel().catch(() => {});
    throw e;
  }
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}
