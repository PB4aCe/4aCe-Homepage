import "./kdp.css";
import KdpForm from "./KdpForm";
import Image from "next/image";

export const metadata = {
  title: "KDP Formular – Publishing by 4aCe",
};

export default function KdpPage() {
  return (
    <main className="kdp-page">
      <div className="kdp-card">
        <Image
          src="/logos/4ace-black.png"
          alt="Publishing by 4aCe"
          width={180}
          height={60}
          className="kdp-logo"
        />

        <h1>KDP Einreichungsformular</h1>

        <p className="kdp-intro">
          Noch ein letzter Schritt zu deinem Buch.<br />
          Bitte fülle alle mit <strong>*</strong> markierten Felder sorgfältig aus.
        </p>

        <KdpForm />
      </div>
    </main>
  );
}
