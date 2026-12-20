import { useEffect, useRef, useState } from "react";
import { CHECKOUT_CONFIG, type QuizClipKey } from "@/config/checkout";
import { BrandLockup } from "@/funnel/BrandLockup";
import {
  ACHIEVEMENTS,
  LOADING_STAGES,
  QUESTIONS,
  QUIZ_COPY,
  UNLOCK_AFTER,
  tagFor,
  type AchievementKey,
} from "@/funnel/copy";
import { formatEUR, parseMoneyInput, personalize } from "@/funnel/format";
import { saveOfferHandoff } from "@/funnel/handoff";
import { FunnelPixels } from "@/funnel/Pixels";
import { appendTrackingToPath, captureTrackingFromUrl } from "@/funnel/tracking";
import "@/funnel/funnel.css";

const BLESS_BONUS = 7777;
const MIND_MS = 10000;
const SACRED_AFTER = 3;
const MUS_VOL = 0.1;
const MUS_DUCK = 0.03;
const LOAD_MS = 12000;
const SPEECH_VOL = 1;

const NEXT_CLIP: Partial<Record<QuizClipKey, QuizClipKey>> = {
  entrance: "affirm",
  affirm: "q0",
  q0: "q1",
  q1: "sky",
  sky: "lost",
  lost: "yes",
  yes: "q6",
  q6: "q9",
  q9: "q15",
  q15: "loading",
};

type Screen = "entrance" | "affirmation" | "question" | "mind" | "loading";
type Overlay =
  | { kind: "unlock"; key: AchievementKey }
  | { kind: "money" }
  | { kind: "bless"; answer: "yes" | "no"; before: number; after: number }
  | null;

function clipSrc(key: QuizClipKey): string {
  return CHECKOUT_CONFIG.quizClips[key].trim();
}

