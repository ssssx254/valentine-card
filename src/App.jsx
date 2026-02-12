import { useMemo, useState } from "react";

export default function App() {
  const GIFS = useMemo(
    () => ({
      ask: new URL("./assets/ask.gif", import.meta.url).href,
      hug: new URL("./assets/hug.gif", import.meta.url).href,
      sad: [
        new URL("./assets/sad1.gif", import.meta.url).href,
        new URL("./assets/sad2.gif", import.meta.url).href,
        new URL("./assets/sad3.gif", import.meta.url).href,
        new URL("./assets/sad4.gif", import.meta.url).href,
        new URL("./assets/sad5.gif", import.meta.url).href,
        new URL("./assets/sad6.gif", import.meta.url).href,
      ],
    }),
    []
  );

  const NO_TEXTS = [
    "Итгэлтэй байна уу бүсгүй?",
    "Нээрэээ юуу:",
    "Гомдлооо дааануууу",
    "Муугай",
    "Жи ч гомдоожиндаа",
    "Идүүлэв тийм дээр дар",
  ];

  const [noClicks, setNoClicks] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const currentGif = useMemo(() => {
    if (accepted) return GIFS.hug;
    if (noClicks === 0) return GIFS.ask;
    return GIFS.sad[(noClicks - 1) % GIFS.sad.length];
  }, [accepted, noClicks, GIFS]);

  const noText = useMemo(() => {
    if (accepted) return "Диймэээээ";
    if (noClicks === 0) return "Үгүй шүү";
    return NO_TEXTS[(noClicks - 1) % NO_TEXTS.length];
  }, [accepted, noClicks]);

  // ✅ Tomrolt
const baseW = 760;
const basePadY = 44;
const basePadX = 56;

const yesScale = accepted ? 1 : Math.min(1 + noClicks * 0.33, 4.2);
const cardW    = accepted ? baseW : Math.min(baseW + noClicks * 80, 1180);
const cardPadY = accepted ? basePadY : Math.min(basePadY + noClicks * 6, 70);
const cardPadX = accepted ? basePadX : Math.min(basePadX + noClicks * 8, 96);

// YES томрох тусам NO-г баруун тийш түлхэнэ (accepted үед 0)
const noPushX  = accepted ? 0 : Math.min(noClicks * 26, 220);
  // ✅ Хамгийн чухал: Title дээр давхарлахгүй болгох “динамик зай”
  const spacerH = 24 + noClicks * 34; // valrequest шиг доош сунаж өснө

  // ✅ Buttons container өөрөө өснө (давхар хамгаалалт)
  const rowMinH = 120 + noClicks * 55;

  const styles = {
    page: {
       height: "100svh",  
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
        overscrollBehavior: "none", // ✅ overscroll/zoom шиг мэдрэмжийг болиулна
      background:
        "radial-gradient(circle at 20% 10%, rgba(255, 255, 255, 0.7), transparent 45%), radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.55), transparent 50%), linear-gradient(180deg, #ffd7de 0%, #ffe6ea 45%, #ffd7de 100%)",
      padding: 24,
      overflow: "hidden",
      position: "relative",
      fontFamily:
        'system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif',
    },
    floatingHearts: {
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      opacity: 0.25,
      backgroundImage:
        "radial-gradient(circle at 10% 30%, rgba(255,105,135,.35) 0 6px, transparent 7px), radial-gradient(circle at 30% 70%, rgba(255,105,135,.30) 0 5px, transparent 6px), radial-gradient(circle at 70% 40%, rgba(255,105,135,.25) 0 7px, transparent 8px), radial-gradient(circle at 85% 75%, rgba(255,105,135,.22) 0 5px, transparent 6px)",
      filter: "blur(0.2px)",
      animation: "floatBg 9s ease-in-out infinite",
    },

   card: {
  width: "min(92vw, " + cardW + "px)",
  background: "rgba(255,255,255,0.82)",
  borderRadius: 22,
  padding: `${cardPadY}px ${cardPadX}px`,
  boxShadow:
    "0 18px 60px rgba(0,0,0,.12), 0 2px 0 rgba(255,255,255,.35) inset",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  transition:
    "width .35s ease, padding .35s ease, box-shadow .35s ease, transform .35s ease",
  textAlign: "center",

  position: "fixed",     // ✅ fixed
  left: "50%",            // ✅ center
  top: "50%",             // ✅ center
  transform: `translate(-50%, -50%) ${accepted ? "scale(1.01)" : "scale(1)"}`,

},

    gifWrap: {
      width: 190,
      height: 190,
      margin: "0 auto 10px",
      display: "grid",
      placeItems: "center",
      transform: "none",
    },
    gif: {
      width: 170,
      height: 170,
      objectFit: "contain",
      userSelect: "none",
      pointerEvents: "none",
      transform: "none",
    },

    title: {
      margin: "8px 0 0px",
      fontSize: "clamp(28px, 3.2vw, 52px)",
      lineHeight: 1.05,
      color: "#ff4f6d",
      fontWeight: 800,
      letterSpacing: "-0.5px",
      textShadow: "0 1px 0 rgba(255,255,255,.6)",
      position: "relative",
      zIndex: 5,
      pointerEvents: "none", // ✅ title дээр дарагдахгүй
    },

    spacer: {
      height: spacerH, // ✅ хамгийн гол нь энэ
    },

    buttonsRow: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: 18,
      marginTop: 0,
      minHeight: rowMinH, // ✅ valrequest шиг card доош өснө
      position: "relative",
      zIndex: 2,
    },

    yesBtn: {
      border: "none",
      cursor: accepted ? "default" : "pointer",
      background: "linear-gradient(180deg, #2fe17b 0%, #22c55e 100%)",
      color: "white",
      fontWeight: 800,
      borderRadius: 26,
      padding: "18px 44px",
      boxShadow: "0 12px 28px rgba(34,197,94,.35)",
      transform: `scale(${accepted ? 1.05 : yesScale})`,
      transformOrigin: "center",
      transition: "transform .28s ease",
      zIndex: 1,
      fontSize: "clamp(18px, 2.1vw, 32px)",
      minWidth: 160,
    },

    noBtn: {
      border: "none",
      cursor: accepted ? "default" : "pointer",
      background: "linear-gradient(180deg, #ff5a4d 0%, #e23a2e 100%)",
      color: "white",
      fontWeight: 800,
      borderRadius: 999,
      padding: "14px 26px",
      boxShadow: "0 10px 22px rgba(226,58,46,.25)",
      transition: "transform .28s ease, filter .28s ease",
      transform: `translateX(${accepted ? 0 : noPushX}px)`,
      zIndex: 3,
      whiteSpace: "nowrap",
      fontSize: 16,
      maxWidth: "min(40vw, 280px)",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },

    acceptedText: {
      marginTop: 14,
      fontSize: 18,
      fontWeight: 700,
      color: "#0f172a",
      opacity: 0.9,
    },

  styleTag: `
  html, body {
    height: 100%;
    margin: 0;
    overflow: hidden;   /* ✅ томроход доош scroll үүсэхгүй */
  }
  #root { height: 100%; }

  @keyframes floatBg {
    0% { transform: translateY(0px) }
    50% { transform: translateY(-10px) }
    100% { transform: translateY(0px) }
  }
`,

  };

  const onNo = () => {
    if (accepted) return;
    setNoClicks((c) => c + 1);
  };

  const onYes = () => {
  setAccepted(true);
  setNoClicks(0); // ✅ буцааж тэглэнэ (card/yes томролт бүгд унтарна)
};


  return (
    <div style={styles.page}>
      <style>{styles.styleTag}</style>
      <div style={styles.floatingHearts} />

      <div style={styles.card}>
        <div style={styles.gifWrap}>
          <img style={styles.gif} src={currentGif} alt="gif" />
        </div>

        <div style={styles.title}>Миний Валентин болох уу хонгор минь❤️</div>

        {/* ✅ Title дээр давхарлахгүй зай */}
        <div style={styles.spacer} />

        <div style={styles.buttonsRow}>
          <button style={styles.yesBtn} onClick={onYes} disabled={accepted}>
            Дэгии❤️
          </button>

          <button style={styles.noBtn} onClick={onNo} disabled={accepted}>
            {noText}
          </button>
        </div>

        {accepted && (
          <div style={styles.acceptedText}>Хайртай жүү Валентины баярын мэнд хайраас нь өгж байгаа бэлэг жүү❤️</div>
        )}
      </div>
    </div>
  );
}
