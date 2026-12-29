import React, { useEffect, useState } from "react";

// Open the site with ?debug3d to see why the 3D is or isn't showing on a device.
export const debugOn = new URLSearchParams(window.location.search).has("debug3d");
const lines = [];
const started = Date.now();

export const log3d = (text) => {
  if (debugOn) lines.push(`${((Date.now() - started) / 1000).toFixed(1)}s ${text}`);
};

if (debugOn) {
  let lost = false;
  log3d(`screen ${window.innerWidth}x${window.innerHeight} @${window.devicePixelRatio}`);
  window.addEventListener("error", (e) => log3d(`error: ${e.message || e.target?.src || "load failed"}`), true);
  window.addEventListener("unhandledrejection", (e) => log3d(`rejected: ${e.reason?.message || e.reason}`));
  document.addEventListener(
    "webglcontextcreationerror",
    (e) => {
      // Nothing had crashed on this visit yet, so the browser was already refusing this site.
      if (!lost) log3d("BLOCKED BEFORE START: close the browser completely and try again");
      log3d(`create failed: ${e.statusMessage}`);
    },
    true
  );
  document.addEventListener(
    "webglcontextlost",
    (e) => {
      lost = true;
      log3d(`context lost (${e.target.clientWidth}x${e.target.clientHeight})`);
    },
    true
  );
}

const Debug3D = () => {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!debugOn) return;
    const timer = setInterval(() => {
      const models = performance
        .getEntriesByType("resource")
        .filter((r) => /\.(glb|gltf)/.test(r.name))
        .map((r) => `${r.name.split("/").pop()} ${Math.round(r.duration)}ms`);
      setText([...lines, `models: ${models.join(", ") || "none yet"}`, `canvases: ${document.querySelectorAll("canvas").length}`].join("\n"));
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  if (!debugOn) return null;
  return (
    <pre className="fixed bottom-2 left-2 right-2 z-50 max-h-[45vh] overflow-auto whitespace-pre-wrap rounded-lg bg-black/90 p-3 text-[11px] text-green-300">
      {text || "collecting…"}
    </pre>
  );
};

export default Debug3D;
