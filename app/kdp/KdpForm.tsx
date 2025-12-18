"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function KdpForm() {
  const router = useRouter();

  const [amazon, setAmazon] = useState(false);
  const [shop4ace, setShop4ace] = useState(false);
  const [noPublish, setNoPublish] = useState(false);
  const [loading, setLoading] = useState(false);

  const showDescription = amazon || shop4ace;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data: any = Object.fromEntries(formData.entries());

    // Veröffentlichung explizit setzen
    data.veroeffentlichung = noPublish
      ? "Nicht veröffentlichen"
      : [
          amazon ? "Amazon KDP" : null,
          shop4ace ? "4aCe Shop" : null,
        ]
          .filter(Boolean)
          .join(", ");

    try {
      const res = await fetch("/api/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Mail failed");

      // ✅ Weiterleitung auf Erfolgsseite
      router.replace("/kdp/erfolg");
    } catch (err) {
      alert("Fehler beim Senden. Bitte später erneut versuchen.");
      setLoading(false);
    }
  }

  return (
    <form className="kdp-form" onSubmit={handleSubmit}>
      {/* =========================
          PERSÖNLICHE DATEN
      ========================= */}
      <section>
        <h2>Wer bist du?</h2>

        <div className="kdp-field">
          <label>Vorname*</label>
          <input name="vorname" required />
        </div>

        <div className="kdp-field">
          <label>Nachname*</label>
          <input name="nachname" required />
        </div>

        <div className="kdp-field">
          <label>Geburtsdatum*</label>
          <input type="date" name="geburtsdatum" required />
        </div>
      </section>

      {/* =========================
          KONTAKT
      ========================= */}
      <section>
        <h2>Kontaktinformationen</h2>

        <div className="kdp-field">
          <label>E-Mail*</label>
          <input type="email" name="email" required />
        </div>

        <div className="kdp-field">
          <label>Telefonnummer*</label>
          <input name="telefon" required />
        </div>

        <div className="kdp-checkbox">
          <input type="radio" name="whatsapp" value="WhatsApp" required />
          <label>WhatsApp Kommunikation gewünscht (empfohlen)</label>
        </div>

        <div className="kdp-checkbox">
          <input type="radio" name="whatsapp" value="E-Mail / Instagram" />
          <label>Kontakt über Instagram / E-Mail</label>
        </div>
      </section>

      {/* =========================
          ADRESSE
      ========================= */}
      <section>
        <h2>Adresse</h2>

        <div className="kdp-field">
          <label>Straße & Hausnummer*</label>
          <input name="strasse" required />
        </div>

        <div className="kdp-field">
          <label>PLZ*</label>
          <input name="plz" required />
        </div>

        <div className="kdp-field">
          <label>Ort*</label>
          <input name="ort" required />
        </div>

        <div className="kdp-field">
          <label>Land*</label>
          <select name="land" required>
            <option value="">Bitte wählen</option>
            <option>Deutschland</option>
            <option>Österreich</option>
            <option>Schweiz (zzgl. Gebühren)</option>
          </select>
        </div>
      </section>

      {/* =========================
          BUCHANGABEN
      ========================= */}
      <section>
        <h2>Buchangaben</h2>

        <div className="kdp-field">
          <label>Buchtitel*</label>
          <input name="buchtitel" required />
        </div>

        <div className="kdp-field">
          <label>Untertitel (optional)</label>
          <input name="untertitel" />
        </div>

        <div className="kdp-field">
          <label>Buchtyp*</label>
          <select name="buchtyp" required>
            <option value="">Bitte wählen</option>
            <option>Hardcover</option>
            <option>Softcover</option>
          </select>
        </div>

        <div className="kdp-checkbox">
          <input type="checkbox" name="farbschnitt" value="Ja" />
          <label>
            Farbschnitt (ab 120 Seiten) – <strong>+3,50 € / Buch</strong>
          </label>
        </div>
      </section>

      {/* =========================
          VERÖFFENTLICHUNG
      ========================= */}
      <section>
        <h2>Veröffentlichung</h2>

        <div className="kdp-checkbox">
          <input
            type="checkbox"
            checked={amazon}
            onChange={(e) => {
              setAmazon(e.target.checked);
              if (e.target.checked) setNoPublish(false);
            }}
          />
          <label>Amazon (KDP)</label>
        </div>

        <div className="kdp-info">
          Veröffentlichung über <strong>Amazon KDP</strong> – hohe Reichweite,
          internationale Distribution, ca. 60 % Plattformanteil.
        </div>

        <div className="kdp-checkbox">
          <input
            type="checkbox"
            checked={shop4ace}
            onChange={(e) => {
              setShop4ace(e.target.checked);
              if (e.target.checked) setNoPublish(false);
            }}
          />
          <label>4aCe Shop (shop.4ace.de)</label>
        </div>

        <div className="kdp-info">
          Verkauf über den <strong>4aCe Shop</strong> – volle Kontrolle,
          keine Plattformgebühren, direkte Kundenbindung.
        </div>

        <div className="kdp-checkbox">
          <input
            type="checkbox"
            checked={noPublish}
            onChange={(e) => {
              setNoPublish(e.target.checked);
              if (e.target.checked) {
                setAmazon(false);
                setShop4ace(false);
              }
            }}
          />
          <label>Nicht veröffentlichen</label>
        </div>

        <div className="kdp-info">
          Keine öffentliche Veröffentlichung.  
          Erstellung & Vorbereitung, Veröffentlichung später möglich.
        </div>
      </section>

      {/* =========================
          BESCHREIBUNG
      ========================= */}
      {showDescription && (
        <section>
          <h2>Beschreibung*</h2>
          <div className="kdp-field">
            <textarea
              name="beschreibung"
              rows={10}
              required
              placeholder="Beschreibung für Amazon und/oder 4aCe Shop"
            />
          </div>
        </section>
      )}

      {/* =========================
          KATEGORIE & STICHWÖRTER
      ========================= */}
      <section>
        <h2>Kategorie & Stichwörter</h2>

        <div className="kdp-field">
          <label>Kategorie*</label>
          <input name="kategorie" required />
        </div>

        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <div className="kdp-field" key={n}>
            <label>Stichwort {n}*</label>
            <input name={`stichwort_${n}`} required />
          </div>
        ))}
      </section>

      {/* =========================
          DATUM
      ========================= */}
      <section>
        <h2>Wunschdatum</h2>

        <div className="kdp-field">
          <label>Gewünschtes Veröffentlichungsdatum</label>
          <input type="date" name="wunschdatum" />
        </div>
      </section>

      {/* =========================
          RECHTLICH
      ========================= */}
      <section>
        <h2>Rechtliches</h2>

        <div className="kdp-checkbox">
          <input type="checkbox" name="vollmacht" required />
          <label>
            Ich akzeptiere die AGB und erteile Publishing by 4aCe die Vollmacht.*
          </label>
        </div>

        <div className="kdp-checkbox">
          <input type="checkbox" name="bestaetigung" required />
          <label>Ich bestätige, dass alle Angaben korrekt sind.*</label>
        </div>
      </section>

      <button type="submit" className="kdp-submit" disabled={loading}>
        {loading ? "Wird gesendet…" : "Formular absenden"}
      </button>
    </form>
  );
}
