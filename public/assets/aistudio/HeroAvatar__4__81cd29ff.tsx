import { useCallback, useEffect, useRef, useState } from "react";
import poseRest from "../assets/avatar/pose-rest.webp";
import poseWave from "../assets/avatar/pose-wave.webp";
import poseExplain from "../assets/avatar/pose-explain.webp";
import poseWelcome from "../assets/avatar/pose-welcome.webp";
import poseChest from "../assets/avatar/pose-chest.webp";
import posePoint from "../assets/avatar/pose-point.webp";
import mouthHalf from "../assets/avatar/mouth-half.webp";
import mouthOpen from "../assets/avatar/mouth-open.webp";
import introMp3 from "../assets/avatar/intro.mp3";

/**
 * HeroAvatar — interactive hero character (full body, real renders).
 * - Eyes follow the cursor anywhere on the page (separate iris layers clipped to the eye opening)
 * - Figure turns slightly toward the cursor, floats gently, blinks randomly
 * - "Meet me": plays /assets/intro.mp3. The mouth follows the voice, and the arms/hands change gesture
 *   (wave, explain, point, hand on chest, welcome) in time with what she is saying. Live captions.
 * - If the mp3 is missing it falls back to the browser's voice. Audio never starts by itself.
 *
 * Needs these 9 files in src/assets/avatar/: pose-rest, pose-wave, pose-explain, pose-welcome, pose-chest,
 * pose-point, mouth-half, mouth-open (.webp) and intro.mp3. They are imported, so the build bundles them.
 */

const POSE_NAMES = ["rest", "wave", "explain", "welcome", "chest", "point"] as const;
type PoseName = (typeof POSE_NAMES)[number];
const POSE_SRC: Record<PoseName, string> = {
  rest: poseRest,
  wave: poseWave,
  explain: poseExplain,
  welcome: poseWelcome,
  chest: poseChest,
  point: posePoint,
};
const MOUTH_HALF_SRC = mouthHalf;
const MOUTH_OPEN_SRC = mouthOpen;
const MP3_SRC = introMp3;
const IMG_W = 790;
const IMG_H = 695;
const DESK_Y = 636; // where the torso meets the desk, in image px
const MOUTH = { l: 44.304, t: 32.374, w: 12.152 }; // % of stage

const SCRIPT = [
  "Hi, I'm Qurat Ul Ain. I'm a full stack developer.",
  "Whatever the product is, I can take it from an idea to a working app. Frontend, backend, database, and deployment.",
  "I work with the MERN and PERN stacks, and with Next.js when a site needs to be fast and rank well on Google.",
  "I've also worked with generative and agentic AI, so I can build smart assistants and automated workflows right into a product.",
  "And because I understand SEO, what I build isn't only working. It's built to be found.",
  "If you're hiring, or you have a project in mind, I'd love to hear about it. Let's talk.",
];
// Timing of the recorded voice (seconds). Sentence i starts at SENT[i][0].
const SENT: [number, number][] = [[0.25, 3.358], [3.808, 9.993], [10.443, 16.671], [17.121, 24.475], [24.925, 29.993], [30.443, 35.203]];
// Gesture schedule on the audio clock: [from second, pose]
const POSE_TL: [number, PoseName][] = [[0, "wave"], [3.66, "explain"], [10.29, "chest"], [17.0, "explain"], [24.78, "point"], [30.29, "welcome"], [35.75, "rest"]];
// Voice loudness 0-9 at 25 frames/second, drives the mouth.
const ENV_FPS = 25;
const ENV = "000000013688656998424788765555576433321002589999776311379975447753125668876423332110000000000001499999667763136765653123565434542369974697567544336887766434788765323467776566424775443211100002699985589984126763357764236766755665444466542247754321210000000000000137899778974235446777788888753235777644554321123321026999757996333247876653125764223322699865457875579853334554235655543221113788788752368877777546643332100000000000001478899876898667742112441136788887666531013786467667765432356655432211001258856888547996787544456887654444323454433213896468989999888755774212566554321012468986688645652135554321001100000000000001499964687545678887654335666643465434566643322100377436787558886434677853688877657742233222100279854369974357786347876544432100000000000002675467435788876544424899976767622477645642367776643333321003797568999852247634788655544332222101499998544468875421110000000000000";
// Used only when the mp3 is missing (browser voice): one gesture per sentence.
const TTS_POSE: PoseName[] = ["wave", "explain", "chest", "explain", "point", "welcome"];

