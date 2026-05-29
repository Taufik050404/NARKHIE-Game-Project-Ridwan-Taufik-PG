/* ============================================================
   NARHKE – Cosmic Platform Adventure  |  script.js
   FOREST EDITION – Natural Pixel Art Realism
   Grounded floor · Realistic trees · Large mushrooms
   FSM AI · Checkpoints · Spikes · Moving Platforms
   ============================================================ */
'use strict';

// ============================================================
// §1  CONSTANTS
// ============================================================
const TILE       = 32;
const GRAVITY    = 0.55;
const JUMP_FORCE = -13.2;
const MOVE_SPEED = 4.2;
const MAX_FALL   = 20;

// ── Forest colour palette ────────────────────────────────────
const C = {
  // ── Sky / BG  (dark misty forest)
  sky0:'#060c08', sky1:'#081410', sky2:'#0c1c14',
  skyH:'#0a2218', skyM:'#081a12',
  fogLight:'rgba(100,200,120,0.04)', fogMid:'rgba(80,160,100,0.06)',
  moonTint:'#d8f0d0', moonGlow:'rgba(180,255,200,0.12)',

  // ── Ground / floor (earth + grass)
  gOutline:'#000000',
  gGrass:'#2d7a1a',  gGrassH:'#3fa820', gGrassS:'#1a5010', gGrassTip:'#52cc28',
  gDirt:'#4a2e12',   gDirtH:'#6b4420',  gDirtS:'#2e1a08',  gDirtM:'#5a3818',
  gRock:'#3a3a4a',   gRockH:'#505068',  gRockS:'#252530',  gRockM:'#444455',
  gMoss:'rgba(40,120,30,0.35)',
  gRoot:'#3a1e08',   gRootH:'#5a3010',

  // ── Floating platform (mossy stone)
  platGrass:'#2a6e18', platGrassH:'#3d9e24', platGrassS:'#163c0c',
  platStone:'#384048', platStoneH:'#4e5870', platStoneS:'#22282e',
  platMoss:'rgba(40,160,40,0.30)',

  // ── Moving platform (bark wood)
  movBark:'#5c3210',  movBarkH:'#7a4a1a', movBarkS:'#3a1e08',
  movMoss:'#2a6e18',  movMossH:'#3d9e24',

  // ── Tree trunk (large realistic)
  trkBase:'#3c1e08',  trkBase2:'#4e2a0c', trkH:'#6a3e18', trkS:'#20100004',
  trkMid:'#5a3212',   trkLine:'#2a1204',
  trkRoot1:'#2e1606', trkRoot2:'#3a1e08',
  // ── Tree canopy
  lf0:'#0a2208', lf1:'#103010', lf2:'#1a4a18', lf3:'#22601e',
  lf4:'#2a7820', lf5:'#349028', lf6:'#3eaa30', lf7:'#4cc038',
  lfH:'#5ed840', lfS:'#082006', lfEdge:'#0e2c0a',
  lfYellow:'#6a8a20', // autumn tips
  // ── Branch
  brn:'#3a1a06', brnH:'#5a2e10',

  // ── Background tree silhouettes
  bgTree0:'rgba(4,12,4,0.92)',  bgTree1:'rgba(6,18,6,0.80)',
  bgTree2:'rgba(8,22,10,0.65)', bgTree3:'rgba(10,28,12,0.45)',

  // ── Mushroom (large realistic red/white)
  mCapR:'#c41818',  mCapR2:'#e02020', mCapRH:'#f04040', mCapRS:'#7a0c0c',
  mCapRE:'#3a0606', // edge shadow
  mStem:'#f0e8cc',  mStemH:'#fff8e8', mStemS:'#c0a870', mStemM:'#ddd0a8',
  mDot:'#fff8f0',   mDotH:'#ffffff',  mDotS:'#d0c090',
  mGill:'#c8a060',  mVeil:'#e8d8a0',
  // small decorative mushroom
  smCapR:'#aa1414', smCapW:'#e8e0d0', smStem:'#d8cc98',

  // ── Spike
  spikeFill:'#7a8860', spikeH:'#aab880', spikeS:'#3a4030',
  spikeGlow:'rgba(100,140,60,0.30)', // mossy spike

  // ── Coin
  coinO:'#c87800', coinM:'#f0a000', coinH:'#ffd040', coinGlow:'rgba(240,160,0,0.50)',

  // ── Checkpoint flag
  cpOff:'#5a5a3a', cpOn:'#60dd20', cpGlow:'rgba(80,220,30,0.55)',
  cpPole:'#3a2a0c', cpPoleH:'#5a4218',

  // ── Portal (mystic forest glow)
  pRing:'#40ff88', pInner:'#80ffcc', pCore:'#ffffff',
  pGlow:'rgba(40,220,100,0.35)',

  // ── Enemy (dark forest creature)
  eBody:'#1a1a2e',  eBodyH:'#2e2e4a', eEye:'#ffdd44', ePupil:'#110800',
  eMouth:'#3a1a1a', eMouthA:'#cc2222', eClw:'#cccccc',

  // ── Player (purple cat-creature)
  pBody:'#8822bb',  pBodyH:'#bb44ff', pBodyS:'#551188',
  pBelly:'#eedbff', pFace:'#f8f0ff',  pEye:'#111122',
  pEar:'#aa44cc',   pEarIn:'#ffbbff', pTail:'#993dbb', pFoot:'#6611aa',
  pNose:'#cc66dd',  pBlink:'#111122',

  // ── Particles
  partCoin:'#f0a000', partKill:'#40ff88', partHurt:'#ff4466',
  partCheckpoint:'#60dd20', partSpike:'#aabb88', partLeaf:'#2a7820',

  // ── Decorations
  grass1:'#2a6e18', grass2:'#38901e', grass3:'#1e5010',
  fern1:'#1a5a10',  fern2:'#24780e', fern3:'#10380a',
  flower1:'#cc4488', flower2:'#ffccee', flowerC:'#ffee44',
  berry1:'#cc2222', berry2:'#ee4444',
  pebble1:'#3a3a48', pebble2:'#505064', pebble3:'#28282e',
  log1:'#4a2808', log2:'#6a3c10', log3:'#2e1804',
  vine1:'#1a4810', vine2:'#225e14',
  leaf_fall1:'#4a7820', leaf_fall2:'#6a9830', leaf_fall3:'#8aaa40',
};

// ============================================================
// §2  SCREEN MANAGER
// ============================================================
const Screens = {
  current: null,
  show(id) {
    document.querySelectorAll('.screen').forEach(s => {
      s.classList.remove('active'); s.style.display='none';
    });
    const el = document.getElementById('screen-' + id);
    if (!el) return;
    el.style.display = 'flex'; el.classList.add('active');
    this.current = id;
  }
};

// ============================================================
// §3  AUDIO
// ============================================================
const Audio = (() => {
  // ── Context & gain nodes ─────────────────────────────────
  let ac, masterGain, musicGain, sfxGain;
  let masterVol=0.7, musicVol=0.6, sfxVol=0.8;

  // ── BGM state ────────────────────────────────────────────
  let bgmNodes   = [];   // all oscillators/nodes of current BGM
  let bgmTimers  = [];   // setInterval/setTimeout IDs
  let bgmGain    = null; // gain node for the current track
  let bgmFading  = false;
  let bgmCurrent = '';

  // ═══════════════════════════════════════════════════════════
  //  HELPERS
  // ═══════════════════════════════════════════════════════════
  function init(){
    try{
      ac = new (window.AudioContext||window.webkitAudioContext)();
      masterGain = ac.createGain(); masterGain.connect(ac.destination);
      musicGain  = ac.createGain(); musicGain.connect(masterGain);
      sfxGain    = ac.createGain(); sfxGain.connect(masterGain);
      applyVol();
    }catch(e){}
  }

  function applyVol(){
    if(!ac) return;
    masterGain.gain.value = masterVol;
    sfxGain.gain.value    = sfxVol * 0.45;
    if(bgmGain) bgmGain.gain.value = musicVol * 0.14;
  }

  // one-shot tone for SFX
  function tone(freq, type, dur, vol, dest){
    if(!ac) return;
    const o=ac.createOscillator(), g=ac.createGain();
    o.type=type; o.frequency.value=freq;
    g.gain.setValueAtTime(vol, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime+dur);
    o.connect(g); g.connect(dest||sfxGain);
    o.start(); o.stop(ac.currentTime+dur);
  }

  // create a persistent oscillator (for BGM)
  function makeOsc(freq, type, gainNode, vol=1){
    if(!ac) return null;
    const o=ac.createOscillator(), g=ac.createGain();
    o.type=type; o.frequency.value=freq;
    g.gain.value=vol;
    o.connect(g); g.connect(gainNode);
    o.start();
    bgmNodes.push(o, g);
    return {osc:o, gain:g};
  }

  // low-pass filter helper
  function makeLPF(freq, gainNode){
    if(!ac) return gainNode;
    const f=ac.createBiquadFilter();
    f.type='lowpass'; f.frequency.value=freq; f.Q.value=1.2;
    f.connect(gainNode);
    bgmNodes.push(f);
    return f;
  }

  // schedule a repeating musical step
  function bgmInterval(fn, ms){
    const id=setInterval(fn, ms);
    bgmTimers.push(id);
    return id;
  }
  function bgmTimeout(fn, ms){
    const id=setTimeout(fn, ms);
    bgmTimers.push(id);
    return id;
  }

  // ── Stop current BGM ──────────────────────────────────────
  function _stopNow(){
    bgmTimers.forEach(id=>{ clearInterval(id); clearTimeout(id); });
    bgmTimers=[];
    bgmNodes.forEach(n=>{ try{ if(n.stop) n.stop(); if(n.disconnect) n.disconnect(); }catch(e){} });
    bgmNodes=[];
    bgmGain=null;
    bgmCurrent='';
  }

  // Fade out then stop
  function stopBGM(cb, fadeDur=600){
    if(!bgmGain || bgmFading){ _stopNow(); if(cb) cb(); return; }
    bgmFading=true;
    const start=bgmGain.gain.value;
    const step=16, steps=fadeDur/step;
    let i=0;
    const id=setInterval(()=>{
      if(!bgmGain){ clearInterval(id); bgmFading=false; _stopNow(); if(cb) cb(); return; }
      i++;
      bgmGain.gain.value=start*(1-i/steps);
      if(i>=steps){ clearInterval(id); bgmFading=false; _stopNow(); if(cb) cb(); }
    }, step);
  }

  // ── Create BGM gain node (connects to musicGain) ──────────
  function newBGMGain(vol=1){
    if(!ac) return null;
    const g=ac.createGain();
    g.gain.value=0;
    g.connect(musicGain);
    bgmNodes.push(g);
    bgmGain=g;
    return g;
  }
  function fadeInBGM(targetVol, dur=800){
    if(!bgmGain) return;
    bgmGain.gain.value=0;
    const step=20, steps=dur/step;
    let i=0;
    const id=setInterval(()=>{
      if(!bgmGain){ clearInterval(id); return; }
      i++;
      bgmGain.gain.value=targetVol*(i/steps);
      if(i>=steps){ bgmGain.gain.value=targetVol; clearInterval(id); }
    }, step);
    bgmTimers.push(id);
  }

  // ═══════════════════════════════════════════════════════════
  //  BGM COMPOSERS — one per screen
  // ═══════════════════════════════════════════════════════════

  // ── LOADING – eerie cinematic drone (slow, mysterious) ────
  function bgmLoading(){
    const g=newBGMGain(musicVol*0.14);
    const lpf=makeLPF(900, g);

    // Deep pad drone: 55 Hz + slow harmonic swell
    makeOsc(55,'sine',lpf,0.55);
    makeOsc(82.5,'sine',lpf,0.22);

    // Slow vibrato on a 165 Hz note
    const vib=makeOsc(165,'sine',lpf,0.18);
    if(vib){
      const modOsc=ac.createOscillator();
      const modGain=ac.createGain(); modGain.gain.value=3;
      modOsc.frequency.value=0.28; modOsc.type='sine';
      modOsc.connect(modGain); modGain.connect(vib.osc.frequency);
      modOsc.start(); bgmNodes.push(modOsc, modGain);
    }

    // Mysterious ascending arpeggiated motif: Am pentatonic
    const motif=[110,131,165,220,165,131,110,98];
    let step=0;
    bgmInterval(()=>{
      const f=motif[step%motif.length];
      tone(f,'sine',1.8,0.10,g);
      if(step%4===0) tone(f*0.5,'sine',3.5,0.07,g);
      step++;
    },900);

    // Shimmer: high sparse ping
    bgmInterval(()=>{
      if(Math.random()<0.3) tone(880+Math.random()*440,'sine',0.6,0.04,g);
    },1800);

    fadeInBGM(musicVol*0.14, 1200);
  }

  // ── MENU – forest adventure theme (gentle but epic) ───────
  function bgmMenu(){
    const g=newBGMGain(musicVol*0.13);
    const lpf=makeLPF(1800, g);

    // Bass pedal on E2
    makeOsc(82,'sine',lpf,0.40);
    makeOsc(82*1.5,'triangle',lpf,0.14);

    // Pad chords cycling Em → C → G → D
    const chords=[[164,196,247],[131,164,196],[196,247,294],[147,185,220]];
    let chord=0;
    bgmInterval(()=>{
      chords[chord%4].forEach(f=>{ tone(f,'triangle',1.6,0.09,g); });
      chord++;
    },1600);

    // Melody: heroic minor ascending
    const mel=[196,220,247,294,247,330,294,247,220,196,164,196,220,196,175,164];
    let m=0;
    bgmInterval(()=>{
      tone(mel[m%mel.length],'sine',0.55,0.20,g);
      m++;
    },420);

    // Counter-melody (slower, triangle)
    const ctMel=[131,147,164,175,164,147,131,110];
    let cm=0;
    bgmInterval(()=>{
      tone(ctMel[cm%ctMel.length],'triangle',0.80,0.10,g);
      cm++;
    },840);

    // Pizzicato pluck feel
    bgmInterval(()=>{
      tone(82,'square',0.06,0.08,g);
    },840);

    fadeInBGM(musicVol*0.13, 900);
  }

  // ── GAMEPLAY – action / forest battle (energetic, looping) ─
  function bgmGameplay(){
    const g=newBGMGain(musicVol*0.13);
    const lpf=makeLPF(2400, g);

    // Driving bass line: E minor groove
    const bassLine=[82,82,98,82, 110,98,82,73, 82,82,98,110, 98,82,73,82];
    let b=0;
    bgmInterval(()=>{
      tone(bassLine[b%bassLine.length],'square',0.14,0.28,g);
      // kick-like thump every 4 steps
      if(b%4===0) tone(55,'sine',0.12,0.40,g);
      // snare-ish on 2 and 4
      if(b%4===2) tone(200,'sawtooth',0.04,0.15,g);
      b++;
    },140);

    // Lead melody: fast pentatonic riff
    const lead=[330,294,330,370, 330,294,262,294, 330,392,370,330, 294,262,294,330];
    let l=0;
    bgmInterval(()=>{
      tone(lead[l%lead.length],'square',0.13,0.18,g);
      l++;
    },210);

    // Harmony (fifth above lead, softer)
    const harm=[495,440,495,554, 495,440,392,440, 495,588,554,495, 440,392,440,495];
    let h=0;
    bgmInterval(()=>{
      tone(harm[h%harm.length],'triangle',0.12,0.08,g);
      h++;
    },210);

    // Atmospheric sparkle
    bgmInterval(()=>{
      if(Math.random()<0.4) tone(660+Math.random()*330,'sine',0.10,0.05,g);
    },280);

    // Chord stabs every bar
    const stabs=[[196,247,294],[165,220,262],[175,220,262],[185,247,294]];
    let s=0;
    bgmInterval(()=>{
      stabs[s%4].forEach(f=>tone(f,'sawtooth',0.10,0.06,g));
      s++;
    },560);

    fadeInBGM(musicVol*0.13, 600);
  }

  // ── SETTINGS – calm, techy ambient ────────────────────────
  function bgmSettings(){
    const g=newBGMGain(musicVol*0.11);
    const lpf=makeLPF(1200, g);

    makeOsc(110,'sine',lpf,0.28);
    makeOsc(165,'sine',lpf,0.14);

    const seq=[220,247,262,220, 196,220,247,262];
    let s=0;
    bgmInterval(()=>{
      tone(seq[s%seq.length],'triangle',0.7,0.09,g);
      s++;
    },700);

    bgmInterval(()=>{
      if(Math.random()<0.25) tone(440+Math.random()*220,'sine',0.4,0.04,g);
    },1400);

    fadeInBGM(musicVol*0.11, 800);
  }

  // ── HOW TO PLAY – whimsical, playful tutorial feel ────────
  function bgmHowto(){
    const g=newBGMGain(musicVol*0.12);
    const lpf=makeLPF(2000, g);

    // Playful major key melody: C major
    const mel=[262,294,330,349, 392,349,330,294, 330,294,262,247, 294,330,294,262];
    let m=0;
    bgmInterval(()=>{
      tone(mel[m%mel.length],'sine',0.45,0.18,g);
      m++;
    },380);

    // Bass bounce
    bgmInterval(()=>{
      tone(131,'triangle',0.18,0.14,g);
    },760);

    // Glockenspiece-like shimmer
    bgmInterval(()=>{
      const pings=[523,659,784,1047];
      tone(pings[Math.floor(Math.random()*pings.length)],'sine',0.30,0.07,g);
    },1140);

    fadeInBGM(musicVol*0.12, 700);
  }

  // ── PAUSE – suspended, held-breath feeling ────────────────
  function bgmPause(){
    const g=newBGMGain(musicVol*0.10);
    const lpf=makeLPF(700, g);

    // Slow pulse chord: Em add9
    makeOsc(82,'sine',lpf,0.32);
    makeOsc(164,'sine',lpf,0.18);
    makeOsc(220,'sine',lpf,0.12);
    makeOsc(246,'sine',lpf,0.08);

    // Very slow evolving filter sweep
    let fDir=1, fFreq=700;
    bgmInterval(()=>{
      fFreq+=fDir*40;
      if(fFreq>1400||fFreq<400) fDir*=-1;
      if(lpf.frequency) lpf.frequency.value=fFreq;
    },200);

    // Sparse high bell ping
    bgmInterval(()=>{
      if(Math.random()<0.35) tone(880,'sine',1.2,0.05,g);
    },2000);

    fadeInBGM(musicVol*0.10, 1000);
  }

  // ── GAME OVER – dark, dramatic, slow minor ────────────────
  function bgmGameOver(){
    const g=newBGMGain(musicVol*0.12);
    const lpf=makeLPF(600, g);

    // Heavy minor drone
    makeOsc(55,'sawtooth',lpf,0.15);
    makeOsc(82,'sine',lpf,0.25);
    makeOsc(110,'sine',lpf,0.12);

    // Descending doom motif
    const doom=[220,196,175,164, 147,131,110,98, 82,98,110,98];
    let d=0;
    bgmInterval(()=>{
      tone(doom[d%doom.length],'sawtooth',1.4,0.12,g);
      d++;
    },900);

    // Ominous rumble
    bgmInterval(()=>{
      tone(40+Math.random()*20,'sine',0.8,0.12,g);
    },1800);

    fadeInBGM(musicVol*0.12, 1400);
  }

  // ── LEVEL COMPLETE – triumphant fanfare + sparkle ─────────
  function bgmLevelComplete(){
    const g=newBGMGain(musicVol*0.14);

    // Victory fanfare: ascending major
    const fanfare=[262,294,330,392, 440,392,440,494, 523,494,523,587];
    fanfare.forEach((f,i)=>{
      bgmTimeout(()=>tone(f,'square',0.28,0.22,g), i*130);
      bgmTimeout(()=>tone(f*2,'sine',0.20,0.10,g), i*130+60);
    });

    // Chord swell after fanfare
    bgmTimeout(()=>{
      [262,330,392,523].forEach(f=>tone(f,'triangle',2.0,0.10,g));
    }, fanfare.length*130+100);

    // Sparkle cascade
    for(let i=0;i<16;i++){
      bgmTimeout(()=>{
        tone(600+Math.random()*800,'sine',0.3,0.07,g);
      }, 200+i*120);
    }

    // Loop the short triumphant loop
    bgmTimeout(()=>{
      const cel=[392,440,494,523, 494,523,494,440, 392,440,392,349];
      let c=0;
      bgmInterval(()=>{
        tone(cel[c%cel.length],'sine',0.45,0.14,g);
        if(c%4===0) tone(cel[c%cel.length]*0.5,'triangle',0.5,0.08,g);
        c++;
      },380);
    }, fanfare.length*130+500);

    fadeInBGM(musicVol*0.14, 400);
  }

  // ═══════════════════════════════════════════════════════════
  //  PUBLIC  playBGM(screen)
  // ═══════════════════════════════════════════════════════════
  function playBGM(screen){
    if(!ac) return;
    if(bgmCurrent===screen) return;   // already playing this screen
    bgmCurrent=screen;

    const composers={
      loading:      bgmLoading,
      menu:         bgmMenu,
      game:         bgmGameplay,
      settings:     bgmSettings,
      howto:        bgmHowto,
      pause:        bgmPause,
      gameover:     bgmGameOver,
      levelcomplete:bgmLevelComplete,
    };

    const next=composers[screen];
    if(!next) return;

    // Fade out current → fade in new
    stopBGM(()=>{
      bgmCurrent=screen;
      next();
    }, bgmCurrent==='game'?500:400);
  }

  // ═══════════════════════════════════════════════════════════
  //  SFX  (unchanged)
  // ═══════════════════════════════════════════════════════════
  return {
    init,
    resume(){ if(ac&&ac.state==='suspended') ac.resume(); },
    setMaster(v){ masterVol=v/100; applyVol(); },
    setMusic(v) { musicVol=v/100;  applyVol(); },
    setSfx(v)   { sfxVol=v/100;    applyVol(); },

    // BGM public API
    playBGM,
    stopBGM(){ stopBGM(); },

    // Kept for legacy calls in wireUI
    startMusic(){ playBGM('game'); },
    stopMusic(){ stopBGM(); },

    // SFX
    sfxJump()       { tone(280,'sine',0.12,0.8); tone(440,'sine',0.09,0.45); },
    sfxDoubleJump() { tone(380,'sine',0.10,0.7); tone(600,'sine',0.10,0.55); },
    sfxCoin()       { tone(700,'sine',0.08,0.9); tone(900,'sine',0.07,0.7); },
    sfxHurt()       { tone(110,'sawtooth',0.22,1.0); },
    sfxDead()       { [180,150,120,95].forEach((f,i)=>setTimeout(()=>tone(f,'sawtooth',0.16,0.7),i*90)); },
    sfxKill()       { tone(350,'square',0.06,0.5); tone(520,'square',0.11,0.5); },
    sfxPortal()     { for(let i=0;i<10;i++) setTimeout(()=>tone(300+i*60,'sine',0.13,0.5),i*55); },
    sfxCheckpoint() { tone(550,'sine',0.15,0.8); tone(730,'sine',0.15,0.6); tone(920,'sine',0.12,0.5); },
    sfxSpike()      { tone(90,'sawtooth',0.18,0.9); },
    sfxBtn()        { tone(380,'triangle',0.10,0.5); },
  };
})();

