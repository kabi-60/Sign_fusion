import React, { useState, useRef, useEffect, useCallback } from "react";
import { FilesetResolver, GestureRecognizer } from "@mediapipe/tasks-vision";
import { drawConnectors, drawLandmarks } from "@mediapipe/drawing_utils";
import { HAND_CONNECTIONS } from "@mediapipe/hands";
import Webcam from "react-webcam";
import Footer from "../Components/Footer";

const Phase = ({ type, items }) => {
  items = items || [];

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const requestRef = useRef();

  const [webcamRunning, setWebcamRunning] = useState(false);
  const [gestureOutput, setGestureOutput] = useState("");
  const [gestureRecognizer, setGestureRecognizer] = useState(null);
  const [runningMode, setRunningMode] = useState("IMAGE");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    async function loadGestureRecognizer() {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );
      const recognizer = await GestureRecognizer.createFromOptions(vision, {
        baseOptions: { modelAssetPath: "/models/sign_language_recognizer_25-04-2023.task" },
        numHands: 1,
        runningMode,
      });
      setGestureRecognizer(recognizer);
    }
    loadGestureRecognizer();
  }, [runningMode]);

  useEffect(() => {
    setCurrentIndex(0);
    setGestureOutput("");
  }, [type, items]);

  const predictWebcam = useCallback(() => {
    if (!gestureRecognizer) return;

    const video = webcamRef.current?.video;
    const canvas = canvasRef.current;
    if (!video || video.readyState !== 4 || !canvas) {
      if (webcamRunning) requestRef.current = requestAnimationFrame(predictWebcam);
      return;
    }

    if (runningMode === "IMAGE") {
      setRunningMode("VIDEO");
      gestureRecognizer.setOptions({ runningMode: "VIDEO" });
    }

    const nowInMs = Date.now();
    const results = gestureRecognizer.recognizeForVideo(video, nowInMs);

    // Draw hand landmarks, if available
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    video.width = vw; video.height = vh;
    canvas.width = vw; canvas.height = vh;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, vw, vh);

    if (results.landmarks) {
      for (const lm of results.landmarks) {
        drawConnectors(ctx, lm, HAND_CONNECTIONS, { color: "#00FF00", lineWidth: 3 });
        drawLandmarks(ctx, lm, { color: "#FF0000", lineWidth: 1.5 });
      }
    }

    if (results.gestures?.length > 0) {
      const predicted = results.gestures[0][0].categoryName || "";
      setGestureOutput(predicted);
    } else {
      setGestureOutput("");
    }

    // REMOVED automatic next on gesture match
    // Users must use buttons manually

    if (webcamRunning) requestRef.current = requestAnimationFrame(predictWebcam);
  }, [
    gestureRecognizer,
    webcamRunning,
    runningMode,
    items,
    currentIndex
  ]);

  const animate = useCallback(() => {
    requestRef.current = requestAnimationFrame(animate);
    predictWebcam();
  }, [predictWebcam]);

  const enableCam = useCallback(() => {
    if (!gestureRecognizer) return;

    if (webcamRunning) {
      setWebcamRunning(false);
      cancelAnimationFrame(requestRef.current);
    } else {
      setCurrentIndex(0);
      setGestureOutput("");
      setWebcamRunning(true);
      requestRef.current = requestAnimationFrame(animate);
    }
  }, [gestureRecognizer, webcamRunning, animate]);

  useEffect(() => {
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  if (!items || items.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center text-gray-500 text-xl rounded-xl border">
        No items to practice. Please select a valid section.
      </div>
    );
  }

  const currentItem = items[currentIndex];

  const handleNext = () => {
    setCurrentIndex(idx => (idx + 1 < items.length ? idx + 1 : idx));
    setGestureOutput("");
  };
  const handlePrev = () => {
    setCurrentIndex(idx => (idx > 0 ? idx - 1 : 0));
    setGestureOutput("");
  };

  return (
    <div className="relative h-[600px] w-full border-8 border-[#2B788B] bg-white shadow-lg">
      <div className="relative h-full w-full">
        {webcamRunning ? (
          <>
            <Webcam audio={false} ref={webcamRef} className="h-full w-full object-cover" />
            <canvas ref={canvasRef} className="absolute inset-0" />
          </>
        ) : (
          <div className="h-full w-full bg-black/60 flex items-center justify-center">
            <p className="text-white text-2xl font-semibold">Click Start to begin practice</p>
          </div>
        )}
      </div>

      {/* Info Bar + Image Card */}
      <div className="absolute top-4 left-40 -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="rounded-2xl bg-white/90 backdrop-blur px-6 py-3 shadow flex items-center gap-4">
          <span className="font-medium text-gray-700">Show:</span>
          <span className="font-bold text-xl text-[#2B788B]">
            {currentItem?.label || "-"}
          </span>
          <span className="text-gray-400 text-sm ml-2">
            ({currentIndex + 1} / {items.length})
          </span>
        </div>
        {currentItem?.img && (
          <div className="w-[80px] h-[80px]">
            <img src={currentItem.img} alt={currentItem.label} className="h-full w-full rounded-xl shadow" />
          </div>
        )}
        <div className="flex gap-4 mt-2">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`px-4 py-2 rounded bg-gray-200 text-gray-700 font-semibold transition ${currentIndex === 0 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-300"}`}
          >
            ← Prev
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === items.length - 1}
            className={`px-4 py-2 rounded bg-gray-200 text-gray-700 font-semibold transition ${currentIndex === items.length - 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-300"}`}
          >
            Next →
          </button>
        </div>
      </div>

      {/* Detected output */}
      <div className="absolute bottom-8 right-8">
        <div className="w-[120px] h-[120px] bg-[#2B788B] rounded-full flex items-center justify-center">
          <p className="text-white text-2xl font-bold">
            {gestureOutput ? gestureOutput : "?"}
          </p>
        </div>
      </div>

      {/* Start/Stop */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <button
          onClick={enableCam}
          className="bg-[#2B788B] hover:bg-[#236471] transition px-6 py-3 text-white rounded-xl text-lg font-semibold shadow-lg"
        >
          {webcamRunning ? "Stop" : "Start"}
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default Phase;
