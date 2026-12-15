(function () {
  const cfg = window.BIRTHDAY_CONFIG;
  const art = window.STORY_ART;
  const music = window.MusicBox;

  // ==================== DOM 引用 ====================
  const body = document.body;
  const pineGarland = document.getElementById('pineGarland');
  const candleArtwork = document.getElementById('candleArtwork');
  const letterWreath = document.getElementById('letterWreath');
  const christmasBokeh = document.getElementById('christmasBokeh');
  const musicToggle = document.getElementById('musicToggle');
  const topYearPill = document.getElementById('topYearPill');

  const introPanel = document.getElementById('introPanel');
  const storyPanel = document.getElementById('storyPanel');
  const wishPanel = document.getElementById('wishPanel');
  const giftPanel = document.getElementById('giftPanel');
  const blessingPanel = document.getElementById('blessingPanel');

  const giftEyebrow = document.getElementById('giftEyebrow');
  const giftTitle = document.getElementById('giftTitle');
  const giftSubtitle = document.getElementById('giftSubtitle');
  const santaActor = document.getElementById('santaActor');
  const santaArtwork = document.getElementById('santaArtwork');
  const giftBoxBtn = document.getElementById('giftBoxBtn');
  const giftArtwork = document.getElementById('giftArtwork');
  const giftTapCue = document.getElementById('giftTapCue');

  const candleHitArea = document.getElementById('candleHitArea');
  const blowControls = document.getElementById('blowControls');
  const blowRingProgress = document.getElementById('blowRingProgress');
  const enableMicBtn = document.getElementById('enableMicBtn');
  const enableMicText = document.getElementById('enableMicText');
  const micStatusText = document.getElementById('micStatusText');
  const windBars = Array.from(document.querySelectorAll('.wind-bars i'));
  const blowHelperHint = document.getElementById('blowHelperHint');

  const storyYear = document.getElementById('storyYear');
  const storyTag = document.getElementById('storyTag');
  const lanternScenes = document.getElementById('lanternScenes');
  const cinemaCopy = document.querySelector('.cinema-copy');
  const storyCaption = document.getElementById('storyCaption');
  const storyAccent = document.getElementById('storyAccent');
  const cinemaProgressFill = document.getElementById('cinemaProgressFill');
  const cinemaProgressStar = document.getElementById('cinemaProgressStar');
  const skipStoryBtn = document.getElementById('skipStoryBtn');

  const collectWishBtn = document.getElementById('collectWishBtn');
  const replayBtn = document.getElementById('replayBtn');
  const toastMsg = document.getElementById('toastMsg');

  // ==================== 状态管理 ====================
  const state = {
    act: 'intro', // intro | story | wish | blessing
    isLit: false,
    isExtinguished: false,
    storyIndex: -1,
    storyPlaying: false,
    storyStartTs: 0,
    storyTotalMs: 20500, // 约 20.5 秒流畅播完 1995 → 2026 成长轨迹
    blowIntensity: 0, // 0..1 当前吹气瞬时力度
    blowProgress: 0,  // 0..1 累计吹灭进度
    micUnavailable: false,
    micActive: false,
    micStream: null,
    micCtx: null,
    micAnalyser: null,
    micBaseline: 0.015,
    micCalibSamples: 0,
  };

  let flameGroupEl = null;
  let flameHaloEl = null;
  let storyTransitionTimers = [];
  let giftTimers = [];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 78; // 490.088

  // ==================== 初始化配置与静态插画 ====================
  function hydrateContent() {
    document.title = cfg.pageTitle;
    topYearPill.textContent = `${cfg.birthYear} — ${cfg.currentYear}`;

    document.getElementById('introEyebrow').textContent = cfg.intro.eyebrow;
    document.getElementById('introTitle').textContent = cfg.intro.title;
    document.getElementById('introSubtitle').textContent = cfg.intro.subtitle;
    document.getElementById('introHint').textContent = cfg.intro.hint;

    document.getElementById('wishEyebrow').textContent = cfg.wish.eyebrow;
    document.getElementById('wishTitle').textContent = cfg.wish.title;
    document.getElementById('wishSubtitle').textContent = cfg.wish.subtitle;
    enableMicText.textContent = cfg.wish.micButtonText;
    micStatusText.textContent = cfg.wish.micListeningText;
    blowHelperHint.textContent = '';

    document.getElementById('letterBadge').textContent = cfg.blessing.badge;
    document.getElementById('letterGreeting').textContent = cfg.blessing.greeting;
    const bodyEl = document.getElementById('letterBody');
    bodyEl.innerHTML = cfg.blessing.paragraphs.map((p) => `<p>${p}</p>`).join('');
    document.getElementById('letterSignature').textContent = cfg.blessing.signature;
    document.getElementById('letterDate').textContent = cfg.blessing.dateLabel;
    document.getElementById('collectWishText').textContent = cfg.blessing.collectButtonText;

    giftEyebrow.textContent = cfg.gift.eyebrow;
    giftTapCue.textContent = cfg.gift.tapHint;

    pineGarland.innerHTML = art.pineGarlandSVG;
    candleArtwork.innerHTML = art.candleSVG;
    santaArtwork.innerHTML = art.santaSVG;
    giftArtwork.innerHTML = art.giftBoxSVG;
    letterWreath.innerHTML = art.letterWreathSVG;

    flameGroupEl = document.getElementById('candleFlameGroup');
    flameHaloEl = document.getElementById('candleFlameHalo');

    createChristmasBokeh();
  }

  function createChristmasBokeh() {
    const colors = [
      'rgba(255, 222, 152, 0.72)',
      'rgba(232, 168, 92, 0.56)',
      'rgba(218, 108, 94, 0.45)',
      'rgba(146, 186, 158, 0.42)',
      'rgba(255, 245, 224, 0.65)',
    ];
    const orbs = [];
    for (let i = 0; i < 18; i++) {
      const size = 6 + Math.random() * 14;
      const left = 4 + Math.random() * 92;
      const top = 6 + Math.random() * 86;
      const color = colors[i % colors.length];
      const dur = (3.4 + Math.random() * 3.2).toFixed(2);
      const delay = (Math.random() * 2.5).toFixed(2);
      orbs.push(
        `<span class="bokeh-orb" style="width:${size}px;height:${size}px;left:${left}%;top:${top}%;background:radial-gradient(circle, ${color} 0%, transparent 72%);--dur:${dur}s;--delay:${delay}s;"></span>`
      );
    }
    christmasBokeh.innerHTML = orbs.join('');
  }

  // ==================== 幕间切换 ====================
  function setAct(nextAct) {
    state.act = nextAct;
    body.classList.remove('act-intro', 'act-story', 'act-wish', 'act-gift', 'act-blessing');
    body.classList.add(`act-${nextAct}`);

    const panels = {
      intro: introPanel,
      story: storyPanel,
      wish: wishPanel,
      gift: giftPanel,
      blessing: blessingPanel,
    };

    Object.entries(panels).forEach(([key, el]) => {
      const active = key === nextAct;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-hidden', String(!active));
    });

    blowControls.setAttribute('aria-hidden', String(nextAct !== 'wish'));
  }

  // ==================== 第一幕：点亮蜡烛 ====================
  function lightCandle() {
    if (state.isLit || state.act !== 'intro') return;

    state.isLit = true;
    state.isExtinguished = false;
    body.classList.add('is-lit');
    body.classList.remove('is-extinguished');

    // 在用户首次点击手势里解锁 Web Audio 并自动轻启八音盒
    music.playLightChime();
    window.setTimeout(() => {
      if (!music.isPlaying()) {
        music.start();
        updateMusicButtonUI();
      }
    }, 520);

    spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 16, 'gold');

    // 短暂停留欣赏点亮的暖光，再自动放映 1995 → 2026 成长轨迹
    window.setTimeout(() => {
      startStoryPlayback();
    }, 1050);
  }

  // ==================== 第二幕：1995 → 2026 自动放映成长轨迹 ====================
  function clearStoryTimers() {
    storyTransitionTimers.forEach((id) => clearTimeout(id));
    storyTransitionTimers = [];
  }

  function startStoryPlayback() {
    clearStoryTimers();
    lanternScenes.innerHTML = '';
    state.storyIndex = -1;
    state.storyPlaying = true;
    state.storyStartTs = performance.now();

    storyYear.textContent = String(cfg.birthYear);
    cinemaProgressFill.style.width = '0%';
    cinemaProgressStar.style.left = '0%';

    setAct('story');
    showStoryScene(0, false);
  }

  function stopStoryPlayback() {
    state.storyPlaying = false;
    clearStoryTimers();
  }

  function showStoryScene(index, withSound = true) {
    const item = cfg.milestones[index];
    if (!item || state.storyIndex === index) return;
    state.storyIndex = index;

    // 1. 旧插画柔和左移淡出
    const prevScenes = Array.from(lanternScenes.querySelectorAll('.cinema-scene'));
    prevScenes.forEach((el) => {
      el.classList.remove('is-visible');
      el.classList.add('is-leaving');
      const removeId = window.setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 1150);
      storyTransitionTimers.push(removeId);
    });

    // 2. 新插画从右侧轻盈浮现进入烛光光晕
    const nextEl = document.createElement('div');
    nextEl.className = 'cinema-scene';
    nextEl.innerHTML = art.milestones[item.id] || art.milestones.now;
    lanternScenes.appendChild(nextEl);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        nextEl.classList.add('is-visible');
      });
    });

    // 3. 文案与小标题柔和切换
    storyTag.classList.add('is-fading');
    cinemaCopy.classList.add('is-fading');
    const copyId = window.setTimeout(() => {
      storyTag.textContent = item.label;
      storyCaption.textContent = item.caption;
      storyAccent.textContent = `✦  ${item.accent}  ✦`;
      storyTag.classList.remove('is-fading');
      cinemaCopy.classList.remove('is-fading');
    }, index === 0 ? 40 : 280);
    storyTransitionTimers.push(copyId);

    // 4. 每次切换章节，从下方烛火升起几颗暖金星尘
    if (index > 0) {
      spawnRisingEmbers(window.innerWidth * 0.5, window.innerHeight * 0.72, 10);
    }

    if (withSound) {
      music.playPageTurn(index);
    }
  }

  function updateStoryPlayback(ts) {
    if (!state.storyPlaying || state.act !== 'story') return;

    const elapsed = ts - state.storyStartTs;
    const total = state.storyTotalMs;
    const progress = Math.min(1, Math.max(0, elapsed / total));

    // 连续星光进度细线
    const pct = (progress * 100).toFixed(2);
    cinemaProgressFill.style.width = `${pct}%`;
    cinemaProgressStar.style.left = `${pct}%`;

    // 年份从 1995 平滑滚动到 2026（最后一段在 2026 停留片刻让画面定格）
    const yearPhase = Math.min(1, progress / 0.86);
    const currentYearVal = Math.round(cfg.birthYear + (cfg.currentYear - cfg.birthYear) * yearPhase);
    storyYear.textContent = String(currentYearVal);

    // 6段里程碑自动无缝切换（前5段等长，2026 结局多停留一会）
    const count = cfg.milestones.length;
    const thresholds = [0, 0.16, 0.32, 0.48, 0.64, 0.8];
    let targetIdx = 0;
    for (let i = count - 1; i >= 0; i--) {
      if (progress >= thresholds[i]) {
        targetIdx = i;
        break;
      }
    }
    if (targetIdx !== state.storyIndex) {
      showStoryScene(targetIdx, true);
    }

    // 播放完毕，2026 星光汇入烛火，自动进入第三幕许愿吹蜡烛
    if (progress >= 1) {
      stopStoryPlayback();
      spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.42, 22, 'star');
      enterWishAct();
    }
  }

  function setupStoryGestures() {
    skipStoryBtn.addEventListener('click', () => {
      if (state.act !== 'story') return;
      stopStoryPlayback();
      enterWishAct();
    });
  }

  // ==================== 第三幕：许愿与吹蜡烛 ====================
  function enterWishAct() {
    state.blowProgress = 0;
    state.blowIntensity = 0;
    state.micUnavailable = false;
    updateBlowUI();
    blowControls.classList.remove('mic-active', 'mic-fallback');
    blowHelperHint.textContent = '';
    setAct('wish');
    music.playPageTurn(5);

    // 若浏览器不支持麦克风 API（如非 HTTPS），仅显示一行轻提示并允许轻点蜡烛吹灭
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      activateFallbackMode(cfg.wish.micDeniedHint);
    }
  }

  function activateFallbackMode(hintText) {
    state.micUnavailable = true;
    blowControls.classList.remove('mic-active');
    blowControls.classList.add('mic-fallback');
    blowHelperHint.textContent = hintText || cfg.wish.micDeniedHint;
  }

  async function requestMicrophone() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      activateFallbackMode(cfg.wish.micDeniedHint);
      return;
    }

    enableMicBtn.disabled = true;
    enableMicText.textContent = '正在准备麦克风…';

    try {
      let stream;
      try {
        // 关闭降噪，防止手机把吹气气流声误过滤掉
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false,
          },
        });
      } catch (_err) {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const micCtx = new AudioCtx();
      if (micCtx.state === 'suspended') {
        await micCtx.resume();
      }

      const source = micCtx.createMediaStreamSource(stream);
      const analyser = micCtx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.55;
      source.connect(analyser);

      state.micStream = stream;
      state.micCtx = micCtx;
      state.micAnalyser = analyser;
      state.micActive = true;
      state.micBaseline = 0.015;
      state.micCalibSamples = 0;

      blowControls.classList.add('mic-active');
      blowControls.classList.remove('mic-fallback');
      blowHelperHint.textContent = '靠近手机话筒轻轻吹气';
    } catch (_err) {
      activateFallbackMode(cfg.wish.micDeniedHint);
    } finally {
      enableMicBtn.disabled = false;
      enableMicText.textContent = cfg.wish.micButtonText;
    }
  }

  function stopMicrophone() {
    state.micActive = false;
    if (state.micStream) {
      state.micStream.getTracks().forEach((t) => t.stop());
      state.micStream = null;
    }
    if (state.micCtx) {
      state.micCtx.close().catch(() => {});
      state.micCtx = null;
    }
    state.micAnalyser = null;
  }

  // 读取麦克风实时吹气强度（0..1）
  const timeDomainBuf = new Uint8Array(256);
  const freqBuf = new Uint8Array(256);

  function sampleMicBlowIntensity() {
    if (!state.micActive || !state.micAnalyser) return 0;

    state.micAnalyser.getByteTimeDomainData(timeDomainBuf);
    state.micAnalyser.getByteFrequencyData(freqBuf);

    // 1. 计算时域 RMS 振幅
    let sumSq = 0;
    for (let i = 0; i < timeDomainBuf.length; i++) {
      const normalized = (timeDomainBuf[i] - 128) / 128;
      sumSq += normalized * normalized;
    }
    const rms = Math.sqrt(sumSq / timeDomainBuf.length);

    // 2. 计算吹气特征低中频能量（约 80Hz - 1800Hz）
    let lowMidSum = 0;
    const lowBins = Math.min(28, freqBuf.length);
    for (let i = 1; i < lowBins; i++) {
      lowMidSum += freqBuf[i];
    }
    const lowMidEnergy = lowMidSum / (lowBins * 255);

    // 开麦前 20 帧自动记录环境底噪，避免环境轻微杂音误触
    if (state.micCalibSamples < 20) {
      state.micCalibSamples += 1;
      state.micBaseline = state.micBaseline * 0.8 + rms * 0.2;
      return 0;
    }

    const threshold = Math.max(0.032, state.micBaseline * 2.1);
    const excessRms = Math.max(0, rms - threshold);
    const combined = excessRms * 6.8 + Math.max(0, lowMidEnergy - 0.12) * 1.45;
    return Math.min(1, combined);
  }

  function extinguishCandle() {
    if (state.isExtinguished) return;
    state.isExtinguished = true;
    state.isLit = false;
    state.blowIntensity = 0;
    state.blowProgress = 1;

    stopMicrophone();
    body.classList.remove('is-lit', 'is-blowing');
    body.classList.add('is-extinguished');
    updateBlowUI();

    if (navigator.vibrate) {
      navigator.vibrate([25, 45, 35]);
    }

    music.playExtinguish();

    // 在熄灭处绽放一簇细腻的圣诞金星
    const rect = candleArtwork.getBoundingClientRect();
    spawnBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.34, 28, 'gold');

    // 欣赏 1.75 秒袅袅白烟后，圣诞老人悄悄登场送来祝福礼盒
    window.setTimeout(() => {
      startSantaDelivery();
    }, 1750);
  }

  // ==================== 第三幕半：圣诞老人悄悄登场并放下礼盒 ====================
  function clearGiftTimers() {
    giftTimers.forEach((id) => clearTimeout(id));
    giftTimers = [];
  }

  function startSantaDelivery() {
    clearGiftTimers();

    // 重置礼盒与圣诞老人状态
    giftArtwork.innerHTML = art.giftBoxSVG;
    santaActor.classList.remove('phase-entering', 'phase-dropping', 'phase-waving', 'phase-leaving');
    giftBoxBtn.classList.remove('is-placed', 'is-opening');
    giftBoxBtn.disabled = true;

    giftTitle.textContent = cfg.gift.arrivingTitle;
    giftSubtitle.textContent = '';

    setAct('gift');

    // 1. 圣诞老人乘着星光从左上方冬夜天空弧线空降，沿途洒下暖金星尘
    giftTimers.push(
      window.setTimeout(() => {
        santaActor.classList.add('phase-entering');
        spawnBurst(window.innerWidth * 0.24, window.innerHeight * 0.34, 12, 'star');
      }, 120)
    );
    giftTimers.push(
      window.setTimeout(() => {
        spawnBurst(window.innerWidth * 0.34, window.innerHeight * 0.48, 10, 'gold');
      }, 620)
    );

    // 2. 软萌弹跳落地后俯身放下发光圣诞礼盒 + 轻脆铃铛声 + 星光绽放
    giftTimers.push(
      window.setTimeout(() => {
        santaActor.classList.remove('phase-entering');
        santaActor.classList.add('phase-dropping');
        giftBoxBtn.classList.add('is-placed');
        giftBoxBtn.disabled = false;

        giftTitle.textContent = cfg.gift.readyTitle;
        giftSubtitle.textContent = cfg.gift.readySubtitle;

        music.playSantaJingle();
        spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.56, 24, 'gold');
      }, 1480)
    );

    // 3. 放下礼盒后在雪地里开心蹦跳两下打招呼
    giftTimers.push(
      window.setTimeout(() => {
        santaActor.classList.remove('phase-dropping');
        santaActor.classList.add('phase-waving');
      }, 2100)
    );

    // 4. 乘着星光轻盈飞回右上方夜空，洒下一串告别金星
    giftTimers.push(
      window.setTimeout(() => {
        santaActor.classList.remove('phase-waving');
        santaActor.classList.add('phase-leaving');
        spawnBurst(window.innerWidth * 0.62, window.innerHeight * 0.44, 14, 'star');
      }, 2880)
    );
    giftTimers.push(
      window.setTimeout(() => {
        spawnBurst(window.innerWidth * 0.78, window.innerHeight * 0.3, 12, 'gold');
      }, 3450)
    );
  }

  function setupGiftInteraction() {
    giftBoxBtn.addEventListener('click', () => {
      if (state.act !== 'gift' || giftBoxBtn.disabled || giftBoxBtn.classList.contains('is-opening')) {
        return;
      }

      giftBoxBtn.disabled = true;
      giftBoxBtn.classList.add('is-opening');
      music.playGiftOpen();

      if (navigator.vibrate) {
        navigator.vibrate([18, 35, 24]);
      }

      const rect = giftBoxBtn.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.42;
      spawnBurst(cx, cy, 34, 'gold');
      spawnBurst(cx, cy - 16, 18, 'star');

      // 盒盖弹开、星光四散后展开专属祝福信
      giftTimers.push(
        window.setTimeout(() => {
          setAct('blessing');
          spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.22, 18, 'star');
        }, 720)
      );
    });
  }

  function updateBlowUI() {
    const offset = RING_CIRCUMFERENCE * (1 - state.blowProgress);
    blowRingProgress.style.strokeDashoffset = offset.toFixed(2);

    if (state.micActive && windBars.length) {
      windBars.forEach((bar, idx) => {
        const wave = 4 + Math.round((state.blowIntensity * 14 + Math.sin(performance.now() * 0.012 + idx) * 2.5));
        bar.style.height = `${Math.max(4, Math.min(18, wave))}px`;
      });
    }
  }

  function setupBlowControls() {
    enableMicBtn.addEventListener('click', requestMicrophone);
  }

  // ==================== 第四幕：祝福交互与重播 ====================
  let toastTimer = null;
  function setupBlessingActions() {
    collectWishBtn.addEventListener('click', () => {
      music.playWishSparkle();
      spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 34, 'gold');
      spawnBurst(window.innerWidth * 0.3, window.innerHeight * 0.32, 14, 'star');
      spawnBurst(window.innerWidth * 0.7, window.innerHeight * 0.32, 14, 'star');

      toastMsg.textContent = cfg.blessing.collectedToast;
      toastMsg.classList.add('is-visible');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toastMsg.classList.remove('is-visible');
      }, 4200);
    });

    replayBtn.addEventListener('click', () => {
      stopMicrophone();
      clearGiftTimers();
      state.isLit = true;
      state.isExtinguished = false;
      state.blowProgress = 0;
      state.blowIntensity = 0;
      body.classList.remove('is-extinguished', 'is-blowing');
      body.classList.add('is-lit');
      toastMsg.classList.remove('is-visible');
      updateBlowUI();
      startStoryPlayback();
    });
  }

  // ==================== 音乐盒开关 ====================
  function updateMusicButtonUI() {
    musicToggle.classList.toggle('is-playing', music.isPlaying());
  }

  musicToggle.addEventListener('click', () => {
    music.toggle();
    updateMusicButtonUI();
  });

  // ==================== 雪花与圣诞星光粒子画布 ====================
  const canvas = document.getElementById('snowCanvas');
  const ctx2d = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;
  const flakes = [];
  const sparks = [];

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initSnowflakes() {
    flakes.length = 0;
    const count = Math.min(58, Math.max(36, Math.floor(width / 8)));
    for (let i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.1 + Math.random() * 2.4,
        vy: 0.28 + Math.random() * 0.62,
        vx: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.55,
        gold: Math.random() < 0.16,
      });
    }
  }

  function spawnBurst(cx, cy, count = 20, type = 'gold') {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.8 + Math.random() * 3.1;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        r: 1.5 + Math.random() * 2.6,
        life: 1,
        decay: 0.012 + Math.random() * 0.014,
        color:
          type === 'star'
            ? i % 2 === 0
              ? '#ffe4a3'
              : '#fffaf0'
            : i % 3 === 0
              ? '#e78778'
              : '#ffd98b',
      });
    }
  }

  function spawnRisingEmbers(cx, cy, count = 10) {
    for (let i = 0; i < count; i++) {
      sparks.push({
        x: cx + (Math.random() - 0.5) * 46,
        y: cy + (Math.random() - 0.5) * 18,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -(1.1 + Math.random() * 1.8),
        r: 1.2 + Math.random() * 2.1,
        life: 1,
        decay: 0.011 + Math.random() * 0.01,
        color: i % 2 === 0 ? '#ffe39c' : '#fff7e2',
      });
    }
  }

  function drawStar(x, y, radius, color, alpha) {
    ctx2d.save();
    ctx2d.globalAlpha = alpha;
    ctx2d.fillStyle = color;
    ctx2d.translate(x, y);
    ctx2d.beginPath();
    ctx2d.moveTo(0, -radius);
    ctx2d.quadraticCurveTo(radius * 0.2, -radius * 0.2, radius, 0);
    ctx2d.quadraticCurveTo(radius * 0.2, radius * 0.2, 0, radius);
    ctx2d.quadraticCurveTo(-radius * 0.2, radius * 0.2, -radius, 0);
    ctx2d.quadraticCurveTo(-radius * 0.2, -radius * 0.2, 0, -radius);
    ctx2d.fill();
    ctx2d.restore();
  }

  // ==================== 主动画循环（雪花 + 火焰物理 + 吹气判定） ====================
  let lastTs = performance.now();

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    // 0. 第二幕自动放映驱动（1995 → 2026 年份连续滚动 + 自动换幕）
    updateStoryPlayback(ts);

    // 1. 吹气力度计算（第三幕：纯麦克风检测）
    if (state.act === 'wish' && state.isLit && !state.isExtinguished) {
      const targetBlow = sampleMicBlowIntensity();
      state.blowIntensity += (targetBlow - state.blowIntensity) * Math.min(1, dt * 11);

      const isActivelyBlowing = state.blowIntensity > 0.16;
      body.classList.toggle('is-blowing', isActivelyBlowing);

      if (isActivelyBlowing) {
        // 持续吹气约 1.15 秒吹灭
        state.blowProgress = Math.min(1, state.blowProgress + dt * (0.55 + state.blowIntensity * 0.52));
      } else {
        // 停顿后缓慢回落，体验自然
        state.blowProgress = Math.max(0, state.blowProgress - dt * 0.26);
      }

      updateBlowUI();

      if (state.blowProgress >= 1) {
        extinguishCandle();
      }
    } else {
      state.blowIntensity *= 0.88;
    }

    // 2. 烛火自然摇曳 + 吹气歪斜缩放物理
    if (flameGroupEl && state.isLit && !state.isExtinguished) {
      const t = ts * 0.001;
      const calmSway = Math.sin(t * 3.1) * 2.1 + Math.sin(t * 7.4) * 0.85;
      const blowTilt = state.blowIntensity * (28 + Math.sin(t * 34) * 7.5);
      const shrink = Math.max(0.42, 1 - state.blowProgress * 0.45 - state.blowIntensity * 0.12);
      const stretchX = 1 + state.blowIntensity * 0.14;
      const pulseY = 1 + Math.sin(t * 5.2) * 0.035;

      flameGroupEl.style.transform = `rotate(${(calmSway + blowTilt).toFixed(2)}deg) scale(${(shrink * stretchX).toFixed(3)}, ${(shrink * pulseY).toFixed(3)})`;
      if (flameHaloEl) {
        const haloScale = Math.max(0.55, 1 + Math.sin(t * 4.2) * 0.04 - state.blowProgress * 0.35);
        flameHaloEl.style.transformOrigin = '110px 52px';
        flameHaloEl.style.transform = `scale(${haloScale.toFixed(3)})`;
      }
    }

    // 3. 绘制飘雪与圣诞星光粒子
    ctx2d.clearRect(0, 0, width, height);
    const windBoost = state.blowIntensity * 4.2;
    const isBlessing = state.act === 'blessing' || state.act === 'gift';

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += dt * 1.1;
      f.x += f.vx + Math.sin(f.phase) * 0.28 + windBoost;
      f.y += f.vy * (isBlessing ? 0.82 : 1) + windBoost * 0.25;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      if (f.gold && (isBlessing || state.isLit)) {
        drawStar(f.x, f.y, f.r * 1.8, '#ffe2a0', f.alpha * (isBlessing ? 0.95 : 0.6));
      } else {
        ctx2d.beginPath();
        ctx2d.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx2d.fillStyle = `rgba(255, 249, 238, ${f.alpha})`;
        ctx2d.fill();
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.025;
      s.vx *= 0.985;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      drawStar(s.x, s.y, s.r * 2.1, s.color, s.life);
    }

    requestAnimationFrame(tick);
  }

  // ==================== 启动 ====================
  hydrateContent();
  resizeCanvas();
  initSnowflakes();
  setupStoryGestures();
  setupBlowControls();
  setupGiftInteraction();
  setupBlessingActions();

  candleHitArea.addEventListener('click', () => {
    if (state.act === 'intro') {
      lightCandle();
    } else if (state.act === 'wish' && state.micUnavailable && !state.isExtinguished) {
      extinguishCandle();
    }
  });
  window.addEventListener('resize', () => {
    resizeCanvas();
    initSnowflakes();
  });

  requestAnimationFrame(tick);
})();