export function QuizApp() {
  const loopRef = useRef<HTMLVideoElement>(null);
  const speechARef = useRef<HTMLVideoElement>(null);
  const speechBRef = useRef<HTMLVideoElement>(null);
  const mus1Ref = useRef<HTMLAudioElement>(null);
  const mus2Ref = useRef<HTMLAudioElement>(null);
  const mus3Ref = useRef<HTMLAudioElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const moneyRef = useRef<HTMLInputElement>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainsRef = useRef<GainNode[]>([]);
  const trackIndexRef = useRef(0);
  const soundOnRef = useRef(false);
  const mutedRef = useRef(false);
  const speechSlotRef = useRef(0);
  const stopSpeechRef = useRef<(() => void) | null>(null);
  const speechElRef = useRef<HTMLVideoElement | null>(null);
  const loadDurationRef = useRef(LOAD_MS);
  const fullHeightRef = useRef(0);
  const answersRef = useRef<Array<string | number>>([]);
  const sacredAnswerRef = useRef<"yes" | "no" | null>(null);
  const userNameRef = useRef("");
  const balanceRef = useRef(0);
  const unlockedRef = useRef<AchievementKey[]>([]);
  const speakingRef = useRef(false);

  const [started, setStarted] = useState(false);
  const [intro, setIntro] = useState(true);
  const [screen, setScreen] = useState<Screen>("entrance");
  const [waiting, setWaiting] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [userName, setUserName] = useState("");
  const [current, setCurrent] = useState(0);
  const [balance, setBalance] = useState(0);
  const [hudBalance, setHudBalance] = useState(0);
  const [bump, setBump] = useState(false);
  const [unlocked, setUnlocked] = useState<AchievementKey[]>([]);
  const [sacredDone, setSacredDone] = useState(false);
  const [inSacred, setInSacred] = useState(false);
  const [sacredPhase, setSacredPhase] = useState<"idle" | "sky" | "ask">("idle");
  const [moneyValue, setMoneyValue] = useState("");
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [mindPct, setMindPct] = useState(0);
  const [loadPct, setLoadPct] = useState(0);
  const [loadStatus, setLoadStatus] = useState(LOADING_STAGES[0]?.[1] ?? "");
  const [blessShown, setBlessShown] = useState(0);

  const tracks = () => [mus1Ref.current, mus2Ref.current, mus3Ref.current];

  const currentMusicGain = () => gainsRef.current[trackIndexRef.current];

  const applyMusicLevel = (level: number) => {
    const gain = currentMusicGain();
    if (gain) {
      gain.gain.cancelScheduledValues(0);
      gain.gain.value = mutedRef.current ? 0 : level;
    }
    const mus = tracks()[trackIndexRef.current];
    if (mus) mus.volume = mutedRef.current ? 0 : level;
  };

  const duckMusic = (on: boolean) => {
    speakingRef.current = on;
    applyMusicLevel(on ? MUS_DUCK : MUS_VOL);
  };

  useEffect(() => {
    captureTrackingFromUrl();
    document.documentElement.classList.add("quiz-open");
    document.body.classList.add("quiz-open");

    const primeEntrance = () => {
      const src = clipSrc("entrance");
      const el = speechARef.current;
      if (!src || !el) return;
      el.src = src;
      try {
        el.load();
      } catch {
        /* ignore */
      }
    };
    primeEntrance();

    const fixHeight = () => {
      const vv = window.visualViewport;
      const root = document.documentElement;
      const height = vv ? vv.height : window.innerHeight;
      if (height > fullHeightRef.current) fullHeightRef.current = height;
      root.style.setProperty("--vvh", `${height}px`);
      const app = document.getElementById("funnel-quiz");
      if (app && vv) app.style.top = `${vv.offsetTop}px`;
      root.classList.toggle("kb-open", fullHeightRef.current - height > 140);
    };

    fixHeight();
    window.visualViewport?.addEventListener("resize", fixHeight);
    window.visualViewport?.addEventListener("scroll", fixHeight);
    const onOrient = () => {
      window.setTimeout(() => {
        fullHeightRef.current = 0;
        fixHeight();
      }, 250);
    };
    window.addEventListener("orientationchange", onOrient);

    const keepAlive = window.setInterval(() => {
      const loop = loopRef.current;
      const mus = tracks()[trackIndexRef.current];
      if (soundOnRef.current && loop?.paused) void loop.play().catch(() => undefined);
      if (soundOnRef.current && mus?.paused) void mus.play().catch(() => undefined);
      if (soundOnRef.current && audioCtxRef.current?.state === "suspended") {
        void audioCtxRef.current.resume();
      }
    }, 3000);

    return () => {
      document.documentElement.classList.remove("quiz-open", "kb-open");
      document.body.classList.remove("quiz-open");
      window.visualViewport?.removeEventListener("resize", fixHeight);
      window.visualViewport?.removeEventListener("scroll", fixHeight);
      window.removeEventListener("orientationchange", onOrient);
      window.clearInterval(keepAlive);
    };
  }, []);

  const musStart = () => {
    soundOnRef.current = true;
    const list = tracks().filter((el): el is HTMLAudioElement => Boolean(el));
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC && !audioCtxRef.current) {
        const ctx = new AC();
        audioCtxRef.current = ctx;
        gainsRef.current = list.map((el, index) => {
          const gain = ctx.createGain();
          gain.gain.value = index === 0 ? MUS_VOL : 0;
          ctx.createMediaElementSource(el).connect(gain);
          gain.connect(ctx.destination);
          return gain;
        });
      }
      if (audioCtxRef.current?.state === "suspended") void audioCtxRef.current.resume();
    } catch {
      /* Web Audio may be unavailable */
    }

    const first = list[0];
    if (first) {
      first.volume = MUS_VOL;
      void first.play().catch(() => undefined);
    }
    if (gainsRef.current.length) {
      list.slice(1).forEach((el, index) => {
        void el
          .play()
          .then(() => {
            if (trackIndexRef.current !== index + 1) {
              el.pause();
              el.currentTime = 0;
            }
          })
          .catch(() => undefined);
      });
    }
  };

  const musGo = (index: number) => {
    if (index <= trackIndexRef.current) return;
    const list = tracks();
    const from = list[trackIndexRef.current];
    const to = list[index];
    if (!from || !to) return;
    const gainFrom = gainsRef.current[trackIndexRef.current];
    const gainTo = gainsRef.current[index];
    const isMuted = from.muted;
    to.currentTime = 0;
    to.muted = isMuted;
    const ctx = audioCtxRef.current;
    const targetVol = speakingRef.current ? MUS_DUCK : MUS_VOL;
    if (ctx && gainFrom && gainTo) {
      const now = ctx.currentTime;
      gainFrom.gain.cancelScheduledValues(now);
      gainFrom.gain.setValueAtTime(gainFrom.gain.value, now);
      gainFrom.gain.linearRampToValueAtTime(0, now + 1.5);
      gainTo.gain.cancelScheduledValues(now);
      gainTo.gain.setValueAtTime(0, now);
      gainTo.gain.linearRampToValueAtTime(isMuted ? 0 : targetVol, now + 1.5);
      window.setTimeout(() => from.pause(), 1700);
    } else {
      from.pause();
      to.volume = targetVol;
    }
    trackIndexRef.current = index;
    void to.play().catch(() => undefined);
  };

  const primeClip = (el: HTMLVideoElement | null, key: QuizClipKey | undefined) => {
    if (!el || !key) return;
    const src = clipSrc(key);
    if (!src) return;
    if (el.src && el.src.includes(src)) return;
    el.src = src;
    try {
      el.load();
    } catch {
      /* ignore */
    }
  };

  const playClip = (key: QuizClipKey, done?: () => void) => {
    const src = clipSrc(key);
    if (!src) {
      setWaiting(false);
      setSpeaking(false);
      duckMusic(false);
      done?.();
      return;
    }

    stopSpeechRef.current?.();
    setWaiting(true);
    setSpeaking(true);
    duckMusic(true);

    const slot = speechSlotRef.current;
    const el = slot === 0 ? speechARef.current : speechBRef.current;
    const other = slot === 0 ? speechBRef.current : speechARef.current;
    speechSlotRef.current = slot === 0 ? 1 : 0;
    if (!el) {
      setWaiting(false);
      setSpeaking(false);
      duckMusic(false);
      done?.();
      return;
    }

    speechElRef.current = el;
    let over = false;
    let timer = 0;
    const finish = () => {
      if (over) return;
      over = true;
      window.clearTimeout(timer);
      el.classList.remove("show");
      el.onended = null;
      el.onerror = null;
      el.onplaying = null;
      el.onloadedmetadata = null;
      setWaiting(false);
      setSpeaking(false);
      duckMusic(false);
      done?.();
    };
    stopSpeechRef.current = () => {
      over = true;
      window.clearTimeout(timer);
      el.onended = null;
      el.onerror = null;
      el.onplaying = null;
      el.onloadedmetadata = null;
      try {
        el.pause();
      } catch {
        /* ignore */
      }
      el.classList.remove("show");
    };

    if (!el.src || !el.src.includes(src)) {
      el.src = src;
    }
    el.muted = mutedRef.current;
    el.volume = SPEECH_VOL;
    el.currentTime = 0;
    el.onended = finish;
    el.onerror = finish;
    el.onplaying = () => {
      if (!over) el.classList.add("show");
    };
    el.onloadedmetadata = () => {
      window.clearTimeout(timer);
      const duration = el.duration;
      if (key === "loading" && duration && Number.isFinite(duration)) {
        loadDurationRef.current = duration * 1000;
      }
      timer = window.setTimeout(finish, ((duration || 36) + 4) * 1000);
    };
    timer = window.setTimeout(finish, 40000);
    void el.play().catch(finish);
    primeClip(other, NEXT_CLIP[key]);
  };

  const showQuestion = (index: number) => {
    setInSacred(false);
    setSacredPhase("idle");
    setScreen("question");
    setCurrent(index);
    setMoneyValue("");
    if (panelRef.current) panelRef.current.scrollTop = 0;
    const clipKey = (`q${index}` in CHECKOUT_CONFIG.quizClips ? `q${index}` : "") as
      QuizClipKey | "";
    if (clipKey) playClip(clipKey);
    else {
      setWaiting(false);
      setSpeaking(false);
      duckMusic(false);
    }
  };

  const startSacred = () => {
    setSacredDone(true);
    setInSacred(true);
    setSacredPhase("sky");
    setScreen("question");
    playClip("sky", () => {
      setSacredPhase("ask");
      playClip("lost");
    });
  };

  const advance = (fromIndex: number, alreadySacred: boolean) => {
    if (fromIndex === SACRED_AFTER && !alreadySacred) {
      startSacred();
      return;
    }
    const next = fromIndex + 1;
    if (next >= QUESTIONS.length) startLoading();
    else showQuestion(next);
  };

  const afterAnswer = (index: number, alreadySacred: boolean) => {
    const key = UNLOCK_AFTER[index];
    if (key) setOverlay({ kind: "unlock", key });
    else advance(index, alreadySacred);
  };

  const startMind = () => {
    setScreen("mind");
    setMindPct(0);
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const pct = Math.min(100, ((performance.now() - startedAt) / MIND_MS) * 100);
      setMindPct(pct);
      if (pct >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setScreen("question");
          openBlessing("yes");
        }, 400);
      }
    }, 100);
  };

  const openBlessing = (answer: "yes" | "no") => {
    const before = balanceRef.current;
    const after = before + BLESS_BONUS;
    balanceRef.current = after;
    setBalance(after);
    setBlessShown(before);
    setOverlay({ kind: "bless", answer, before, after });
    animateCount(before, after, (value) => {
      setBlessShown(value);
      setHudBalance(value);
    });
    setBump(true);
    window.setTimeout(() => setBump(false), 950);
  };

  const animateCount = (from: number, to: number, onValue: (value: number) => void) => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onValue(to);
      return;
    }
    const startedAt = performance.now();
    const duration = 1200;
    const step = (now: number) => {
      const k = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - (1 - k) ** 3;
      onValue(from + (to - from) * eased);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const startLoading = () => {
    setScreen("loading");
    setLoadPct(0);
    setLoadStatus(LOADING_STAGES[0]?.[1] ?? "");
    loadDurationRef.current = LOAD_MS;
    playClip("loading");
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const speech = speechElRef.current;
      const durationMs =
        speech?.duration && Number.isFinite(speech.duration)
          ? speech.duration * 1000
          : loadDurationRef.current;
      const pct = Math.min(100, ((performance.now() - startedAt) / durationMs) * 100);
      setLoadPct(pct);
      for (let i = LOADING_STAGES.length - 1; i >= 0; i -= 1) {
        const stage = LOADING_STAGES[i];
        if (stage && pct >= stage[0]) {
          setLoadStatus(stage[1]);
          break;
        }
      }
      if (pct >= 100) {
        window.clearInterval(timer);
        setLoadStatus(QUIZ_COPY.loadingReady);
        window.setTimeout(() => {
          saveOfferHandoff({
            fromQuiz: true,
            completed: true,
            name: userNameRef.current,
            balance: balanceRef.current,
            unlocked: unlockedRef.current,
          });
          loopRef.current?.pause();
          tracks().forEach((track) => track?.pause());
          window.location.href = appendTrackingToPath("/oferta");
        }, 1200);
      }
    }, 160);
  };

  const beginGate = () => {
    setStarted(true);
    void loopRef.current?.play().catch(() => undefined);
    musStart();
    playClip("entrance", () => setIntro(false));
  };

  const submitName = () => {
    const value = nameInput.trim();
    if (!value) {
      nameRef.current?.focus();
      return;
    }
    userNameRef.current = value;
    setUserName(value);
    setScreen("affirmation");
    playClip("affirm");
  };

  const submitMoney = () => {
    if (!moneyValue.trim()) {
      moneyRef.current?.focus();
      return;
    }
    const value = parseMoneyInput(moneyValue);
    answersRef.current[current] = value;
    const nextBalance = value * 101;
    balanceRef.current = nextBalance;
    setBalance(nextBalance);
    setHudBalance(nextBalance);
    afterAnswer(current, sacredDone);
  };

  const chooseOption = (option: string) => {
    answersRef.current[current] = option;
    afterAnswer(current, sacredDone);
  };

  const answerSacred = (answer: "yes" | "no") => {
    sacredAnswerRef.current = answer;
    musGo(1);
    if (answer === "yes") {
      playClip("yes", () => startMind());
    } else {
      setWaiting(false);
      setSpeaking(false);
      duckMusic(false);
      openBlessing("no");
    }
  };

  const closeUnlock = () => {
    if (!overlay || overlay.kind !== "unlock") return;
    const key = overlay.key;
    setUnlocked((prev) => {
      const next = prev.includes(key) ? prev : [...prev, key];
      unlockedRef.current = next;
      return next;
    });
    if (key === "abundance") {
      setOverlay({ kind: "money" });
      return;
    }
    setOverlay(null);
    advance(current, sacredDone);
  };

  const closeMoney = () => {
    setOverlay(null);
    advance(current, sacredDone);
  };

  const closeBlessing = () => {
    setUnlocked((prev) => {
      const next: AchievementKey[] = prev.includes("blessing") ? prev : [...prev, "blessing"];
      unlockedRef.current = next;
      return next;
    });
    musGo(2);
    setOverlay(null);
    advance(SACRED_AFTER, true);
  };

  const toggleSound = () => {
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setMuted(nextMuted);
    soundOnRef.current = !nextMuted;
    tracks().forEach((track) => {
      if (track) track.muted = nextMuted;
    });
    if (speechARef.current) speechARef.current.muted = nextMuted;
    if (speechBRef.current) speechBRef.current.muted = nextMuted;
    applyMusicLevel(speakingRef.current ? MUS_DUCK : MUS_VOL);
  };

  const question = QUESTIONS[current];
  const energyPct = Math.round(((current + 1) / QUESTIONS.length) * 100);
  const progressPct = screen === "loading" ? 100 : (current / QUESTIONS.length) * 100;
  const hudOn =
    started && screen !== "entrance" && screen !== "affirmation" && screen !== "loading";
  const displayName = userName || QUIZ_COPY.fallbackName;
  const sacredAsking = inSacred && sacredPhase === "ask";

  return (
    <>
      <FunnelPixels />
      <div
        id="funnel-quiz"
        className={`funnel-quiz${intro ? " intro" : ""}${waiting ? " waiting" : ""}${
          screen === "loading" ? " no-speak" : ""
        }`}
      >
        <div className="stage">
          <video
            ref={loopRef}
            className="loop-vid"
            src="/funnel/media/loop.mp4"
            poster="/funnel/media/loop.jpg"
            muted
            loop
            playsInline
            preload="auto"
          />
          <video ref={speechARef} className="speech-vid" playsInline preload="auto" />
          <video ref={speechBRef} className="speech-vid" playsInline preload="auto" />
          <audio ref={mus1Ref} src="/funnel/media/bgm1.mp3" loop preload="auto" playsInline />
          <audio ref={mus2Ref} src="/funnel/media/bgm2.mp3" loop preload="auto" playsInline />
          <audio ref={mus3Ref} src="/funnel/media/bgm3.mp3" loop preload="auto" playsInline />
        </div>
        <div className="scrim-top" />
        <div className="scrim-bottom" />
        <div className="progress-wrap">
          <div
            className="progress-bar"
            style={{ width: `${hudOn || screen === "loading" ? progressPct : 0}%` }}
          />
        </div>
        {started ? (
          <button
            className="soundbtn"
            type="button"
            aria-label={QUIZ_COPY.soundLabel}
            onClick={toggleSound}
          >
            {muted ? QUIZ_COPY.soundOff : QUIZ_COPY.soundOn}
          </button>
        ) : null}

        <div className={`hud${hudOn ? " on" : ""}`} hidden={!started}>
          <div className="hello">{QUIZ_COPY.hello(displayName)}</div>
          <div className="bal-label">{QUIZ_COPY.balanceLabel}</div>
          <div className={`bal-value${bump ? " bump" : ""}`}>{formatEUR(hudBalance)}</div>
          <div className="energy-row">
            <span>{QUIZ_COPY.energyLabel}</span>
            <span>{inSacred ? Math.round((4 / QUESTIONS.length) * 100) : energyPct}%</span>
          </div>
          <div className="energy-track">
            <div
              className="energy-fill"
              style={{
                width: `${inSacred ? Math.round((4 / QUESTIONS.length) * 100) : energyPct}%`,
              }}
            />
          </div>
          <div className="strip">
            {unlocked.map((key) => (
              <div className="thumb" key={key}>
                <img src={ACHIEVEMENTS[key].img} alt="" />
              </div>
            ))}
          </div>
        </div>

        {speaking ? (
          <div className="speaking">
            {QUIZ_COPY.speaking}
            <i />
            <i />
            <i />
          </div>
        ) : null}

        <div className="panel" ref={panelRef} hidden={!started}>
          <div className={`screen${screen === "entrance" ? " active" : ""}`}>
            <div className="revealable">
              <div className="lead">
                {QUIZ_COPY.entranceLead}
                <br />
                <span className="big">{QUIZ_COPY.entranceLeadBig}</span>
              </div>
              <input
                ref={nameRef}
                type="text"
                className="name-input"
                placeholder={QUIZ_COPY.namePlaceholder}
                autoComplete="off"
                value={nameInput}
                onChange={(event) => setNameInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    submitName();
                  }
                }}
              />
              <button className="cta" type="button" onClick={submitName}>
                {QUIZ_COPY.begin}
              </button>
            </div>
          </div>

          <div className={`screen${screen === "affirmation" ? " active" : ""}`}>
            <div className="revealable">
              <div className="vow">
                <div className="note">{QUIZ_COPY.vowNoteTop}</div>
                <div className="phrase">{QUIZ_COPY.vowPhrase}</div>
                <div className="note">{QUIZ_COPY.vowNoteBottom}</div>
              </div>
              <button
                className="cta"
                type="button"
                onClick={() => {
                  setCurrent(0);
                  showQuestion(0);
                }}
              >
                {QUIZ_COPY.continueJourney}
              </button>
            </div>
          </div>

          <div className={`screen${screen === "question" ? " active" : ""}`}>
            <div className="tag">{inSacred ? QUIZ_COPY.sacredTag : tagFor(current)}</div>
            <div className="question">
              {inSacred
                ? sacredAsking
                  ? personalize(QUIZ_COPY.sacredQuestion, displayName)
                  : ""
                : personalize(question?.text ?? "", displayName)}
            </div>
            <div className="revealable">
              {inSacred ? (
                sacredAsking ? (
                  <div className="options">
                    <button className="opt" type="button" onClick={() => answerSacred("yes")}>
                      {QUIZ_COPY.sacredYes}
                    </button>
                    <button className="opt" type="button" onClick={() => answerSacred("no")}>
                      {QUIZ_COPY.sacredNo}
                    </button>
                  </div>
                ) : null
              ) : question?.type === "number" ? (
                <>
                  <input
                    ref={moneyRef}
                    type="text"
                    inputMode="decimal"
                    className="money-input"
                    placeholder={question.placeholder}
                    value={moneyValue}
                    onChange={(event) => setMoneyValue(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        submitMoney();
                      }
                    }}
                  />
                  <button className="cta" type="button" onClick={submitMoney}>
                    {QUIZ_COPY.continue}
                  </button>
                </>
              ) : (
                <div className="options">
                  {question?.type === "choice"
                    ? question.options.map((option) => (
                        <button
                          className="opt"
                          type="button"
                          key={option}
                          onClick={() => chooseOption(option)}
                        >
                          {option}
                        </button>
                      ))
                    : null}
                </div>
              )}
            </div>
          </div>

          <div className={`screen${screen === "loading" ? " active" : ""}`}>
            <div className="lt">{personalize(QUIZ_COPY.loadingTitle, displayName)}</div>
            <div className="load-status">{loadStatus}</div>
            <div className="load-track">
              <div className="load-fill" style={{ width: `${loadPct}%` }} />
            </div>
            <div className="load-pct">{Math.floor(loadPct)}%</div>
          </div>

          <div className={`screen${screen === "mind" ? " active" : ""}`}>
            <div className="lt">{personalize(QUIZ_COPY.mindTitle, displayName)}</div>
            <div className="load-track">
              <div className="load-fill" style={{ width: `${mindPct}%` }} />
            </div>
            <div className="load-pct">{Math.floor(mindPct)}%</div>
          </div>
        </div>

        {!started ? (
          <div className="gate">
            <BrandLockup />
            <div className="gate-t">
              {QUIZ_COPY.gateTitleLine1}
              <br />
              {QUIZ_COPY.gateTitleLine2}
            </div>
            <button className="gate-btn" type="button" onClick={beginGate}>
              {QUIZ_COPY.gateButton}
            </button>
            <div className="gate-s">{QUIZ_COPY.gateSound}</div>
          </div>
        ) : null}

        <div className={`overlay${overlay ? " active" : ""}`}>
          {overlay?.kind === "unlock" ? (
            <div className="modalcard">
              <div className="modaltop">{QUIZ_COPY.unlocked}</div>
              <div className="achimg">
                <img src={ACHIEVEMENTS[overlay.key].img} alt="" />
              </div>
              <div className="achname">{ACHIEVEMENTS[overlay.key].name}</div>
              {overlay.key === "mult" ? (
                <>
                  <div className="achsub">{QUIZ_COPY.multSub(displayName)}</div>
                  <div className="balbox">
                    {QUIZ_COPY.newBalance} {formatEUR(balance)}
                  </div>
                </>
              ) : (
                <div className="achsub">{ACHIEVEMENTS[overlay.key].sub}</div>
              )}
              <button className="cta" type="button" onClick={closeUnlock}>
                {ACHIEVEMENTS[overlay.key].btn}
              </button>
            </div>
          ) : null}

          {overlay?.kind === "money" ? (
            <div className="modalcard">
              <div className="modaltop">{QUIZ_COPY.moneyTop}</div>
              <div className="achname" style={{ fontSize: 24 }}>
                {displayName}
              </div>
              <div className="achsub">{QUIZ_COPY.moneyText}</div>
              <button className="cta" type="button" onClick={closeMoney}>
                {QUIZ_COPY.continueJourney}
              </button>
            </div>
          ) : null}

          {overlay?.kind === "bless" ? (
            <div className="modalcard bless">
              <div className="modaltop">{QUIZ_COPY.blessingTop}</div>
              <div className="achimg">
                <img src="/funnel/media/blessing.jpg" alt="" />
              </div>
              <div className="achsub">
                {overlay.answer === "yes" ? QUIZ_COPY.blessingYes : QUIZ_COPY.blessingNo}
              </div>
              <div className="bonus">+{formatEUR(BLESS_BONUS, 0)}</div>
              <div className="balbox">
                {QUIZ_COPY.newBalance} {formatEUR(blessShown)}
              </div>
              <button className="cta" type="button" onClick={closeBlessing}>
                {QUIZ_COPY.receiveBlessing}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
