import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ✏️ EDIT THESE FOR HER ✏️
const HER_NAME = "My Love";
const FROM = "Your favorite person";
const QUESTION = "Will you be mine forever?";
const YES_TEXT = "I love you so much! Thank you for being my person. ♡";
const LETTER = [
  "You caught my heart a long time ago, and I never want it back.",
  "Thank you for every laugh, every hug, and every ordinary day that you make feel special.",
  "I love you more than any claw machine could ever hold. ♡",
];

const Heart = ({ size = 40, color = "#e11d48", className = "", style }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} style={style} fill={color}>
    <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.3 5c2 0 3.5 1.1 4.2 2.5h3C14.2 6.1 15.7 5 17.7 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z" />
  </svg>
);

function Floating() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const t = setInterval(() => {
      setItems((a) => [
        ...a.slice(-18),
        { id: Math.random(), l: Math.random() * 95, s: 16 + Math.random() * 26, d: 5 + Math.random() * 4 },
      ]);
    }, 500);
    return () => clearInterval(t);
  }, []);
  return items.map((i) => (
    <Heart key={i.id} size={i.s} color="#fb7185" className="fl" style={{ left: i.l + "%", animationDuration: i.d + "s" }} />
  ));
}

function Burst() {
  const items = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        dx: (Math.random() - 0.5) * window.innerWidth * 1.3,
        dy: -(Math.random() * 0.9 + 0.1) * window.innerHeight * 0.9,
        r: (Math.random() - 0.5) * 720 + "deg",
        s: 18 + Math.random() * 34,
        d: Math.random() * 3,
        e: ["💖", "💕", "💗", "❤️", "💘", "🌹", "✨"][i % 7],
      })),
    []
  );
  return items.map((i) => (
    <span
      key={i.id}
      className="bu"
      style={{ "--dx": i.dx + "px", "--dy": i.dy + "px", "--r": i.r, fontSize: i.s, animationDelay: i.d + "s" }}
    >
      {i.e}
    </span>
  ));
}

