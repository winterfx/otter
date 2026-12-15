/**
 * 轻量级手绘八音盒音效引擎（纯 Web Audio API，零外部音频依赖，微信内秒开）
 */
window.MusicBox = (function () {
  let ctx = null;
  let masterGain = null;
  let isPlaying = false;
  let stepTimer = null;
  let noteIndex = 0;

  // F大调温柔慢板八音盒《祝你生日快乐》+ 圣诞风铃尾音
  const NOTE_FREQ = {
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392.0,
    A4: 440.0,
    Bb4: 466.16,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    A5: 880.0,
    C6: 1046.5,
  };

  // [主旋律音符, 伴奏和弦低音(可选), 拍数(秒)]
  const MELODY = [
    ['C5', 'F4', 0.42],
    ['C5', null, 0.24],
    ['D5', 'C4', 0.62],
    ['C5', 'F4', 0.62],
    ['F5', 'A4', 0.62],
    ['E5', 'G4', 1.15],

    ['C5', 'C4', 0.42],
    ['C5', null, 0.24],
    ['D5', 'G4', 0.62],
    ['C5', 'E4', 0.62],
    ['G5', 'Bb4', 0.62],
    ['F5', 'A4', 1.15],

    ['C5', 'F4', 0.42],
    ['C5', null, 0.24],
    ['C6', 'A4', 0.65],
    ['A5', 'F4', 0.62],
    ['F5', 'Bb4', 0.62],
    ['E5', 'G4', 0.62],
    ['D5', 'F4', 1.05],

    ['Bb4', 'D4', 0.42],
    ['Bb4', null, 0.24],
    ['A5', 'C5', 0.62],
    ['F5', 'A4', 0.62],
    ['G5', 'C4', 0.65],
    ['F5', 'F4', 1.55],
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.28;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // 合成一枚温润的木质八音盒音符
  function playBell(freq, startOffset = 0, duration = 1.6, volume = 0.22) {
    const audioCtx = ensureContext();
    if (!audioCtx || !freq) return;

    const now = audioCtx.currentTime + startOffset;

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    // 柔和泛音增添八音盒金属拨片质感
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = audioCtx.createGain();
    osc2Gain.gain.setValueAtTime(0.14, now);
    osc2Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  function scheduleNextNote() {
    if (!isPlaying) return;
    const [melodyKey, bassKey, waitSec] = MELODY[noteIndex];

    playBell(NOTE_FREQ[melodyKey], 0, 1.85, 0.22);
    if (bassKey && NOTE_FREQ[bassKey]) {
      playBell(NOTE_FREQ[bassKey], 0.015, 2.2, 0.09);
    }

    noteIndex = (noteIndex + 1) % MELODY.length;
    stepTimer = window.setTimeout(scheduleNextNote, waitSec * 1000);
  }

  function start() {
    ensureContext();
    if (isPlaying) return true;
    isPlaying = true;
    scheduleNextNote();
    return true;
  }

  function stop() {
    isPlaying = false;
    if (stepTimer) {
      clearTimeout(stepTimer);
      stepTimer = null;
    }
  }

  function toggle() {
    if (isPlaying) {
      stop();
      return false;
    }
    start();
    return true;
  }

  // 点亮蜡烛时的温暖星光琶音
  function playLightChime() {
    ensureContext();
    playBell(NOTE_FREQ.C5, 0.0, 1.4, 0.2);
    playBell(NOTE_FREQ.F5, 0.11, 1.6, 0.22);
    playBell(NOTE_FREQ.A5, 0.22, 1.9, 0.2);
    playBell(NOTE_FREQ.C6, 0.35, 2.2, 0.18);
  }

  // 翻阅绘本章节时的轻柔叮咚
  function playPageTurn(stepIndex = 0) {
    ensureContext();
    const notes = ['F5', 'G5', 'A5', 'Bb4', 'C6', 'A5'];
    const key = notes[stepIndex % notes.length];
    playBell(NOTE_FREQ[key], 0, 0.9, 0.11);
  }

  // 吹灭蜡烛时的轻风呼声 + 许愿星光风铃
  function playExtinguish() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    // 柔和气流声
    const bufferSize = Math.floor(audioCtx.sampleRate * 0.55);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.42));
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(520, audioCtx.currentTime);
    bandpass.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.5);
    bandpass.Q.value = 1.2;

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    noiseGain.gain.linearRampToValueAtTime(0.24, audioCtx.currentTime + 0.06);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.52);

    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(masterGain);
    noise.start();

    // 熄灭后的圣诞星光和弦
    const sparkle = [NOTE_FREQ.F5, NOTE_FREQ.A5, NOTE_FREQ.C6, NOTE_FREQ.G5, NOTE_FREQ.F5];
    sparkle.forEach((f, idx) => {
      playBell(f, 0.35 + idx * 0.13, 2.2, 0.16);
    });
  }

  // 圣诞老人放下礼盒时的轻脆铃铛风铃
  function playSantaJingle() {
    ensureContext();
    const notes = [880, 1046.5, 1318.5, 1046.5, 1567.98];
    notes.forEach((f, i) => {
      playBell(f, i * 0.09, 1.15, 0.14);
    });
  }

  // 拆开圣诞礼盒时的惊喜上行琶音
  function playGiftOpen() {
    ensureContext();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      playBell(f, i * 0.07, 1.85, 0.19);
    });
  }

  // 收下祝福时的星光和弦
  function playWishSparkle() {
    ensureContext();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playBell(f, i * 0.08, 1.9, 0.18);
    });
  }

  return {
    start,
    stop,
    toggle,
    isPlaying: () => isPlaying,
    playLightChime,
    playPageTurn,
    playExtinguish,
    playSantaJingle,
    playGiftOpen,
    playWishSparkle,
  };
})();
