<<<<<<< HEAD
=======
import { useState, useEffect, useRef } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, onValue, update, remove } from "firebase/database";

// ===================== FIREBASE CONFIG =====================
const firebaseConfig = {
  apiKey: "AIzaSyDSbRk2VOasNrj4pCNl1DbmouP80xaRHn4",
  authDomain: "family-night-game-fd3a0.firebaseapp.com",
  databaseURL: "https://family-night-game-fd3a0-default-rtdb.firebaseio.com",
  projectId: "family-night-game-fd3a0",
  storageBucket: "family-night-game-fd3a0.firebasestorage.app",
  messagingSenderId: "342459010270",
  appId: "1:342459010270:web:661b9a1c352971f10cc64f"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseApp);
const gameRef = ref(db, "game");

// ===================== CONSTANTS =====================
const COLORS = ["#FF6B6B","#FFD93D","#6BCB77","#4D96FF","#FF6FCF","#FF9A3C","#00C9A7","#C77DFF","#F72585","#4CC9F0"];
const AVATARS = ["👨‍👩‍👧‍👦","🦁","🐯","🦊","🐻","🐼","🦄","🐸","🤠","👻","🎃","🦋","🦅","🐉","🌟","🎯","🚀","💎","🔥","⚡"];

const ALL_QUESTIONS = [
  // ثقافية عراقية
  { type:"trivia", cat:"🇮🇶 عراقية", q:"ما عاصمة العراق؟", options:["البصرة","بغداد","أربيل","الموصل"], answer:1 },
  { type:"trivia", cat:"🇮🇶 عراقية", q:"على أي نهر تقع بغداد؟", options:["الفرات","الزاب","دجلة","ديالى"], answer:2 },
  { type:"trivia", cat:"🇮🇶 عراقية", q:"كم محافظة في العراق؟", options:["15","16","18","20"], answer:2 },
  { type:"trivia", cat:"🇮🇶 عراقية", q:"ما لقب مدينة البصرة؟", options:["عروس الرافدين","عروس الخليج","مدينة النخيل","بوابة العراق"], answer:1 },
  { type:"trivia", cat:"🇮🇶 عراقية", q:"ما اسم أقدم حضارة في العراق؟", options:["الفارسية","السومرية","البابلية","الآشورية"], answer:1 },
  { type:"trivia", cat:"🇮🇶 عراقية", q:"في أي مدينة عراقية توجد أشهر أسواق الذهب؟", options:["البصرة","أربيل","بغداد","النجف"], answer:2 },
  { type:"trivia", cat:"🇮🇶 عراقية", q:"ما اسم النهر الذي يمر بمدينة الموصل؟", options:["دجلة","الفرات","الزاب","ديالى"], answer:0 },
  { type:"trivia", cat:"🇮🇶 عراقية", q:"كم تبلغ مساحة العراق تقريباً؟", options:["250 ألف كم²","338 ألف كم²","437 ألف كم²","500 ألف كم²"], answer:2 },
  // ثقافية عامة
  { type:"trivia", cat:"🌍 عامة", q:"ما أطول نهر في العالم؟", options:["الأمازون","المسيسيبي","النيل","دجلة"], answer:2 },
  { type:"trivia", cat:"🌍 عامة", q:"كم عدد قارات العالم؟", options:["5","6","7","8"], answer:2 },
  { type:"trivia", cat:"🌍 عامة", q:"ما أكبر قارة في العالم؟", options:["أفريقيا","أمريكا الشمالية","آسيا","أوروبا"], answer:2 },
  { type:"trivia", cat:"🌍 عامة", q:"ما عاصمة فرنسا؟", options:["برلين","مدريد","باريس","روما"], answer:2 },
  { type:"trivia", cat:"🌍 عامة", q:"كم يوماً في السنة الكبيسة؟", options:["364","365","366","367"], answer:2 },
  { type:"trivia", cat:"🌍 عامة", q:"ما أعلى جبل في العالم؟", options:["كيليمنجارو","إيفرست","ألبس","الأنديز"], answer:1 },
  { type:"trivia", cat:"🌍 عامة", q:"ما أكبر محيط في العالم؟", options:["الأطلسي","الهندي","المتجمد","الهادئ"], answer:3 },
  { type:"trivia", cat:"🌍 عامة", q:"كم عدد ألوان قوس قزح؟", options:["5","6","7","8"], answer:2 },
  { type:"trivia", cat:"🌍 عامة", q:"ما أصغر دولة في العالم؟", options:["موناكو","سان مارينو","الفاتيكان","ليختنشتاين"], answer:2 },
  { type:"trivia", cat:"🌍 عامة", q:"ما عاصمة اليابان؟", options:["أوساكا","كيوتو","طوكيو","هيروشيما"], answer:2 },
  { type:"trivia", cat:"🌍 عامة", q:"كم عدد أضلاع المثلث؟", options:["2","3","4","5"], answer:1 },
  // علمية
  { type:"trivia", cat:"🔬 علوم", q:"ما أسرع حيوان بري في العالم؟", options:["الأسد","الفهد","النمر","الغزال"], answer:1 },
  { type:"trivia", cat:"🔬 علوم", q:"ما العنصر الكيميائي للذهب؟", options:["Go","Au","Ag","Gd"], answer:1 },
  { type:"trivia", cat:"🔬 علوم", q:"كم عدد عظام الجسم البشري؟", options:["106","206","306","406"], answer:1 },
  { type:"trivia", cat:"🔬 علوم", q:"ما أكبر كوكب في المجموعة الشمسية؟", options:["زحل","المشتري","أورانوس","نبتون"], answer:1 },
  { type:"trivia", cat:"🔬 علوم", q:"ما سرعة الضوء تقريباً؟", options:["100 ألف كم/ث","200 ألف كم/ث","300 ألف كم/ث","400 ألف كم/ث"], answer:2 },
  { type:"trivia", cat:"🔬 علوم", q:"ما أكثر غاز في الهواء؟", options:["الأكسجين","ثاني أكسيد الكربون","النيتروجين","الهيليوم"], answer:2 },
  // دينية
  { type:"trivia", cat:"☪️ دينية", q:"كم عدد أركان الإسلام؟", options:["3","4","5","6"], answer:2 },
  { type:"trivia", cat:"☪️ دينية", q:"في أي مدينة وُلد النبي محمد ﷺ؟", options:["المدينة","مكة","الطائف","جدة"], answer:1 },
  { type:"trivia", cat:"☪️ دينية", q:"كم عدد سور القرآن الكريم؟", options:["100","114","120","130"], answer:1 },
  { type:"trivia", cat:"☪️ دينية", q:"ما أول سورة في القرآن؟", options:["البقرة","الفاتحة","الإخلاص","الناس"], answer:1 },
  { type:"trivia", cat:"☪️ دينية", q:"من بنى سفينة نوح؟", options:["إبراهيم","موسى","نوح","يونس"], answer:2 },
  // رياضة
  { type:"trivia", cat:"⚽ رياضة", q:"كم لاعباً في فريق كرة القدم؟", options:["9","10","11","12"], answer:2 },
  { type:"trivia", cat:"⚽ رياضة", q:"كم دورة أولمبية تُقام مرة واحدة في؟", options:["سنتين","3 سنوات","4 سنوات","5 سنوات"], answer:2 },
  { type:"trivia", cat:"⚽ رياضة", q:"في أي بلد اخترعت كرة القدم؟", options:["البرازيل","إسبانيا","إنجلترا","فرنسا"], answer:2 },
  // سرعة ردود
  { type:"fast", cat:"⚡ سرعة", q:"ما لون السماء في النهار؟", answer:"أزرق" },
  { type:"fast", cat:"⚡ سرعة", q:"كم أصبع في اليدين معاً؟", answer:"10" },
  { type:"fast", cat:"⚡ سرعة", q:"من كتب القرآن الكريم؟", answer:"الله" },
  { type:"fast", cat:"⚡ سرعة", q:"ما عكس كلمة كبير؟", answer:"صغير" },
  { type:"fast", cat:"⚡ سرعة", q:"كم يوم في الأسبوع؟", answer:"7" },
  { type:"fast", cat:"⚡ سرعة", q:"ما اسم النبي الذي ابتلعه الحوت؟", answer:"يونس" },
  { type:"fast", cat:"⚡ سرعة", q:"كم شهر في السنة؟", answer:"12" },
  { type:"fast", cat:"⚡ سرعة", q:"ما عاصمة السعودية؟", answer:"الرياض" },
  { type:"fast", cat:"⚡ سرعة", q:"ما لون العشب؟", answer:"أخضر" },
  { type:"fast", cat:"⚡ سرعة", q:"كم ضلع في المربع؟", answer:"4" },
  // تصويت
  { type:"vote", cat:"😂 تصويت", q:"من أكثر واحد ينام في الاجتماعات؟" },
  { type:"vote", cat:"😂 تصويت", q:"من أحسن طباخ بالعيلة؟" },
  { type:"vote", cat:"😂 تصويت", q:"من أكثر واحد يتأخر دايماً؟" },
  { type:"vote", cat:"😂 تصويت", q:"من الأكثر مرحاً بالعيلة؟" },
  { type:"vote", cat:"😂 تصويت", q:"من أكثر واحد يتكلم بالهاتف؟" },
  { type:"vote", cat:"😂 تصويت", q:"من أكثر واحد يأكل؟" },
  { type:"vote", cat:"😂 تصويت", q:"من الأذكى بالعيلة؟" },
  { type:"vote", cat:"😂 تصويت", q:"من الأجمل بالعيلة؟ 😄" },
  // تحديات
  { type:"challenge", cat:"🎯 تحدي", q:"قل 5 مدن عراقية في 10 ثواني!", points: 3 },
  { type:"challenge", cat:"🎯 تحدي", q:"قلد صوت حيوان تختاره العائلة!", points: 2 },
  { type:"challenge", cat:"🎯 تحدي", q:"قل اسمك بالعكس!", points: 2 },
  { type:"challenge", cat:"🎯 تحدي", q:"اعمل وجه مضحك يضحك أحد!", points: 3 },
  { type:"challenge", cat:"🎯 تحدي", q:"غنّ أول بيت من أغنية عراقية!", points: 3 },
  { type:"challenge", cat:"🎯 تحدي", q:"قل 10 أسماء بنات في 15 ثانية!", points: 3 },
  { type:"challenge", cat:"🎯 تحدي", q:"اوصف الشخص على يمينك بكلمة واحدة فقط!", points: 2 },
  // حظ
  { type:"luck", cat:"🎲 حظ", q:"🎲 عجلة الحظ دارت!", prizes:["🎁 نقطتان إضافيتان!","😅 تخسر نقطة!","🌟 ثلاث نقاط!","💀 الدور يفوتك!","🎉 نقطتان!","⚡ تبادل نقاطك مع أي لاعب!","🎯 اختر لاعب يخسر نقطة!","🍀 نقاط مضاعفة هالجولة!"] },
  { type:"luck", cat:"🎲 حظ", q:"🎲 البخت وقف معك؟", prizes:["🎁 نقطة إضافية!","🌟 أربع نقاط!","😅 تخسر نقطتين!","🎉 ثلاث نقاط!","💀 نقاطك تتنصف!","⚡ تسرق نقطة من أي لاعب!"] },
];