export default function App() {
  const [x, setX] = useState(50);
  const [target, setTarget] = useState(25);
  const [phase, setPhase] = useState("idle"); // idle | drop | rise | won
  const [hit, setHit] = useState(false);
  const [msg, setMsg] = useState("Align the claw with the heart and press the button!");
  const [tries, setTries] = useState(0);
  const [step, setStep] = useState("mail"); // mail | letter | question | yes
  const [opened, setOpened] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const hold = useRef(null);

  const move = useCallback((d) => setX((v) => Math.max(8, Math.min(92, v + d))), []);
  const startHold = (d) => {
    move(d);
    clearInterval(hold.current);
    hold.current = setInterval(() => move(d), 80);
  };
  const stopHold = () => clearInterval(hold.current);

  const openMail = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(() => setStep("letter"), 1700);
  };
  const dodge = () => {
    setNoPos({ x: (Math.random() - 0.5) * 220, y: (Math.random() - 0.5) * 160 });
    setNoCount((c) => c + 1);
  };

  function seize() {
    if (phase !== "idle") return;
    const didHit = Math.abs(x - target) < 7;
    setHit(didHit);
    setPhase("drop");
    setStep("mail");
    setOpened(false);
    setNoCount(0);
    setNoPos({ x: 0, y: 0 });
    setTimeout(() => {
      setPhase("rise");
      setTimeout(() => {
        if (didHit) {
          setPhase("won");
        } else {
          setTries((t) => t + 1);
          setMsg(["Try again please :3", "So close! Once more ♡", "The heart is shy... try again :3"][tries % 3]);
          setTarget(15 + Math.random() * 70);
          setPhase("idle");
        }
      }, 1000);
    }, 1000);
  }

  useEffect(() => {
    const k = (e) => {
      if (phase !== "idle") return;
      if (e.key === "ArrowLeft") move(-4);
      if (e.key === "ArrowRight") move(4);
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        seize();
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const carrying = (phase === "rise" && hit) || phase === "won";
  const ropeH = phase === "drop" ? 190 : 40;
  const heartLeft = carrying ? x : target;

  const overlay = "fixed inset-0 bg-rose-900/50 flex items-center justify-center p-5 z-50";

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-6 relative">
      <Floating />
      <h1 className="pf text-4xl font-bold text-rose-900 mt-2">Heart Chaser</h1>
      <p className="ds text-xl text-rose-500 mt-1 mb-4 text-center">{msg}</p>

      <div className="w-full max-w-sm bg-pink-300 rounded-[2rem] p-4 shadow-2xl border-4 border-pink-200 relative">
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-pink-400 rounded-t-full w-24 h-8 flex items-start justify-center pt-1">
          <Heart size={18} color="#fff" />
        </div>

        <div className="relative bg-pink-50 rounded-2xl border-4 border-white overflow-hidden" style={{ height: 330 }}>
          <div className="absolute left-3 right-3 top-4 h-3 bg-gray-300 rounded-full" />
          <div className="absolute top-2 transition-[left] duration-100" style={{ left: x + "%", transform: "translateX(-50%)" }}>
            <div className="w-12 h-6 bg-rose-500 rounded-md mx-auto border-b-4 border-rose-700" />
            <div className="rope w-1.5 bg-slate-700 mx-auto" style={{ height: ropeH }} />
            <div className="w-10 h-6 mx-auto border-4 border-slate-700 border-t-0 rounded-b-full -mt-0.5" />
          </div>
          {[8, 30, 55, 72, 88].map((l, i) => (
            <Heart key={i} size={34 + (i % 3) * 8} color="#fecdd3" className="absolute"
              style={{ left: l + "%", bottom: 6 + (i % 2) * 10, transform: "translateX(-50%)" }} />
          ))}
          <Heart size={46} className={`absolute carry drop-shadow-lg ${phase === "idle" ? "animate-pulse" : ""}`}
            style={{ left: heartLeft + "%", top: carrying ? 70 : 262, transform: "translateX(-50%)" }} />
        </div>

        <div className="flex items-center justify-between mt-4 gap-3">
          <div className="flex items-center gap-2 bg-pink-200 rounded-xl p-3">
            <button aria-label="left"
              className="w-11 h-11 bg-white rounded-lg text-rose-500 text-xl shadow active:scale-95 select-none touch-none"
              onPointerDown={() => phase === "idle" && startHold(-3)} onPointerUp={stopHold} onPointerLeave={stopHold}>←</button>
            <div className="w-9 h-9 rounded-full bg-rose-500 border-4 border-gray-400" />
            <button aria-label="right"
              className="w-11 h-11 bg-white rounded-lg text-rose-500 text-xl shadow active:scale-95 select-none touch-none"
              onPointerDown={() => phase === "idle" && startHold(3)} onPointerUp={stopHold} onPointerLeave={stopHold}>→</button>
          </div>
          <button onClick={seize} disabled={phase !== "idle"}
            className="pf flex-1 h-16 rounded-full bg-gradient-to-b from-pink-500 to-rose-600 text-white font-bold text-sm tracking-wide shadow-lg active:scale-95 disabled:opacity-60">
            SEIZE MY HEART
          </button>
        </div>
      </div>

      <p className="ds text-lg text-rose-800 bg-white/80 rounded-xl px-5 py-3 mt-5 shadow max-w-sm text-center">
        “Align the claw with the heart and press the button!”
      </p>

      {/* 1. Envelope */}
      {phase === "won" && step === "mail" && (
        <div className={overlay + " flex-col"} onClick={openMail}>
          <div className={opened ? "" : "wiggle"}>
            <div className="relative w-72 h-48 pop" style={{ perspective: 800 }}>
              <div className="absolute inset-0 bg-rose-300 rounded-lg shadow-2xl" style={{ zIndex: 1 }} />
              <div className={"flap absolute top-0 left-0 w-full h-28 bg-rose-500 " + (opened ? "flap-open" : "")} style={{ zIndex: 6 }} />
              <div className="env-letter absolute left-4 right-4 top-3 h-36 bg-white rounded shadow-lg flex flex-col items-center justify-center gap-1"
                style={{ zIndex: 3, transform: opened ? "translateY(-115px) scale(1.05)" : "none" }}>
                <Heart size={30} color="#fda4af" />
                <span className="ds text-xl text-rose-400">For you</span>
              </div>
              <div className="absolute inset-0 bg-rose-400 rounded-lg"
                style={{ zIndex: 4, clipPath: "polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)" }} />
              {!opened && <Heart size={36} color="#fff" className="absolute left-1/2 top-16 -translate-x-1/2 drop-shadow" style={{ zIndex: 7 }} />}
              {opened && ["💖", "✨", "💕", "💗", "✨", "💖", "💕", "✨", "💗", "💖"].map((e, i) => (
                <span key={i} className="sp text-2xl"
                  style={{ "--dx": Math.cos(i * 0.628) * 150 + "px", "--dy": Math.sin(i * 0.628) * 130 - 40 + "px", animationDelay: 0.5 + i * 0.05 + "s", opacity: 0 }}>{e}</span>
              ))}
            </div>
          </div>
          <p className="ds text-3xl text-white mt-10">{opened ? "Opening..." : "A letter for you ♡ tap to open"}</p>
        </div>
      )}

      {/* 2. Letter */}
      {phase === "won" && step === "letter" && (
        <div className={overlay}>
          <div className="pop bg-pink-50 rounded-3xl p-7 max-w-md shadow-2xl text-center border-4 border-white">
            <Heart size={56} className="mx-auto mb-2" />
            <h2 className="pf text-3xl text-rose-900 mb-3">You caught it, {HER_NAME}!</h2>
            {LETTER.map((p, i) => (
              <p key={i} className="ds text-2xl text-rose-700 leading-snug mb-2">{p}</p>
            ))}
            <p className="pf text-rose-900 mt-4">— {FROM}</p>
            <button onClick={() => setStep("question")}
              className="mt-5 px-6 py-2 rounded-full bg-rose-500 text-white font-semibold shadow">Next ♡</button>
          </div>
        </div>
      )}

      {/* 3. Question */}
      {phase === "won" && step === "question" && (
        <div className={overlay}>
          <div className="pop bg-pink-50 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center border-4 border-white">
            <Heart size={56} className="mx-auto mb-3 animate-pulse" />
            <h2 className="pf text-3xl text-rose-900 mb-6">{QUESTION}</h2>
            <div className="flex items-center justify-center gap-5 h-24">
              <button onClick={() => setStep("yes")}
                className="pf px-8 py-3 rounded-full bg-gradient-to-b from-pink-500 to-rose-600 text-white font-bold shadow-lg"
                style={{ transform: "scale(" + Math.min(1 + noCount * 0.15, 2) + ")" }}>Yes ♡</button>
              <button onMouseEnter={dodge} onTouchStart={dodge} onClick={dodge}
                className="px-6 py-3 rounded-full bg-gray-200 text-gray-600 font-semibold transition-transform duration-200"
                style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}>No</button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Yes! love explosion */}
      {phase === "won" && step === "yes" && (
        <div className="fixed inset-0 bg-rose-900/40 flex items-center justify-center p-5 z-50">
          <Burst />
          <div className="pop bg-pink-50/95 rounded-3xl p-8 max-w-md shadow-2xl text-center border-4 border-white relative" style={{ zIndex: 80 }}>
            <div className="text-6xl mb-2">💖</div>
            <h2 className="pf text-3xl text-rose-900 mb-3">Yay! I love you, {HER_NAME}!</h2>
            <p className="ds text-2xl text-rose-700 mb-4">{YES_TEXT}</p>
            <button onClick={() => { setPhase("idle"); setTarget(15 + Math.random() * 70); setMsg("Play again, my love ♡"); }}
              className="px-6 py-2 rounded-full bg-rose-500 text-white font-semibold shadow">Play again</button>
          </div>
        </div>
      )}
    </div>
  );
}