// ============================================================
// §4  INPUT
// ============================================================
const Input = {
  keys:{}, touch:{left:false,right:false,jump:false},
  init(){
    window.addEventListener('keydown',e=>{
      this.keys[e.code]=true;
      if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
    });
    window.addEventListener('keyup',e=>{ this.keys[e.code]=false; });
    const bind=(id,p)=>{
      const el=document.getElementById(id); if(!el) return;
      el.addEventListener('touchstart',e=>{e.preventDefault();this.touch[p]=true;},{passive:false});
      el.addEventListener('touchend',  e=>{e.preventDefault();this.touch[p]=false;},{passive:false});
      el.addEventListener('mousedown',()=>this.touch[p]=true);
      el.addEventListener('mouseup',  ()=>this.touch[p]=false);
    };
    bind('btn-left','left'); bind('btn-right','right'); bind('btn-jump','jump');
  },
  isLeft() { return this.keys['ArrowLeft']||this.keys['KeyA']||this.touch.left; },
  isRight(){ return this.keys['ArrowRight']||this.keys['KeyD']||this.touch.right; },
  isJump() { return this.keys['Space']||this.keys['ArrowUp']||this.keys['KeyW']||this.touch.jump; },
};

// ============================================================
// §5  GAME STATE
// ============================================================
const GS = {
  score:0, coins:0, health:3, maxHealth:3,
  level:1, sublevel:1,
  running:false, paused:false, gameOver:false, levelClear:false,
  checkpointX:null, checkpointY:null,
};

// ============================================================
// §6  LEVEL DATA  – forest themed
// ============================================================
function buildLevel(lvl){
  const defs={
    1:{
      rows:[
        '                                                                        X',
        '                                                                       GG',
        '                                  PPPP        PPPP                       ',
        '                   C   C                C  C          C    C             ',
        '         PPPPPP             PPPP                 PPPP                    ',
        '     C                  C        E   C    #             E       C        ',
        '@  C   T    E    SS      PPPPP        M            PPPP       M          ',
        'GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
        'GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
      ],
      movingPlatforms:[
        {startX:37*TILE,startY:6*TILE-16,endX:41*TILE,endY:6*TILE-16,speed:1.2,w:4},
        {startX:55*TILE,startY:6*TILE-16,endX:59*TILE,endY:6*TILE-16,speed:1.5,w:3},
      ],
    },
    2:{
      rows:[
        '                                                                                  X',
        '                                                                                 GG',
        '            PPPP       PPPP              PPPP          PPPP                        ',
        '         C       C   C        C       C         C    C      C    H   H             ',
        '   PPPP                   PP                                          PPPP          ',
        '        E   C    E   C         E   SS  E    C       E   SS    E   #        C        ',
        '@  M   T      PPPPP    M   T      PPPP       M       PPPPP       M       PPPP       ',
        'GG GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
        'GG GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
      ],
      movingPlatforms:[
        {startX:3*TILE, startY:6*TILE-16,endX:7*TILE, endY:6*TILE-16,speed:1.4,w:3},
        {startX:21*TILE,startY:6*TILE-16,endX:25*TILE,endY:6*TILE-16,speed:1.6,w:3},
        {startX:39*TILE,startY:6*TILE-16,endX:43*TILE,endY:6*TILE-16,speed:1.8,w:3},
        {startX:57*TILE,startY:6*TILE-16,endX:62*TILE,endY:6*TILE-16,speed:2.0,w:3},
      ],
    },
    3:{
      rows:[
        '                                                                                              X',
        '                                                                                             GG',
        '      PPPP    PPPP          PPPP     PPPP         PPPP        PPPP      PPPP                  ',
        '   C        C    C   C    C      C         C    C      C   C        C        H  H  H           ',
        'PP                                 PP                             PP                  PPPP     ',
        '     E  SS  E    E   SS  E    E   SS   E   E   SS  E    E   SS   E   #  E   SS  E    E         ',
        '@ M    T     PPPP   M    T     PPPP    M    T    PPPP   M     PPPP   M      PPPP   M           ',
        'G GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
        'G GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
      ],
      movingPlatforms:[
        {startX:3*TILE, startY:6*TILE-16,endX:7*TILE, endY:6*TILE-16,speed:1.6,w:3},
        {startX:20*TILE,startY:6*TILE-16,endX:24*TILE,endY:6*TILE-16,speed:1.8,w:3},
        {startX:37*TILE,startY:6*TILE-16,endX:42*TILE,endY:6*TILE-16,speed:2.0,w:3},
        {startX:54*TILE,startY:6*TILE-16,endX:59*TILE,endY:6*TILE-16,speed:2.2,w:3},
        {startX:70*TILE,startY:6*TILE-16,endX:75*TILE,endY:6*TILE-16,speed:2.4,w:3},
      ],
    },
  };

  const def=defs[Math.min(lvl,3)];
  const layout=def.rows;
  const rows=layout.length, cols=layout.reduce((m,r)=>Math.max(m,r.length),0);
  const tiles=[],coins=[],mushrooms=[],enemies=[],trees=[],spikes=[],checkpoints=[],hiddenCoins=[];
  let portalX=0,portalY=0,playerX=64,playerY=200;

  for(let r=0;r<rows;r++){
    for(let c=0;c<layout[r].length;c++){
      const ch=layout[r][c],x=c*TILE,y=r*TILE;
      if     (ch==='G') tiles.push({x,y,type:'ground'});
      else if(ch==='P') tiles.push({x,y,type:'platform'});
      else if(ch==='C') coins.push({x:x+8,y:y+8,w:16,h:16,collected:false,anim:Math.random()*100,hidden:false});
      else if(ch==='H') hiddenCoins.push({x:x+8,y:y+8,w:16,h:16,collected:false,anim:Math.random()*100,hidden:true,revealed:false});
      else if(ch==='M') mushrooms.push({x:x-4,y:y-8,w:40,h:52,variant:Math.floor(Math.random()*3)});
      else if(ch==='E') enemies.push(spawnEnemy(x,y,lvl));
      else if(ch==='T') trees.push({x:x-20,y:y-TILE,variant:Math.floor(Math.random()*2),scale:0.9+Math.random()*0.3});
      else if(ch==='S') spikes.push({x,y:y+TILE-14,w:TILE,h:14,ceiling:false});
      else if(ch==='K') spikes.push({x,y,w:TILE,h:14,ceiling:true});
      else if(ch==='X'){ portalX=x; portalY=y-20; }
      else if(ch==='@'){ playerX=x; playerY=y-34; }
      else if(ch==='#') checkpoints.push({x:x+12,y:y-52,w:8,h:52,activated:false,anim:0});
    }
  }

  // Add background trees for depth
  const bgTrees=[];
  for(let i=0;i<cols/4;i++) bgTrees.push({x:i*4*TILE+Math.random()*TILE*2,layer:Math.floor(Math.random()*3),scale:0.5+Math.random()*0.5});

  // Foreground decorations (grass, ferns, pebbles, logs)
  const decors=[];
  for(let c2=0;c2<cols-1;c2+=2){
    const ty2=(rows-2)*TILE;
    const r2=Math.random();
    const type2=r2<0.35?'fern':r2<0.60?'grass':r2<0.75?'pebble':r2<0.85?'flower':'vine';
    decors.push({x:c2*TILE+Math.random()*TILE,y:ty2,type:type2,variant:Math.floor(Math.random()*3)});
  }
  // Fallen logs scattered
  for(let i=0;i<Math.floor(cols/8);i++)
    decors.push({x:i*8*TILE+Math.random()*TILE*4,y:(rows-2)*TILE,type:'log',variant:0});

  // Floating mushrooms in scenery (decorative)
  const sceneryMushrooms=[];
  for(let i=0;i<Math.floor(cols/6);i++){
    const sx=i*6*TILE+Math.random()*TILE*3;
    sceneryMushrooms.push({x:sx,y:(rows-2)*TILE-8,w:22,h:32,variant:Math.floor(Math.random()*3),small:true});
  }

  const movingPlatforms=(def.movingPlatforms||[]).map(mp=>({
    ...mp,
    x:mp.startX, y:mp.startY,
    tiles:Array.from({length:mp.w},(_,i)=>({x:mp.startX+i*TILE,y:mp.startY,type:'moving'})),
    t:Math.random()*Math.PI*2,
  }));

  return {
    tiles,coins,hiddenCoins,mushrooms,sceneryMushrooms,enemies,trees,bgTrees,decors,spikes,checkpoints,
    movingPlatforms,
    portalX,portalY,playerX,playerY,
    worldW:cols*TILE, worldH:rows*TILE,
    hiddenAreaX:cols*TILE*0.72,
  };
}

// ============================================================
// §7  MOVING PLATFORMS
// ============================================================
function updateMovingPlatforms(mps,frame){
  mps.forEach(mp=>{
    mp.prevX = mp.x; // store previous X for player-carry
    const range=mp.endX-mp.startX;
    mp.x=mp.startX+(Math.sin(frame*0.018+mp.t)*range*0.5+range*0.5);
    mp.dx = mp.x - mp.prevX; // delta movement this frame
    mp.tiles.forEach((t,i)=>{ t.x=mp.x+i*TILE; t.y=mp.y; });
  });
}
function getAllTiles(ld){
  const all=[...ld.tiles];
  ld.movingPlatforms.forEach(mp=>all.push(...mp.tiles));
  return all;
}

// ============================================================
// §8  ENEMY FSM
// ============================================================
/*
  FSM States:
  1 IDLE    – stand still
  2 PATROL  – walk back/forth
  3 DETECT  – player spotted, pause flash
  4 CHASE   – run at player (1.65x)
  5 ATTACK  – lunge (2.3x)
  6 RETURN  – walk back to origin
  7 DEAD    – death tumble

  Scaling: speed+0.42 and detectRange+32 per level
*/
const FSM={IDLE:1,PATROL:2,DETECT:3,CHASE:4,ATTACK:5,RETURN:6,DEAD:7};

function spawnEnemy(x,y,lvl){
  return {
    x,y,w:30,h:30,vx:0,vy:0,dir:1,
    originX:x,
    speed:1.5+(lvl-1)*0.42,
    detectRange:110+(lvl-1)*32,
    attackRange:38,
    state:FSM.PATROL, stateTimer:0,
    maxPatrol:80+Math.random()*56, patrolDist:0,
    deadTimer:0, anim:0, flashing:false, onGround:false, lvl,
  };
}
function updateEnemy(e,player,tiles){
  if(e.state===FSM.DEAD){ e.deadTimer++; e.vy=Math.min(e.vy+GRAVITY*0.5,15); e.y+=e.vy; return; }
  e.anim++;
  const dx=player.x-e.x, dy=player.y-e.y, dist=Math.sqrt(dx*dx+dy*dy);
  e.vy=Math.min(e.vy+GRAVITY,18); e.y+=e.vy; e.x+=e.vx;
  resolveCollision(e,tiles);
  switch(e.state){
    case FSM.IDLE:
      e.vx=0; e.stateTimer++;
      if(e.stateTimer>55){ e.state=FSM.PATROL; e.stateTimer=0; e.patrolDist=0; }
      if(dist<e.detectRange){ e.state=FSM.DETECT; e.stateTimer=0; e.flashing=true; } break;
    case FSM.PATROL:
      e.vx=e.dir*e.speed; e.patrolDist+=Math.abs(e.vx);
      if(e.patrolDist>=e.maxPatrol){ e.dir*=-1; e.patrolDist=0; e.state=FSM.IDLE; e.stateTimer=0; }
      if(dist<e.detectRange){ e.state=FSM.DETECT; e.stateTimer=0; e.flashing=true; } break;
    case FSM.DETECT:
      e.vx=0; e.stateTimer++; e.flashing=(e.stateTimer%8<4);
      if(e.stateTimer>32){ e.state=FSM.CHASE; e.stateTimer=0; e.flashing=false; } break;
    case FSM.CHASE:
      e.dir=dx>0?1:-1; e.vx=e.dir*e.speed*1.65; e.stateTimer++;
      if(dist<e.attackRange){ e.state=FSM.ATTACK; e.stateTimer=0; }
      if(dist>e.detectRange*1.5||e.stateTimer>320){ e.state=FSM.RETURN; e.stateTimer=0; } break;
    case FSM.ATTACK:
      e.vx=e.dir*e.speed*2.3; e.stateTimer++;
      if(e.stateTimer>30){ e.state=dist<e.detectRange?FSM.CHASE:FSM.RETURN; e.stateTimer=0; } break;
    case FSM.RETURN:{
      const rdx=e.originX-e.x; e.dir=rdx>0?1:-1; e.vx=e.dir*e.speed;
      if(Math.abs(rdx)<8){ e.x=e.originX; e.state=FSM.IDLE; e.stateTimer=0; }
      if(dist<e.detectRange*0.7){ e.state=FSM.DETECT; e.stateTimer=0; e.flashing=true; } break;
    }
  }
}
function killEnemy(e){ e.state=FSM.DEAD; e.vy=-7; e.vx=e.dir*2; e.deadTimer=0; }

