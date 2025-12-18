// src/components/ComingSoon.tsx
"use client";

import { useEffect } from "react";

export default function ComingSoon() {
  useEffect(() => {
    /* ======================
       BAUSTELLEN-THEME AKTIVIEREN
    ====================== */
    document.body.classList.add("construction");

    /* ======================
       TYPING EFFECT
    ====================== */
    const el = document.getElementById("typing");

    if (el instanceof HTMLElement) {
      const fullText = el.getAttribute("data-text") ?? "";
      let index = 0;
      let direction = 1;
      let pause = 0;

      const tick = () => {
        if (pause > 0) {
          pause--;
          requestAnimationFrame(tick);
          return;
        }

        index += direction;

        if (index >= fullText.length) {
          index = fullText.length;
          direction = -1;
          pause = 50;
        } else if (index <= 0) {
          index = 0;
          direction = 1;
          pause = 30;
        }

        el.textContent = fullText.slice(0, index);
        setTimeout(tick, 35);
      };

      setTimeout(tick, 900);
    }

    /* ======================
       PARTICLES
    ====================== */
    const container = document.getElementById("particles");

    if (container instanceof HTMLElement) {
      const count = 70;

      for (let i = 0; i < count; i++) {
        const p = document.createElement("div");
        p.className = "particle";

        const size = 1 + Math.random() * 2.4;

        p.style.left = Math.random() * 100 + "vw";
        p.style.top = Math.random() * 100 + "vh";
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.animationDelay = Math.random() * 12 + "s";
        p.style.setProperty("--dur", `${10 + Math.random() * 12}s`);
        p.style.setProperty("--op", String(0.1 + Math.random() * 0.5));

        container.appendChild(p);
      }
    }

    /* ======================
       CLEANUP
    ====================== */
    return () => {
      document.body.classList.remove("construction");
    };
  }, []);

  return (
    <>
      <div className="noise" />

      <div className="construction-overlay">
        <span>WORK IN PROGRESS</span>
        <span>BAUSTELLE</span>
        <span>UNDER CONSTRUCTION</span>
      </div>

      <div className="light-rays" />
      <div id="particles" />

      <main className="scene" id="scene">
        <section className="text-block">
          <div className="badge">
            <span className="badge-dot" />
            <span>Publishing by 4aCe</span>
            <span className="live-indicator">• LIVE BAUSTELLE</span>
          </div>

          <h1>Es wird höchste Zeit zu renovieren!</h1>

          <p className="subtitle enhanced-text">
            <span>Hier wird nicht renoviert.</span>
            <span>Hier entsteht etwas Neues.</span>
            <span className="accent-line">Roh. Ehrlich. 4aCe.</span>
          </p>

          <div
            className="typing-line"
            id="typing"
            data-text="Es kommt was Episches auf euch zu. Habt Geduld."
          />

          <div className="status">
            <div className="status-label status-live">
              <span>⚙️ Systeme werden aufgebaut</span>
              <span className="status-pulse"> LIVE</span>
            </div>

            <div className="status-bar">
              <div className="status-bar-fill" />
            </div>
          </div>
        </section>

        <section className="visual-block">
          <div className="logo-orbit">
            <div className="logo-glow" />
            <div className="logo-wrap">
              <img
                src="/Fotos/4aceWHITE.png"
                alt="Publishing by 4aCe Logo"
              />
            </div>
            <div className="logo-scanline" />
          </div>
        </section>
      </main>

      <div className="footnote">
        <span>PUBLISHING BY 4ACE – WIR SCHREIBEN GESCHICHTEN WEITER</span>
        <span>·</span>
        <a href="/impressum">Impressum</a>
        <span>·</span>
        <a href="/datenschutz">Datenschutz</a>
      </div>
    </>
  );
}
