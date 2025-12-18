import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const transporter = nodemailer.createTransport({
  host: "smtp.strato.de",
  port: 465,
  secure: true, // ✅ bei 465 MUSS true
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    servername: "smtp.strato.de",
    rejectUnauthorized: false,
  },
  connectionTimeout: 20_000,
  greetingTimeout: 20_000,
  socketTimeout: 20_000,
});


    const html = buildHtmlMail(data);

    await transporter.verify();
console.log("SMTP CONNECTED");


    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_TO,
      subject: `📘 Neue KDP Einreichung – ${data.buchtitel}`,
      html,
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
    });
  } catch (error) {
    console.error("MAIL ERROR:", error);
    return new Response(JSON.stringify({ success: false }), {
      status: 500,
    });
  }
}

function buildHtmlMail(data: any) {
  const field = (label: string, value?: string) => `
    <tr>
      <td style="padding:8px 0;color:#666;width:180px;vertical-align:top;">
        <strong>${label}</strong>
      </td>
      <td style="padding:8px 0;color:#111;">
        ${value && value !== "" ? value : "-"}
      </td>
    </tr>
  `;

  return `
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <title>KDP Einreichung – Publishing by 4aCe</title>
</head>

<body style="margin:0;padding:0;background:#f6f7fb;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 16px;">

        <table width="700" cellpadding="0" cellspacing="0"
          style="background:#ffffff;border-radius:14px;padding:32px;
          box-shadow:0 20px 60px rgba(0,0,0,.12);">

          <!-- HEADER -->
          <tr>
            <td align="center" style="padding-bottom:28px;">
              <img
                src="https://www.4ace.de/Fotos/4aceBLACK.png"
                width="180"
                alt="Publishing by 4aCe"
                style="display:block;margin-bottom:16px;"
              />
              <h1 style="margin:0;font-size:22px;color:#111;">
                Neue KDP-Einreichung
              </h1>
              <p style="margin:6px 0 0;font-size:13px;color:#777;">
                Automatisch über das KDP-Formular gesendet
              </p>
            </td>
          </tr>

          <tr>
            <td>
              <hr style="border:none;border-top:1px solid #eee;margin:24px 0;">
            </td>
          </tr>

          <!-- PERSON -->
          <tr>
            <td>
              <h2 style="font-size:16px;color:#111;">👤 Persönliche Daten</h2>
              <table width="100%" cellpadding="0" cellspacing="0">
                ${field("Vorname", data.vorname)}
                ${field("Nachname", data.nachname)}
                ${field("Geburtsdatum", data.geburtsdatum)}
              </table>

              <h2 style="font-size:16px;margin-top:26px;">📞 Kontakt</h2>
              <table width="100%">
                ${field("E-Mail", data.email)}
                ${field("Telefon", data.telefon)}
                ${field("Bevorzugt", data.whatsapp)}
              </table>

              <h2 style="font-size:16px;margin-top:26px;">🏠 Adresse</h2>
              <table width="100%">
                ${field("Straße", data.strasse)}
                ${field("PLZ", data.plz)}
                ${field("Ort", data.ort)}
                ${field("Land", data.land)}
              </table>

              <h2 style="font-size:16px;margin-top:26px;">📘 Buchangaben</h2>
              <table width="100%">
                ${field("Titel", data.buchtitel)}
                ${field("Untertitel", data.untertitel)}
                ${field("Buchtyp", data.buchtyp)}
                ${field("Farbschnitt", data.farbschnitt ? "Ja" : "Nein")}
              </table>

              <h2 style="font-size:16px;margin-top:26px;">🚀 Veröffentlichung</h2>
              <table width="100%">
                ${field("Veröffentlichung", data.veroeffentlichung)}
                ${field("Wunschdatum", data.datum)}
              </table>

              ${
                data.beschreibung
                  ? `
                <h2 style="font-size:16px;margin-top:26px;">📝 Beschreibung</h2>
                <div style="background:#f9fafc;padding:16px;border-radius:10px;
                  color:#333;white-space:pre-line;">
                  ${data.beschreibung}
                </div>
              `
                  : ""
              }

              <h2 style="font-size:16px;margin-top:26px;">🏷️ Kategorie & Stichwörter</h2>
              <table width="100%">
                ${field("Kategorie", data.kategorie)}
                ${[1,2,3,4,5,6,7]
                  .map(n => field(`Stichwort ${n}`, data[`stichwort_${n}`]))
                  .join("")}
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td align="center" style="padding-top:32px;font-size:12px;color:#999;">
              © ${new Date().getFullYear()} Publishing by 4aCe<br />
              Diese E-Mail wurde automatisch generiert.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
}