// ============================================================
// §9  PHYSICS
// ============================================================
function resolveCollision(entity,tiles){
  entity.onGround=false;
  for(const t of tiles){
    if(!overlap(entity,t)) continue;
    const ox=overlapX(entity,t),oy=overlapY(entity,t);
    if(Math.abs(oy)<Math.abs(ox)){
      entity.y+=oy;
      if(oy<0){ entity.vy=0; entity.onGround=true; } else entity.vy=0;
    } else { entity.x+=ox; entity.vx=0; }
  }
}
function overlap(a,b){ const bw=b.w||TILE,bh=b.h||TILE; return a.x<b.x+bw&&a.x+a.w>b.x&&a.y<b.y+bh&&a.y+a.h>b.y; }
function overlapX(a,b){ const bw=b.w||TILE; const ol=b.x+bw-a.x,or_=b.x-(a.x+a.w); return Math.abs(ol)<Math.abs(or_)?ol:or_; }
function overlapY(a,b){ const bh=b.h||TILE; const ou=b.y+bh-a.y,od=b.y-(a.y+a.h); return Math.abs(ou)<Math.abs(od)?ou:od; }

// ============================================================
// §10  PLAYER
// ============================================================
function createPlayer(x,y){
  return { x,y,w:26,h:32,vx:0,vy:0, dir:1,onGround:false, canDoubleJump:true,jumpPressed:false, dead:false,invincible:0, anim:0,animState:'idle',landingSquish:0 };
}
function updatePlayer(p,tiles,ld){
  if(p.dead){ p.vy=Math.min(p.vy+GRAVITY,18); p.y+=p.vy; return; }
  p.anim++; if(p.invincible>0) p.invincible--;
  if(p.landingSquish>0) p.landingSquish--;
  const wasOnGround=p.onGround;
  p.vx=0;
  if(Input.isLeft()) { p.vx=-MOVE_SPEED; p.dir=-1; }
  if(Input.isRight()){ p.vx= MOVE_SPEED; p.dir= 1; }
  const jd=Input.isJump();
  if(jd&&!p.jumpPressed){
    if(p.onGround){ p.vy=JUMP_FORCE; p.onGround=false; Audio.sfxJump(); }
    else if(p.canDoubleJump){ p.vy=JUMP_FORCE*0.82; p.canDoubleJump=false; Audio.sfxDoubleJump(); Particles.spawn(p.x+p.w/2,p.y+p.h,C.partLeaf,6,2); }
  }
  p.jumpPressed=jd;
  p.vy=Math.min(p.vy+GRAVITY,MAX_FALL);
  p.x+=p.vx; p.y+=p.vy;
  p.onGround=false;
  resolveCollision(p,tiles);
  if(!wasOnGround&&p.onGround) p.landingSquish=8;
  if(p.onGround) p.canDoubleJump=true;

  // ── Moving platform carry: push player along with platform ──
  if(p.onGround){
    for(const mp of ld.movingPlatforms){
      if(mp.dx===undefined||mp.dx===0) continue;
      // Check if player's feet are resting on any tile of this platform
      const pBottom=p.y+p.h;
      let riding=false;
      for(const t of mp.tiles){
        const tTop=t.y;
        // Player bottom must be within 4px of platform top, horizontally overlapping
        if(pBottom>=tTop-2&&pBottom<=tTop+6&&p.x+p.w>t.x+2&&p.x<t.x+TILE-2){
          riding=true; break;
        }
      }
      if(riding){ p.x+=mp.dx; break; }
    }
  }

  if(p.x<0) p.x=0;
  if(p.y>ld.worldH+80) hurtPlayer(p,true);
  p.animState=!p.onGround?'jump':p.vx!==0?'run':'idle';
  if(p.invincible>0) p.animState='hurt';
}
function hurtPlayer(p,instant){
  if(p.invincible>0||p.dead) return;
  GS.health--; updateHUD(); Audio.sfxHurt();
  Particles.spawn(p.x+p.w/2,p.y+p.h/2,C.partHurt,10,5);
  if(GS.health<=0){ p.dead=true; p.vy=-8; p.animState='dead'; Audio.sfxDead(); setTimeout(triggerGameOver,1400); }
  else if(instant&&GS.checkpointX!==null){ p.x=GS.checkpointX; p.y=GS.checkpointY; p.vy=0; p.vx=0; p.invincible=90; }
  else p.invincible=90;
}

// ============================================================
// §11  PARTICLES
// ============================================================
const Particles={
  list:[],
  spawn(x,y,col,count,spd,size){
    for(let i=0;i<count;i++){
      const a=Math.random()*Math.PI*2,s=(0.5+Math.random())*(spd||3);
      this.list.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.5,col,life:28+Math.random()*22,maxLife:50,sz:size||3});
    }
  },
  update(){ this.list=this.list.filter(p=>p.life>0); this.list.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=0.12; p.life--; }); },
  draw(ctx,camX){ this.list.forEach(p=>{ ctx.globalAlpha=p.life/p.maxLife; ctx.fillStyle=p.col; ctx.fillRect(p.x-camX,p.y,p.sz,p.sz); }); ctx.globalAlpha=1; }
};

// ============================================================
// §12  STAR / FIREFLY FIELD
// ============================================================
function genFireflies(n,xMax,yMax){
  return Array.from({length:n},()=>({
    x:Math.random()*xMax, y:Math.random()*yMax,
    r:1, col:Math.random()<0.5?'#aaffcc':'#ccffaa',
    t:Math.random()*Math.PI*2, dt:0.02+Math.random()*0.03,
    vx:(Math.random()-0.5)*0.3, vy:(Math.random()-0.5)*0.2,
  }));
}
const FIREFLIES=genFireflies(60,4000,400);

// ============================================================
// §13  MENU BACKGROUND  (forest silhouette)
// ============================================================
const menuBg={
  frame:0,
  fireflies:genFireflies(80,1920,1080),
  fogWisps:Array.from({length:12},()=>({
    x:Math.random()*1920, y:600+Math.random()*300,
    r:80+Math.random()*140, a:0.02+Math.random()*0.025,
    vx:0.12+Math.random()*0.22, vy:(Math.random()-0.5)*0.08,
  })),

  paint(canvas){
    if(!canvas) return;
    const w=canvas.width||canvas.offsetWidth||window.innerWidth;
    const h=canvas.height||canvas.offsetHeight||window.innerHeight;
    if(canvas.width!==w){ canvas.width=w; canvas.height=h; }
    const ctx=canvas.getContext('2d');
    this.frame++;
    const f=this.frame;

    // ── Deep forest sky gradient
    const grad=ctx.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,'#02060402');
    grad.addColorStop(0.25,'#060c08');
    grad.addColorStop(0.55,'#0a1610');
    grad.addColorStop(0.80,'#0d1e14');
    grad.addColorStop(1,'#101e12');
    ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);

    // ── Moon (soft forest moon)
    const mx=w*0.78, my=h*0.16, mr=Math.min(w,h)*0.085;
    const mHalo=ctx.createRadialGradient(mx,my,mr*0.2,mx,my,mr*3.5);
    mHalo.addColorStop(0,'rgba(200,255,200,0.18)');
    mHalo.addColorStop(0.4,'rgba(160,220,160,0.08)');
    mHalo.addColorStop(1,'transparent');
    ctx.fillStyle=mHalo; ctx.beginPath(); ctx.arc(mx,my,mr*3.5,0,Math.PI*2); ctx.fill();
    const mb=ctx.createRadialGradient(mx-mr*0.2,my-mr*0.2,mr*0.04,mx,my,mr);
    mb.addColorStop(0,'#eef8ee'); mb.addColorStop(0.5,'#d8ecd8'); mb.addColorStop(1,'#b0d0b0');
    ctx.fillStyle=mb; ctx.beginPath(); ctx.arc(mx,my,mr,0,Math.PI*2); ctx.fill();
    // Moon texture
    ctx.fillStyle='rgba(100,140,100,0.12)';
    [[0.3,0.2,0.12],[-0.2,0.3,0.08],[0.05,-0.25,0.06]].forEach(([cx_,cy_,cr_])=>{
      ctx.beginPath(); ctx.arc(mx+mr*cx_,my+mr*cy_,mr*cr_,0,Math.PI*2); ctx.fill();
    });

    // ── Forest mist / fog layers
    for(let layer=0;layer<3;layer++){
      const ly=h*(0.55+layer*0.12);
      const fogG=ctx.createLinearGradient(0,ly-30,0,ly+50);
      fogG.addColorStop(0,'transparent');
      fogG.addColorStop(0.4,`rgba(80,160,90,${0.04+layer*0.02})`);
      fogG.addColorStop(1,'transparent');
      ctx.fillStyle=fogG; ctx.fillRect(0,ly-30,w,80);
    }

    // ── Ground mist wisps
    this.fogWisps.forEach(fog=>{
      fog.x+=fog.vx; if(fog.x>w+fog.r*2) fog.x=-fog.r*2; fog.y+=fog.vy;
      const fg=ctx.createRadialGradient(fog.x,fog.y,0,fog.x,fog.y,fog.r);
      fg.addColorStop(0,`rgba(100,180,110,${fog.a})`);
      fg.addColorStop(0.5,`rgba(70,130,80,${fog.a*0.5})`);
      fg.addColorStop(1,'transparent');
      ctx.fillStyle=fg; ctx.beginPath(); ctx.arc(fog.x,fog.y,fog.r,0,Math.PI*2); ctx.fill();
    });

    // ── Background tree silhouettes (4 depth layers)
    const groundY=h*0.68;
    const drawForestLayer=(yBase,scaleRange,count,col,leafCol)=>{
      for(let i=0;i<count;i++){
        const tx=((i+0.5)/count)*w*1.2-w*0.1+Math.sin(i*1.7)*w*0.04;
        const sc=scaleRange[0]+Math.sin(i*2.3+1)*(scaleRange[1]-scaleRange[0]);
        const trunkH=h*0.22*sc, trunkW=18*sc;
        const trunkX=tx-trunkW/2, trunkYbase=yBase;
        ctx.fillStyle=col;
        // Trunk
        ctx.fillRect(trunkX,trunkYbase-trunkH,trunkW,trunkH+8);
        // Canopy layers (natural round shape)
        const canopyLayers=[
          {oy:-trunkH*0.05,rx:55*sc,ry:42*sc},
          {oy:-trunkH*0.28,rx:62*sc,ry:50*sc},
          {oy:-trunkH*0.52,rx:58*sc,ry:46*sc},
          {oy:-trunkH*0.72,rx:48*sc,ry:40*sc},
          {oy:-trunkH*0.88,rx:36*sc,ry:30*sc},
          {oy:-trunkH*1.00,rx:22*sc,ry:20*sc},
        ];
        ctx.fillStyle=col;
        canopyLayers.forEach(({oy,rx,ry})=>{
          ctx.beginPath();
          ctx.ellipse(tx,trunkYbase+oy,rx,ry,0,0,Math.PI*2);
          ctx.fill();
        });
        // Subtle leaf highlight
        if(leafCol){
          ctx.fillStyle=leafCol;
          canopyLayers.slice(1,4).forEach(({oy,rx,ry})=>{
            ctx.beginPath();
            ctx.ellipse(tx-rx*0.15,trunkYbase+oy-ry*0.15,rx*0.55,ry*0.45,0,0,Math.PI*2);
            ctx.fill();
          });
        }
      }
    };
    // Far layer (darkest)
    drawForestLayer(groundY+8, [0.35,0.50], 18, 'rgba(3,8,4,0.82)', null);
    // Mid-far
    drawForestLayer(groundY+4, [0.45,0.65], 14, 'rgba(5,12,6,0.72)', 'rgba(8,18,9,0.30)');
    // Mid
    drawForestLayer(groundY+2, [0.60,0.85], 10, 'rgba(7,16,8,0.65)', 'rgba(10,22,11,0.25)');
    // Near (most detail)
    drawForestLayer(groundY,   [0.80,1.10],  7, 'rgba(4,10,5,0.88)', 'rgba(12,28,13,0.22)');

    // ── Ground
    const gGrad=ctx.createLinearGradient(0,groundY,0,h);
    gGrad.addColorStop(0,'#0d2010');
    gGrad.addColorStop(0.3,'#0a1a0c');
    gGrad.addColorStop(1,'#060e08');
    ctx.fillStyle=gGrad; ctx.fillRect(0,groundY,w,h-groundY);
    // Grass edge
    ctx.fillStyle='rgba(30,80,20,0.7)'; ctx.fillRect(0,groundY,w,4);
    ctx.fillStyle='rgba(50,120,30,0.4)'; ctx.fillRect(0,groundY-2,w,3);

    // ── Fireflies
    this.fireflies.forEach(fly=>{
      fly.t+=fly.dt; fly.x+=fly.vx; fly.y+=fly.vy;
      if(fly.x<0) fly.x=w; if(fly.x>w) fly.x=0;
      if(fly.y<groundY*0.3) fly.vy=Math.abs(fly.vy);
      if(fly.y>groundY*1.1) fly.vy=-Math.abs(fly.vy);
      const fa=0.2+0.8*Math.abs(Math.sin(fly.t));
      const fg=ctx.createRadialGradient(fly.x,fly.y,0,fly.x,fly.y,4);
      fg.addColorStop(0,`rgba(180,255,180,${fa})`);
      fg.addColorStop(1,'transparent');
      ctx.fillStyle=fg; ctx.beginPath(); ctx.arc(fly.x,fly.y,4,0,Math.PI*2); ctx.fill();
      ctx.globalAlpha=fa*0.9; ctx.fillStyle=fly.col;
      ctx.fillRect(fly.x-1,fly.y-1,2,2);
      ctx.globalAlpha=1;
    });

    // ── Neon forest edge glow
    const edgeG=ctx.createLinearGradient(0,groundY-6,0,groundY+10);
    edgeG.addColorStop(0,'transparent');
    edgeG.addColorStop(0.5,'rgba(40,160,50,0.22)');
    edgeG.addColorStop(1,'transparent');
    ctx.fillStyle=edgeG; ctx.fillRect(0,groundY-6,w,16);
  }
};