const IRIS_W = 4.304; // % of avatar width
const EYES = [
  { key: "L", cx: 44.652, cy: 25.123, clip: "polygon(41.33% 25.10%,41.44% 24.56%,41.77% 24.02%,42.25% 23.61%,42.79% 23.30%,43.40% 23.11%,44.08% 23.02%,44.76% 22.96%,45.58% 22.99%,46.05% 23.21%,46.46% 23.72%,46.80% 24.49%,47.00% 25.42%,47.04% 26.27%,46.87% 26.81%,46.53% 27.12%,45.85% 27.27%,45.03% 27.29%,44.21% 27.22%,43.26% 27.16%,42.45% 26.96%,41.90% 26.60%,41.56% 26.03%,41.36% 25.49%)", box: { l: 41.334, t: 22.96, w: 5.71, h: 4.328 }, rest: -3.0, src: "data:image/webp;base64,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" },
  { key: "R", cx: 55.801, cy: 25.072, clip: "polygon(53.67% 25.73%,53.84% 25.12%,54.12% 24.58%,54.48% 24.04%,54.96% 23.57%,55.50% 23.26%,56.18% 23.08%,56.86% 23.00%,57.54% 22.97%,58.22% 23.16%,58.77% 23.58%,59.11% 24.12%,59.31% 24.74%,59.38% 25.43%,59.24% 26.05%,58.90% 26.59%,58.42% 26.98%,57.81% 27.21%,57.13% 27.33%,56.45% 27.36%,55.77% 27.33%,55.09% 27.20%,54.41% 26.97%,53.87% 26.74%,53.57% 26.51%)", box: { l: 53.57, t: 22.972, w: 5.807, h: 4.388 }, rest: 4.3, src: "data:image/webp;base64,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" },
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const FEMALE_HINTS = ["female", "samantha", "aria", "jenny", "zira", "google uk english female", "karen", "moira", "tessa", "serena"];
function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
  if (!voices.length) return null;
  for (const hint of FEMALE_HINTS) {
    const v = voices.find((x) => x.name.toLowerCase().includes(hint));
    if (v) return v;
  }
  return voices[0];
}

type Phase = "idle" | "playing" | "done";

const poseAt = (t: number): PoseName => {
  let p: PoseName = "rest";
  for (const [from, name] of POSE_TL) if (t >= from) p = name;
  return p;
};
const sentenceAt = (t: number) => {
  let idx = 0;
  for (let i = 0; i < SENT.length; i++) if (t >= SENT[i][0] - 0.05) idx = i;
  return idx;
};
const levelAt = (t: number) => {
  const i = Math.floor(t * ENV_FPS);
  if (i < 0 || i >= ENV.length) return 0;
  return (ENV.charCodeAt(i) - 48) / 9;
};