// ===================== MAIN APP =====================
export default function App()  {
  const [screen, setScreen] = useState("home");
  const [playerName, setPlayerName] = useState("");
  const [avatarIdx, setAvatarIdx] = useState(0);
  const [myId, setMyId] = useState(null);
  const [gameData, setGameData] = useState(null);
  const [localAnswered, setLocalAnswered] = useState(false);
  const [localBuzzed, setLocalBuzzed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef(null);

  // ===================== FIREBASE LISTENERS =====================
  useEffect(() => {
    const unsub = onValue(gameRef, snap => {
      const data = snap.val();
      setGameData(data);
    });
    return () => unsub();
  }, []);

  const gamePhase = gameData?.phase;
  const gameCurrentQ = gameData?.currentQ;
  const gameQuestionStartTime = gameData?.questionStartTime;

  useEffect(() => {
    if (!gamePhase) return;
    if (gamePhase === "playing") {
      const q = ALL_QUESTIONS[gameCurrentQ];
      if (q?.type === "trivia" || q?.type === "fast") {
        clearInterval(timerRef.current);
        const startTime = gameQuestionStartTime || Date.now();
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const remaining = Math.max(0, 20 - elapsed);
        setTimeLeft(remaining);
        timerRef.current = setInterval(() => {
          setTimeLeft(prev => {
            if (prev <= 1) { clearInterval(timerRef.current); return 0; }
            return prev - 1;
          });
        }, 1000);
      }
    }
    if (gamePhase === "result" || gamePhase === "waiting") {
      clearInterval(timerRef.current);
      setLocalAnswered(false);
      setLocalBuzzed(false);
    }
    return () => clearInterval(timerRef.current);
  }, [gamePhase, gameCurrentQ, gameQuestionStartTime]);

  // ===================== HOST FUNCTIONS =====================
  const initGame = async () => {
    await set(gameRef, {
      phase: "waiting",
      currentQ: -1,
      players: {},
      usedQs: [],
      fastWinner: null,
      answers: {},
      votes: {},
      luckyPrize: null,
      questionStartTime: null,
    });
    setScreen("host");
    setMyId("host");
  };

  const getNextQ = (usedQs) => {
    const available = ALL_QUESTIONS.map((_,i)=>i).filter(i => !usedQs.includes(i));
    if (!available.length) return null;
    return available[Math.floor(Math.random() * available.length)];
  };

  const startQuestion = async () => {
    const snap = await get(gameRef);
    const data = snap.val();
    const usedQs = data.usedQs || [];
    const next = getNextQ(usedQs);
    if (next === null) { endGame(); return; }
    const q = ALL_QUESTIONS[next];
    const lucky = q.type === "luck" ? q.prizes[Math.floor(Math.random()*q.prizes.length)] : null;
    await update(gameRef, {
      phase: "playing",
      currentQ: next,
      usedQs: [...usedQs, next],
      fastWinner: null,
      answers: {},
      votes: {},
      luckyPrize: lucky,
      questionStartTime: Date.now(),
    });
  };

  const revealResult = async () => {
    const snap = await get(gameRef);
    const data = snap.val();
    const q = ALL_QUESTIONS[data.currentQ];
    const players = data.players || {};
    const updates = { phase: "result" };

    if (q.type === "trivia") {
      const newPlayers = { ...players };
      Object.entries(data.answers || {}).forEach(([pid, ans]) => {
        if (ans === q.answer && newPlayers[pid]) {
          newPlayers[pid] = { ...newPlayers[pid], score: (newPlayers[pid].score||0) + 2 };
        }
      });
      updates.players = newPlayers;
    }
    if (q.type === "fast" && data.fastWinner) {
      const newPlayers = { ...players };
      if (newPlayers[data.fastWinner]) {
        newPlayers[data.fastWinner] = { ...newPlayers[data.fastWinner], score: (newPlayers[data.fastWinner].score||0) + 3 };
      }
      updates.players = newPlayers;
    }
    await update(gameRef, updates);
  };

  const nextQuestion = async () => {
    await update(gameRef, { phase: "waiting" });
    setTimeout(() => startQuestion(), 500);
  };

  const endGame = async () => {
    await update(gameRef, { phase: "ended" });
  };

  const resetGame = async () => {
    await remove(gameRef);
    setScreen("home");
    setMyId(null);
  };

  // ===================== PLAYER FUNCTIONS =====================
  const joinGame = async () => {
    if (!playerName.trim() || !gameData) return;
    const id = `player_${Date.now()}`;
    const player = {
      id, name: playerName.trim(),
      avatar: AVATARS[avatarIdx],
      color: COLORS[Object.keys(gameData.players||{}).length % COLORS.length],
      score: 0, joinedAt: Date.now()
    };
    await update(ref(db, `game/players/${id}`), player);
    setMyId(id);
    setScreen("player");
  };

  const submitAnswer = async (ansIdx) => {
    if (localAnswered || !myId) return;
    setLocalAnswered(true);
    await update(ref(db, `game/answers/${myId}`), { answer: ansIdx, time: Date.now() });
  };

  const buzzIn = async () => {
    if (localBuzzed || !myId || gameData?.fastWinner) return;
    setLocalBuzzed(true);
    const snap = await get(ref(db, "game/fastWinner"));
    if (!snap.val()) {
      await update(gameRef, { fastWinner: myId });
    }
  };

  const submitVote = async (targetId) => {
    if (localAnswered || !myId) return;
    setLocalAnswered(true);
    await update(ref(db, `game/votes/${myId}`), { target: targetId });
  };

  // ===================== COMPUTED =====================
  const players = gameData ? Object.values(gameData.players || {}).sort((a,b) => (b.score||0)-(a.score||0)) : [];
  const currentQ = gameData?.currentQ >= 0 ? ALL_QUESTIONS[gameData.currentQ] : null;
  const me = players.find(p => p.id === myId);
  const answers = gameData?.answers || {};
  const votes = gameData?.votes || {};
  const fastWinner = gameData?.fastWinner;
  const phase = gameData?.phase;

  // ===================== RESULT MESSAGE =====================
  const getResultMsg = () => {
    if (!currentQ) return "";
    if (currentQ.type === "trivia") {
      const correct = Object.entries(answers).filter(([,a])=>a.answer===currentQ.answer).map(([pid])=>players.find(p=>p.id===pid)?.name).filter(Boolean);
      return `✅ الإجابة: ${currentQ.options[currentQ.answer]}\n🏆 أجابوا صح (+2): ${correct.join("، ")||"لا أحد!"}`;
    }
    if (currentQ.type === "fast") {
      const w = players.find(p=>p.id===fastWinner);
      return w ? `⚡ ${w.name} كان الأسرع! (+3 نقاط)\n✅ الجواب: ${currentQ.answer}` : `✅ الجواب: ${currentQ.answer}\nما حدث أحد!`;
    }
    if (currentQ.type === "vote") {
      const counts = {};
      Object.values(votes).forEach(v => { counts[v.target] = (counts[v.target]||0)+1; });
      if (!Object.keys(counts).length) return "🗳️ ما صوّت أحد!";
      const max = Math.max(...Object.values(counts));
      const winners = Object.entries(counts).filter(([,v])=>v===max).map(([id])=>players.find(p=>p.id===id)?.name).filter(Boolean);
      const lines = Object.entries(counts).map(([id,v])=>`${players.find(p=>p.id===id)?.name||"؟"}: ${v} صوت`).join("\n");
      return `🗳️ النتائج:\n${lines}\n\n🏆 الأكثر: ${winners.join("، ")}`;
    }
    if (currentQ.type === "luck") return `🎲 ${gameData.luckyPrize}`;
    if (currentQ.type === "challenge") return `🎯 التحدي يستحق ${currentQ.points||2} نقاط!\nالمضيف يقرر من ينجح 😄`;
    return "";
  };

  // ===================== STYLES =====================
  const S = {
    page: { minHeight:"100vh", fontFamily:"'Tajawal',sans-serif", direction:"rtl", padding:20, color:"white" },
    btn: (bg, color="#1a1a2e") => ({ padding:"16px 24px", background:bg, border:"none", borderRadius:16, color, fontSize:17, fontWeight:900, cursor:"pointer", fontFamily:"'Tajawal',sans-serif", width:"100%", marginBottom:12, transition:"transform 0.1s, box-shadow 0.2s" }),
    card: (border="rgba(255,255,255,0.1)") => ({ background:"rgba(255,255,255,0.06)", border:`1px solid ${border}`, borderRadius:20, padding:20, marginBottom:16 }),
    badge: (color) => ({ background:`${color}22`, border:`1px solid ${color}55`, borderRadius:12, padding:"8px 14px", display:"inline-flex", alignItems:"center", gap:8 }),
  };

  // ===================== SCREENS =====================

  // HOME
  if (screen === "home") return (
    <div style={{ ...S.page, background:"linear-gradient(135deg,#0f0c29,#302b63,#24243e)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet"/>
      <style>{`
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
        @keyframes twinkle{0%,100%{opacity:0.2}50%{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        .hbtn:hover{transform:translateY(-2px);box-shadow:0 12px 40px rgba(0,0,0,0.4)!important}
        .hbtn:active{transform:scale(0.97)}
      `}</style>
      {[...Array(25)].map((_,i)=>(
        <div key={i} style={{ position:"absolute", width:Math.random()*3+1, height:Math.random()*3+1, background:"white", borderRadius:"50%", top:`${Math.random()*100}%`, left:`${Math.random()*100}%`, animation:`twinkle ${Math.random()*3+2}s ${Math.random()*2}s infinite` }}/>
      ))}
      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:420, animation:"slideUp 0.6s ease" }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <div style={{ fontSize:90, animation:"float 3s ease-in-out infinite" }}>🎮</div>
          <h1 style={{ fontSize:42, fontWeight:900, margin:"8px 0 4px", background:"linear-gradient(90deg,#FFD93D,#FF6B6B,#6BCB77,#4D96FF)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            ليلة العائلة
          </h1>
          <p style={{ color:"rgba(255,255,255,0.5)", fontSize:15, margin:0 }}>لعبة عائلية تفاعلية • كل واحد بموبايله 📱</p>
        </div>
        <button className="hbtn" onClick={initGame}
          style={{ ...S.btn("linear-gradient(135deg,#FFD93D,#FF9A3C)"), animation:"pulse 2s infinite", boxShadow:"0 8px 30px rgba(255,217,61,0.4)", marginBottom:16 }}>
          📺 أنا المضيف
        </button>
        <button className="hbtn" onClick={() => setScreen("join")}
          style={{ ...S.btn("linear-gradient(135deg,#4D96FF,#6BCB77)", "white"), boxShadow:"0 8px 30px rgba(77,150,255,0.3)" }}>
          📱 انضم للعبة
        </button>
        <p style={{ textAlign:"center", color:"rgba(255,255,255,0.25)", fontSize:12, marginTop:16 }}>
          {ALL_QUESTIONS.length} سؤال وتحدي • يدعم 10+ لاعبين
        </p>
      </div>
    </div>
  );

  // JOIN
  if (screen === "join") return (
    <div style={{ ...S.page, background:"linear-gradient(135deg,#1a1a2e,#302b63)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
      <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet"/>
      <style>{`.abtn:hover{background:rgba(255,255,255,0.15)!important} .abtn.sel{background:rgba(255,217,61,0.2)!important;border-color:#FFD93D!important}`}</style>
      <div style={{ width:"100%", maxWidth:400 }}>
        <h2 style={{ textAlign:"center", fontSize:28, fontWeight:900, marginBottom:28 }}>✍️ سجّل اسمك</h2>
        {!gameData && <div style={{ textAlign:"center", color:"#FF6B6B", marginBottom:16 }}>⚠️ اللعبة مو مبدوءة، انتظر المضيف</div>}
        <div style={S.card()}>
          <label style={{ color:"rgba(255,255,255,0.6)", fontSize:14, display:"block", marginBottom:8 }}>اسمك</label>
          <input value={playerName} onChange={e=>setPlayerName(e.target.value)} placeholder="مثال: أبو محمد"
            style={{ width:"100%", padding:"13px 14px", background:"rgba(255,255,255,0.08)", border:"1.5px solid rgba(255,255,255,0.15)", borderRadius:12, color:"white", fontSize:18, fontFamily:"'Tajawal',sans-serif", outline:"none", boxSizing:"border-box" }}/>
          <label style={{ color:"rgba(255,255,255,0.6)", fontSize:14, display:"block", margin:"18px 0 10px" }}>اختر أفاتار</label>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center" }}>
            {AVATARS.map((av,i)=>(
              <button key={i} className={`abtn${avatarIdx===i?" sel":""}`} onClick={()=>setAvatarIdx(i)}
                style={{ fontSize:26, background:"rgba(255,255,255,0.06)", border:`2px solid ${avatarIdx===i?"#FFD93D":"transparent"}`, borderRadius:10, padding:"6px 8px", cursor:"pointer", transition:"all 0.15s" }}>
                {av}
              </button>
            ))}
          </div>
        </div>
        <button onClick={joinGame} disabled={!playerName.trim()||!gameData||gameData?.phase==="ended"}
          style={{ ...S.btn(playerName.trim()&&gameData?"linear-gradient(135deg,#FFD93D,#FF9A3C)":"rgba(255,255,255,0.1)", playerName.trim()&&gameData?"#1a1a2e":"rgba(255,255,255,0.3)"), cursor:playerName.trim()&&gameData?"pointer":"not-allowed" }}>
          🎮 انضم اللعبة!
        </button>
        <button onClick={()=>setScreen("home")} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.4)", fontSize:15, cursor:"pointer", fontFamily:"'Tajawal',sans-serif", width:"100%", textAlign:"center" }}>
          ← رجوع
        </button>
      </div>
    </div>
  );

  // PLAYER VIEW
  if (screen === "player" && me) {
    const q = currentQ;
    const myAnswered = !!answers[myId] || localAnswered;
    const myVoted = !!votes[myId] || localAnswered;
    return (
      <div style={{ ...S.page, background:`linear-gradient(135deg,${me.color}22,#1a1a2e,#0f0c29)`, minHeight:"100vh" }}>
        <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet"/>
        <style>{`.opbtn:hover{transform:scale(1.02);filter:brightness(1.2)} .opbtn:active{transform:scale(0.97)} @keyframes pop{0%{transform:scale(0.8);opacity:0}100%{transform:scale(1);opacity:1}}`}</style>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", gap:12, background:"rgba(255,255,255,0.08)", borderRadius:16, padding:"12px 16px", marginBottom:20 }}>
          <span style={{ fontSize:38 }}>{me.avatar}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, fontSize:17 }}>{me.name}</div>
            <div style={{ color:me.color, fontWeight:700 }}>⭐ {me.score||0} نقطة</div>
          </div>
          {timeLeft > 0 && phase==="playing" && (
            <div style={{ background:timeLeft<=5?"#FF6B6B":me.color, borderRadius:"50%", width:46, height:46, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:20, transition:"background 0.3s", boxShadow:`0 0 20px ${timeLeft<=5?"#FF6B6B":me.color}88` }}>
              {timeLeft}
            </div>
          )}
        </div>

        {/* Waiting */}
        {(phase==="waiting"||!phase) && (
          <div style={{ textAlign:"center", padding:40 }}>
            <div style={{ fontSize:70, marginBottom:16 }}>⏳</div>
            <h2 style={{ fontSize:20, opacity:0.7 }}>انتظر السؤال القادم...</h2>
            <div style={{ marginTop:20, display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center" }}>
              {players.map(p=>(
                <div key={p.id} style={S.badge(p.color)}>
                  <span>{p.avatar}</span>
                  <span style={{ fontSize:13, fontWeight:600 }}>{p.name}</span>
                  <span style={{ color:p.color, fontWeight:700, fontSize:13 }}>⭐{p.score||0}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Playing */}
        {phase==="playing" && q && (
          <div style={{ animation:"pop 0.3s ease" }}>
            <div style={S.card(`${me.color}44`)}>
              <div style={{ fontSize:12, color:me.color, fontWeight:700, marginBottom:8 }}>{q.cat}</div>
              <p style={{ fontSize:18, fontWeight:700, lineHeight:1.6, margin:0 }}>{q.q}</p>
            </div>

            {q.type==="trivia" && !myAnswered && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                {q.options.map((opt,i)=>(
                  <button key={i} className="opbtn" onClick={()=>submitAnswer(i)}
                    style={{ background:`${me.color}22`, border:`2px solid ${me.color}55`, borderRadius:14, padding:"15px 10px", color:"white", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"'Tajawal',sans-serif", transition:"all 0.2s" }}>
                    {opt}
                  </button>
                ))}
              </div>
            )}
            {q.type==="trivia" && myAnswered && (
              <div style={{ textAlign:"center", fontSize:22, padding:24 }}>✅ تم إرسال إجابتك!</div>
            )}

            {q.type==="fast" && !localBuzzed && !fastWinner && (
              <button className="opbtn" onClick={buzzIn}
                style={{ ...S.btn(`linear-gradient(135deg,${me.color},${me.color}aa)`,"white"), fontSize:22, boxShadow:`0 8px 30px ${me.color}66`, marginTop:8 }}>
                🔔 أنا أعرف!
              </button>
            )}
            {q.type==="fast" && fastWinner && (
              <div style={{ textAlign:"center", fontSize:20, padding:20, color:"#FFD93D", fontWeight:700 }}>
                {fastWinner===myId ? "✋ أنت ضغطت أول! قول الجواب!" : `⚡ ${players.find(p=>p.id===fastWinner)?.name} ضغط أول!`}
              </div>
            )}
            {q.type==="fast" && localBuzzed && !fastWinner && (
              <div style={{ textAlign:"center", fontSize:18, padding:20, opacity:0.7 }}>انتظر...</div>
            )}

            {q.type==="vote" && !myVoted && (
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {players.filter(p=>p.id!==myId).map(p=>(
                  <button key={p.id} className="opbtn" onClick={()=>submitVote(p.id)}
                    style={{ display:"flex", alignItems:"center", gap:14, background:`${p.color}22`, border:`2px solid ${p.color}44`, borderRadius:14, padding:"14px 16px", color:"white", fontSize:16, cursor:"pointer", fontFamily:"'Tajawal',sans-serif", transition:"all 0.2s" }}>
                    <span style={{ fontSize:30 }}>{p.avatar}</span>
                    <span style={{ fontWeight:700 }}>{p.name}</span>
                    <span style={{ marginRight:"auto", color:p.color, fontWeight:700 }}>⭐{p.score||0}</span>
                  </button>
                ))}
              </div>
            )}
            {q.type==="vote" && myVoted && (
              <div style={{ textAlign:"center", fontSize:22, padding:24 }}>🗳️ تم تصويتك!</div>
            )}

            {(q.type==="challenge"||q.type==="luck") && (
              <div style={{ textAlign:"center", fontSize:16, padding:20, opacity:0.6 }}>
                📺 شوف الشاشة الرئيسية!
              </div>
            )}
          </div>
        )}

        {/* Result */}
        {phase==="result" && q && (
          <div style={{ ...S.card("rgba(107,203,119,0.4)"), whiteSpace:"pre-line", lineHeight:1.9, fontSize:16, animation:"pop 0.4s ease" }}>
            {getResultMsg()}
          </div>
        )}

        {phase==="ended" && (
          <div style={{ textAlign:"center", padding:40 }}>
            <div style={{ fontSize:70 }}>🏆</div>
            <h2 style={{ fontSize:24, marginTop:12 }}>انتهت اللعبة!</h2>
            <div style={{ marginTop:20 }}>
              {players.map((p,i)=>(
                <div key={p.id} style={{ ...S.card(), display:"flex", alignItems:"center", gap:14, marginBottom:10 }}>
                  <span style={{ fontSize:28 }}>{"🥇🥈🥉"[i]||`${i+1}`}</span>
                  <span style={{ fontSize:28 }}>{p.avatar}</span>
                  <span style={{ flex:1, fontWeight:700 }}>{p.name}</span>
                  <span style={{ color:p.color, fontWeight:900, fontSize:20 }}>⭐{p.score||0}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // HOST VIEW
  if (screen === "host") {
    const q = currentQ;
    const answeredCount = Object.keys(answers).length;
    const votedCount = Object.keys(votes).length;
    return (
      <div style={{ ...S.page, background:"linear-gradient(135deg,#0f0c29,#1a1a2e)" }}>
        <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet"/>
        <style>{`@keyframes slideIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}} @keyframes pop{0%{transform:scale(0.85);opacity:0}100%{transform:scale(1);opacity:1}} .hbtn2:hover{filter:brightness(1.1);transform:translateY(-1px)} .hbtn2:active{transform:scale(0.98)}`}</style>

        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
          <h1 style={{ margin:0, fontSize:26, fontWeight:900, background:"linear-gradient(90deg,#FFD93D,#FF6B6B)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            🎮 ليلة العائلة
          </h1>
          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
            <span style={{ background:"rgba(255,255,255,0.08)", borderRadius:10, padding:"6px 14px", fontSize:13 }}>
              👥 {players.length} لاعب
            </span>
            <span style={{ background:"rgba(255,255,255,0.08)", borderRadius:10, padding:"6px 14px", fontSize:13 }}>
              ❓ {(gameData?.usedQs||[]).length}/{ALL_QUESTIONS.length}
            </span>
          </div>
        </div>

        {/* Players Bar */}
        <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:20 }}>
          {players.map(p=>(
            <div key={p.id} style={{ ...S.badge(p.color), animation:"slideIn 0.3s ease" }}>
              <span style={{ fontSize:22 }}>{p.avatar}</span>
              <div>
                <div style={{ fontWeight:700, fontSize:13 }}>{p.name}</div>
                <div style={{ color:p.color, fontSize:12, fontWeight:700 }}>⭐{p.score||0}</div>
              </div>
            </div>
          ))}
          {!players.length && <span style={{ color:"rgba(255,255,255,0.3)", fontSize:14 }}>انتظر انضمام اللاعبين... 👆 اطلب منهم يفتحون اللعبة</span>}
        </div>

        {/* Timer Bar */}
        {timeLeft > 0 && phase==="playing" && (q?.type==="trivia"||q?.type==="fast") && (
          <div style={{ marginBottom:16 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6, opacity:0.7 }}>
              <span>الوقت المتبقي</span>
              <span style={{ color:timeLeft<=5?"#FF6B6B":"#FFD93D", fontWeight:700 }}>{timeLeft}ث</span>
            </div>
            <div style={{ height:8, background:"rgba(255,255,255,0.1)", borderRadius:4, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${(timeLeft/20)*100}%`, background:timeLeft<=5?"#FF6B6B":"linear-gradient(90deg,#FFD93D,#FF9A3C)", borderRadius:4, transition:"width 1s linear" }}/>
            </div>
          </div>
        )}

        {/* Question Card */}
        {phase==="playing" && q && (
          <div style={{ ...S.card("rgba(255,255,255,0.15)"), animation:"pop 0.4s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <span style={{ fontSize:13, background:"rgba(255,255,255,0.1)", padding:"4px 12px", borderRadius:20, fontWeight:600 }}>{q.cat}</span>
              {(q.type==="trivia") && <span style={{ fontSize:13, color:"#6BCB77" }}>✅ {answeredCount}/{players.length} أجابوا</span>}
              {(q.type==="vote") && <span style={{ fontSize:13, color:"#4D96FF" }}>🗳️ {votedCount}/{players.length} صوّتوا</span>}
              {(q.type==="fast") && fastWinner && <span style={{ fontSize:13, color:"#FFD93D" }}>⚡ {players.find(p=>p.id===fastWinner)?.name} ضغط!</span>}
            </div>
            <p style={{ fontSize:20, fontWeight:700, lineHeight:1.6, margin:"0 0 16px" }}>{q.q}</p>

            {q.type==="trivia" && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {q.options.map((opt,i)=>(
                  <div key={i} style={{ background:phase==="result"&&i===q.answer?"rgba(107,203,119,0.25)":"rgba(255,255,255,0.05)", border:phase==="result"&&i===q.answer?"1.5px solid #6BCB77":"1px solid rgba(255,255,255,0.1)", borderRadius:12, padding:"12px 16px", fontSize:15, fontWeight:600 }}>
                    {opt}{phase==="result"&&i===q.answer&&" ✅"}
                  </div>
                ))}
              </div>
            )}
            {q.type==="luck" && gameData?.luckyPrize && (
              <div style={{ textAlign:"center", fontSize:26, fontWeight:900, color:"#FFD93D", padding:12 }}>{gameData.luckyPrize}</div>
            )}
          </div>
        )}

        {/* Result */}
        {phase==="result" && (
          <div style={{ background:"rgba(107,203,119,0.12)", border:"1px solid rgba(107,203,119,0.35)", borderRadius:18, padding:20, marginBottom:16, whiteSpace:"pre-line", lineHeight:2, fontSize:15, animation:"pop 0.4s ease" }}>
            {getResultMsg()}
          </div>
        )}

        {/* Controls */}
        <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginTop:8 }}>
          {(phase==="waiting"||!phase) && (
            <button className="hbtn2" onClick={startQuestion} disabled={players.length<1}
              style={{ ...S.btn(players.length>=1?"linear-gradient(135deg,#FFD93D,#FF9A3C)":"rgba(255,255,255,0.1)", players.length>=1?"#1a1a2e":"rgba(255,255,255,0.3)"), flex:1, cursor:players.length>=1?"pointer":"not-allowed", marginBottom:0 }}>
              {(gameData?.usedQs||[]).length===0?"🚀 ابدأ اللعبة!":"▶️ السؤال التالي"}
            </button>
          )}
          {phase==="playing" && (
            <button className="hbtn2" onClick={revealResult}
              style={{ ...S.btn("linear-gradient(135deg,#FF6B6B,#FF9A3C)","white"), flex:1, marginBottom:0 }}>
              🏁 اكشف الإجابة
            </button>
          )}
          {phase==="result" && (
            <button className="hbtn2" onClick={nextQuestion}
              style={{ ...S.btn("linear-gradient(135deg,#4D96FF,#6BCB77)","white"), flex:1, marginBottom:0 }}>
              ➡️ السؤال التالي
            </button>
          )}
          <button className="hbtn2" onClick={endGame}
            style={{ ...S.btn("rgba(255,107,107,0.15)","#FF6B6B"), flex:"0 0 auto", width:"auto", padding:"16px 20px", marginBottom:0, border:"1px solid rgba(255,107,107,0.3)" }}>
            🏆 النتائج
          </button>
        </div>

        {/* Ended */}
        {phase==="ended" && (
          <div style={{ marginTop:20 }}>
            <h2 style={{ textAlign:"center", fontSize:28, marginBottom:20 }}>🏆 النتائج النهائية</h2>
            {players.map((p,i)=>(
              <div key={p.id} style={{ display:"flex", alignItems:"center", gap:14, ...S.card(i===0?"rgba(255,217,61,0.4)":undefined), animation:"slideIn 0.3s ease" }}>
                <span style={{ fontSize:30 }}>{"🥇🥈🥉"[i]||`${i+1}`}</span>
                <span style={{ fontSize:30 }}>{p.avatar}</span>
                <span style={{ flex:1, fontWeight:700, fontSize:17 }}>{p.name}</span>
                <span style={{ fontWeight:900, fontSize:22, color:i===0?"#FFD93D":p.color }}>⭐{p.score||0}</span>
              </div>
            ))}
            <button className="hbtn2" onClick={resetGame}
              style={{ ...S.btn("linear-gradient(135deg,#FFD93D,#FF9A3C)"), marginTop:16 }}>
              🔄 لعبة جديدة
            </button>
          </div>
        )}
      </div>
    );
  }

  // Fallback loading
  return (
    <div style={{ ...S.page, background:"#0f0c29", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet"/>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:60, marginBottom:16 }}>⏳</div>
        <p style={{ fontSize:18, opacity:0.6 }}>جاري التحميل...</p>
      </div>
    </div>
  );
}
>>>>>>> 61d2d2c2ea2f813dccd80660e04c8ced6ca3bb44
