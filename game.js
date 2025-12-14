// game.js
(function(){
  "use strict";

  // ---------- DOM ----------
  const content = document.getElementById("content");
  const screenName = document.getElementById("screenName");
  const screenSub  = document.getElementById("screenSub");
  const menu       = document.getElementById("menu");
  const resetLink  = document.getElementById("resetLink");
  const toggleSoundLink = document.getElementById("toggleSoundLink");
  const vanberto   = document.getElementById("vanberto");

  // ---------- Storage ----------
  const storeKey = "ia_app_final_ptpt";
  const state = load() ?? {
    xp: 0,
    level: 1,
    streak: 0,
    medals: {},                 // { missionKey: "gold|silver|bronze|boss" }
    best: { detector: 0, trainer: 0, phishing: 0, deepfakes: 0, bias: 0, prompts: 0, privacy: 0, boss: 0 },
    seen: { detector: 0, trainer: 0, phishing: 0, deepfakes: 0, bias: 0, prompts: 0, privacy: 0, boss: 0 }
  };

  function save(){ localStorage.setItem(storeKey, JSON.stringify(state)); }
  function load(){ try{ return JSON.parse(localStorage.getItem(storeKey)); }catch(e){ return null; } }

  // ---------- XP / Level curve ----------
  function xpForLevel(lvl){
    return Math.round(120 + (lvl-1)*35 + (lvl-1)*(lvl-1)*8);
  }
  function totalXPToReachLevel(level){
    let total = 0;
    for(let l=1;l<level;l++) total += xpForLevel(l);
    return total;
  }
  function levelProgress(){
    const currentBase = totalXPToReachLevel(state.level);
    const nextBase = totalXPToReachLevel(state.level+1);
    const within = state.xp - currentBase;
    const needed = nextBase - currentBase;
    const pct = Math.max(0, Math.min(100, Math.round((within/needed)*100)));
    return { within, needed, pct };
  }
  function addXP(amount){
    state.xp += amount;
    while(state.xp >= totalXPToReachLevel(state.level+1)){
      state.level += 1;
      toastGlobal(`⬆️ LEVEL UP! Agora estás no nível ${state.level}. +25 XP bónus.`, "ok");
      state.xp += 25;
    }
    save();
    renderStats();
  }

  // ---------- Sound (browser-safe unlock) ----------
  let soundOn = true;
  let audioReady = false;
  let audioCtx = null;

  function initAudio(){
    if(audioReady) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtx();
    audioReady = true;
    updateSoundPill();
  }

  function updateSoundPill(){
    const pill = document.getElementById("soundPill");
    pill.textContent = `Som: ${soundOn && audioReady ? "ON" : "OFF"}`;
  }

  function playTone(freq, duration=0.12, type="square"){
    if(!soundOn || !audioReady) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  function soundCorrect(){ playTone(880,0.11); setTimeout(()=>playTone(1320,0.11),130); }
  function soundWrong(){ playTone(220,0.22,"sawtooth"); }
  function soundWin(){ playTone(660,0.14); setTimeout(()=>playTone(880,0.14),160); setTimeout(()=>playTone(1320,0.22),320); }

  window.addEventListener("pointerdown", ()=> initAudio(), { once:true });

  // ---------- UI helpers ----------
  function setHeader(name, sub){
    screenName.textContent = name;
    screenSub.textContent  = sub;
  }

  function card(html){ return `<section class="card">${html}</section>`; }

  function toastGlobal(msg, kind=""){
    const div = document.createElement("div");
    div.className = "toast " + kind;
    div.innerHTML = msg;
    content.prepend(div);
    setTimeout(()=> div.remove(), 4200);
  }

  function escapeHtml(s){
    return String(s)
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }

  function clamp(n,min,max){ return Math.max(min, Math.min(max,n)); }
  function shuffle(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  }

  function setVBMood(mood){
    vanberto.classList.remove("vb-happy","vb-sad","vb-win");
    if(mood) vanberto.classList.add(mood);
  }

  // ---------- Stats render ----------
  function renderStats(){
    document.getElementById("lvl").textContent = state.level;
    document.getElementById("xp").textContent = state.xp;
    document.getElementById("streak").textContent = state.streak;
    document.getElementById("medals").textContent = Object.keys(state.medals).length;

    const p = levelProgress();
    document.getElementById("bar").style.width = p.pct + "%";
    const nextNeed = p.needed - p.within;
    document.getElementById("next").textContent = `Próximo nível: faltam ${Math.max(0,nextNeed)} XP`;

    updateSoundPill();
    updateLocks();
  }

  function updateLocks(){
    // Bloqueio suave por nível:
    // - Nível 1: detector, trainer, phishing
    // - Nível 2: deepfakes, prompts
    // - Nível 3: bias, privacy
    // - Nível 4: boss
    const locks = {
      detector: 1,
      trainer: 1,
      phishing: 1,
      deepfakes: 2,
      prompts: 2,
      bias: 3,
      privacy: 3,
      boss: 4,
      medals: 1,
      home: 1
    };

    menu.querySelectorAll("button[data-screen]").forEach(btn=>{
      const key = btn.dataset.screen;
      const req = locks[key] ?? 1;
      const locked = state.level < req;
      btn.disabled = locked;
      // Mantém texto, só desativa. O user vê o caminho no nível.
      const tag = btn.querySelector(".tag");
      if(tag){
        tag.textContent = locked ? `nível ${req}` : tag.textContent.replace(/^nível \d+$/,"");
        if(!locked && tag.textContent.trim()==="") tag.textContent = "ok";
      }
    });
  }

  // ---------- Medal system ----------
  function medalFrom(firstTryCorrect, total){
    const pct = total ? (firstTryCorrect/total) : 0;
    if(pct === 1) return "gold";
    if(pct >= 0.80) return "silver";
    return "bronze";
  }

  function medalLabel(m){
    if(m==="boss") return "👑 Mestre da IA";
    if(m==="gold") return "🥇 Ouro";
    if(m==="silver") return "🥈 Prata";
    return "🥉 Bronze";
  }

  // ---------- Core mission runner ----------
  function runMission(missionKey){
    const mission = window.MISSIONS?.missions?.[missionKey];
    if(!mission){
      navigate("home");
      return;
    }

    setVBMood(null);
    setHeader(mission.title, mission.subtitle);

    const run = mission.buildRun(shuffle);
    let i = 0;

    let score = 0;
    let mistakes = 0;
    let firstTry = true;
    let firstTryCorrectCount = 0;

    function renderQ(){
      setVBMood(null);

      const item = run[i];
      const progressPct = Math.round(((i)/run.length)*100);

      content.innerHTML = [
        card(`
          <div class="q">${escapeHtml(missionKey.toUpperCase())} • PERGUNTA ${i+1}/${run.length}</div>
          <div class="row" style="justify-content:space-between;align-items:center">
            <div class="badge">Pontos: <b class="mono">${score}</b></div>
            <div class="badge">À 1.ª: <b class="mono">${firstTryCorrectCount}/${run.length}</b></div>
            <div class="badge">Erros: <b class="mono">${mistakes}</b></div>
          </div>
          <div class="hr"></div>
          <div class="progress"><i style="width:${progressPct}%"></i></div>
        `),
        card(`
          <div class="big">${escapeHtml(item.q)}</div>
          <p class="hint">${escapeHtml(item.hint ?? "Responde com calma. O bónus está na 1.ª tentativa.")}</p>
          <div class="choice">
            ${item.choices.map((c,idx)=> `<button data-idx="${idx}">${escapeHtml(c)}</button>`).join("")}
          </div>
          <div id="fb"></div>
        `)
      ].join("");

      content.querySelectorAll("button[data-idx]").forEach(b=>{
        b.addEventListener("click", ()=>{
          initAudio();

          const pick = +b.dataset.idx;
          const ok = pick === item.correct;
          const fb = document.getElementById("fb");

          if(ok){
            // Pontos: só à primeira dá 100, caso contrário 50
            const pts = firstTry ? 100 : 50;
            score += pts;

            // XP: bónus ligeiro à primeira
            addXP(firstTry ? 18 : 10);

            if(firstTry) firstTryCorrectCount += 1;
            state.streak += 1;

            setVBMood("vb-happy");
            soundCorrect();

            // bloquear botões até avançar
            content.querySelectorAll("button[data-idx]").forEach(x=> x.disabled = true);

            fb.innerHTML = `
              <div class="toast ok">✅ Certo (+${pts} pts)${firstTry ? " — bónus de 1.ª tentativa!" : ""}</div>
              <div class="toast">${escapeHtml(item.why)}</div>
              <div class="hr"></div>
              <div class="row" style="justify-content:flex-end">
                <button class="btn" id="nextBtn" style="max-width:240px;text-align:center">
                  ${i<run.length-1 ? "Seguinte →" : "Terminar missão →"}
                </button>
              </div>
            `;

            save();
            renderStats();

            document.getElementById("nextBtn").addEventListener("click", ()=>{
              i++;
              firstTry = true;
              if(i < run.length) renderQ();
              else finish();
            });
          } else {
            mistakes += 1;
            state.streak = 0;
            firstTry = false;

            setVBMood("vb-sad");
            soundWrong();

            fb.innerHTML = `
              <div class="toast bad">❌ Não. Tenta outra vez (sem penalização, mas já não conta como 1.ª tentativa).</div>
              <div class="toast warn">Pista: ${escapeHtml(item.pista ?? "Lê com atenção e pensa no objetivo.")}</div>
            `;

            save();
            renderStats();
          }
        });
      });
    }

    function finish(){
      setVBMood("vb-win");
      soundWin();

      // medalha normal
      let medal = medalFrom(firstTryCorrectCount, run.length);

      // Boss dá medalha especial se fizer Ouro
      if(missionKey === "boss"){
        if(medal === "gold"){
          medal = "boss"; // medalha especial
          toastGlobal("👑 MEDALHA ESPECIAL DESBLOQUEADA: Mestre da IA", "ok");
        } else {
          toastGlobal("👑 Boss feito. Para desbloquear Mestre da IA, tenta Ouro.", "warn");
        }
      }

      state.medals[missionKey] = medal;

      // melhores resultados
      state.best[missionKey] = Math.max(state.best[missionKey] ?? 0, score);
      state.seen[missionKey] = (state.seen[missionKey] ?? 0) + 1;

      save();
      renderStats();

      content.innerHTML = [
        card(`
          <div class="q">RESULTADO</div>
          <div class="big">Missão concluída: <span class="mono">${escapeHtml(mission.title)}</span></div>
          <div class="hr"></div>
          <div class="row">
            <div class="badge">Pontuação: <b class="mono">${score}</b></div>
            <div class="badge">À 1.ª: <b class="mono">${firstTryCorrectCount}/${run.length}</b></div>
            <div class="badge">Medalha: <b class="mono">${medalLabel(medal)}</b></div>
          </div>
          <div class="hr"></div>
          <div class="toast">
            Medalha depende de acertos à primeira. Errar ensina, mas não dá bónus.
          </div>
          <div class="hr"></div>
          <div class="row" style="justify-content:flex-end">
            <button class="btn" data-go="home" style="max-width:220px;text-align:center">Voltar ao mapa</button>
            <button class="btn" data-retry="1" style="max-width:240px;text-align:center">Repetir missão</button>
            <button class="btn" data-go="medals" style="max-width:240px;text-align:center">Ver medalhas</button>
          </div>
        `)
      ].join("");

      content.querySelector("[data-go='home']").addEventListener("click", ()=> navigate("home"));
      content.querySelector("[data-go='medals']").addEventListener("click", ()=> navigate("medals"));
      content.querySelector("[data-retry='1']").addEventListener("click", ()=> runMission(missionKey));
    }

    renderQ();
  }

  // ---------- Screens ----------
  const screens = {
    home(){
      setVBMood(null);
      setHeader("Mapa do Mundo", "Escolhe uma missão. Bónus e medalha dependem de acertos à primeira.");

      const order = [
        ["detector","Detector de IA"],
        ["trainer","Treina o Modelo"],
        ["phishing","Phishing Lab"],
        ["deepfakes","Deepfakes e Desinformação"],
        ["bias","Viés nos Dados"],
        ["prompts","IA Generativa e Prompts"],
        ["privacy","Privacidade Avançada"],
        ["boss","Boss Final"]
      ];

      const medalRow = (key,label) => {
        const m = state.medals[key];
        return `<div class="badge">${escapeHtml(label)}: <b class="mono">${m ? medalLabel(m) : "—"}</b></div>`;
      };

      content.innerHTML = [
        card(`
          <div class="q">COMO FUNCIONA</div>
          <div class="big">Aprender tecnologia e IA como um detetive.</div>
          <p class="hint">
            Cada missão tem várias perguntas. Acertar à primeira dá 100 pontos e mais XP. Se precisares de outra tentativa vale 50 pontos.
          </p>
          <div class="hr"></div>
          <div class="row">
            ${order.map(([k,l])=> medalRow(k,l)).join("")}
          </div>
        `),
        card(`
          <div class="q">PROGRESSO</div>
          <div class="grid2">
            <div class="stat">
              <div class="k">Nível</div>
              <div class="v">${state.level}</div>
            </div>
            <div class="stat">
              <div class="k">XP</div>
              <div class="v">${state.xp}</div>
            </div>
            <div class="stat">
              <div class="k">Streak atual</div>
              <div class="v">${state.streak}</div>
            </div>
            <div class="stat">
              <div class="k">Medalhas</div>
              <div class="v">${Object.keys(state.medals).length}</div>
            </div>
          </div>
          <div class="hr"></div>
          <div class="toast warn">
            Dica: o Boss Final desbloqueia no nível 4. A medalha especial só aparece com Ouro no Boss.
          </div>
        `),
        card(`
          <div class="q">MELHORES RESULTADOS</div>
          <div class="grid2">
            ${order.map(([k,l])=>`
              <div class="stat">
                <div class="k">${escapeHtml(l)}</div>
                <div class="v">${state.best[k] ?? 0} pts</div>
              </div>
            `).join("")}
          </div>
        `)
      ].join("");
    },

    medals(){
      setVBMood(null);
      setHeader("Medalhas", "Ganhas medalhas por missão com base nos acertos à primeira.");

      const entries = [
        ["detector","Detector de IA"],
        ["trainer","Treina o Modelo"],
        ["phishing","Phishing Lab"],
        ["deepfakes","Deepfakes e Desinformação"],
        ["bias","Viés nos Dados"],
        ["prompts","IA Generativa e Prompts"],
        ["privacy","Privacidade Avançada"],
        ["boss","Boss Final"]
      ];

      content.innerHTML = [
        card(`
          <div class="q">COLECÇÃO</div>
          <div class="big">As tuas medalhas</div>
          <p class="hint">
            🥇 Ouro = tudo certo à primeira. 🥈 Prata = muito bom. 🥉 Bronze = concluíste, mas com tentativas.
            👑 Mestre da IA = Ouro no Boss Final.
          </p>
          <div class="hr"></div>
          <div class="row">
            ${entries.map(([k,label])=>{
              const m = state.medals[k];
              return `<div class="badge">${escapeHtml(label)}: <b class="mono">${m ? medalLabel(m) : "—"}</b></div>`;
            }).join("")}
          </div>
          <div class="hr"></div>
          <div class="row" style="justify-content:flex-end">
            <button class="btn" id="backHome" style="max-width:220px;text-align:center">Voltar ao mapa</button>
          </div>
        `)
      ].join("");

      document.getElementById("backHome").addEventListener("click", ()=> navigate("home"));
    }
  };

  // ---------- Navigation ----------
  function navigate(screen){
    // screens especiais
    if(screen === "home") return screens.home();
    if(screen === "medals") return screens.medals();

    // missões
    if(window.MISSIONS?.missions?.[screen]){
      return runMission(screen);
    }

    // fallback
    return screens.home();
  }

  // ---------- Events ----------
  menu.addEventListener("click", (e)=>{
    const btn = e.target.closest("button[data-screen]");
    if(!btn) return;
    if(btn.disabled) {
      toastGlobal("🔒 Missão bloqueada. Sobe de nível para desbloquear.", "warn");
      return;
    }
    navigate(btn.dataset.screen);
  });

  resetLink.addEventListener("click", ()=>{
    localStorage.removeItem(storeKey);
    location.reload();
  });

  toggleSoundLink.addEventListener("click", ()=>{
    soundOn = !soundOn;
    if(soundOn) initAudio();
    updateSoundPill();
    toastGlobal(soundOn ? "🔊 Som ligado" : "🔇 Som desligado", soundOn ? "ok" : "warn");
  });

  // ---------- Start ----------
  renderStats();
  navigate("home");
})();
