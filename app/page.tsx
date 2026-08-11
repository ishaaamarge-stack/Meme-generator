"use client";

import { Download, ImagePlus, Shuffle, Type } from "lucide-react";
import type { CSSProperties } from "react";
import { useMemo, useRef, useState } from "react";

type Template = {
  name: string;
  background: string;
  accent: string;
  face: string;
};

const templates: Template[] = [
  {
    name: "Office Panic",
    background: "linear-gradient(135deg, #e94f37 0%, #ffd166 52%, #118ab2 100%)",
    accent: "#e94f37",
    face: "panic",
  },
  {
    name: "Brain Blast",
    background: "linear-gradient(135deg, #06d6a0 0%, #4cc9f0 48%, #f7fff7 100%)",
    accent: "#118ab2",
    face: "idea",
  },
  {
    name: "Side Eye",
    background: "linear-gradient(135deg, #2b2d42 0%, #8d99ae 46%, #edf2f4 100%)",
    accent: "#2b2d42",
    face: "side-eye",
  },
  {
    name: "Big Win",
    background: "linear-gradient(135deg, #073b4c 0%, #ef476f 54%, #ffd166 100%)",
    accent: "#ef476f",
    face: "win",
  },
];

export default function Home() {
  const [topText, setTopText] = useState("WHEN THE CODE FINALLY WORKS");
  const [bottomText, setBottomText] = useState("AND YOU DON'T KNOW WHY");
  const [dialogue, setDialogue] = useState("Ship it before it changes its mind.");
  const [templateIndex, setTemplateIndex] = useState(0);
  const memeRef = useRef<HTMLDivElement>(null);

  const template = templates[templateIndex];
  const combinedText = useMemo(
    () => `${topText} ${dialogue} ${bottomText}`.trim(),
    [topText, dialogue, bottomText],
  );

  function randomizeTemplate() {
    setTemplateIndex((current) => (current + 1) % templates.length);
  }

  async function downloadMeme() {
    const htmlToImage = await import("html-to-image").catch(() => null);

    if (!htmlToImage || !memeRef.current) {
      window.print();
      return;
    }

    const dataUrl = await htmlToImage.toPng(memeRef.current, {
      pixelRatio: 2,
      backgroundColor: "#111111",
    });
    const link = document.createElement("a");
    link.download = "meme.png";
    link.href = dataUrl;
    link.click();
  }

  return (
    <main className="app-shell">
      <section className="workspace" aria-label="Meme generator">
        <div className="editor-panel">
          <div className="brand-row">
            <div className="brand-mark">
              <ImagePlus size={24} aria-hidden="true" />
            </div>
            <div>
              <h1>Meme Generator</h1>
              <p>Type dialogue, tune the captions, and download the result.</p>
            </div>
          </div>

          <div className="field-stack">
            <label className="prompt-bar">
              <span>
                <Type size={16} aria-hidden="true" />
                Meme dialogue
              </span>
              <input
                value={dialogue}
                onChange={(event) => setDialogue(event.target.value)}
                placeholder="Write dialogue or any text for your meme"
                maxLength={130}
              />
            </label>

            <label>
              <span>
                <Type size={16} aria-hidden="true" />
                Top text
              </span>
              <input
                value={topText}
                onChange={(event) => setTopText(event.target.value)}
                placeholder="Add the setup"
                maxLength={70}
              />
            </label>

            <label>
              <span>
                <Type size={16} aria-hidden="true" />
                Bottom text
              </span>
              <input
                value={bottomText}
                onChange={(event) => setBottomText(event.target.value)}
                placeholder="Add the punchline"
                maxLength={70}
              />
            </label>
          </div>

          <div className="template-grid" aria-label="Templates">
            {templates.map((item, index) => (
              <button
                className={index === templateIndex ? "template active" : "template"}
                key={item.name}
                onClick={() => setTemplateIndex(index)}
                style={{ "--template-color": item.accent } as CSSProperties}
              >
                <span className={`template-icon ${item.face}`} aria-hidden="true" />
                {item.name}
              </button>
            ))}
          </div>

          <div className="action-row">
            <button className="secondary-action" onClick={randomizeTemplate}>
              <Shuffle size={18} aria-hidden="true" />
              Switch style
            </button>
            <button className="primary-action" onClick={downloadMeme}>
              <Download size={18} aria-hidden="true" />
              Download
            </button>
          </div>
        </div>

        <div className="preview-panel">
          <div
            ref={memeRef}
            className="meme-canvas"
            style={{ background: template.background }}
            aria-label={`Meme preview: ${combinedText}`}
          >
            <p className="meme-text top">{topText || "TOP TEXT"}</p>
            <div className={`meme-face ${template.face}`} aria-hidden="true">
              <span className="eye left" />
              <span className="eye right" />
              <span className="mouth" />
              <span className="spark one" />
              <span className="spark two" />
            </div>
            <p className="dialogue-bubble">{dialogue || "Write dialogue here..."}</p>
            <p className="meme-text bottom">{bottomText || "BOTTOM TEXT"}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
