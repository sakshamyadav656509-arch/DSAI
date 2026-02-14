"use client";

import { useState } from "react";

export function UploadModal({ open, onClose, onGenerated }: { open: boolean; onClose: () => void; onGenerated: () => Promise<void> }) {
  const [prompt, setPrompt] = useState("chaos jelly runner with moon gravity");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const submit = async () => {
    setLoading(true);
    await fetch("/api/generate-game", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    await onGenerated();
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-ytpanel p-4 space-y-3">
        <h3 className="font-semibold text-lg">Generate custom AI game</h3>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} className="w-full h-28 rounded-xl bg-ytsubtle p-3" />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="rounded-full bg-ytsubtle px-3 py-1">Cancel</button>
          <button disabled={loading} onClick={submit} className="rounded-full bg-purple-700 px-3 py-1">
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>
      </div>
    </div>
  );
}