// ============================================================
// §14  GAME BACKGROUND  (parallax forest)
// ============================================================
function drawBackground(ctx,camX,W,H,frame){
  // ── Sky gradient (deep forest night)
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#020906');
  g.addColorStop(0.30,'#060f0a');
  g.addColorStop(0.60,'#0a1810');
  g.addColorStop(1,'#0e1c12');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);

  // ── Moon
  const mx=W*0.80-camX*0.018, my=52, mr=40;
  const mhalo=ctx.createRadialGradient(mx,my,mr*0.2,mx,my,mr*3.5);
  mhalo.addColorStop(0,'rgba(190,255,190,0.20)'); mhalo.addColorStop(0.45,'rgba(140,210,140,0.08)'); mhalo.addColorStop(1,'transparent');
  ctx.fillStyle=mhalo; ctx.beginPath(); ctx.arc(mx,my,mr*3.5,0,Math.PI*2); ctx.fill();
  const mb=ctx.createRadialGradient(mx-mr*0.2,my-mr*0.2,mr*0.04,mx,my,mr);
  mb.addColorStop(0,'#eef8ee'); mb.addColorStop(0.55,'#d8ecd8'); mb.addColorStop(1,'#b0d0b0');
  ctx.fillStyle=mb; ctx.beginPath(); ctx.arc(mx,my,mr,0,Math.PI*2); ctx.fill();
  // Moon craters
  ctx.fillStyle='rgba(100,140,100,0.14)';
  [[0.28,0.18,0.12],[-.22,0.30,0.09],[0.04,-0.26,0.07]].forEach(([cx_,cy_,cr_])=>{
    ctx.beginPath(); ctx.arc(mx+mr*cx_,my+mr*cy_,mr*cr_,0,Math.PI*2); ctx.fill();
  });

  // ── Moonlight rays (subtle shafts coming down)
  ctx.save();
  ctx.globalAlpha=0.025;
  for(let i=0;i<5;i++){
    const ang=(i-2)*0.10;
    const rx=mx+Math.sin(ang)*H*1.5, ry=H;
    const rg=ctx.createLinearGradient(mx,my,rx,ry);
    rg.addColorStop(0,'rgba(200,255,200,0.9)');
    rg.addColorStop(1,'transparent');
    ctx.fillStyle=rg;
    ctx.beginPath();
    ctx.moveTo(mx-3,my); ctx.lineTo(rx-15,ry); ctx.lineTo(rx+15,ry); ctx.lineTo(mx+3,my);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // ── Parallax forest layers (3 depth levels)
  const groundY=H*0.73;
  const layers=[
    {parallax:0.10, count:22, sc:[0.28,0.44], col:'rgba(3,8,4,0.82)',  ly:'rgba(5,12,6,0.24)'},
    {parallax:0.22, count:16, sc:[0.44,0.65], col:'rgba(5,12,6,0.74)', ly:'rgba(8,18,9,0.22)'},
    {parallax:0.40, count:12, sc:[0.62,0.90], col:'rgba(6,15,7,0.67)', ly:'rgba(10,24,11,0.20)'},
  ];
  layers.forEach(({parallax,count,sc,col,ly})=>{
    const px=camX*parallax;
    for(let i=0;i<count;i++){
      const tx=(i/count)*W*1.4 - W*0.2 + Math.sin(i*1.9)*W*0.05 - (px%(W*1.4/count));
      if(tx<-120||tx>W+120) continue;
      const iscale=sc[0]+Math.sin(i*2.1+1)*(sc[1]-sc[0]);
      const trunkH=H*0.24*iscale, trunkW=16*iscale;
      ctx.fillStyle=col;
      ctx.fillRect(tx-trunkW/2, groundY-trunkH, trunkW, trunkH+5);
      const cLayers=[
        {oy:-trunkH*0.04,rx:50*iscale,ry:38*iscale},
        {oy:-trunkH*0.26,rx:58*iscale,ry:46*iscale},
        {oy:-trunkH*0.50,rx:54*iscale,ry:42*iscale},
        {oy:-trunkH*0.70,rx:44*iscale,ry:36*iscale},
        {oy:-trunkH*0.86,rx:30*iscale,ry:25*iscale},
      ];
      ctx.fillStyle=col;
      cLayers.forEach(({oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(tx,groundY+oy,rx,ry,0,0,Math.PI*2); ctx.fill(); });
      if(ly){
        ctx.fillStyle=ly;
        cLayers.slice(1,3).forEach(({oy,rx,ry})=>{
          ctx.beginPath(); ctx.ellipse(tx-rx*0.18,groundY+oy-ry*0.18,rx*0.5,ry*0.4,0,0,Math.PI*2); ctx.fill();
        });
      }
    }
  });

  // ── Deep background ground band (connects to game world floor)
  const gband=ctx.createLinearGradient(0,groundY-8,0,H);
  gband.addColorStop(0,'rgba(22,65,16,0.50)');
  gband.addColorStop(0.15,'rgba(14,42,10,0.70)');
  gband.addColorStop(0.5,'rgba(8,22,6,0.85)');
  gband.addColorStop(1,'rgba(4,12,4,0.95)');
  ctx.fillStyle=gband; ctx.fillRect(0,groundY-8,W,H-groundY+8);
  // Grass edge glow
  const edgeG=ctx.createLinearGradient(0,groundY-10,0,groundY+10);
  edgeG.addColorStop(0,'transparent');
  edgeG.addColorStop(0.5,'rgba(42,168,52,0.28)');
  edgeG.addColorStop(1,'transparent');
  ctx.fillStyle=edgeG; ctx.fillRect(0,groundY-10,W,20);

  // ── Fog layers (atmospheric depth)
  for(let i=0;i<6;i++){
    const fx=((i/6)*W+frame*0.18*(i%2===0?1:-1)-camX*0.05+W*6)%(W+280)-140;
    const fy=groundY-18+Math.sin(frame*0.007+i)*28, fr=95+i*30;
    const fg=ctx.createRadialGradient(fx,fy,0,fx,fy,fr);
    fg.addColorStop(0,'rgba(55,140,65,0.055)'); fg.addColorStop(1,'transparent');
    ctx.fillStyle=fg; ctx.beginPath(); ctx.arc(fx,fy,fr,0,Math.PI*2); ctx.fill();
  }

  // ── Fireflies (parallax 0.6)
  FIREFLIES.forEach(fly=>{
    fly.t+=fly.dt; fly.x+=fly.vx; fly.y+=fly.vy;
    if(fly.x<0) fly.x=4000; if(fly.x>4000) fly.x=0;
    const fa=0.18+0.82*Math.abs(Math.sin(fly.t));
    const fx=(fly.x-camX*0.6+4000)%4000;
    if(fly.y>H*0.85||fly.y<H*0.10) fly.vy*=-1;
    if(fx<0||fx>W) return;
    // Firefly glow
    const flyG=ctx.createRadialGradient(fx,fly.y,0,fx,fly.y,5);
    flyG.addColorStop(0,`rgba(160,255,160,${fa*0.8})`);
    flyG.addColorStop(1,'transparent');
    ctx.fillStyle=flyG; ctx.beginPath(); ctx.arc(fx,fly.y,5,0,Math.PI*2); ctx.fill();
    ctx.globalAlpha=fa*0.75;
    ctx.fillStyle=fly.col;
    ctx.fillRect(fx-1,fly.y-1,2,2);
  });
  ctx.globalAlpha=1;
}

// ============================================================
// §15  TILE RENDERING  (natural earth + mossy stone)
// ============================================================
function drawTile(ctx,t,camX,cW){
  const x=Math.round(t.x-camX), y=Math.round(t.y);
  if(x>cW+TILE||x<-TILE) return;

  if(t.type==='ground'){
    // ── Outline
    ctx.fillStyle=C.gOutline; ctx.fillRect(x-1,y-1,TILE+2,TILE+2);
    // ── Dirt body
    ctx.fillStyle=C.gDirtS; ctx.fillRect(x,y,TILE,TILE);
    ctx.fillStyle=C.gDirt;  ctx.fillRect(x,y+1,TILE-1,TILE-1);
    ctx.fillStyle=C.gDirtM; ctx.fillRect(x+2,y+2,TILE-4,TILE-6);
    ctx.fillStyle=C.gDirtH; ctx.fillRect(x,y+2,3,TILE-4);
    // ── Rock inclusions
    ctx.fillStyle=C.gRockS; ctx.fillRect(x+5,y+8,7,5);  ctx.fillRect(x+18,y+10,6,4); ctx.fillRect(x+8,y+18,8,5);
    ctx.fillStyle=C.gRock;  ctx.fillRect(x+6,y+9,5,3);  ctx.fillRect(x+19,y+11,4,3); ctx.fillRect(x+9,y+19,6,3);
    ctx.fillStyle=C.gRockH; ctx.fillRect(x+6,y+9,2,1);  ctx.fillRect(x+19,y+11,2,1);
    // ── Root lines
    ctx.fillStyle=C.gRoot; ctx.fillRect(x+12,y+6,2,TILE-6); ctx.fillRect(x+24,y+12,2,TILE-12);
    ctx.fillStyle=C.gRootH; ctx.fillRect(x+12,y+6,1,8);
    // ── Grass top
    ctx.fillStyle=C.gGrassS; ctx.fillRect(x,y,TILE,9);
    ctx.fillStyle=C.gGrass;  ctx.fillRect(x,y,TILE-1,8);
    ctx.fillStyle=C.gGrassH; ctx.fillRect(x,y,TILE,3);
    ctx.fillStyle=C.gMoss;   ctx.fillRect(x,y,TILE,7);
    // ── Grass blades
    ctx.fillStyle=C.grass1;
    for(let i=2;i<TILE-2;i+=6){ ctx.fillRect(x+i,y-3,2,4); ctx.fillRect(x+i+2,y-2,1,3); }
    ctx.fillStyle=C.grass2;
    for(let i=4;i<TILE-2;i+=8) ctx.fillRect(x+i,y-4,1,3);
    ctx.fillStyle=C.gGrassTip;
    for(let i=2;i<TILE-2;i+=6) ctx.fillRect(x+i,y-4,2,2);
    // ── Pebbles on top
    ctx.fillStyle=C.gRockS; ctx.fillRect(x+4,y+3,3,2); ctx.fillRect(x+20,y+4,3,2); ctx.fillRect(x+26,y+3,2,2);
    ctx.fillStyle=C.gRockH; ctx.fillRect(x+4,y+3,1,1); ctx.fillRect(x+20,y+4,1,1);

  } else if(t.type==='platform'){
    // ── Mossy stone platform
    ctx.fillStyle=C.gOutline; ctx.fillRect(x-1,y-1,TILE+2,TILE+2);
    ctx.fillStyle=C.platStoneS||'#22282e'; ctx.fillRect(x,y,TILE,TILE);
    ctx.fillStyle=C.platStone;  ctx.fillRect(x,y+1,TILE-1,TILE-1);
    // Stone cracks
    ctx.fillStyle='rgba(0,0,0,0.35)';
    ctx.fillRect(x+8,y+8,1,TILE-10); ctx.fillRect(x+20,y+6,1,TILE-8);
    ctx.fillRect(x,y+12,TILE,1); ctx.fillRect(x,y+22,TILE,1);
    ctx.fillStyle=C.platStoneH; ctx.fillRect(x,y+1,2,TILE-2); ctx.fillRect(x,y+1,TILE-1,2);
    // Stone highlights
    ctx.fillStyle='rgba(100,120,160,0.15)';
    ctx.fillRect(x+2,y+8,6,3); ctx.fillRect(x+12,y+8,7,3); ctx.fillRect(x+22,y+8,6,3);
    ctx.fillRect(x+2,y+18,7,3); ctx.fillRect(x+14,y+18,6,3);
    // Moss top
    ctx.fillStyle=C.platGrassS; ctx.fillRect(x,y,TILE,8);
    ctx.fillStyle=C.platGrass;  ctx.fillRect(x,y,TILE-1,7);
    ctx.fillStyle=C.platGrassH; ctx.fillRect(x,y,TILE,3);
    ctx.fillStyle=C.platMoss;   ctx.fillRect(x,y,TILE,6);
    // Moss drips
    ctx.fillStyle=C.platGrass;
    ctx.fillRect(x+4,y+7,2,3); ctx.fillRect(x+12,y+7,2,4); ctx.fillRect(x+20,y+7,2,3); ctx.fillRect(x+27,y+7,2,2);
    // Grass blades
    ctx.fillStyle=C.grass2;
    for(let i=3;i<TILE-2;i+=7){ ctx.fillRect(x+i,y-3,2,4); ctx.fillRect(x+i+3,y-2,1,3); }
    ctx.fillStyle=C.gGrassTip;
    for(let i=3;i<TILE-2;i+=7) ctx.fillRect(x+i,y-4,2,1);

  } else if(t.type==='moving'){
    // ── Wood bark platform
    ctx.fillStyle=C.gOutline; ctx.fillRect(x-1,y-1,TILE+2,TILE+2);
    ctx.fillStyle=C.movBarkS||'#2a1204'; ctx.fillRect(x,y,TILE,TILE);
    ctx.fillStyle=C.movBark; ctx.fillRect(x,y+1,TILE-1,TILE-1);
    ctx.fillStyle=C.movBarkH; ctx.fillRect(x,y+1,3,TILE-2); ctx.fillRect(x,y+1,TILE,3);
    // Bark grain lines
    ctx.fillStyle='rgba(0,0,0,0.30)';
    ctx.fillRect(x+7,y+4,1,TILE-5); ctx.fillRect(x+16,y+4,1,TILE-5); ctx.fillRect(x+25,y+4,1,TILE-5);
    ctx.fillRect(x,y+10,TILE,1); ctx.fillRect(x,y+20,TILE,1);
    ctx.fillStyle='rgba(120,80,20,0.20)';
    ctx.fillRect(x+3,y+5,4,4); ctx.fillRect(x+18,y+6,3,3); ctx.fillRect(x+10,y+15,4,4);
    // Moss top
    ctx.fillStyle=C.movMoss; ctx.fillRect(x,y,TILE,8);
    ctx.fillStyle=C.movMossH; ctx.fillRect(x,y,TILE,3);
    // Grass
    ctx.fillStyle=C.grass2;
    for(let i=3;i<TILE-2;i+=6){ ctx.fillRect(x+i,y-2,2,3); }
    ctx.fillStyle=C.gGrassTip;
    for(let i=3;i<TILE-2;i+=6) ctx.fillRect(x+i,y-3,2,1);
    // Arrow hint
    ctx.fillStyle='rgba(200,160,60,0.55)';
    ctx.fillRect(x+12,y+3,8,2); ctx.fillRect(x+10,y+2,3,2); ctx.fillRect(x+10,y+4,3,2);
  }
}

// ============================================================
// §16  REALISTIC TREE  (large, detailed pixel art apple tree)
// ============================================================
function drawTree(ctx,tree,camX,cW){
  const bx=Math.round(tree.x-camX);
  if(bx>cW+200||bx<-200) return;
  const sc=tree.scale||1.0;
  const W2=Math.round(100*sc), H2=Math.round(160*sc);
  const groundY=tree.y+H2; // base is at tree.y + height

  const tx=bx+W2/2; // centre x
  const trunkW=Math.round(22*sc), trunkH=Math.round(90*sc);
  const trunkX=tx-trunkW/2, trunkTop=groundY-trunkH;

  // ── Ground shadow (ellipse)
  ctx.fillStyle='rgba(0,0,0,0.20)';
  ctx.beginPath(); ctx.ellipse(tx,groundY+3,58*sc,9*sc,0,0,Math.PI*2); ctx.fill();

  // ── Surface roots spreading naturally
  const rootData=[[-38*sc,-2*sc,12*sc,10*sc],[-22*sc,-14*sc,8*sc,16*sc],[18*sc,-12*sc,8*sc,14*sc],[30*sc,-2*sc,12*sc,10*sc]];
  ctx.fillStyle=C.trkRoot1;
  rootData.forEach(([rx,ry,rw,rh])=>{
    ctx.beginPath();
    ctx.ellipse(tx+rx+rw/2, groundY+ry+rh/2, Math.abs(rw/2)+2, Math.abs(rh/2)+2, 0.3, 0, Math.PI*2);
    ctx.fill();
  });
  ctx.fillStyle=C.trkRoot2;
  rootData.forEach(([rx,ry,rw,rh])=>{
    ctx.beginPath();
    ctx.ellipse(tx+rx+rw/2, groundY+ry+rh/2, Math.abs(rw/2), Math.abs(rh/2), 0.3, 0, Math.PI*2);
    ctx.fill();
  });

  // ── Trunk (tapered: wider base, narrower top)
  const taperTop = Math.round(trunkW*0.65);
  ctx.fillStyle=C.gOutline;
  // Trunk outline (slightly larger)
  ctx.beginPath();
  ctx.moveTo(trunkX-2, groundY+2);
  ctx.lineTo(trunkX-2+trunkW+4, groundY+2);
  ctx.lineTo(trunkX-2+(trunkW-taperTop)/2+taperTop+2, trunkTop-2);
  ctx.lineTo(trunkX-2+(trunkW-taperTop)/2-2, trunkTop-2);
  ctx.closePath(); ctx.fill();

  // Trunk dark side (right)
  ctx.fillStyle=C.trkBase;
  ctx.beginPath();
  ctx.moveTo(trunkX, groundY);
  ctx.lineTo(trunkX+trunkW, groundY);
  ctx.lineTo(trunkX+(trunkW-taperTop)/2+taperTop, trunkTop);
  ctx.lineTo(trunkX+(trunkW-taperTop)/2, trunkTop);
  ctx.closePath(); ctx.fill();

  // Trunk mid tone
  const tOffL = (trunkW-taperTop)/2;
  ctx.fillStyle=C.trkBase2;
  ctx.fillRect(trunkX+Math.round(2*sc), trunkTop, trunkW-Math.round(4*sc), trunkH);

  // Trunk lit side (left highlight)
  ctx.fillStyle=C.trkH;
  ctx.fillRect(trunkX, trunkTop+Math.round(8*sc), Math.round(5*sc), trunkH-Math.round(14*sc));

  // Trunk center highlight strip
  ctx.fillStyle='rgba(100,65,25,0.22)';
  ctx.fillRect(trunkX+Math.round(6*sc), trunkTop+Math.round(5*sc), Math.round(10*sc), trunkH-Math.round(8*sc));

  // Bark horizontal lines
  ctx.fillStyle=C.trkLine;
  const numLines=6;
  for(let i=1;i<=numLines;i++){
    const ly=trunkTop+Math.round((trunkH/numLines)*i);
    const lw=trunkW-Math.round(4*sc)-(i*1.2);
    ctx.fillRect(trunkX+Math.round(2*sc), ly, Math.round(Math.max(4,lw)), Math.round(1.5*sc));
  }
  // Vertical bark grain
  ctx.fillStyle=C.trkLine;
  ctx.fillRect(Math.round(tx-1*sc), trunkTop+Math.round(5*sc), Math.round(2*sc), trunkH-Math.round(10*sc));
  ctx.fillRect(Math.round(tx+6*sc), trunkTop+Math.round(12*sc), Math.round(1.5*sc), Math.round(trunkH*0.55));

  // Moss patches
  ctx.fillStyle='rgba(35,100,22,0.38)';
  ctx.fillRect(trunkX, trunkTop+Math.round(trunkH*0.25), Math.round(4*sc), Math.round(trunkH*0.3));
  ctx.fillStyle='rgba(35,100,22,0.22)';
  ctx.fillRect(trunkX, trunkTop+Math.round(trunkH*0.6), Math.round(3*sc), Math.round(trunkH*0.2));

  // Knot hole
  ctx.fillStyle=C.gOutline;
  ctx.beginPath(); ctx.ellipse(Math.round(tx+3*sc), Math.round(trunkTop+trunkH*0.42), Math.round(4*sc), Math.round(3*sc), 0, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(18,8,2,0.7)';
  ctx.beginPath(); ctx.ellipse(Math.round(tx+3*sc), Math.round(trunkTop+trunkH*0.42), Math.round(2.5*sc), Math.round(2*sc), 0, 0, Math.PI*2); ctx.fill();

  // ── Main branches (fork from upper trunk)
  const branchBase=trunkTop+Math.round(trunkH*0.22);
  // Left branch
  ctx.fillStyle=C.gOutline;
  ctx.beginPath();
  ctx.moveTo(tx-Math.round(2*sc), branchBase);
  ctx.lineTo(tx-Math.round(38*sc), branchBase-Math.round(28*sc));
  ctx.lineTo(tx-Math.round(34*sc), branchBase-Math.round(34*sc));
  ctx.lineTo(tx+Math.round(2*sc), branchBase-Math.round(4*sc));
  ctx.closePath(); ctx.fill();
  ctx.fillStyle=C.brn;
  ctx.beginPath();
  ctx.moveTo(tx-Math.round(1*sc), branchBase);
  ctx.lineTo(tx-Math.round(36*sc), branchBase-Math.round(28*sc));
  ctx.lineTo(tx-Math.round(33*sc), branchBase-Math.round(32*sc));
  ctx.lineTo(tx+Math.round(1*sc), branchBase-Math.round(3*sc));
  ctx.closePath(); ctx.fill();
  ctx.fillStyle=C.brnH;
  ctx.fillRect(Math.round(tx-28*sc), Math.round(branchBase-24*sc), Math.round(3*sc), Math.round(8*sc));

  // Right branch
  ctx.fillStyle=C.gOutline;
  ctx.beginPath();
  ctx.moveTo(tx+Math.round(2*sc), branchBase);
  ctx.lineTo(tx+Math.round(40*sc), branchBase-Math.round(22*sc));
  ctx.lineTo(tx+Math.round(36*sc), branchBase-Math.round(28*sc));
  ctx.lineTo(tx-Math.round(1*sc), branchBase-Math.round(4*sc));
  ctx.closePath(); ctx.fill();
  ctx.fillStyle=C.brn;
  ctx.beginPath();
  ctx.moveTo(tx+Math.round(1*sc), branchBase);
  ctx.lineTo(tx+Math.round(38*sc), branchBase-Math.round(22*sc));
  ctx.lineTo(tx+Math.round(35*sc), branchBase-Math.round(27*sc));
  ctx.lineTo(tx-Math.round(1*sc), branchBase-Math.round(3*sc));
  ctx.closePath(); ctx.fill();

  // ── Canopy (dense layered blobs, natural apple-tree silhouette)
  const cx=tx, cBase=trunkTop+Math.round(12*sc);

  // Shadow layer (dark offset)
  ctx.fillStyle=C.lfS;
  const shadowBlobs=[
    {ox:9*sc,oy:7*sc, rx:52*sc,ry:34*sc},
    {ox:7*sc,oy:-10*sc,rx:46*sc,ry:30*sc},
    {ox:5*sc,oy:-28*sc,rx:40*sc,ry:28*sc},
    {ox:3*sc,oy:-44*sc,rx:32*sc,ry:24*sc},
    {ox:1*sc,oy:-58*sc,rx:24*sc,ry:20*sc},
    {ox:0,   oy:-70*sc,rx:16*sc,ry:13*sc},
  ];
  shadowBlobs.forEach(({ox,oy,rx,ry})=>{
    ctx.beginPath(); ctx.ellipse(cx+ox,cBase+oy,rx,ry,0,0,Math.PI*2); ctx.fill();
  });

  // Base (darkest green – deep shadow)
  const cBlobs=[
    {ox:0, oy:4*sc,  rx:54*sc,ry:35*sc},
    {ox:0, oy:-12*sc,rx:48*sc,ry:32*sc},
    {ox:0, oy:-30*sc,rx:42*sc,ry:29*sc},
    {ox:0, oy:-47*sc,rx:33*sc,ry:25*sc},
    {ox:0, oy:-62*sc,rx:25*sc,ry:21*sc},
    {ox:0, oy:-74*sc,rx:16*sc,ry:14*sc},
  ];
  ctx.fillStyle=C.lf0;
  cBlobs.forEach(({ox,oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(cx+ox,cBase+oy,rx,ry,0,0,Math.PI*2); ctx.fill(); });
  ctx.fillStyle=C.lf1;
  cBlobs.forEach(({ox,oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(cx+ox,cBase+oy,rx,ry,0,0,Math.PI*2); ctx.fill(); });
  // Mid layer
  ctx.fillStyle=C.lf3;
  cBlobs.forEach(({ox,oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(cx+ox,cBase+oy,rx*0.87,ry*0.87,0,0,Math.PI*2); ctx.fill(); });
  ctx.fillStyle=C.lf4;
  cBlobs.forEach(({ox,oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(cx+ox,cBase+oy,rx*0.74,ry*0.74,0,0,Math.PI*2); ctx.fill(); });
  // Highlight mid-left (moonlit)
  ctx.fillStyle=C.lf5;
  cBlobs.forEach(({ox,oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(cx+ox-rx*0.15,cBase+oy-ry*0.12,rx*0.54,ry*0.54,0,0,Math.PI*2); ctx.fill(); });
  // Bright highlight
  ctx.fillStyle=C.lf6;
  cBlobs.slice(1,5).forEach(({ox,oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(cx+ox-rx*0.24,cBase+oy-ry*0.24,rx*0.36,ry*0.33,0,0,Math.PI*2); ctx.fill(); });
  ctx.fillStyle=C.lf7;
  cBlobs.slice(2,4).forEach(({ox,oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(cx+ox-rx*0.30,cBase+oy-ry*0.28,rx*0.20,ry*0.18,0,0,Math.PI*2); ctx.fill(); });
  ctx.fillStyle=C.lfH;
  cBlobs.slice(2,3).forEach(({ox,oy,rx,ry})=>{ ctx.beginPath(); ctx.ellipse(cx+ox-rx*0.35,cBase+oy-ry*0.33,rx*0.10,ry*0.09,0,0,Math.PI*2); ctx.fill(); });

  // Canopy edge outline (pixel dots)
  ctx.fillStyle=C.gOutline;
  cBlobs.forEach(({ox,oy,rx,ry})=>{
    for(let a=0;a<Math.PI*2;a+=0.26){
      const ex=cx+ox+Math.cos(a)*rx, ey=cBase+oy+Math.sin(a)*ry;
      ctx.fillRect(Math.round(ex-1),Math.round(ey-1),2,2);
    }
  });

  // Autumn / mixed leaf colour tips
  ctx.fillStyle=C.lfYellow;
  for(let i=0;i<18;i++){
    const blob=cBlobs[i%cBlobs.length];
    const a=i*0.44, r=0.74+Math.sin(i*1.1)*0.20;
    ctx.fillRect(Math.round(cx+blob.ox+Math.cos(a)*blob.rx*r-1),Math.round(cBase+blob.oy+Math.sin(a)*blob.ry*r-1),3,3);
  }

  // ── Apple fruits hanging in canopy
  const applePositions=[
    {ox:-28*sc, oy:-8*sc}, {ox:22*sc,  oy:-5*sc},
    {ox:-12*sc, oy:-25*sc},{ox:32*sc,  oy:-30*sc},
    {ox:8*sc,   oy:-42*sc},{ox:-22*sc, oy:-40*sc},
    {ox:16*sc,  oy:-14*sc},{ox:-6*sc,  oy:-55*sc},
  ];
  applePositions.forEach(({ox,oy})=>{
    const ax=Math.round(cx+ox), ay=Math.round(cBase+oy);
    const ar=Math.round(5*sc);
    // Small twig/stem
    ctx.fillStyle=C.brn;
    ctx.fillRect(ax,ay-ar-2,Math.round(1.5*sc),Math.round(3*sc));
    // Apple body
    ctx.fillStyle='rgba(0,0,0,0.30)'; ctx.beginPath(); ctx.arc(ax+1,ay+1,ar,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#aa1a10'; ctx.beginPath(); ctx.arc(ax,ay,ar,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#d42218'; ctx.beginPath(); ctx.arc(ax,ay,ar*0.85,0,Math.PI*2); ctx.fill();
    // Highlight
    ctx.fillStyle='rgba(255,180,160,0.55)';
    ctx.beginPath(); ctx.arc(ax-Math.round(1.5*sc),ay-Math.round(1.5*sc),Math.round(ar*0.48),0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.arc(ax-Math.round(1.2*sc),ay-Math.round(1.2*sc),Math.round(ar*0.25),0,Math.PI*2); ctx.fill();
    // Leaf
    ctx.fillStyle=C.lf5;
    ctx.fillRect(ax+Math.round(1*sc),ay-ar-Math.round(2*sc),Math.round(3*sc),Math.round(2*sc));
  });
}

// ============================================================
// §17  MUSHROOM  (large realistic organic forest mushroom)
// ============================================================
function drawMushroom(ctx,m,camX,cW){
  const x=Math.round(m.x-camX), y=Math.round(m.y);
  if(x>cW+60||x<-60) return;

  if(m.small){
    // ── Small decorative mushroom (more organic)
    const sw=m.w||22, sh=m.h||32;
    const cx2=x+sw/2;
    const stemW=Math.round(sw*0.38), stemH=Math.round(sh*0.52);
    const stemX=cx2-stemW/2, stemY=y+Math.round(sh*0.46);

    // Ground moss halo
    ctx.fillStyle='rgba(30,100,20,0.20)';
    ctx.beginPath(); ctx.ellipse(cx2,y+sh+2, sw*0.55, 4, 0, 0, Math.PI*2); ctx.fill();

    // Stem outline
    ctx.fillStyle=C.gOutline; ctx.fillRect(stemX-1,stemY-1,stemW+2,stemH+2);
    // Stem gradient shading
    ctx.fillStyle=C.mStemS; ctx.fillRect(stemX,stemY,stemW,stemH);
    ctx.fillStyle=C.mStem;  ctx.fillRect(stemX+1,stemY,stemW-2,stemH-1);
    ctx.fillStyle=C.mStemM; ctx.fillRect(stemX+Math.round(stemW*0.28),stemY+1,Math.round(stemW*0.44),stemH-2);
    ctx.fillStyle=C.mStemH; ctx.fillRect(stemX+1,stemY+1,Math.round(stemW*0.30),stemH-3);
    // Stem wrinkle lines
    ctx.fillStyle=C.mStemS;
    for(let i=1;i<3;i++) ctx.fillRect(stemX+1,stemY+Math.round(i*stemH/3),stemW-2,1);

    // Cap area
    const capW=sw+4, capH=Math.round(sh*0.52);
    const capX=x-2, capY=y;
    // Cap underside gills
    ctx.fillStyle=C.gOutline; ctx.fillRect(capX-1,capY+capH-4,capW+2,5);
    ctx.fillStyle=C.mGill; ctx.fillRect(capX,capY+capH-3,capW,4);
    for(let i=0;i<Math.floor(capW/4);i++){
      ctx.fillStyle=i%2===0?C.mGill:C.mVeil;
      ctx.fillRect(capX+i*4,capY+capH-3,3,3);
    }
    // Cap body
    ctx.fillStyle=C.gOutline;
    ctx.beginPath(); ctx.ellipse(capX+capW/2,capY+capH/2,capW/2+1,capH/2+1,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle=C.mCapRS;
    ctx.beginPath(); ctx.ellipse(capX+capW/2,capY+capH/2,capW/2,capH/2,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle=C.mCapR2;
    ctx.beginPath(); ctx.ellipse(capX+capW/2,capY+capH/2,capW/2-1,capH/2-1,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle=C.mCapR;
    ctx.beginPath(); ctx.ellipse(capX+capW/2-1,capY+capH/2-1,capW/2-2,capH/2-3,0,0,Math.PI*2); ctx.fill();
    // Cap highlight (moon-lit top-left)
    ctx.fillStyle=C.mCapRH;
    ctx.beginPath(); ctx.ellipse(capX+capW*0.32,capY+capH*0.28,capW*0.22,capH*0.22,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(255,200,200,0.22)';
    ctx.beginPath(); ctx.ellipse(capX+capW*0.28,capY+capH*0.22,capW*0.12,capH*0.12,0,0,Math.PI*2); ctx.fill();
    // White spots
    ctx.fillStyle=C.mDot;
    ctx.beginPath(); ctx.arc(capX+Math.round(capW*0.22),capY+Math.round(capH*0.32),Math.round(sw*0.10)+1,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(capX+Math.round(capW*0.60),capY+Math.round(capH*0.28),Math.round(sw*0.08),0,Math.PI*2); ctx.fill();
    ctx.fillStyle=C.mDotH;
    ctx.beginPath(); ctx.arc(capX+Math.round(capW*0.20),capY+Math.round(capH*0.28),Math.round(sw*0.05),0,Math.PI*2); ctx.fill();
    return;
  }

  // ── Full-size obstacle mushroom (highly detailed)
  const mw=m.w||40, mh=m.h||52;
  const cx2=x+mw/2;
  const capH=Math.round(mh*0.46), stemH=Math.round(mh*0.57);
  const stemW=Math.round(mw*0.40);
  const capX=x, capY=y;
  const stemX=cx2-stemW/2, stemY=y+capH-5;

  // ── Ground shadow + moss halo
  ctx.fillStyle='rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(cx2,y+mh+5,mw*0.44,7,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(30,120,20,0.18)';
  ctx.beginPath(); ctx.ellipse(cx2,y+mh+2,mw*0.52,9,0,0,Math.PI*2); ctx.fill();

  // Small mushroom cluster near base (organic detail)
  const clusterX=x+mw-6, clusterY=y+mh-4;
  ctx.fillStyle=C.gOutline; ctx.fillRect(clusterX+2,clusterY-8,4,9);
  ctx.fillStyle=C.mStem; ctx.fillRect(clusterX+3,clusterY-7,2,8);
  ctx.fillStyle=C.gOutline; ctx.fillRect(clusterX-1,clusterY-12,9,7);
  ctx.fillStyle=C.mCapRS; ctx.fillRect(clusterX,clusterY-11,7,5);
  ctx.fillStyle=C.mCapR; ctx.fillRect(clusterX+1,clusterY-10,5,3);
  ctx.fillStyle=C.mDot; ctx.fillRect(clusterX+2,clusterY-10,2,2);

  // ── Stem
  ctx.fillStyle=C.gOutline; ctx.fillRect(stemX-1,stemY-1,stemW+2,stemH+2);
  // Stem base gradient (wider at bottom = basal bulb)
  const bulge=Math.round(stemW*0.15);
  ctx.fillStyle=C.mStemS;
  ctx.beginPath();
  ctx.moveTo(stemX-bulge, stemY+stemH);
  ctx.lineTo(stemX+stemW+bulge, stemY+stemH);
  ctx.lineTo(stemX+stemW, stemY);
  ctx.lineTo(stemX, stemY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle=C.mStem;
  ctx.beginPath();
  ctx.moveTo(stemX-bulge+1, stemY+stemH-1);
  ctx.lineTo(stemX+stemW+bulge-1, stemY+stemH-1);
  ctx.lineTo(stemX+stemW-1, stemY+1);
  ctx.lineTo(stemX+1, stemY+1);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle=C.mStemM; ctx.fillRect(stemX+Math.round(stemW*0.24),stemY,Math.round(stemW*0.52),stemH-1);
  ctx.fillStyle=C.mStemH; ctx.fillRect(stemX+1,stemY,Math.round(stemW*0.26),stemH);
  ctx.fillStyle=C.mStemH; ctx.fillRect(stemX+1,stemY,stemW-2,3);
  // Stem wrinkles
  ctx.fillStyle=C.mStemS;
  ctx.fillRect(Math.round(stemX+stemW*0.62),stemY+4,Math.round(stemW*0.26),stemH-5);
  for(let i=1;i<5;i++) ctx.fillRect(stemX+2,stemY+Math.round(i*stemH/5),stemW-3,Math.round(1.5));
  // Mycelium fibers at base
  ctx.fillStyle='rgba(220,200,140,0.35)';
  for(let i=0;i<4;i++) ctx.fillRect(stemX+i*Math.round(stemW/4),stemY+stemH-2,Math.round(stemW/5),3);

  // ── Veil / skirt (annulus ring)
  const veilY=stemY+Math.round(stemH*0.30);
  ctx.fillStyle=C.gOutline; ctx.fillRect(stemX-5,veilY-1,stemW+10,6);
  ctx.fillStyle=C.mVeil; ctx.fillRect(stemX-4,veilY,stemW+8,5);
  ctx.fillStyle=C.mGill;
  for(let i=0;i<stemW+8;i+=4) ctx.fillRect(stemX-4+i,veilY,3,4);
  ctx.fillStyle='rgba(200,180,120,0.40)'; ctx.fillRect(stemX-4,veilY+3,stemW+8,2);

  // ── Cap underside (gills)
  ctx.fillStyle=C.gOutline;
  ctx.beginPath(); ctx.ellipse(cx2,capY+capH+1,mw/2+2,7,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=C.mGill;
  ctx.beginPath(); ctx.ellipse(cx2,capY+capH,mw/2+1,6,0,0,Math.PI*2); ctx.fill();
  // Gill lines radiating outward
  ctx.fillStyle='rgba(180,130,70,0.50)';
  for(let a=0;a<Math.PI;a+=0.22){
    const gx1=cx2+Math.cos(a)*(stemW/2), gy1=capY+capH;
    const gx2=cx2+Math.cos(a)*(mw/2), gy2=capY+capH;
    ctx.fillRect(Math.round(Math.min(gx1,gx2)),Math.round(gy1-1),Math.round(Math.abs(gx2-gx1)),2);
  }

  // ── Cap body (organic dome shape)
  ctx.fillStyle=C.gOutline;
  ctx.beginPath(); ctx.ellipse(cx2,capY+capH*0.52,mw/2+2,capH/2+2,0,0,Math.PI*2); ctx.fill();
  // Dark shadow base
  ctx.fillStyle=C.mCapRS;
  ctx.beginPath(); ctx.ellipse(cx2,capY+capH*0.52,mw/2+1,capH/2+1,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=C.mCapR2;
  ctx.beginPath(); ctx.ellipse(cx2,capY+capH*0.50,mw/2,capH/2,0,0,Math.PI*2); ctx.fill();
  // Main cap colour
  ctx.fillStyle=C.mCapR;
  ctx.beginPath(); ctx.ellipse(cx2-1,capY+capH*0.48,mw/2-2,capH/2-2,0,0,Math.PI*2); ctx.fill();
  // Brighter centre section
  ctx.fillStyle=C.mCapR2;
  ctx.beginPath(); ctx.ellipse(cx2,capY+capH*0.40,mw*0.34,capH*0.38,0,0,Math.PI*2); ctx.fill();
  // Moon-lit highlight (upper-left)
  ctx.fillStyle=C.mCapRH;
  ctx.beginPath(); ctx.ellipse(cx2-mw*0.16,capY+capH*0.22,mw*0.22,capH*0.22,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(255,200,200,0.28)';
  ctx.beginPath(); ctx.ellipse(cx2-mw*0.18,capY+capH*0.18,mw*0.10,capH*0.11,0,0,Math.PI*2); ctx.fill();
  // Cap edge shadow (underside curve)
  ctx.fillStyle='rgba(0,0,0,0.30)';
  ctx.beginPath(); ctx.ellipse(cx2,capY+capH*0.86,mw/2-1,capH*0.16,0,0,Math.PI*2); ctx.fill();

  // ── White spots (organic irregular shapes)
  const dots=[
    {dx:mw*0.12, dy:capH*0.18, r:5.5},
    {dx:mw*0.38, dy:capH*0.07, r:6.5},
    {dx:mw*0.67, dy:capH*0.22, r:5.0},
    {dx:mw*0.24, dy:capH*0.46, r:4.5},
    {dx:mw*0.56, dy:capH*0.48, r:4.0},
    {dx:mw*0.80, dy:capH*0.36, r:3.0},
    {dx:mw*0.50, dy:capH*0.30, r:3.5},
  ];
  dots.forEach(({dx,dy,r})=>{
    // Spot shadow
    ctx.fillStyle='rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(capX+dx+1,capY+dy+1,r,r*0.82,0,0,Math.PI*2); ctx.fill();
    // Spot body
    ctx.fillStyle=C.mDot;
    ctx.beginPath(); ctx.ellipse(capX+dx,capY+dy,r,r*0.82,0,0,Math.PI*2); ctx.fill();
    // Spot highlight
    ctx.fillStyle=C.mDotH;
    ctx.beginPath(); ctx.ellipse(capX+dx-r*0.28,capY+dy-r*0.30,r*0.48,r*0.40,0,0,Math.PI*2); ctx.fill();
  });

  // ── Ambient glow (forest atmosphere)
  const glow=ctx.createRadialGradient(cx2,capY+capH*0.4,0,cx2,capY+capH*0.4,mw*0.8);
  glow.addColorStop(0,'rgba(200,60,40,0.08)');
  glow.addColorStop(0.6,'rgba(160,30,20,0.04)');
  glow.addColorStop(1,'transparent');
  ctx.fillStyle=glow;
  ctx.beginPath(); ctx.arc(cx2,capY+capH*0.4,mw*0.8,0,Math.PI*2); ctx.fill();
}
// ============================================================
// §17b  SPIKE (mossy stone spike)
// ============================================================
function drawSpike(ctx,s,camX,cW){
  const x=Math.round(s.x-camX), y=Math.round(s.y);
  if(x>cW+TILE||x<-TILE) return;
  const count=Math.floor(s.w/TILE);
  for(let i=0;i<count;i++){
    const sx=x+i*TILE;
    const g=ctx.createRadialGradient(sx+TILE/2,y+6,0,sx+TILE/2,y+6,18);
    g.addColorStop(0,C.spikeGlow); g.addColorStop(1,'transparent');
    ctx.fillStyle=g; ctx.fillRect(sx,y-8,TILE,26);
    for(let j=0;j<3;j++){
      const bx=sx+4+j*9;
      if(!s.ceiling){
        ctx.fillStyle=C.gOutline; ctx.fillRect(bx-1,y-13,7,14);
        ctx.fillStyle=C.spikeS;   ctx.fillRect(bx,y-12,5,12);
        ctx.fillStyle=C.spikeFill;ctx.fillRect(bx+1,y-11,3,10);
        ctx.fillStyle=C.spikeH;   ctx.fillRect(bx+1,y-11,1,5);
        // Moss on base
        ctx.fillStyle='rgba(40,120,30,0.5)';
        ctx.fillRect(bx-1,y-1,7,3);
        // Base
        ctx.fillStyle=C.spikeS;   ctx.fillRect(bx-1,y-1,7,3);
        ctx.fillStyle=C.spikeFill;ctx.fillRect(bx,y,5,2);
      } else {
        ctx.fillStyle=C.gOutline; ctx.fillRect(bx-1,y,7,13);
        ctx.fillStyle=C.spikeS;   ctx.fillRect(bx,y+1,5,12);
        ctx.fillStyle=C.spikeFill;ctx.fillRect(bx+1,y+1,3,10);
        ctx.fillStyle=C.spikeH;   ctx.fillRect(bx+1,y+1,1,5);
      }
    }
  }
}

// ============================================================
// §17c  CHECKPOINT  (wooden post + flag)
// ============================================================
function drawCheckpoint(ctx,cp,camX,cW,frame){
  const x=Math.round(cp.x-camX), y=Math.round(cp.y);
  if(x>cW+60||x<-60) return;
  cp.anim++;
  const col=cp.activated?C.cpOn:C.cpOff;

  // Pole shadow
  ctx.fillStyle='rgba(0,0,0,0.20)'; ctx.fillRect(x+2,y+2,10,cp.h);
  // Pole
  ctx.fillStyle=C.gOutline; ctx.fillRect(x-1,y-1,12,cp.h+2);
  ctx.fillStyle=C.cpPole;   ctx.fillRect(x,y,10,cp.h);
  ctx.fillStyle=C.cpPoleH;  ctx.fillRect(x+1,y,3,cp.h);
  // Wood grain
  ctx.fillStyle='rgba(0,0,0,0.25)';
  for(let i=1;i<5;i++) ctx.fillRect(x,y+Math.round(i*cp.h/5),10,1);
  // Post cap
  ctx.fillStyle=C.gOutline; ctx.fillRect(x-2,y-3,14,5);
  ctx.fillStyle=C.cpPoleH;  ctx.fillRect(x-1,y-2,12,4);

  // Flag
  const wave=cp.activated?Math.sin(cp.anim*0.14)*5:0;
  ctx.fillStyle=C.gOutline; ctx.fillRect(x+9,y-1,26+wave,20);
  ctx.fillStyle=col; ctx.fillRect(x+10,y,24+wave,18);
  if(cp.activated){
    ctx.fillStyle='rgba(0,0,0,0.25)';
    ctx.fillRect(x+10,y+14+wave,24,4);
    ctx.fillStyle='#ffffff';
    ctx.fillRect(x+15+wave,y+6,4,2); ctx.fillRect(x+16+wave,y+4,2,6);
    const g=ctx.createRadialGradient(x+22,y+9,0,x+22,y+9,28);
    g.addColorStop(0,C.cpGlow); g.addColorStop(1,'transparent');
    ctx.fillStyle=g; ctx.fillRect(x-4,y-18,60,56);
    // Sparkle particles (static decoration)
    ctx.fillStyle=C.cpOn;
    [[6,-4],[14,-6],[22,-4],[1,6],[25,6]].forEach(([ox,oy])=>ctx.fillRect(x+ox,y+oy,2,2));
  }
}

// ============================================================
// §17d  DECORATIONS  (forest floor)
// ============================================================
function drawDecor(ctx,d,camX,cW){
  const x=Math.round(d.x-camX), y=Math.round(d.y);
  if(x>cW+60||x<-60) return;
  const v=d.variant||0;

  if(d.type==='fern'){
    const cols_=[C.fern1,C.fern2,C.fern3];
    const col=cols_[v%3];
    ctx.fillStyle=C.gOutline;
    // Fronds
    ctx.fillRect(x+4,y-14,2,15); // stem
    ctx.fillRect(x,y-10,5,3); ctx.fillRect(x-2,y-7,5,3); // left fronds
    ctx.fillRect(x+7,y-10,5,3); ctx.fillRect(x+9,y-7,5,3); // right fronds
    ctx.fillRect(x+3,y-14,4,3); // top
    ctx.fillStyle=col;
    ctx.fillRect(x+5,y-13,1,13);
    ctx.fillRect(x+1,y-9,4,2); ctx.fillRect(x-1,y-6,4,2);
    ctx.fillRect(x+8,y-9,4,2); ctx.fillRect(x+10,y-6,4,2);
    ctx.fillRect(x+4,y-13,3,2);
    ctx.fillStyle=C.fern2;
    ctx.fillRect(x+1,y-9,1,1); ctx.fillRect(x+8,y-9,1,1);

  } else if(d.type==='grass'){
    ctx.fillStyle=C.grass1;
    ctx.fillRect(x,   y-7,2,8); ctx.fillRect(x+5, y-10,2,11); ctx.fillRect(x+10,y-6,2,7);
    ctx.fillRect(x+3, y-8,1,9); ctx.fillRect(x+8, y-9,1,10); ctx.fillRect(x+13,y-5,1,6);
    ctx.fillStyle=C.grass2;
    ctx.fillRect(x+1, y-8,1,3); ctx.fillRect(x+6, y-11,1,3); ctx.fillRect(x+11,y-7,1,3);
    ctx.fillStyle=C.gGrassTip;
    ctx.fillRect(x,   y-8,2,2); ctx.fillRect(x+5, y-11,2,2); ctx.fillRect(x+10,y-7,2,2);

  } else if(d.type==='flower'){
    const petals=[[C.flower1,C.flower2],[C.flowerC,C.flower2],['#cc44cc','#ffbbff']];
    const [pc1,pc2]=petals[v%3];
    ctx.fillStyle=C.grass1; ctx.fillRect(x+5,y-16,2,17);
    ctx.fillStyle=C.grass2; ctx.fillRect(x+5,y-10,2,4); // leaf
    ctx.fillRect(x+3,y-12,3,2); ctx.fillRect(x+7,y-12,3,2);
    ctx.fillStyle=C.gOutline;
    ctx.fillRect(x+2,y-20,8,8);
    ctx.fillStyle=pc1;
    ctx.fillRect(x+3,y-20,6,2); ctx.fillRect(x+3,y-14,6,2); // top/bottom petals
    ctx.fillRect(x+2,y-19,2,6); ctx.fillRect(x+8,y-19,2,6); // side petals
    ctx.fillStyle=pc2;
    ctx.fillRect(x+3,y-20,4,1); ctx.fillRect(x+2,y-19,1,4);
    ctx.fillStyle=C.flowerC;
    ctx.fillRect(x+4,y-19,4,4);
    ctx.fillStyle='rgba(255,255,255,0.8)'; ctx.fillRect(x+4,y-19,2,2);

  } else if(d.type==='pebble'){
    const pw=[10,14,8][v%3], ph=[6,8,5][v%3];
    ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(x+1,y-ph+1,pw,ph);
    ctx.fillStyle=C.pebble1; ctx.fillRect(x,y-ph,pw,ph);
    ctx.fillStyle=C.pebble2; ctx.fillRect(x+1,y-ph,pw-2,Math.round(ph/2));
    ctx.fillStyle=C.pebble3; ctx.fillRect(x+pw-3,y-2,3,2);
    ctx.fillStyle='rgba(255,255,255,0.45)'; ctx.fillRect(x+1,y-ph+1,3,2);

  } else if(d.type==='vine'){
    ctx.fillStyle=C.vine1;
    for(let i=0;i<4;i++){ const vx=x+i*4, vy=y-4-i*3; ctx.fillRect(vx,vy,3,4+i*2); }
    ctx.fillStyle=C.vine2;
    for(let i=0;i<4;i++){ ctx.fillRect(x+i*4,y-5-i*3,2,2); }

  } else if(d.type==='log'){
    // Fallen log
    const lw=TILE+Math.round(TILE*0.6);
    ctx.fillStyle='rgba(0,0,0,0.20)'; ctx.fillRect(x+2,y-6,lw,12);
    ctx.fillStyle=C.gOutline; ctx.fillRect(x-1,y-9,lw+2,12);
    ctx.fillStyle=C.log1; ctx.fillRect(x,y-8,lw,10);
    ctx.fillStyle=C.log2; ctx.fillRect(x+1,y-7,lw-2,8);
    // Ring ends
    ctx.fillStyle=C.log3; ctx.fillRect(x,y-8,6,10); ctx.fillRect(x+lw-6,y-8,6,10);
    ctx.fillStyle=C.log2; ctx.fillRect(x+1,y-7,4,8); ctx.fillRect(x+lw-5,y-7,4,8);
    ctx.fillStyle=C.log3; ctx.fillRect(x+2,y-6,2,6); ctx.fillRect(x+lw-4,y-6,2,6);
    // Bark lines
    ctx.fillStyle='rgba(0,0,0,0.25)';
    for(let i=1;i<5;i++) ctx.fillRect(x+6,y-8+Math.round(i*2),lw-12,1);
    // Moss on top
    ctx.fillStyle='rgba(30,120,20,0.40)'; ctx.fillRect(x+7,y-8,lw-14,4);
    ctx.fillStyle=C.grass2;
    for(let i=0;i<4;i++) ctx.fillRect(x+8+i*12,y-9,2,3);
  }
}

// ============================================================
// §18  COIN  (earthy gold, forest theme)
// ============================================================
function drawCoin(ctx,coin,camX,cW){
  if(coin.collected) return;
  coin.anim++;
  const x=Math.round(coin.x-camX);
  const y=Math.round(coin.y+Math.sin(coin.anim*0.07)*3);
  if(x>cW+24||x<-24) return;
  if(coin.hidden&&!coin.revealed){
    // Subtle green shimmer (hidden in forest)
    const fg=ctx.createRadialGradient(x+8,y+8,2,x+8,y+8,18);
    fg.addColorStop(0,'rgba(80,200,80,0.10)'); fg.addColorStop(1,'transparent');
    ctx.fillStyle=fg; ctx.fillRect(x-10,y-10,36,36);
    ctx.globalAlpha=0.10; ctx.fillStyle=C.coinM;
    ctx.fillRect(x+2,y,12,16); ctx.fillRect(x,y+2,16,12);
    ctx.globalAlpha=1; return;
  }
  const g=ctx.createRadialGradient(x+8,y+8,2,x+8,y+8,13);
  g.addColorStop(0,C.coinGlow); g.addColorStop(1,'transparent');
  ctx.fillStyle=g; ctx.fillRect(x-5,y-5,26,26);
  ctx.fillStyle=C.gOutline; ctx.fillRect(x+2,y,12,16);
  ctx.fillStyle=C.coinO; ctx.fillRect(x,y+2,16,12); ctx.fillRect(x+2,y,12,16);
  ctx.fillStyle=C.coinM; ctx.fillRect(x+2,y+2,12,12);
  ctx.fillStyle=C.coinH; ctx.fillRect(x+3,y+3,5,4); ctx.fillRect(x+2,y+4,2,5);
  ctx.fillStyle=C.coinO; ctx.fillRect(x+9,y+8,4,5);
  ctx.fillStyle='rgba(255,255,220,0.85)'; ctx.fillRect(x+3,y+3,2,2);
  const sp=Math.floor(coin.anim/8)%4;
  if(sp===0){ ctx.fillStyle='rgba(255,220,100,0.9)'; ctx.fillRect(x+14,y-1,1,1); ctx.fillRect(x+15,y,2,1); }
  if(coin.hidden&&coin.revealed){
    ctx.fillStyle='rgba(80,220,80,0.25)'; ctx.fillRect(x-2,y-2,20,20);
  }
}

// ============================================================
// §19  PORTAL  (forest mystic, green glow)
// ============================================================
function drawPortal(ctx,px,py,camX,frame,cW){
  const x=Math.round(px-camX), y=Math.round(py);
  if(x>cW+60||x<-60) return;
  const t=frame*0.05, cx_=x+16, cy=y+20;
  const g=ctx.createRadialGradient(cx_,cy,4,cx_,cy,40);
  g.addColorStop(0,C.pGlow); g.addColorStop(0.5,'rgba(40,160,80,0.12)'); g.addColorStop(1,'transparent');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx_,cy,40,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle=C.gOutline; ctx.lineWidth=2;
  for(let i=0;i<4;i++){
    const r=10+(i*5)+Math.sin(t+i*0.8)*3;
    ctx.strokeStyle=i%2===0?C.pRing:C.pInner;
    ctx.lineWidth=3-i*0.4; ctx.globalAlpha=0.85-i*0.15;
    ctx.beginPath(); ctx.arc(cx_,cy,r,t+i,t+i+Math.PI*1.7); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx_,cy,r,t+i+Math.PI,t+i+Math.PI*2.7); ctx.stroke();
  }
  ctx.globalAlpha=1; ctx.lineWidth=1;
  const core=ctx.createRadialGradient(cx_,cy,0,cx_,cy,9);
  core.addColorStop(0,'rgba(255,255,255,0.95)'); core.addColorStop(0.4,'rgba(80,255,160,0.8)'); core.addColorStop(1,'transparent');
  ctx.fillStyle=core; ctx.beginPath(); ctx.arc(cx_,cy,9,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(200,255,200,0.8)';
  ctx.fillRect(cx_-2,cy-3,4,1); ctx.fillRect(cx_-2,cy-3,1,5);
  ctx.fillRect(cx_-2,cy-1,4,1); ctx.fillRect(cx_+1,cy-3,1,3);
}

// ============================================================
// §20  ENEMY  (dark forest creature)
// ============================================================
function drawEnemy(ctx,e,camX,cW){
  if(e.state===FSM.DEAD&&e.deadTimer>45) return;
  const x=Math.round(e.x-camX), y=Math.round(e.y);
  if(x>cW+50||x<-50) return;
  ctx.save();
  if(e.state===FSM.DEAD) ctx.globalAlpha=Math.max(0,1-e.deadTimer/45);
  if(e.flashing) ctx.globalAlpha=(ctx.globalAlpha||1)*0.5;
  const bob=(e.state===FSM.PATROL||e.state===FSM.CHASE)?Math.sin(e.anim*0.28)*2:0;
  if(e.dir<0){ ctx.translate(x+e.w/2,y+bob); ctx.scale(-1,1); ctx.translate(-e.w/2,0); }
  else ctx.translate(x,y+bob);

  // Shadow
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(e.w/2,e.h+3,e.w*0.4,4,0,0,Math.PI*2); ctx.fill();
  // Body
  ctx.fillStyle=C.gOutline; ctx.fillRect(-1,-1,e.w+2,e.h+2);
  ctx.fillStyle=C.eBody; ctx.fillRect(0,0,e.w,e.h);
  ctx.fillStyle=C.eBodyH; ctx.fillRect(0,0,4,e.h); ctx.fillRect(0,0,e.w,3);
  // Horns
  ctx.fillStyle=C.gOutline; ctx.fillRect(3,-9,5,10); ctx.fillRect(e.w-8,-9,5,10);
  ctx.fillStyle=C.eBodyH; ctx.fillRect(4,-8,3,9); ctx.fillRect(e.w-7,-8,3,9);
  ctx.fillStyle=C.eBody; ctx.fillRect(4,-8,3,4); ctx.fillRect(e.w-7,-8,3,4);
  // Glowing eyes (yellow for forest creature)
  ctx.fillStyle=C.gOutline; ctx.fillRect(3,5,10,9); ctx.fillRect(e.w-13,5,10,9);
  ctx.fillStyle=C.eEye; ctx.fillRect(4,6,8,7); ctx.fillRect(e.w-12,6,8,7);
  ctx.fillStyle=C.ePupil; ctx.fillRect(6,8,4,4); ctx.fillRect(e.w-10,8,4,4);
  // Eye glow
  if(e.state===FSM.CHASE||e.state===FSM.ATTACK){
    ctx.fillStyle='rgba(255,220,0,0.35)';
    ctx.fillRect(0,3,e.w,14);
    ctx.fillStyle=C.gOutline; ctx.fillRect(3,4,10,2); ctx.fillRect(e.w-13,4,10,2);
  }
  // Mouth
  ctx.fillStyle=C.gOutline; ctx.fillRect(4,e.h-9,e.w-8,6);
  ctx.fillStyle=(e.state===FSM.CHASE||e.state===FSM.ATTACK)?C.eMouthA:C.eMouth;
  ctx.fillRect(5,e.h-8,e.w-10,4);
  ctx.fillStyle=C.eEye; ctx.fillRect(6,e.h-8,3,3); ctx.fillRect(12,e.h-8,3,3);
  // Claws
  ctx.fillStyle=C.gOutline; ctx.fillRect(-4,e.h-2,5,6); ctx.fillRect(e.w-1,e.h-2,5,6);
  ctx.fillStyle=C.eClw; ctx.fillRect(-3,e.h-1,4,5); ctx.fillRect(e.w,e.h-1,4,5);
  // Legs
  const legA=(e.state===FSM.PATROL||e.state===FSM.CHASE)?Math.sin(e.anim*0.35)*4:0;
  ctx.fillStyle=C.eBody; ctx.fillRect(3,e.h+legA,7,7); ctx.fillRect(e.w-10,e.h-legA,7,7);
  ctx.fillStyle=C.eBodyH; ctx.fillRect(3,e.h+legA,2,7); ctx.fillRect(e.w-10,e.h-legA,2,7);
  ctx.restore();

  // FSM state dot
  const dotColors={[FSM.IDLE]:'#888866',[FSM.PATROL]:'#44cc66',[FSM.DETECT]:'#ffee00',[FSM.CHASE]:'#ff8800',[FSM.ATTACK]:'#ff2222',[FSM.RETURN]:'#44ddaa',[FSM.DEAD]:'#333322'};
  ctx.fillStyle=dotColors[e.state]||'#fff';
  ctx.beginPath(); ctx.arc(x+e.w/2,y-11,3,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle=C.gOutline; ctx.lineWidth=1;
  ctx.beginPath(); ctx.arc(x+e.w/2,y-11,3,0,Math.PI*2); ctx.stroke();
  ctx.lineWidth=1;
}

// ============================================================
// §21  PLAYER  (purple cat-creature, improved pixel art)
// ============================================================
function drawPlayer(ctx,p,camX){
  const x=Math.round(p.x-camX), y=Math.round(p.y);
  if(p.invincible>0&&Math.floor(p.invincible/6)%2===0) return;
  ctx.save();
  if(p.animState==='dead') ctx.globalAlpha=Math.max(0.2,1-Math.max(0,p.vy)*0.06);

  const squishX=p.landingSquish>0?1.18:1, squishY=p.landingSquish>0?0.84:1;
  if(p.dir<0){ ctx.translate(x+p.w/2,y+p.h); ctx.scale(-squishX,squishY); ctx.translate(-p.w/2,-p.h); }
  else { ctx.translate(x+p.w/2,y+p.h); ctx.scale(squishX,squishY); ctx.translate(-p.w/2,-p.h); }

  const run=(p.animState==='run')?Math.floor(p.anim/6)%4:0;
  const legOff=[run%2===0?2:-2, run%2===0?-2:2];
  if(p.animState!=='run'){ legOff[0]=0; legOff[1]=0; }
  // Jump lean
  const lean=p.animState==='jump'?-2:0;

  // Drop shadow
  ctx.fillStyle='rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.ellipse(p.w/2,p.h+4,p.w*0.38,4,0,0,Math.PI*2); ctx.fill();

  // Tail (animate with run)
  const tailWave=Math.sin(p.anim*0.15)*(p.animState==='run'?5:2);
  ctx.fillStyle=C.gOutline; ctx.fillRect(p.w-2,p.h-16+tailWave,9,7);
  ctx.fillStyle=C.pTail; ctx.fillRect(p.w-1,p.h-15+tailWave,8,6);
  ctx.fillStyle=C.pBodyH; ctx.fillRect(p.w-1,p.h-15+tailWave,2,2);
  // Tail tip
  ctx.fillStyle=C.gOutline; ctx.fillRect(p.w+5,p.h-18+tailWave,5,5);
  ctx.fillStyle='#eebbff'; ctx.fillRect(p.w+6,p.h-17+tailWave,3,4);

  // Ears
  ctx.fillStyle=C.gOutline; ctx.fillRect(1,-11,9,12); ctx.fillRect(p.w-10,-11,9,12);
  ctx.fillStyle=C.pEar; ctx.fillRect(2,-10,7,11); ctx.fillRect(p.w-9,-10,7,11);
  ctx.fillStyle=C.pEarIn; ctx.fillRect(3,-8,4,8); ctx.fillRect(p.w-7,-8,4,8);
  ctx.fillStyle='rgba(255,180,255,0.6)'; ctx.fillRect(4,-7,2,5); ctx.fillRect(p.w-6,-7,2,5);

  // Body
  ctx.fillStyle=C.gOutline; ctx.fillRect(-1,3+lean,p.w+2,p.h-3);
  ctx.fillStyle=C.pBody; ctx.fillRect(0,4+lean,p.w,p.h-4);
  ctx.fillStyle=C.pBodyH; ctx.fillRect(0,4+lean,3,p.h-4); ctx.fillRect(0,4+lean,p.w,3);
  ctx.fillStyle=C.pBodyS; ctx.fillRect(p.w-3,4+lean,3,p.h-4);
  // Belly
  ctx.fillStyle=C.pBelly; ctx.fillRect(5,9+lean,p.w-10,p.h-18);
  ctx.fillStyle='rgba(255,255,255,0.5)'; ctx.fillRect(5,9+lean,2,p.h-18);

  // Head
  ctx.fillStyle=C.gOutline; ctx.fillRect(-1,lean-2,p.w+2,16);
  ctx.fillStyle=C.pBody; ctx.fillRect(0,lean-1,p.w,15);
  ctx.fillStyle=C.pBodyH; ctx.fillRect(0,lean-1,3,15); ctx.fillRect(0,lean-1,p.w,3);
  ctx.fillStyle=C.pFace; ctx.fillRect(3,lean+1,p.w-6,12);
  // Face shading
  ctx.fillStyle='rgba(140,60,200,0.12)'; ctx.fillRect(p.w-7,lean+1,4,12);
  ctx.fillStyle='rgba(220,150,255,0.25)'; ctx.fillRect(3,lean+1,4,5); ctx.fillRect(p.w-7,lean+1,4,5);

  // Eyes
  ctx.fillStyle=C.gOutline; ctx.fillRect(3,lean+3,8,9); ctx.fillRect(p.w-11,lean+3,8,9);
  ctx.fillStyle=p.animState==='hurt'?'#ff4466':'#f0e8ff'; // whites
  ctx.fillRect(4,lean+4,6,7); ctx.fillRect(p.w-10,lean+4,6,7);
  ctx.fillStyle=C.pEye; ctx.fillRect(5,lean+5,4,5); ctx.fillRect(p.w-9,lean+5,4,5);
  // Pupils (follow movement direction slightly)
  const pd=p.dir>0?1:0;
  ctx.fillStyle='rgba(255,255,255,0.9)'; ctx.fillRect(5+pd,lean+5,1,2); ctx.fillRect(p.w-9+pd,lean+5,1,2);
  // Blink
  if(Math.floor(p.anim/80)%8===0){
    ctx.fillStyle=C.gOutline; ctx.fillRect(4,lean+5,6,3); ctx.fillRect(p.w-10,lean+5,6,3);
    ctx.fillStyle=C.pEye; ctx.fillRect(4,lean+5,6,2); ctx.fillRect(p.w-10,lean+5,6,2);
  }
  // Nose + mouth
  ctx.fillStyle=C.pNose; ctx.fillRect(p.w/2-1|0,lean+8,3,2);
  ctx.fillStyle=C.gOutline; ctx.fillRect((p.w/2-2)|0,lean+10,5,3);
  ctx.fillStyle='rgba(220,120,220,0.8)'; ctx.fillRect((p.w/2-1)|0,lean+11,3,2);
  // Cheek blush
  ctx.fillStyle='rgba(255,150,200,0.30)'; ctx.fillRect(2,lean+7,4,4); ctx.fillRect(p.w-6,lean+7,4,4);

  // Legs
  ctx.fillStyle=C.gOutline;
  ctx.fillRect(2,p.h-7+legOff[0],9,10); ctx.fillRect(p.w-11,p.h-7+legOff[1],9,10);
  ctx.fillStyle=C.pEar;
  ctx.fillRect(3,p.h-6+legOff[0],7,9); ctx.fillRect(p.w-10,p.h-6+legOff[1],7,9);
  // Feet
  ctx.fillStyle=C.gOutline;
  ctx.fillRect(1,p.h+2+legOff[0],11,5); ctx.fillRect(p.w-12,p.h+2+legOff[1],11,5);
  ctx.fillStyle=C.pFoot;
  ctx.fillRect(2,p.h+3+legOff[0],9,4); ctx.fillRect(p.w-11,p.h+3+legOff[1],9,4);
  ctx.fillStyle=C.pBodyH; ctx.fillRect(2,p.h+3+legOff[0],2,4); ctx.fillRect(p.w-11,p.h+3+legOff[1],2,4);
  // Toe nails
  ctx.fillStyle=C.pEarIn;
  ctx.fillRect(2,p.h+6+legOff[0],2,2); ctx.fillRect(5,p.h+6+legOff[0],2,2); ctx.fillRect(8,p.h+6+legOff[0],2,2);
  ctx.fillRect(p.w-11,p.h+6+legOff[1],2,2); ctx.fillRect(p.w-8,p.h+6+legOff[1],2,2); ctx.fillRect(p.w-5,p.h+6+legOff[1],2,2);

  // Double-jump sparkle trail
  if(p.animState==='jump'&&!p.onGround&&!p.canDoubleJump){
    ctx.fillStyle='rgba(120,200,80,0.35)';
    ctx.fillRect(3,p.h-2,7,10); ctx.fillRect(p.w-10,p.h-2,7,10);
  }
  ctx.restore();
}

// ============================================================
// §22  HUD
// ============================================================
function updateHUD(){
  document.getElementById('hud-level').textContent=`Level ${GS.level}-${GS.sublevel}`;
  document.getElementById('hud-score').textContent=GS.score;
  document.getElementById('hud-coins').textContent=GS.coins;
  const hh=document.getElementById('hud-hearts'); hh.innerHTML='';
  for(let i=0;i<GS.maxHealth;i++){
    const s=document.createElement('span'); s.className='heart';
    s.textContent=i<GS.health?'❤':'🖤'; hh.appendChild(s);
  }
}

// ============================================================
// §23  CAMERA
// ============================================================
function updateCamera(cam,player,cW,cH,worldW,worldH){
  // Horizontal: follow player smoothly
  const tx=player.x-cW/3;
  cam.x+=(tx-cam.x)*0.1;
  cam.x=Math.max(0,Math.min(cam.x,worldW-cW));

  // Vertical: lock ground to bottom of screen
  // cam.y is the world-Y that maps to the TOP of the screen
  // Ground is at worldH, we want ground rows visible at the bottom
  // Fixed vertical scroll: ground always anchored at screen bottom
  cam.y = worldH - cH;
}

// ============================================================
// §24  GAME LOOP
// ============================================================
let canvas, ctx, animId;
let player, levelData, camera, frame;

function initGame(lvl){
  GS.level=lvl; GS.sublevel=1;
  GS.score=0; GS.coins=0; GS.health=GS.maxHealth;
  GS.running=true; GS.paused=false; GS.gameOver=false; GS.levelClear=false;
  GS.checkpointX=null; GS.checkpointY=null;
  startLevel(lvl);
}
function startLevel(lvl){
  levelData=buildLevel(lvl);
  player=createPlayer(levelData.playerX,levelData.playerY);
  camera={x:0}; frame=0; Particles.list=[];
  resizeCanvas(); updateHUD();
  Screens.show('game'); showMobileCtrl();
  if(animId) cancelAnimationFrame(animId);
  loop();
}
function loop(){
  if(!GS.running||GS.gameOver||GS.levelClear) return;
  if(!GS.paused) tick();
  render();
  animId=requestAnimationFrame(loop);
}
function tick(){
  frame++;
  updateMovingPlatforms(levelData.movingPlatforms,frame);
  const allTiles=getAllTiles(levelData);
  updatePlayer(player,allTiles,levelData);
  updateCamera(camera,player,canvas.width,canvas.height,levelData.worldW,levelData.worldH);
  levelData.enemies.forEach(e=>updateEnemy(e,player,allTiles));
  levelData.enemies=levelData.enemies.filter(e=>!(e.state===FSM.DEAD&&e.deadTimer>55));
  levelData.coins.forEach(c=>{
    if(!c.collected&&overlap(player,c)){
      c.collected=true; GS.coins++; GS.score+=100;
      Particles.spawn(c.x,c.y,C.partCoin,8,4); Audio.sfxCoin(); updateHUD();
    }
  });
  levelData.hiddenCoins.forEach(c=>{
    if(!c.collected){
      const dx=player.x-(c.x+8),dy=player.y-(c.y+8);
      if(Math.sqrt(dx*dx+dy*dy)<60) c.revealed=true;
      if(c.revealed&&overlap(player,c)){
        c.collected=true; GS.coins+=3; GS.score+=300;
        Particles.spawn(c.x,c.y,C.partCheckpoint,14,5); Audio.sfxCoin(); updateHUD();
      }
    }
  });
  levelData.mushrooms.forEach(m=>{ if(overlap(player,m)) hurtPlayer(player,false); });
  levelData.spikes.forEach(s=>{ if(overlap(player,{x:s.x,y:s.y,w:s.w,h:s.h})){ Audio.sfxSpike(); hurtPlayer(player,true); } });
  levelData.enemies.forEach(e=>{
    if(e.state===FSM.DEAD||!overlap(player,e)) return;
    if(player.vy>0&&player.y+player.h<e.y+e.h/2+10){
      killEnemy(e); player.vy=-9; GS.score+=200;
      Particles.spawn(e.x+e.w/2,e.y,C.partKill,12,5); Audio.sfxKill(); updateHUD();
    } else { hurtPlayer(player,false); }
  });
  levelData.checkpoints.forEach(cp=>{
    if(!cp.activated&&overlap(player,{x:cp.x,y:cp.y,w:cp.w,h:cp.h})){
      cp.activated=true; GS.checkpointX=cp.x; GS.checkpointY=cp.y+20; GS.score+=50;
      Particles.spawn(cp.x+cp.w/2,cp.y+cp.h/2,C.partCheckpoint,16,5); Audio.sfxCheckpoint(); updateHUD();
    }
  });
  if(overlap(player,{x:levelData.portalX,y:levelData.portalY,w:32,h:40})) triggerLevelComplete();
  Particles.update();
}
function render(){
  const cW=canvas.width, cH=canvas.height, camX=camera.x;
  const camY=camera.y||0; // vertical offset: world-Y at top of screen
  ctx.clearRect(0,0,cW,cH);
  drawBackground(ctx,camX,cW,cH,frame);

  // Apply vertical translation for all world-space objects
  ctx.save();
  ctx.translate(0, -camY);

  // BG trees (behind everything)
  if(levelData.bgTrees) levelData.bgTrees.forEach(bt=>{
    const bx=(bt.x-camX*(0.25+bt.layer*0.12)+levelData.worldW*10)%levelData.worldW;
    drawTree(ctx,{x:bx+camX,y:levelData.worldH-2*TILE-Math.round(100*(bt.scale||0.7)),scale:(bt.scale||0.7)*0.7,variant:0},camX,cW);
  });
  // Foreground trees
  levelData.trees.forEach(t=>drawTree(ctx,t,camX,cW));
  // Moving platforms
  levelData.movingPlatforms.forEach(mp=>mp.tiles.forEach(t=>drawTile(ctx,{...t,type:'moving'},camX,cW)));
  // Static tiles
  levelData.tiles.forEach(t=>drawTile(ctx,t,camX,cW));
  // Ground decorations
  levelData.decors&&levelData.decors.forEach(d=>drawDecor(ctx,d,camX,cW));
  // Scenery mushrooms (decorative, no collision)
  levelData.sceneryMushrooms&&levelData.sceneryMushrooms.forEach(m=>drawMushroom(ctx,m,camX,cW));
  // Spikes
  levelData.spikes.forEach(s=>drawSpike(ctx,s,camX,cW));
  // Checkpoints
  levelData.checkpoints.forEach(cp=>drawCheckpoint(ctx,cp,camX,cW,frame));
  // Portal
  drawPortal(ctx,levelData.portalX,levelData.portalY,camX,frame,cW);
  // Collectibles
  levelData.coins.forEach(c=>drawCoin(ctx,c,camX,cW));
  levelData.hiddenCoins.forEach(c=>drawCoin(ctx,c,camX,cW));
  // Obstacle mushrooms (with collision)
  levelData.mushrooms.forEach(m=>drawMushroom(ctx,m,camX,cW));
  // Enemies
  levelData.enemies.forEach(e=>drawEnemy(ctx,e,camX,cW));
  // Particles
  Particles.draw(ctx,camX);
  // Player
  drawPlayer(ctx,player,camX);

  ctx.restore();

  // Hidden area fog tint (subtle green) – screen space overlay
  if(player.x>levelData.hiddenAreaX){
    const fa=Math.min(0.14,(player.x-levelData.hiddenAreaX)/(levelData.worldW*0.1));
    ctx.fillStyle=`rgba(40,160,60,${fa})`; ctx.fillRect(0,0,cW,cH);
  }
}

// ============================================================
// §25  GAME FLOW
// ============================================================
function triggerGameOver(){
  GS.gameOver=true; GS.running=false;
  document.getElementById('go-score').textContent=`Score: ${GS.score}`;
  Audio.playBGM('gameover');
  Screens.show('gameover');
}
function triggerLevelComplete(){
  if(GS.levelClear) return;
  GS.levelClear=true; GS.running=false; Audio.sfxPortal();
  document.getElementById('lc-score').textContent=`Score: ${GS.score}`;
  document.getElementById('lc-coins').textContent=`🪙 Coins: ${GS.coins}`;
  setTimeout(()=>{
    Audio.playBGM('levelcomplete');
    Screens.show('levelcomplete');
  },700);
}
function nextLevel(){
  const next=Math.min(GS.level+1,3);
  GS.level=next; GS.levelClear=false; GS.running=true;
  GS.checkpointX=null; GS.checkpointY=null;
  Audio.playBGM('game');
  startLevel(next);
}

// ============================================================
// §26  CANVAS + MOBILE
// ============================================================
function resizeCanvas(){ canvas.width=canvas.offsetWidth||window.innerWidth; canvas.height=canvas.offsetHeight||window.innerHeight; }
function showMobileCtrl(){ const mc=document.getElementById('mobile-controls'); if(('ontouchstart' in window)||navigator.maxTouchPoints>0) mc.classList.add('visible'); }

// ============================================================
// §27  MENU LOOP
// ============================================================
function startMenuLoop(){
  function mf(){
    const cur=Screens.current;
    let cvs=null;
    if(cur==='menu')     cvs=document.getElementById('menuCanvas');
    if(cur==='settings') cvs=document.getElementById('menuCanvas2');
    if(cur==='howto')    cvs=document.getElementById('menuCanvas3');
    if(cvs){ cvs.width=cvs.offsetWidth||window.innerWidth; cvs.height=cvs.offsetHeight||window.innerHeight; menuBg.paint(cvs); }
    requestAnimationFrame(mf);
  }
  requestAnimationFrame(mf);
}

// ============================================================
// §28  UI WIRING
// ============================================================
function wireUI(){
  const s=(id,fn)=>{ const el=document.getElementById(id); if(el) el.addEventListener('click',fn); };

  s('btn-start',  ()=>{ Audio.resume(); Audio.sfxBtn(); Audio.playBGM('game'); initGame(1); });
  s('btn-settings',()=>{ Audio.sfxBtn(); Audio.playBGM('settings'); Screens.show('settings'); });
  s('btn-howto',   ()=>{ Audio.sfxBtn(); Audio.playBGM('howto');    Screens.show('howto'); });
  s('btn-exit',    ()=>{ Audio.sfxBtn(); if(confirm('Exit NARHKE?')) window.close(); });

  const slider=(id,vid,fn)=>{ const el=document.getElementById(id),ve=document.getElementById(vid); if(!el) return; el.addEventListener('input',()=>{ ve.textContent=el.value; fn(parseInt(el.value)); }); };
  slider('vol-master','vol-master-val',v=>Audio.setMaster(v));
  slider('vol-music', 'vol-music-val', v=>Audio.setMusic(v));
  slider('vol-sfx',   'vol-sfx-val',   v=>Audio.setSfx(v));

  s('btn-fullscreen',function(){ Audio.sfxBtn(); if(!document.fullscreenElement){ document.documentElement.requestFullscreen(); this.textContent='ON'; } else { document.exitFullscreen(); this.textContent='OFF'; } });
  s('btn-mobileCtrl',function(){ Audio.sfxBtn(); const mc=document.getElementById('mobile-controls'); this.textContent=mc.classList.toggle('visible')?'ON':'OFF'; });

  s('btn-settings-back',()=>{ Audio.sfxBtn(); Audio.playBGM('menu'); Screens.show('menu'); });
  s('btn-howto-back',   ()=>{ Audio.sfxBtn(); Audio.playBGM('menu'); Screens.show('menu'); });

  s('btn-pause',    ()=>{ Audio.sfxBtn(); GS.paused=true;  Audio.playBGM('pause'); Screens.show('pause'); });
  s('btn-resume',   ()=>{ Audio.sfxBtn(); GS.paused=false; Audio.playBGM('game');  Screens.show('game'); if(GS.running) loop(); });
  s('btn-restart',  ()=>{ Audio.sfxBtn(); Audio.playBGM('game'); initGame(GS.level); });

  s('btn-pause-menu',()=>{ Audio.sfxBtn(); GS.running=false; Audio.playBGM('menu'); Screens.show('menu'); });
  s('btn-go-restart',()=>{ Audio.sfxBtn(); Audio.playBGM('game'); initGame(GS.level); });
  s('btn-go-menu',   ()=>{ Audio.sfxBtn(); Audio.playBGM('menu'); Screens.show('menu'); });
  s('btn-lc-next',   ()=>{ Audio.sfxBtn(); nextLevel(); });
  s('btn-lc-menu',   ()=>{ Audio.sfxBtn(); Audio.playBGM('menu'); Screens.show('menu'); });
}

// ============================================================
// §29  INIT
// ============================================================
// ============================================================
// §30  LOADING SCREEN
// ============================================================
const LoadingScreen = (() => {
  // Status messages shown as progress advances
  const MESSAGES = [
    'Initializing forest engine...',
    'Growing ancient trees...',
    'Placing mushroom clusters...',
    'Spawning fireflies...',
    'Loading enemy AI (FSM)...',
    'Painting moonlight rays...',
    'Laying mossy ground tiles...',
    'Generating level data...',
    'Calibrating pixel shaders...',
    'Wiring game systems...',
    'Tuning forest atmosphere...',
    'Almost ready...',
    'Entering the forest...',
  ];

  let progress   = 0;   // 0–100
  let targetPct  = 0;
  let animId_    = null;
  let bgFrame_   = 0;
  let onComplete = null;
  let bgCtx      = null;

  // Animated dark-forest background on the loading canvas
  function paintBg(canvas) {
    if (!canvas) return;
    const w = canvas.width  = canvas.offsetWidth  || window.innerWidth;
    const h = canvas.height = canvas.offsetHeight || window.innerHeight;
    bgFrame_++;
    const ctx2 = bgCtx || (bgCtx = canvas.getContext('2d'));

    // Sky gradient
    const g = ctx2.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0,    '#010603');
    g.addColorStop(0.45, '#040e08');
    g.addColorStop(1,    '#081410');
    ctx2.fillStyle = g; ctx2.fillRect(0, 0, w, h);

    // Moon
    const mx = w * 0.82, my = h * 0.14, mr = Math.min(w, h) * 0.072;
    const mHalo = ctx2.createRadialGradient(mx, my, mr * 0.1, mx, my, mr * 4);
    mHalo.addColorStop(0, 'rgba(180,255,190,0.20)');
    mHalo.addColorStop(0.4,'rgba(120,210,140,0.08)');
    mHalo.addColorStop(1, 'transparent');
    ctx2.fillStyle = mHalo;
    ctx2.beginPath(); ctx2.arc(mx, my, mr * 4, 0, Math.PI * 2); ctx2.fill();
    const mb = ctx2.createRadialGradient(mx - mr * 0.2, my - mr * 0.2, mr * 0.04, mx, my, mr);
    mb.addColorStop(0, '#eef8ee'); mb.addColorStop(0.55, '#d8ecd8'); mb.addColorStop(1, '#b0d0b0');
    ctx2.fillStyle = mb; ctx2.beginPath(); ctx2.arc(mx, my, mr, 0, Math.PI * 2); ctx2.fill();

    // Silhouette trees
    const groundY = h * 0.72;
    const treeData = [
      [0.05,0.60],[0.13,0.72],[0.22,0.64],[0.30,0.78],[0.40,0.68],
      [0.50,0.75],[0.59,0.62],[0.68,0.80],[0.77,0.66],[0.87,0.74],[0.95,0.61],
    ];
    treeData.forEach(([tx, sc]) => {
      const x   = w * tx;
      const tH  = h * 0.28 * sc;
      const tW  = 14 * sc;
      const col = `rgba(3,9,5,${0.70 + sc * 0.18})`;
      ctx2.fillStyle = col;
      ctx2.fillRect(x - tW / 2, groundY - tH, tW, tH + 4);
      const layers = [
        { oy: -tH * 0.05, rx: 52 * sc, ry: 40 * sc },
        { oy: -tH * 0.28, rx: 58 * sc, ry: 46 * sc },
        { oy: -tH * 0.52, rx: 52 * sc, ry: 40 * sc },
        { oy: -tH * 0.72, rx: 40 * sc, ry: 32 * sc },
        { oy: -tH * 0.88, rx: 26 * sc, ry: 22 * sc },
      ];
      layers.forEach(({ oy, rx, ry }) => {
        ctx2.beginPath(); ctx2.ellipse(x, groundY + oy, rx, ry, 0, 0, Math.PI * 2); ctx2.fill();
      });
    });

    // Ground
    const gG = ctx2.createLinearGradient(0, groundY - 4, 0, h);
    gG.addColorStop(0, 'rgba(18,60,14,0.55)');
    gG.addColorStop(0.3,'rgba(10,30,8,0.80)');
    gG.addColorStop(1,  'rgba(4,12,4,0.95)');
    ctx2.fillStyle = gG; ctx2.fillRect(0, groundY - 4, w, h - groundY + 4);
    // Grass glow
    const edgeG = ctx2.createLinearGradient(0, groundY - 8, 0, groundY + 10);
    edgeG.addColorStop(0, 'transparent');
    edgeG.addColorStop(0.5, 'rgba(40,180,60,0.22)');
    edgeG.addColorStop(1,   'transparent');
    ctx2.fillStyle = edgeG; ctx2.fillRect(0, groundY - 8, w, 18);

    // Fog wisps
    for (let i = 0; i < 5; i++) {
      const fx = ((i / 5) * w + bgFrame_ * 0.15 * (i % 2 ? 1 : -1) + w * 6) % (w + 240) - 120;
      const fy = groundY - 14 + Math.sin(bgFrame_ * 0.007 + i) * 22;
      const fr = 80 + i * 26;
      const fog = ctx2.createRadialGradient(fx, fy, 0, fx, fy, fr);
      fog.addColorStop(0, 'rgba(50,140,60,0.05)'); fog.addColorStop(1, 'transparent');
      ctx2.fillStyle = fog; ctx2.beginPath(); ctx2.arc(fx, fy, fr, 0, Math.PI * 2); ctx2.fill();
    }

    // Shimmer vignette
    const vig = ctx2.createRadialGradient(w/2, h/2, h*0.25, w/2, h/2, h);
    vig.addColorStop(0,   'transparent');
    vig.addColorStop(0.7, 'rgba(1,5,2,0.18)');
    vig.addColorStop(1,   'rgba(1,4,2,0.55)');
    ctx2.fillStyle = vig; ctx2.fillRect(0, 0, w, h);
  }

  // Progress simulation: random increments until 100
  function scheduleNextStep() {
    if (targetPct >= 100) return;
    // Random delay: faster at start, slightly slower near end for drama
    const remaining = 100 - targetPct;
    const step      = remaining > 60 ? 8 + Math.random() * 14
                    : remaining > 25 ? 5 + Math.random() * 9
                    :                  2 + Math.random() * 5;
    const delay     = remaining > 40 ? 60 + Math.random() * 110
                    : remaining > 15 ? 100 + Math.random() * 160
                    :                  200 + Math.random() * 250;

    setTimeout(() => {
      targetPct = Math.min(100, targetPct + step);
      scheduleNextStep();
    }, delay);
  }

  function getMessageForPct(pct) {
    const idx = Math.min(
      MESSAGES.length - 1,
      Math.floor((pct / 100) * MESSAGES.length)
    );
    return MESSAGES[idx];
  }

  function update() {
    const canvas = document.getElementById('loadingCanvas');
    const fill   = document.getElementById('loading-bar-fill');
    const glow   = document.getElementById('loading-bar-glow');
    const pctEl  = document.getElementById('loading-pct');
    const statEl = document.getElementById('loading-status');

    // Smooth lerp towards target
    progress += (targetPct - progress) * 0.065;
    if (targetPct >= 100 && progress >= 99.3) progress = 100;

    const pct = Math.round(progress);
    if (fill)   fill.style.width  = progress.toFixed(2) + '%';
    if (glow)   glow.style.width  = progress.toFixed(2) + '%';
    if (pctEl)  pctEl.textContent = `Loading... ${pct}%`;
    if (statEl) statEl.textContent = getMessageForPct(pct);

    if (canvas) paintBg(canvas);

    if (progress >= 100) {
      // 100% reached – brief pause then exit
      setTimeout(finish, 420);
      return;
    }
    animId_ = requestAnimationFrame(update);
  }

  function finish() {
    const el = document.getElementById('screen-loading');
    if (el) {
      el.classList.add('loading-done');
      setTimeout(() => {
        el.style.display = 'none';
        if (onComplete) onComplete();
      }, 700); // match CSS animation duration
    } else {
      if (onComplete) onComplete();
    }
  }

  return {
    start(callback) {
      onComplete = callback;
      scheduleNextStep();
      animId_ = requestAnimationFrame(update);
    }
  };
})();

// ============================================================
// §29  INIT  (loading screen gates menu)
// ============================================================
window.addEventListener('load',()=>{
  canvas=document.getElementById('gameCanvas');
  ctx=canvas.getContext('2d');
  ctx.imageSmoothingEnabled=false;
  Audio.init(); Input.init(); wireUI();
  window.addEventListener('resize',resizeCanvas);

  // Autoplay loading BGM – needs user gesture unlock on some browsers.
  // We attempt immediately; if suspended, we unlock on first interaction.
  Audio.resume();
  Audio.playBGM('loading');

  // Unlock audio on first touch/click (mobile policy)
  const unlockAudio = () => {
    Audio.resume();
    document.removeEventListener('pointerdown', unlockAudio);
    document.removeEventListener('keydown', unlockAudio);
  };
  document.addEventListener('pointerdown', unlockAudio, { once:true });
  document.addEventListener('keydown',     unlockAudio, { once:true });

  // Start loading screen; show menu + switch BGM after it completes
  LoadingScreen.start(()=>{
    Screens.show('menu');
    startMenuLoop();
    Audio.playBGM('menu');
  });
});