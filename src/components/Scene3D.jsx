import React, { Suspense, useEffect, useRef, useState } from "react";
import CanvasBoundary from "./CanvasBoundary";
import { log3d } from "./Debug3D";

// True once the page itself has loaded and the browser has a free moment.
const useAfterLoad = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer;
    const go = () => {
      timer = setTimeout(() => setReady(true), 200);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      clearTimeout(timer);
    };
  }, []);
  return ready;
};

// Wraps a full-size 3D canvas: loads it after the page, and if the phone drops
// the WebGL context (which leaves a white box over the page) rebuilds it once.
const Scene3D = ({ children }) => {
  const ready = useAfterLoad();
  const ref = useRef(null);
  const [losses, setLosses] = useState(0);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onLost = () => {
      log3d("scene context lost");
      setLosses((n) => n + 1);
      setWaiting(true);
    };
    // The event does not bubble, so listen in the capture phase.
    el.addEventListener("webglcontextlost", onLost, true);
    return () => el.removeEventListener("webglcontextlost", onLost, true);
  }, []);

  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => setWaiting(false), 2000);
    return () => clearTimeout(timer);
  }, [waiting]);

  return (
    <div ref={ref} className="contents">
      {ready && !waiting && losses < 2 && (
        <CanvasBoundary key={losses}>
          <Suspense fallback={null}>{children}</Suspense>
        </CanvasBoundary>
      )}
    </div>
  );
};

export default Scene3D;