export default function HeroAvatar({
  onWork,
  onContact,
}: {
  onWork?: () => void;
  onContact?: () => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const figRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const irisRefs = useRef<(HTMLImageElement | null)[]>([]);
  const lidRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodRef = useRef(0); // set to 1 on each sentence start, decays
  const pulseRef = useRef(0);
  const speakingRef = useRef(false);
  const lineRef = useRef(0);
  const poseRefs = useRef<(HTMLImageElement | null)[]>([]);
  const mouthHalfRef = useRef<HTMLImageElement>(null);
  const mouthOpenRef = useRef<HTMLImageElement>(null);
  const modeRef = useRef<"mp3" | "tts">("tts");

  const [phase, setPhase] = useState<Phase>("idle");
  const [line, setLine] = useState(0);
  const [muted, setMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [hasMp3, setHasMp3] = useState(false);

  const mutedRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const runId = useRef(0);

  // --- capability detection (never autoplay; hide button if nothing can play)
  useEffect(() => {
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
    const ready = () => {
      if (!audioRef.current) {
        const a = new Audio(MP3_SRC);
        a.preload = "auto";
        audioRef.current = a;
      }
      setHasMp3(true);
    };
    if (MP3_SRC.startsWith("data:")) ready();
    else
      fetch(MP3_SRC, { method: "HEAD" })
        .then((r) => (r.ok && (r.headers.get("content-type") || "").startsWith("audio") ? ready() : setHasMp3(false)))
        .catch(() => setHasMp3(false));
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const warm = () => window.speechSynthesis.getVoices();
      warm();
      window.speechSynthesis.addEventListener?.("voiceschanged", warm);
      return () => window.speechSynthesis.removeEventListener?.("voiceschanged", warm);
    }
  }, []);

  // --- motion loop: eyes + head follow the cursor, idle float, blink
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let tx = 0, ty = 0; // target (-1..1)
    let hx = 0, hy = 0; // head (slow)
    let ex = 0, ey = 0; // eyes (fast)
    let lastMove = -1e9;
    let raf = 0;
    let nextBlink = performance.now() + 2500;
    let blinkStart = -1;
    let lastT = 0;
    let order = [0];          // pose layers currently visible, bottom -> top
    let topIdx = 0;
    let topOp = 1;
    let cut = 0;              // 1 right after a gesture change, fades out (tiny zoom hides the cut)
    let mouthOpen = 0;
    let lastLine = -1;

    const look = (x: number, y: number) => {
      const box = boxRef.current;
      if (!box) return;
      const r = box.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.3; // roughly eye height
      tx = clamp((x - cx) / (window.innerWidth * 0.5), -1, 1);
      ty = clamp((y - cy) / (window.innerHeight * 0.5), -1, 1);
      lastMove = performance.now();
    };
    // mouse/pen: follow continuously. touch: glance toward wherever the visitor taps.
    const onMove = (e: PointerEvent) => look(e.clientX, e.clientY);
    const onDown = (e: PointerEvent) => look(e.clientX, e.clientY);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const idle = t - lastMove > 2500;
      const gx = idle ? 0 : tx;
      const gy = idle ? 0 : ty;
      hx += (gx - hx) * 0.07;
      hy += (gy - hy) * 0.07;
      ex += (gx - ex) * 0.2;
      ey += (gy - ey) * 0.2;
      nodRef.current *= 0.94;
      pulseRef.current *= 0.97;
      const float = Math.sin(t / 1000 / 6 * Math.PI * 2) * 4;
      const box = boxRef.current;
      const fig = figRef.current;
      if (!box || !fig) return;
      const s = box.clientWidth / IMG_W;
      const nod = Math.sin(nodRef.current * Math.PI) * 5 * s;
      const talk = speakingRef.current;
      const sway = talk ? Math.sin(t / 650) * 1.1 + Math.sin(t / 1100) * 0.6 : 0; // degrees
      const lean = talk ? 1 + Math.sin(nodRef.current * Math.PI) * 0.012 : 1;
      fig.style.transform = `perspective(900px) rotateY(${(hx * 6).toFixed(2)}deg) rotateX(${(-hy * 4).toFixed(2)}deg) rotateZ(${sway.toFixed(2)}deg) scale(${(lean * (1 + cut * 0.014)).toFixed(4)}) translate3d(${(hx * 10).toFixed(1)}px, ${(hy * 6 + float + nod).toFixed(1)}px, 0)`;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${(-hx * 22).toFixed(1)}px, ${(-hy * 14).toFixed(1)}px, 0) scale(${(1 + pulseRef.current * 0.08).toFixed(3)})`;
        glowRef.current.style.opacity = String(0.85 + pulseRef.current * 0.15);
      }
      EYES.forEach((eye, i) => {
        const el = irisRefs.current[i];
        if (!el) return;
        const dx = ex * 7.3 * s;
        const dy = ey * 2.75 * s;
        el.style.transform = `translate(-50%, -50%) translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      });
      // ---- what should she be doing right now? (audio clock drives gesture + mouth)
      const dt = lastT ? Math.min(64, t - lastT) : 16;
      lastT = t;
      let want: PoseName = "rest";
      let level = 0;
      const au = audioRef.current;
      if (talk && modeRef.current === "mp3" && au) {
        const ct = au.currentTime;
        want = poseAt(ct);
        level = au.paused ? 0 : levelAt(ct);
        const li = sentenceAt(ct);
        if (li !== lastLine) {
          lastLine = li;
          setLine(li);
          nodRef.current = 1;
          pulseRef.current = 1;
        }
      } else if (talk) {
        want = TTS_POSE[Math.min(lineRef.current, TTS_POSE.length - 1)];
        level = 0.55 + 0.45 * Math.sin(t / 95) * Math.sin(t / 230); // no audio data: plausible talking motion
        level = Math.max(0, level);
      } else {
        lastLine = -1;
      }
      // pose crossfade: the new pose fades in on top of the old one (old stays opaque underneath)
      const wantIdx = POSE_NAMES.indexOf(want);
      if (wantIdx !== topIdx) {
        order = order.filter((x) => x !== wantIdx);
        order.push(wantIdx);
        topIdx = wantIdx;
        topOp = 0;
        cut = 1;
        if (blinkStart < 0) blinkStart = t; // a blink covers the change, like a video cut
      }
      // very short hand-over (about 0.11 s): long fades show both gestures at once (ghosting)
      topOp = Math.min(1, topOp + dt / 110);
      cut *= Math.exp(-dt / 1000 * 9);
      if (topOp >= 1) order = [topIdx];
      const eased = topOp;
      POSE_NAMES.forEach((_, i) => {
        const el = poseRefs.current[i];
        if (!el) return;
        const pos = order.indexOf(i);
        el.style.opacity = pos < 0 ? "0" : i === topIdx ? eased.toFixed(3) : "1";
        el.style.zIndex = String(1 + Math.max(pos, 0));
      });
      // mouth follows the voice loudness
      const target = talk ? Math.min(1, level * 1.15) : 0;
      mouthOpen += (target - mouthOpen) * (1 - Math.exp(-dt / 1000 * 22));
      if (mouthHalfRef.current) mouthHalfRef.current.style.opacity = clamp(mouthOpen * 2.2, 0, 1).toFixed(3);
      if (mouthOpenRef.current) mouthOpenRef.current.style.opacity = clamp((mouthOpen - 0.5) * 2.2, 0, 1).toFixed(3);
      // blink
      if (blinkStart < 0 && t > nextBlink) blinkStart = t;
      if (blinkStart >= 0) {
        const p = (t - blinkStart) / 150;
        const k = p >= 1 ? 0 : p < 0.5 ? p * 2 : (1 - p) * 2; // 0..1..0
        lidRefs.current.forEach((l) => l && (l.style.transform = `scaleY(${k.toFixed(3)})`));
        if (p >= 1) {
          blinkStart = -1;
          nextBlink = t + 2800 + Math.random() * 2600;
        }
      }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  const stopAll = useCallback(() => {
    runId.current++;
    try { window.speechSynthesis?.cancel(); } catch {}
    if (audioRef.current) {
      audioRef.current.pause();
      try { audioRef.current.currentTime = 0; } catch {}
    }
  }, []);
  useEffect(() => stopAll, [stopAll]);

  useEffect(() => { speakingRef.current = phase === "playing"; }, [phase]);
  useEffect(() => { lineRef.current = line; }, [line]);

  const sentenceStart = (i: number) => {
    setLine(i);
    nodRef.current = 1;
    pulseRef.current = 1;
  };

  const play = useCallback(() => {
    stopAll();
    const id = ++runId.current;
    setPhase("playing");
    sentenceStart(0);

    if (hasMp3 && audioRef.current) {
      modeRef.current = "mp3";
      const a = audioRef.current;
      a.muted = mutedRef.current;
      a.onended = () => id === runId.current && setPhase("done");
      a.onerror = () => id === runId.current && setPhase("idle");
      try { a.currentTime = 0; } catch {}
      a.play().catch(() => setPhase("idle"));
      return;
    }
    modeRef.current = "tts";

    const synth = window.speechSynthesis;
    const speakFrom = (i: number) => {
      if (id !== runId.current) return;
      if (i >= SCRIPT.length) { setPhase("done"); return; }
      sentenceStart(i);
      const u = new SpeechSynthesisUtterance(SCRIPT[i]);
      const v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = "en-US"; }
      u.rate = 0.95;
      u.pitch = 1.05;
      u.volume = mutedRef.current ? 0 : 1;
      u.onend = () => speakFrom(i + 1);
      u.onerror = (ev) => { if ((ev as SpeechSynthesisErrorEvent).error !== "canceled" && (ev as SpeechSynthesisErrorEvent).error !== "interrupted") setPhase("idle"); };
      synth.speak(u);
    };
    synth.cancel();
    speakFrom(0);
  }, [hasMp3, stopAll]);

  const stop = () => { stopAll(); setPhase("idle"); };
  const toggleMute = () => {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
    if (audioRef.current) audioRef.current.muted = mutedRef.current;
  };
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  const canPlay = canSpeak || hasMp3;

  // A button anywhere on the page (e.g. the top nav) can start the intro with:
  //   window.dispatchEvent(new Event("hero-avatar:play"))
  const playRef = useRef<() => void>(() => {});
  playRef.current = canPlay ? play : () => {};
  useEffect(() => {
    const h = () => {
      boxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      playRef.current();
    };
    window.addEventListener("hero-avatar:play", h);
    return () => window.removeEventListener("hero-avatar:play", h);
  }, []);

  return (
    <div className="ha-root">
      <style>{CSS}</style>
      <div className="ha-stage" ref={boxRef} style={{ aspectRatio: `${IMG_W} / ${IMG_H}` }}>
        <div className="ha-glow" ref={glowRef} aria-hidden="true" />
        <div className="ha-fig" ref={figRef}>
          <div className="ha-mask">
            <svg className="ha-desk" viewBox={`0 0 ${IMG_W} ${IMG_H}`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="ha-deskg" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#2e2a66" stopOpacity="0.95" />
                  <stop offset="1" stopColor="#15132f" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="ha-deskf" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.12" stopColor="#fff" stopOpacity="1" />
                  <stop offset="0.88" stopColor="#fff" stopOpacity="1" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <mask id="ha-deskm"><rect width={IMG_W} height={IMG_H} fill="url(#ha-deskf)" /></mask>
              </defs>
              <g mask="url(#ha-deskm)">
                <rect x={0} y={DESK_Y} width={IMG_W} height={IMG_H - DESK_Y} fill="url(#ha-deskg)" />
                <rect x={0} y={DESK_Y} width={IMG_W} height={2} fill="#ffffff" opacity={0.2} />
              </g>
            </svg>
            {POSE_NAMES.map((n, i) => (
              <img
                key={n}
                ref={(el) => { poseRefs.current[i] = el; }}
                className="ha-pose"
                src={POSE_SRC[n]}
                width={IMG_W}
                height={IMG_H}
                alt={i === 0 ? "Illustrated portrait of Qurat Ul Ain, a full stack developer, ready to talk" : ""}
                aria-hidden={i === 0 ? undefined : true}
                loading="eager"
                draggable={false}
                style={{ opacity: i === 0 ? 1 : 0, zIndex: 1 }}
              />
            ))}
            <img ref={mouthHalfRef} className="ha-mouth" src={MOUTH_HALF_SRC} alt="" draggable={false} style={{ left: `${MOUTH.l}%`, top: `${MOUTH.t}%`, width: `${MOUTH.w}%` }} />
            <img ref={mouthOpenRef} className="ha-mouth" src={MOUTH_OPEN_SRC} alt="" draggable={false} style={{ left: `${MOUTH.l}%`, top: `${MOUTH.t}%`, width: `${MOUTH.w}%` }} />
            {EYES.map((eye, i) => (
              <div className="ha-eye" key={eye.key} style={{ clipPath: eye.clip }} aria-hidden="true">
                <img
                  ref={(el) => { irisRefs.current[i] = el; }}
                  className="ha-iris"
                  src={eye.src}
                  alt=""
                  draggable={false}
                  style={{ left: `calc(${eye.cx}% + ${((eye.rest / IMG_W) * 100).toFixed(3)}%)`, top: `${eye.cy}%`, width: `${IRIS_W}%` }}
                />
                <div className="ha-lid" ref={(el) => { lidRefs.current[i] = el; }} style={{ left: `${eye.box.l}%`, top: `${eye.box.t}%`, width: `${eye.box.w}%`, height: `${eye.box.h}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ha-controls">
        {canPlay && phase !== "playing" && (
          <button type="button" className="ha-pill ha-pill-main" onClick={play}>
            <span aria-hidden="true">▶</span> {phase === "done" ? "Play again" : "Meet me (35s)"}
          </button>
        )}
        {phase === "playing" && (
          <>
            <button type="button" className="ha-pill" onClick={stop}>■ Stop</button>
            <button type="button" className="ha-pill" onClick={toggleMute} aria-pressed={muted}>
              {muted ? "Unmute" : "Mute"}
            </button>
          </>
        )}
        <button type="button" className="ha-pill" onClick={() => setShowTranscript((v) => !v)} aria-expanded={showTranscript}>
          Read transcript
        </button>
      </div>
      <div className="ha-cap">
        {phase !== "idle" && (
          <div className="ha-bubble" role="status" aria-live="polite">
            {phase === "playing" ? (
              <p>{SCRIPT[line]}</p>
            ) : (
              <>
                <p>Thanks for stopping by.</p>
                <div className="ha-bubble-actions">
                  <button type="button" onClick={onWork ?? (() => scrollTo("projects"))}>See my work</button>
                  <button type="button" onClick={onContact ?? (() => scrollTo("contact"))}>Contact me</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      {showTranscript && <p className="ha-transcript">{SCRIPT.join(" ")}</p>}
    </div>
  );
}

// eyelid colours sampled from the skin around the eyes (slightly darker at the bottom = closed-lash shade)
const LID = "linear-gradient(to bottom,#e09d84 0%,#e6a68c 68%,#cf8f77 88%,#a9695a 100%)";

const CSS = `
.ha-root{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
.ha-stage{position:relative;width:min(100%,640px);margin-inline:auto}
.ha-glow{position:absolute;inset:-12% -35% -4% -35%;border-radius:50%;
  background:radial-gradient(closest-side,rgba(124,92,255,.34) 0%,rgba(124,92,255,.22) 28%,rgba(124,92,255,.11) 52%,rgba(124,92,255,.04) 72%,transparent 100%);
  filter:blur(14px);will-change:transform,opacity;pointer-events:none}
.ha-fig{position:absolute;inset:0;will-change:transform;transform-origin:50% 60%}
.ha-mask{position:absolute;inset:0}
.ha-desk{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ha-pose{position:absolute;inset:0;width:100%;height:100%;will-change:opacity;user-select:none;-webkit-user-drag:none}
.ha-mouth{position:absolute;height:auto;opacity:0;z-index:20;pointer-events:none;user-select:none;-webkit-user-drag:none}
.ha-eye{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:21}
.ha-iris{position:absolute;height:auto;transform:translate(-50%,-50%);will-change:transform;user-select:none;-webkit-user-drag:none}
.ha-lid{position:absolute;background:${LID};transform:scaleY(0);transform-origin:50% 0}
.ha-cap{min-height:96px;width:100%;display:flex;align-items:flex-start;justify-content:center}
.ha-bubble{position:relative;z-index:3;width:100%;max-width:380px;box-sizing:border-box;text-align:center;
  background:rgba(24,28,38,.88);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:var(--text,#E8EAF0);border:1px solid var(--border,rgba(255,255,255,.14));
  border-radius:16px;padding:12px 16px;font-size:15px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.ha-bubble p{margin:0}
.ha-bubble-actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;justify-content:center}
.ha-bubble-actions button{font:inherit;font-size:13px;color:var(--text,#E8EAF0);background:transparent;border:1px solid var(--border,rgba(255,255,255,.2));border-radius:999px;padding:6px 12px;cursor:pointer}
.ha-bubble-actions button:hover{border-color:var(--accent,#7C5CFF)}
.ha-controls{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;position:relative;z-index:2}
.ha-pill{font:inherit;font-size:14px;color:var(--text,#E8EAF0);background:rgba(255,255,255,.04);border:1px solid var(--border,rgba(255,255,255,.14));
  border-radius:999px;padding:9px 16px;cursor:pointer;transition:transform .15s,border-color .15s}
.ha-pill:hover{transform:translateY(-2px);border-color:var(--accent,#7C5CFF)}
.ha-pill:focus-visible,.ha-bubble-actions button:focus-visible{outline:2px solid var(--accent,#7C5CFF);outline-offset:2px}
.ha-pill-main{background:var(--accent,#7C5CFF);border-color:transparent;color:#fff}
.ha-transcript{max-width:420px;margin:4px 0 0;font-size:14px;line-height:1.6;color:var(--text-muted,#9AA3B2);text-align:left}
@media (prefers-reduced-motion:reduce){.ha-fig,.ha-glow{transform:none!important}.ha-iris{transform:translate(-50%,-50%)!important}.ha-lid{display:none}.ha-pose{will-change:auto}.ha-pill{transition:none}}
`;
