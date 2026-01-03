// src/pages/Detect.jsx
import React, { useState, useRef, useEffect, useCallback } from "react";
import { FilesetResolver, GestureRecognizer } from "@mediapipe/tasks-vision";
import { drawConnectors, drawLandmarks } from "@mediapipe/drawing_utils";
import { HAND_CONNECTIONS } from "@mediapipe/hands";
import Webcam from "react-webcam";

// practice words; ensure letters exist in the model's label set
const WORDS = ["HELLO", "PLEASE", "YES", "NO", "OK", "MEET", "NAME", "GOOD", "FINE", "CLASS"];

const BOX = "rounded-md border border-white/60 px-4 py-2 text-white text-lg tracking-widest";
const LABEL = "text-white/80 mt-6 mb-2 text-sm";

export default function Detect() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef();
  const lastTS = useRef(performance.now());
  const [fps, setFps] = useState(0);

  const [recognizer, setRecognizer] = useState(null);
  const [runningMode, setRunningMode] = useState("IMAGE");
  const [webcamRunning, setWebcamRunning] = useState(false);

  const [predLetter, setPredLetter] = useState("");
  const [typed, setTyped] = useState("");
  const [target, setTarget] = useState(WORDS[Math.floor(Math.random() * WORDS.length)]);
  const [flash, setFlash] = useState(false);

  // smoothing state
  const smoothRef = useRef({
    lastClass: "",
    lastScore: 0,
    consecutive: 0,
    holdLocked: false,
    lastChangeAt: performance.now(),
  });

  // Load WebAssembly runtime + task model for web
  useEffect(() => {
    let cancelled = false;
    async function load() {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      ); // documented wasm bundle for web tasks [web:52][web:69]
      const r = await GestureRecognizer.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            import.meta.env.BASE_URL + "models/sign_language_recognizer_25-04-2023.task",
        },
        numHands: 1,
        runningMode,
      }); // standard web initialization path [web:52][web:21]
      if (!cancelled) setRecognizer(r);
    }
    load();
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
    };
  }, [runningMode]); // IMAGE→VIDEO pattern recommended in the web guide [web:52]

  const pickWord = useCallback(() => {
    const w = WORDS[Math.floor(Math.random() * WORDS.length)];
    setTarget(w);
    setTyped("");
    smoothRef.current = {
      lastClass: "",
      lastScore: 0,
      consecutive: 0,
      holdLocked: false,
      lastChangeAt: performance.now(),
    };
  }, []);

  const loop = useCallback(() => {
    rafRef.current = requestAnimationFrame(loop);
    predict();
  }, []);

  const commitChar = useCallback((ch) => {
    setTyped((t) => {
      const next = (t + ch).slice(0, 32);
      if (next === target) {
        setFlash(true);
        setTimeout(() => setFlash(false), 350);
        setTimeout(pickWord, 500);
      }
      return next;
    });
  }, [target, pickWord]);

  const predict = useCallback(() => {
    if (!recognizer) return;

    const video = webcamRef.current?.video;
    const canvas = canvasRef.current;
    if (!video || video.readyState !== 4 || !canvas) return;

    if (runningMode === "IMAGE") {
      setRunningMode("VIDEO");
      recognizer.setOptions({ runningMode: "VIDEO" });
    } // switch to streaming mode when video is ready [web:52]

    // fps
    const now = performance.now();
    const dt = now - lastTS.current;
    if (dt > 0) setFps(1000 / dt);
    lastTS.current = now;

    // inference
    const res = recognizer.recognizeForVideo(video, Date.now()); // per-frame call [web:52]

    // size sync
    const w = video.videoWidth;
    const h = video.videoHeight;
    video.width = w;
    video.height = h;
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, w, h);

    // draw landmarks
    if (res.landmarks) {
      for (const lm of res.landmarks) {
        drawConnectors(ctx, lm, HAND_CONNECTIONS, { color: "#22c55e", lineWidth: 3 });
        drawLandmarks(ctx, lm, { color: "#ef4444", lineWidth: 1.5 });
      }
    } // visualization helpers from examples [web:21]

    // read top-1 prediction and score
    let topClass = "";
    let topScore = 0;
    if (res.gestures?.length > 0) {
      const g = res.gestures[0][0];
      topClass = (g.categoryName || "").toUpperCase();
      topScore = g.score ?? 0;
    }
    setPredLetter(topClass || "-"); // immediate display for user feedback [web:52]

    // accept only A–Z or 0–9 depending on model output
    const valid = /^[A-Z0-9]$/.test(topClass);
    const CONF = 0.6;      // confidence threshold gate
    const K = 6;           // frames of stability
    const HOLD_MS = 1200;  // auto-commit if user holds pose long enough

    const s = smoothRef.current;
    if (valid && topScore >= CONF) {
      if (s.lastClass === topClass) {
        s.consecutive += 1;
      } else {
        s.lastClass = topClass;
        s.consecutive = 1;
        s.lastChangeAt = performance.now();
        s.holdLocked = false;
      }

      // commit if stable for K frames
      if (!s.holdLocked && s.consecutive >= K) {
        commitChar(topClass);
        s.holdLocked = true; // prevent repeat commits while holding same pose
      }

      // or commit if user holds long enough
      if (!s.holdLocked && performance.now() - s.lastChangeAt >= HOLD_MS) {
        commitChar(topClass);
        s.holdLocked = true;
      }
    } else {
      // reset when confidence low or not a valid class
      s.lastClass = "";
      s.consecutive = 0;
      s.holdLocked = false;
    }
    s.lastScore = topScore;
  }, [recognizer, runningMode, commitChar]); // recognizeForVideo + gating/smoothing per web guidance [web:52]

  const startStop = useCallback(() => {
    if (!recognizer) return;
    if (webcamRunning) {
      setWebcamRunning(false);
      cancelAnimationFrame(rafRef.current);
    } else {
      setWebcamRunning(true);
      lastTS.current = performance.now();
      rafRef.current = requestAnimationFrame(loop);
    }
  }, [recognizer, webcamRunning, loop]); // streaming control loop [web:52]

  return (
    <div className="min-h-screen bg-[#0F0F10] flex flex-col items-center py-10">
      {/* camera */}
      <div className="w-[280px] h-[210px] bg-black/40 rounded-md overflow-hidden mb-6 ring-1 ring-white/10">
        <div className="relative w-full h-full">
          {webcamRunning ? (
            <>
              <Webcam ref={webcamRef} audio={false} className="w-full h-full object-cover" />
              <canvas ref={canvasRef} className="absolute inset-0" />
            </>
          ) : (
            <div className="w-full h-full grid place-items-center">
              <p className="text-white/70 text-sm">Click Start</p>
            </div>
          )}
        </div>
      </div>

      {/* Target word */}
      <div className={LABEL}>Target Word:</div>
      <div className={[BOX, flash ? "bg-green-500/20" : ""].join(" ")}>{target}</div>

      {/* Predicted Letter */}
      <div className={LABEL}>Predicted Letter:</div>
      <div className={BOX}>{predLetter || "-"}</div>

      {/* Typed word built from stable letters */}
      <div className={LABEL}>Predicted Words:</div>
      <div className={BOX}>{typed || "-"}</div>

      {/* Controls */}
      <div className="mt-6 flex gap-3">
        <button onClick={startStop} className="px-4 py-2 rounded-md bg-white text-black font-medium">
          {webcamRunning ? "Stop" : "Start"}
        </button>
        <button onClick={() => setTyped("")} className="px-3 py-2 rounded-md border border-white/40 text-white/90">
          Clear
        </button>
        <button onClick={() => setTyped((t) => t.slice(0, -1))} className="px-3 py-2 rounded-md border border-white/40 text-white/90">
          ⌫
        </button>
        <button onClick={pickWord} className="px-3 py-2 rounded-md border border-white/40 text-white/90">
          New Word
        </button>
      </div>

      {/* FPS */}
      <div className="mt-3 text-white/60 text-xs">FPS: {fps.toFixed(2)}</div>
    </div>
  );
}
