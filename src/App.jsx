import { useState } from "react";
import heic2any from "heic2any";
import QRCode from "qrcode";
import "./App.css";

const builderTitles = [
  "CODE NOMAD",
  "AI ALCHEMIST",
  "PIXEL ARCHITECT",
  "TERMINAL WIZARD",
  "PRODUCT HACKER",
  "FULL STACK MAVERICK",
  "DIGITAL EXPLORER",
  "SHIP FAST BUILDER",
];

const builderClasses = [
  "AI BUILDER",
  "WEB WIZARD",
  "CODE EXPLORER",
  "PRODUCT MAKER",
  "TECH CREATOR",
];

function App() {
  const [photo, setPhoto] = useState(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [stack, setStack] = useState("");

 const [title, setTitle] = useState("");
const [builderClass, setBuilderClass] = useState("");
const [builderId, setBuilderId] = useState("");
const [qrCode, setQrCode] = useState("");

const [generated, setGenerated] = useState(false);
const [processing, setProcessing] = useState(false);

  /* ============================
     PHOTO UPLOAD
  ============================ */

  const handlePhoto = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setProcessing(true);

    try {
      let imageFile = file;

      const isHEIC =
        file.type === "image/heic" ||
        file.type === "image/heif" ||
        file.name.toLowerCase().endsWith(".heic") ||
        file.name.toLowerCase().endsWith(".heif");

      if (isHEIC) {
        const converted = await heic2any({
          blob: file,
          toType: "image/jpeg",
          quality: 0.9,
        });

        imageFile = Array.isArray(converted)
          ? converted[0]
          : converted;
      }

      const imageUrl = URL.createObjectURL(imageFile);

      setPhoto(imageUrl);
      setGenerated(false);
    } catch (error) {
      console.error("Photo error:", error);

      alert(
        "Could not process this image. Please use JPG, PNG or HEIC."
      );
    } finally {
      setProcessing(false);
    }
  };

  /* ============================
     GENERATE BUILDER CARD
  ============================ */

const generateCard = async () => {
  if (!photo) {
    alert("Please upload your photo.");
    return;
  }

  if (!name.trim()) {
    alert("Please enter your name.");
    return;
  }

  if (!role.trim()) {
    alert("Please enter your role.");
    return;
  }

  const randomTitle =
    builderTitles[
      Math.floor(Math.random() * builderTitles.length)
    ];

  const randomClass =
    builderClasses[
      Math.floor(Math.random() * builderClasses.length)
    ];

  const randomId =
    "HH-GOA-" +
    Math.floor(1000 + Math.random() * 9000);

  /*
    Create the builder information first.
  */

  const qrData = `
HH GOA 2026
HACKER HOUSE

BUILDER
${name}

ROLE
${role}

STACK
${stack || "Builder"}

BUILDER TITLE
${randomTitle}

BUILDER CLASS
${randomClass}

BUILDER ID
#${randomId}

BUILD • SHIP • REPEAT
#FrameInGoa
  `.trim();

  try {
    /*
      Generate a real QR code.
    */

    const qrImage = await QRCode.toDataURL(
      qrData,
      {
        width: 220,
        margin: 2,
        errorCorrectionLevel: "H",
      }
    );

    setTitle(randomTitle);
    setBuilderClass(randomClass);
    setBuilderId(randomId);

    setQrCode(qrImage);

    setGenerated(true);

  } catch (error) {
    console.error("QR generation failed:", error);

    alert("Could not generate QR code.");
  }
};
  /* ============================
     DOWNLOAD CARD
  ============================ */

  const downloadCard = async () => {
    if (!photo) {
      alert("Please upload your photo first.");
      return;
    }

    try {
      const canvas = document.createElement("canvas");

      /*
        2x export resolution
        Card ratio ≈ 0.70
      */

      const width = 1000;
      const height = 1428;

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");

      if (!ctx) {
        throw new Error("Canvas is not supported.");
      }

      /* =========================
         BACKGROUND
      ========================= */

      ctx.fillStyle = "#f8edcf";
      ctx.fillRect(0, 0, width, height);

      /* =========================
         OUTER GREEN BORDER
      ========================= */

      ctx.strokeStyle = "#083d29";
      ctx.lineWidth = 28;

      ctx.beginPath();
      ctx.roundRect(
        14,
        14,
        width - 28,
        height - 28,
        42
      );
      ctx.stroke();

      /* =========================
         INNER YELLOW BORDER
      ========================= */

      ctx.strokeStyle = "#f5d84a";
      ctx.lineWidth = 6;

      ctx.beginPath();
      ctx.roundRect(
        35,
        35,
        width - 70,
        height - 70,
        28
      );
      ctx.stroke();

      /* =========================
         HEADER
      ========================= */

      ctx.fillStyle = "#083d29";
      ctx.fillRect(35, 35, width - 70, 145);

      /* HH box */

      ctx.fillStyle = "#e92559";

      ctx.beginPath();
      ctx.roundRect(
        65,
        58,
        85,
        85,
        15
      );
      ctx.fill();

      ctx.fillStyle = "#f5d84a";
      ctx.font = "bold 35px Arial";
      ctx.textAlign = "center";

      ctx.fillText(
        "HH",
        107,
        113
      );

      /* Header text */

      ctx.fillStyle = "#fff4d4";
      ctx.textAlign = "left";

      ctx.font = "bold 35px Arial";

      ctx.fillText(
        "HACKER HOUSE",
        180,
        90
      );

      ctx.fillStyle = "#f5d84a";
      ctx.font = "bold 22px Arial";

      ctx.fillText(
        "GOA • INDIA",
        180,
        125
      );

      /* Year */

      ctx.fillStyle = "#e92559";
      ctx.font = "bold 28px Arial";
      ctx.textAlign = "right";

      ctx.fillText(
        "2026",
        width - 70,
        105
      );

      /* =========================
         SMALL DECORATIONS
      ========================= */

      ctx.fillStyle = "#e92559";
      ctx.font = "bold 28px Arial";
      ctx.textAlign = "left";

      ctx.fillText("✦", 70, 225);
      ctx.fillText("✧", 900, 250);

      ctx.fillStyle = "#083d29";
      ctx.font = "20px Arial";

      ctx.fillText("~ ~ ~", 770, 220);

      /* =========================
         PHOTO FRAME
      ========================= */

      const photoX = 175;
      const photoY = 230;
      const photoW = 650;
      const photoH = 450;

      const image = new Image();

      image.onload = () => {
        /*
          Photo background
        */

        ctx.fillStyle = "#083d29";

        ctx.beginPath();
        ctx.roundRect(
          photoX - 10,
          photoY - 10,
          photoW + 20,
          photoH + 20,
          24
        );
        ctx.fill();

        /*
          Clip photo
        */

        ctx.save();

        ctx.beginPath();

        ctx.roundRect(
          photoX,
          photoY,
          photoW,
          photoH,
          18
        );

        ctx.clip();

        const imageRatio =
          image.width / image.height;

        const boxRatio =
          photoW / photoH;

        let sourceWidth = image.width;
        let sourceHeight = image.height;
        let sourceX = 0;
        let sourceY = 0;

        if (imageRatio > boxRatio) {
          sourceWidth =
            image.height * boxRatio;

          sourceX =
            (image.width - sourceWidth) / 2;
        } else {
          sourceHeight =
            image.width / boxRatio;

          sourceY =
            (image.height - sourceHeight) / 2;
        }

        ctx.drawImage(
          image,
          sourceX,
          sourceY,
          sourceWidth,
          sourceHeight,
          photoX,
          photoY,
          photoW,
          photoH
        );

        ctx.restore();

        /*
          Photo label
        */

        ctx.fillStyle = "#e92559";

        ctx.beginPath();

        ctx.roundRect(
          photoX + 20,
          photoY + photoH - 55,
          125,
          36,
          8
        );

        ctx.fill();

        ctx.fillStyle = "#fff4d4";
        ctx.font = "bold 16px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
          "BUILDER",
          photoX + 82,
          photoY + photoH - 31
        );

        /* =========================
           NAME
        ========================= */

        ctx.fillStyle = "#083d29";

        ctx.beginPath();

        ctx.roundRect(
          120,
          720,
          width - 240,
          78,
          18
        );

        ctx.fill();

        ctx.fillStyle = "#fff4d4";
        ctx.font = "bold 35px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
          name.toUpperCase(),
          width / 2,
          770
        );

        /* =========================
           ROLE
        ========================= */

        ctx.fillStyle = "#f5d84a";

        ctx.beginPath();

        ctx.roundRect(
          205,
          825,
          width - 410,
          58,
          18
        );

        ctx.fill();

        ctx.strokeStyle = "#083d29";
        ctx.lineWidth = 3;

        ctx.stroke();

        ctx.fillStyle = "#e92559";
        ctx.font = "bold 18px Arial";

        ctx.fillText(
          role.toUpperCase(),
          width / 2,
          862
        );

        /* =========================
           INFO AREA
        ========================= */

        const infoY = 925;
        const infoW = 270;
        const infoH = 170;

        const infoX = [
          60,
          365,
          670,
        ];

        /* Dividers */

        ctx.strokeStyle = "#e92559";
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 7]);

        ctx.beginPath();
        ctx.moveTo(345, infoY);
        ctx.lineTo(345, infoY + infoH);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(650, infoY);
        ctx.lineTo(650, infoY + infoH);
        ctx.stroke();

        ctx.setLineDash([]);

        /* Column 1 */

        ctx.fillStyle = "#e92559";
        ctx.font = "bold 15px Arial";

        ctx.textAlign = "center";

        ctx.fillText(
          "BUILDER CLASS",
          infoX[0] + infoW / 2,
          infoY + 25
        );

        ctx.fillStyle = "#083d29";
        ctx.font = "bold 21px Arial";

        ctx.fillText(
          builderClass,
          infoX[0] + infoW / 2,
          infoY + 75
        );

        /* Column 2 */

        ctx.fillStyle = "#e92559";
        ctx.font = "bold 15px Arial";

        ctx.fillText(
          "STACK",
          infoX[1] + infoW / 2,
          infoY + 25
        );

        ctx.fillStyle = "#083d29";
        ctx.font = "bold 16px Arial";

        const stackText =
          stack || "BUILDER";

        const stackParts =
          stackText.split("•");

        stackParts
          .slice(0, 3)
          .forEach((part, index) => {
            ctx.fillText(
              part.trim().toUpperCase(),
              infoX[1] + infoW / 2,
              infoY + 65 + index * 30
            );
          });

        /* Column 3 */

        ctx.fillStyle = "#e92559";
        ctx.font = "bold 15px Arial";

        ctx.fillText(
          "BUILDER TITLE",
          infoX[2] + infoW / 2,
          infoY + 25
        );

        ctx.fillStyle = "#083d29";
        ctx.font = "bold 17px Arial";

        ctx.fillText(
          title,
          infoX[2] + infoW / 2,
          infoY + 75
        );

        /* =========================
           BUILDER ID
        ========================= */

        ctx.fillStyle = "#083d29";
        ctx.font = "bold 16px Arial";
        ctx.textAlign = "left";

        ctx.fillText(
          "BUILDER ID",
          70,
          1150
        );

        ctx.fillStyle = "#e92559";
        ctx.font = "bold 19px Arial";

        ctx.fillText(
          `# ${builderId}`,
          70,
          1180
        );

        /* =========================
           BARCODE
        ========================= */

        let barcodeX = 650;

        for (let i = 0; i < 35; i++) {
          const barWidth =
            i % 4 === 0 ? 6 : 3;

          ctx.fillStyle = "#083d29";

          ctx.fillRect(
            barcodeX,
            1135,
            barWidth,
            60
          );

          barcodeX +=
            barWidth + 5;
        }

        /* =========================
           GOA DECORATION
        ========================= */

        ctx.fillStyle = "#083d29";
        ctx.font = "45px Arial";
        ctx.textAlign = "left";

        ctx.fillText(
          "🌴",
          65,
          1260
        );

        ctx.textAlign = "right";

        ctx.fillText(
          "🌴",
          width - 65,
          1260
        );

        /* =========================
           FOOTER
        ========================= */

        ctx.fillStyle = "#e92559";

        ctx.beginPath();

        ctx.roundRect(
          120,
          1260,
          width - 240,
          75,
          20
        );

        ctx.fill();

        ctx.fillStyle = "#fff4d4";

        ctx.font = "bold 27px Arial";

        ctx.textAlign = "center";

        ctx.fillText(
          "BUILD • SHIP • REPEAT",
          width / 2,
          1308
        );

        /* =========================
           HASHTAG
        ========================= */

        ctx.fillStyle = "#083d29";
        ctx.font = "bold 22px Arial";

        ctx.fillText(
          "#FRAMEINGOA",
          width / 2,
          1370
        );

        /* =========================
           DOWNLOAD
        ========================= */

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              alert(
                "Could not create the image."
              );
              return;
            }

            const url =
              URL.createObjectURL(blob);

            const link =
              document.createElement("a");

            link.href = url;

            link.download =
              "HH-Goa-2026-Builder-ID.png";

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            setTimeout(() => {
              URL.revokeObjectURL(url);
            }, 1000);
          },
          "image/png"
        );
      };

      image.onerror = () => {
        alert(
          "Could not load your uploaded photo."
        );
      };

      image.src = photo;

    } catch (error) {
      console.error(
        "Download error:",
        error
      );

      alert(
        "Could not download the ID card."
      );
    }
  };

  /* ============================
     SHARE ON X
  ============================ */

  const shareOnX = () => {
    const text =
      `🌴 I'm a HH Goa 2026 Builder!\n\n` +
      `${name} • ${role}\n` +
      `${title}\n\n` +
      `Building, shipping & creating from paradise.\n\n` +
      `#FrameInGoa #HHGoa2026`;

    const url =
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(text);

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* ============================
     RESET
  ============================ */

  const reset = () => {
    setPhoto(null);
    setName("");
    setRole("");
    setStack("");

    setTitle("");
    setBuilderClass("");
    setBuilderId("");

    setGenerated(false);
  };

  return (
    <div className="app">

      {/* ==========================
          WEBSITE HEADER
      ========================== */}

      <header className="site-header">

        <div className="site-logo">
          HH
        </div>

        <div className="site-brand">

          <span>
            HACKER HOUSE
          </span>

          <strong>
            GOA 2026
          </strong>

        </div>

        <div className="header-hashtag">
          #FrameInGoa
        </div>

      </header>

      {/* ==========================
          INTRO
      ========================== */}

      {!generated && (
        <section className="intro">

          <div className="intro-tag">
            BUILDER ID GENERATOR
          </div>

          <h1>
            YOUR
            <span> GOA </span>
            BUILDER ID.
          </h1>

          <p>
            Upload your photo. Add your role and
            stack. Get your HH Goa 2026 builder
            identity card in seconds.
          </p>

        </section>
      )}

      {/* ==========================
          FORM
      ========================== */}

      {!generated && (
        <main className="builder-workspace">

          {/* PHOTO */}

          <section className="input-panel">

            <div className="section-number">
              01
            </div>

            <h2>
              Upload Photo
            </h2>

            <label className="upload-area">

              {photo ? (
                <div className="uploaded-photo">

                  <img
                    src={photo}
                    alt="Uploaded"
                  />

                  <div className="photo-overlay">
                    CHANGE PHOTO
                  </div>

                </div>
              ) : (
                <div className="upload-placeholder">

                  <div className="upload-circle">
                    +
                  </div>

                  <strong>
                    DROP YOUR PHOTO
                  </strong>

                  <span>
                    or click to browse
                  </span>

                  <small>
                    JPG · PNG · HEIC
                  </small>

                </div>
              )}

              <input
                type="file"
                accept="
                  image/jpeg,
                  image/png,
                  image/heic,
                  image/heif,
                  .jpg,
                  .jpeg,
                  .png,
                  .heic,
                  .heif
                "
                onChange={handlePhoto}
                hidden
              />

            </label>

            {processing && (
              <div className="processing">
                PROCESSING PHOTO...
              </div>
            )}

          </section>

          {/* DETAILS */}

          <section className="input-panel">

            <div className="section-number">
              02
            </div>

            <h2>
              Builder Details
            </h2>

            <div className="form">

              <label>
                <span>
                  YOUR NAME
                </span>

                <input
                  type="text"
                  placeholder="your Name"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                />
              </label>

              <label>
                <span>
                  YOUR ROLE
                </span>

                <input
                  type="text"
                  placeholder="your Role"
                  value={role}
                  onChange={(e) =>
                    setRole(e.target.value)
                  }
                />
              </label>

              <label>
                <span>
                  YOUR STACK
                </span>

                <input
                  type="text"
                  placeholder="your Stack"
                  value={stack}
                  onChange={(e) =>
                    setStack(e.target.value)
                  }
                />
              </label>

              <button
                className="generate-button"
                onClick={generateCard}
                disabled={processing}
              >
                {processing
                  ? "PROCESSING..."
                  : "GENERATE MY ID →"}
              </button>

            </div>

          </section>

        </main>
      )}

      {/* ==========================
          GENERATED CARD
      ========================== */}

      {generated && (
        <main className="result">

          <div className="result-heading">

            <div>
              YOUR ID IS READY
            </div>

            <h1>
              WELCOME,
              <span> BUILDER.</span>
            </h1>

          </div>

          <div className="card-stage">

            <div
              id="builder-card"
              className="builder-card"
            >

              {/* CARD HEADER */}

              <div className="id-header">

                <div className="id-brand">

                  <div className="id-logo">
                    HH
                  </div>

                  <div>
                    <strong>
                      HACKER HOUSE
                    </strong>

                    <span>
                      BUILDER COMMUNITY
                    </span>
                  </div>

                </div>

                <div className="id-event">

                  <strong>
                    GOA
                  </strong>

                  <span>
                    2026
                  </span>

                </div>

              </div>

              {/* DECORATION */}

              <div className="top-decoration">

                <span>
                  ✦
                </span>

                <span>
                  GOA • INDIA
                </span>

                <span>
                  ✦
                </span>

              </div>

              {/* PHOTO */}

              <div className="id-photo-wrapper">

                <div className="id-photo">

                  <img
                    src={photo}
                    alt={name}
                  />

                </div>

                <div className="photo-label">
                  BUILDER
                </div>

              </div>

              {/* NAME */}

              <div className="identity">

                <h2>
                  {name}
                </h2>

                <div className="role-pill">
                  ⚡ {role.toUpperCase()} ⚡
                </div>

              </div>

              {/* ID */}

              <div className="id-number">

                <span>
                  BUILDER ID
                </span>

                <strong>
                  # {builderId}
                </strong>

              </div>

              {/* INFORMATION */}

              <div className="id-information">

                <div className="info-item">

                  <span>
                    STACK
                  </span>

                  <strong>
                    {stack || "BUILDER"}
                  </strong>

                </div>

                <div className="info-item">

                  <span>
                    BUILDER TITLE
                  </span>

                  <strong className="pink">
                    {title}
                  </strong>

                </div>

                <div className="info-item">

                  <span>
                    BUILDER CLASS
                  </span>

                  <strong>
                    {builderClass}
                  </strong>

                </div>

              </div>

              {/* LOWER SECTION */}

              <div className="id-lower">

  <div className="build-motto">

    <small>
      BUILDER MODE
    </small>

    <strong>
      BUILD
      <span> • </span>
      SHIP
      <span> • </span>
      REPEAT
    </strong>

    <small className="scan-hint">
      SCAN TO VIEW ID
    </small>

  </div>

  <div className="qr-section">

    {qrCode && (
      <img
        src={qrCode}
        alt="HH Goa Builder QR"
        className="qr-code"
      />
    )}

  </div>

</div>
               <div className="qr-section">

  {qrCode && (
    <img
      src={qrCode}
      alt="Builder QR Code"
      className="qr-code"
    />
  )}

  <div className="qr-text">
    <strong>SCAN BUILDER ID</strong>
    <span>
      Verify this builder's
      HH Goa 2026 identity
    </span>
  </div>

</div>

              {/* DECORATIVE PALMS */}

              <div className="card-palm palm-left">
                🌴
              </div>

              <div className="card-palm palm-right">
                🌴
              </div>

              {/* FOOTER */}

              <div className="id-footer">

                <span>
                  HH GOA 2026
                </span>

                <strong>
                  #FRAMEINGOA
                </strong>

                <span>
                  BUILD FROM PARADISE
                </span>

              </div>

            </div>

          </div>

          {/* ACTIONS */}

          <div className="actions">

            <button
              className="download-button"
              onClick={downloadCard}
            >
              ↓ DOWNLOAD ID
            </button>

            <button
              className="x-button"
              onClick={shareOnX}
            >
              𝕏 SHARE ON X
            </button>

          </div>

          <button
            className="again-button"
            onClick={reset}
          >
            ← CREATE ANOTHER ID
          </button>

        </main>
      )}

      {/* FOOTER */}

      <footer className="site-footer">

        <span>
          HH GOA 2026
        </span>

        <span>
          BUILD • SHIP • REPEAT
        </span>

        <span>
          #FrameInGoa
        </span>

      </footer>

    </div>
  );
}

export default App;