import { useState, useEffect, useRef } from "react";

const QUESTIONS = [
  {
    id: "industry",
    system: null,
    question: "What type of business do you run?",
    type: "select",
    options: [
      "Coaching / Consulting",
      "Agency / Creative Services",
      "E-commerce / Online Shop",
      "Education / Training",
      "Health / Wellness",
      "Food / Restaurant",
      "Real Estate",
      "Tech / Software",
      "Beauty / Fashion",
      "Other Services",
    ],
  },
  {
    id: "revenue",
    system: null,
    question: "What's your current monthly revenue range?",
    type: "select",
    options: [
      "Not yet earning",
      "Under 500,000 TZS",
      "500K - 2M TZS",
      "2M - 5M TZS",
      "5M - 15M TZS",
      "Above 15M TZS",
    ],
  },
  {
    id: "lead_capture",
    system: "lead_capture",
    question:
      "When someone new shows interest in your business, what happens?",
    type: "select",
    options: [
      "I respond when I see the message, no specific process",
      "I save their number and follow up when I remember",
      "I have a form or landing page that collects their info",
      "They enter an automated system that captures and organizes their details",
    ],
    scores: [1, 2, 3, 4],
  },
  {
    id: "followup",
    system: "followup",
    question:
      "How do you stay in touch with someone who showed interest but didn't buy?",
    type: "select",
    options: [
      "I usually don't follow up",
      "I follow up once or twice if I remember",
      "I have a WhatsApp list or broadcast I send to occasionally",
      "I have a structured follow-up sequence with specific timing",
    ],
    scores: [1, 2, 3, 4],
  },
  {
    id: "sales",
    system: "sales",
    question: "How does a sale actually close in your business?",
    type: "select",
    options: [
      "It happens randomly when someone is ready",
      "I explain what I offer when asked and hope they buy",
      "I have a pitch or offer I present, but no set process",
      "I have a clear sales conversation or funnel with defined steps",
    ],
    scores: [1, 2, 3, 4],
  },
  {
    id: "delivery",
    system: "delivery",
    question: "After someone pays, how do they receive what they bought?",
    type: "select",
    options: [
      "I figure it out each time based on the client",
      "I have a rough process but it changes often",
      "I have templates and steps I mostly follow",
      "I have a documented process that works the same way every time",
    ],
    scores: [1, 2, 3, 4],
  },
  {
    id: "retention",
    system: "retention",
    question: "What happens after a client finishes working with you?",
    type: "select",
    options: [
      "Nothing really, I move on to the next one",
      "I check in sometimes if I remember",
      "I occasionally send updates or offers to past clients",
      "I have a system that keeps past clients engaged and coming back",
    ],
    scores: [1, 2, 3, 4],
  },
  {
    id: "visibility",
    system: "visibility",
    question: "How do new people find your business consistently?",
    type: "select",
    options: [
      "Mostly word of mouth, I don't control it",
      "I post on social media when I feel like it",
      "I post regularly but without a clear content strategy",
      "I have a content system that consistently brings in new attention",
    ],
    scores: [1, 2, 3, 4],
  },
  {
    id: "team_size",
    system: null,
    question: "How many people work in your business?",
    type: "select",
    options: [
      "Just me",
      "2-3 people",
      "4-10 people",
      "More than 10",
    ],
  },
  {
    id: "biggest_challenge",
    system: null,
    question: "What feels like your biggest bottleneck right now?",
    type: "select",
    options: [
      "Getting enough leads and visibility",
      "Converting interested people into paying clients",
      "Delivering consistently without burning out",
      "Keeping clients and getting repeat business",
      "Everything feels manual and I can't scale",
    ],
  },
];

const SYSTEMS = {
  lead_capture: {
    name: "Lead Capture System",
    tagline: "How prospects enter your world",
    weak: "Right now, potential clients are reaching out and falling through the cracks. Every unanswered DM, every unsaved contact is revenue that walked away. Without a system to capture interest the moment it appears, you're relying on your memory to run your pipeline. Memory is not a business system.",
    strong: "Your lead capture is solid. People who show interest are being collected and organized. The next question is whether you're doing enough with those leads once you have them.",
    icon: "01",
  },
  followup: {
    name: "Follow-up System",
    tagline: "How you nurture before the sale",
    weak: "Most people don't buy the first time they hear about you. They need to see you again, hear from you again, trust you a little more. Without a follow-up system, you're leaving the sale to chance. The businesses that win are the ones that stay in the conversation after the first contact.",
    strong: "You're staying in touch with potential clients after first contact. That persistence is rare and valuable. Make sure your follow-up content actually moves people closer to buying, not just keeping you visible.",
    icon: "02",
  },
  sales: {
    name: "Sales Conversion System",
    tagline: "How money actually changes hands",
    weak: "If your sales process depends on the mood of the conversation, you don't have a process. You have a personality. That works until you're tired, busy, or trying to scale. A real sales system means someone can walk through the same steps and reach the same outcome regardless of who's selling.",
    strong: "You have structure around how sales happen. That's a significant advantage. The next level is making that process repeatable by anyone on your team, not just you.",
    icon: "03",
  },
  delivery: {
    name: "Service Delivery System",
    tagline: "How the client gets what they paid for",
    weak: "If every client experience is different, you're not running a business. You're freelancing with extra steps. Inconsistent delivery creates inconsistent results, which creates inconsistent referrals. The businesses that grow are the ones where the client experience is predictable and reliable.",
    strong: "Your delivery is systematized. Clients know what to expect, and you can fulfill without reinventing the process each time. That's the foundation for scaling.",
    icon: "04",
  },
  retention: {
    name: "Client Retention System",
    tagline: "How you keep clients coming back",
    weak: "Acquiring a new client costs five to seven times more than keeping an existing one. If you have no system for engaging past clients, you're spending all your energy on the most expensive part of business growth while ignoring the easiest revenue sitting in your contact list.",
    strong: "You're actively maintaining relationships with past clients. That's a revenue engine most businesses completely ignore. Keep building on this.",
    icon: "05",
  },
  visibility: {
    name: "Visibility System",
    tagline: "How new people find you consistently",
    weak: "Posting when you feel inspired is not a visibility strategy. If your content output depends on motivation, your business growth depends on your mood. A visibility system means new people discover you every week whether you feel like creating or not.",
    strong: "You have a consistent visibility engine running. That puts you ahead of most businesses who rely on sporadic effort. Focus on making that system more efficient so it takes less of your time.",
    icon: "06",
  },
};

const FONTS_LINK =
  "https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,700&family=Instrument+Serif:ital@0;1&display=swap";

const SUBMISSION_SOURCE = "zillim-diagnostic";
const GOOGLE_SHEETS_WEB_APP_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL?.trim() || "";

async function sendSubmissionToGoogleSheets(payload) {
  if (!GOOGLE_SHEETS_WEB_APP_URL) {
    console.warn(
      "Google Sheets collector is not configured. Set VITE_GOOGLE_SHEETS_WEB_APP_URL to enable submission storage."
    );
    return;
  }

  await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(payload),
  });
}

function getClientContext() {
  if (typeof window === "undefined") {
    return {
      pageUrl: "",
      referrer: "",
      userAgent: "",
      language: "",
      timezone: "",
    };
  }

  return {
    pageUrl: window.location.href,
    referrer: document.referrer || "",
    userAgent: window.navigator.userAgent || "",
    language: window.navigator.language || "",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
  };
}

function getOverallGrade(scores) {
  const avg =
    Object.values(scores).reduce((a, b) => a + b, 0) /
    Object.values(scores).length;
  if (avg >= 3.5) return { grade: "A", label: "Systems-Ready", color: "#2a9d6e" };
  if (avg >= 2.5) return { grade: "B", label: "Foundation Built", color: "#d4a23a" };
  if (avg >= 1.8) return { grade: "C", label: "Gaps to Close", color: "#c97b2a" };
  return { grade: "D", label: "Running on Manual", color: "#c0392b" };
}

function GaugeRing({ score, size = 80 }) {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = (score / 4) * 100;
  const offset = circumference - (pct / 100) * circumference;
  const color =
    score >= 3.5 ? "#2a9d6e" : score >= 2.5 ? "#d4a23a" : score >= 1.8 ? "#c97b2a" : "#c0392b";

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="5"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.2s ease" }}
      />
    </svg>
  );
}

export default function ZillimDiagnostic() {
  const [screen, setScreen] = useState("landing");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [contactInfo, setContactInfo] = useState({ name: "", phone: "", email: "" });
  const [scores, setScores] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [animateIn, setAnimateIn] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS_LINK;
    document.head.appendChild(link);
  }, []);

  const transition = (callback) => {
    setAnimateIn(false);
    setTimeout(() => {
      callback();
      setAnimateIn(true);
    }, 300);
  };

  const handleAnswer = (questionId, answer, scoreVal) => {
    const newAnswers = { ...answers, [questionId]: answer };
    setAnswers(newAnswers);

    const q = QUESTIONS[currentQ];
    if (q.system && scoreVal) {
      setScores((prev) => ({ ...prev, [q.system]: scoreVal }));
    }

    if (currentQ < QUESTIONS.length - 1) {
      transition(() => setCurrentQ(currentQ + 1));
    } else {
      transition(() => setScreen("contact"));
    }
  };

  const handleContactSubmit = async () => {
    if (!contactInfo.name.trim() || !contactInfo.phone.trim() || isSubmitting) return;

    const payload = {
      source: SUBMISSION_SOURCE,
      contact: contactInfo,
      answers,
      scores,
      overallGrade,
      weakSystems: weakSystems.map(([key, value]) => ({
        key,
        score: value,
        name: SYSTEMS[key].name,
      })),
      strongSystems: strongSystems.map(([key, value]) => ({
        key,
        score: value,
        name: SYSTEMS[key].name,
      })),
      clientContext: getClientContext(),
      timestamp: new Date().toISOString(),
    };

    console.log("DIAGNOSTIC_DATA:", JSON.stringify(payload, null, 2));

    setIsSubmitting(true);

    try {
      await sendSubmissionToGoogleSheets(payload);
    } catch (error) {
      console.error("Failed to send diagnostic data to Google Sheets.", error);
    } finally {
      setIsSubmitting(false);
    }

    transition(() => setScreen("results"));
  };

  const weakSystems = Object.entries(scores)
    .filter(([, v]) => v <= 2)
    .sort((a, b) => a[1] - b[1]);
  const strongSystems = Object.entries(scores).filter(([, v]) => v >= 3);

  const overallGrade = Object.keys(scores).length > 0 ? getOverallGrade(scores) : null;

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100vh",
        background: "#0c0f14",
        color: "#e8e4df",
        fontFamily: "'DM Sans', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle background texture */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at 20% 0%, rgba(42,157,110,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(212,162,58,0.04) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: "20px 20px 40px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 0 24px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            marginBottom: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 20,
                letterSpacing: "0.02em",
                color: "#e8e4df",
              }}
            >
              Zillim
            </span>
            <span
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.3)",
                marginLeft: 10,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              Systems Diagnostic
            </span>
          </div>
          {screen === "questions" && (
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", fontWeight: 500 }}>
              {currentQ + 1} / {QUESTIONS.length}
            </span>
          )}
        </div>

        {/* LANDING SCREEN */}
        {screen === "landing" && (
          <div
            style={{
              opacity: animateIn ? 1 : 0,
              transform: animateIn ? "translateY(0)" : "translateY(12px)",
              transition: "all 0.5s ease",
            }}
          >
            <div style={{ marginBottom: 48 }}>
              <h1
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: "clamp(32px, 8vw, 44px)",
                  fontWeight: 400,
                  lineHeight: 1.15,
                  margin: "0 0 20px",
                  color: "#f0ece6",
                }}
              >
                Is your business
                <br />
                <span style={{ fontStyle: "italic", color: "#d4a23a" }}>
                  built to grow?
                </span>
              </h1>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,0.55)",
                  margin: 0,
                  maxWidth: 420,
                }}
              >
                Most businesses don't fail from a lack of effort. They fail from
                a lack of systems. Take this 2-minute diagnostic to see exactly
                where your business has gaps.
              </p>
            </div>

            <div style={{ marginBottom: 48 }}>
              {[
                "See which of the 6 core business systems you're missing",
                "Get a personalized gap analysis for your specific business",
                "Understand what to fix first before adding any tools or AI",
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Instrument Serif', serif",
                      fontSize: 18,
                      color: "#2a9d6e",
                      fontStyle: "italic",
                      lineHeight: 1.4,
                      flexShrink: 0,
                      width: 24,
                      textAlign: "center",
                    }}
                  >
                    {i + 1}
                  </span>
                  <span
                    style={{
                      fontSize: 14,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.5,
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => transition(() => setScreen("questions"))}
              style={{
                width: "100%",
                padding: "16px 32px",
                background: "#2a9d6e",
                color: "#0c0f14",
                border: "none",
                borderRadius: 6,
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "'DM Sans', sans-serif",
                cursor: "pointer",
                letterSpacing: "0.02em",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#33b87e")}
              onMouseLeave={(e) => (e.target.style.background = "#2a9d6e")}
            >
              Start the Diagnostic
            </button>

            <p
              style={{
                textAlign: "center",
                fontSize: 12,
                color: "rgba(255,255,255,0.2)",
                marginTop: 14,
              }}
            >
              Takes about 2 minutes. No fluff.
            </p>
          </div>
        )}

        {/* QUESTIONS SCREEN */}
        {screen === "questions" && (
          <div
            style={{
              opacity: animateIn ? 1 : 0,
              transform: animateIn ? "translateY(0)" : "translateY(12px)",
              transition: "all 0.35s ease",
            }}
          >
            {/* Progress bar */}
            <div
              style={{
                height: 2,
                background: "rgba(255,255,255,0.06)",
                borderRadius: 2,
                marginBottom: 40,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${((currentQ + 1) / QUESTIONS.length) * 100}%`,
                  background: "linear-gradient(90deg, #2a9d6e, #d4a23a)",
                  borderRadius: 2,
                  transition: "width 0.5s ease",
                }}
              />
            </div>

            <h2
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: "clamp(22px, 5.5vw, 28px)",
                fontWeight: 400,
                lineHeight: 1.3,
                margin: "0 0 32px",
                color: "#f0ece6",
              }}
            >
              {QUESTIONS[currentQ].question}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {QUESTIONS[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() =>
                    handleAnswer(
                      QUESTIONS[currentQ].id,
                      opt,
                      QUESTIONS[currentQ].scores ? QUESTIONS[currentQ].scores[i] : null
                    )
                  }
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "14px 18px",
                    background:
                      answers[QUESTIONS[currentQ].id] === opt
                        ? "rgba(42,157,110,0.15)"
                        : "rgba(255,255,255,0.03)",
                    border:
                      answers[QUESTIONS[currentQ].id] === opt
                        ? "1px solid rgba(42,157,110,0.4)"
                        : "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 6,
                    color: "#e8e4df",
                    fontSize: 14,
                    lineHeight: 1.5,
                    fontFamily: "'DM Sans', sans-serif",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (answers[QUESTIONS[currentQ].id] !== opt) {
                      e.target.style.background = "rgba(255,255,255,0.06)";
                      e.target.style.borderColor = "rgba(255,255,255,0.15)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (answers[QUESTIONS[currentQ].id] !== opt) {
                      e.target.style.background = "rgba(255,255,255,0.03)";
                      e.target.style.borderColor = "rgba(255,255,255,0.08)";
                    }
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>

            {currentQ > 0 && (
              <button
                onClick={() => transition(() => setCurrentQ(currentQ - 1))}
                style={{
                  marginTop: 20,
                  padding: "8px 0",
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.25)",
                  fontSize: 13,
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Back
              </button>
            )}
          </div>
        )}

        {/* CONTACT SCREEN */}
        {screen === "contact" && (
          <div
            style={{
              opacity: animateIn ? 1 : 0,
              transform: animateIn ? "translateY(0)" : "translateY(12px)",
              transition: "all 0.5s ease",
            }}
          >
            <h2
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: "clamp(26px, 6vw, 34px)",
                fontWeight: 400,
                lineHeight: 1.2,
                margin: "0 0 12px",
                color: "#f0ece6",
              }}
            >
              Your diagnostic is{" "}
              <span style={{ fontStyle: "italic", color: "#2a9d6e" }}>ready</span>
            </h2>
            <p
              style={{
                fontSize: 15,
                color: "rgba(255,255,255,0.45)",
                marginBottom: 36,
                lineHeight: 1.6,
              }}
            >
              Enter your details to see your personalized systems report.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { key: "name", label: "Your name", placeholder: "e.g. John Mkenda", required: true },
                { key: "phone", label: "WhatsApp number", placeholder: "e.g. 0712 345 678", required: true },
                { key: "email", label: "Email (optional)", placeholder: "you@example.com", required: false },
              ].map((field) => (
                <div key={field.key}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12,
                      color: "rgba(255,255,255,0.35)",
                      marginBottom: 6,
                      fontWeight: 500,
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    {field.label}
                    {field.required && (
                      <span style={{ color: "#c0392b", marginLeft: 3 }}>*</span>
                    )}
                  </label>
                  <input
                    type={field.key === "email" ? "email" : "text"}
                    value={contactInfo[field.key]}
                    onChange={(e) =>
                      setContactInfo((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 6,
                      color: "#e8e4df",
                      fontSize: 15,
                      fontFamily: "'DM Sans', sans-serif",
                      outline: "none",
                      boxSizing: "border-box",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(42,157,110,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleContactSubmit}
              disabled={
                !contactInfo.name.trim() || !contactInfo.phone.trim() || isSubmitting
              }
              style={{
                width: "100%",
                marginTop: 28,
                padding: "16px 32px",
                background:
                  contactInfo.name.trim() && contactInfo.phone.trim() && !isSubmitting
                    ? "#2a9d6e"
                    : "rgba(42,157,110,0.3)",
                color:
                  contactInfo.name.trim() && contactInfo.phone.trim() && !isSubmitting
                    ? "#0c0f14"
                    : "rgba(255,255,255,0.3)",
                border: "none",
                borderRadius: 6,
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "'DM Sans', sans-serif",
                cursor:
                  contactInfo.name.trim() && contactInfo.phone.trim()
                    ? "pointer"
                    : "not-allowed",
                letterSpacing: "0.02em",
              }}
            >
              {isSubmitting ? "Saving..." : "Show My Results"}
            </button>

            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.18)",
                textAlign: "center",
                marginTop: 14,
                lineHeight: 1.5,
              }}
            >
              Your data helps us understand Tanzanian businesses better.
              <br />
              We never share your personal information.
            </p>
          </div>
        )}

        {/* RESULTS SCREEN */}
        {screen === "results" && overallGrade && (
          <div
            style={{
              opacity: animateIn ? 1 : 0,
              transform: animateIn ? "translateY(0)" : "translateY(12px)",
              transition: "all 0.6s ease",
            }}
          >
            {/* Grade header */}
            <div
              style={{
                textAlign: "center",
                padding: "32px 20px",
                marginBottom: 36,
                background: "rgba(255,255,255,0.02)",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <p
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.3)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                  fontWeight: 500,
                }}
              >
                {contactInfo.name.split(" ")[0]}, your business systems grade
              </p>
              <div
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 72,
                  fontWeight: 400,
                  color: overallGrade.color,
                  lineHeight: 1,
                  marginBottom: 8,
                }}
              >
                {overallGrade.grade}
              </div>
              <p
                style={{
                  fontSize: 16,
                  color: overallGrade.color,
                  fontWeight: 500,
                  margin: 0,
                }}
              >
                {overallGrade.label}
              </p>
            </div>

            {/* System scores overview */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 10,
                marginBottom: 40,
              }}
            >
              {Object.entries(scores).map(([key, val]) => (
                <div
                  key={key}
                  style={{
                    textAlign: "center",
                    padding: "16px 8px",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: 8,
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                    <GaugeRing score={val} size={50} />
                  </div>
                  <p
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.4)",
                      margin: 0,
                      lineHeight: 1.3,
                      fontWeight: 500,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {SYSTEMS[key].name.replace(" System", "")}
                  </p>
                </div>
              ))}
            </div>

            {/* Weak systems */}
            {weakSystems.length > 0 && (
              <div style={{ marginBottom: 36 }}>
                <h3
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontSize: 22,
                    fontWeight: 400,
                    color: "#f0ece6",
                    marginBottom: 20,
                  }}
                >
                  Where you're{" "}
                  <span style={{ fontStyle: "italic", color: "#c0392b" }}>
                    losing ground
                  </span>
                </h3>
                {weakSystems.map(([key]) => (
                  <div
                    key={key}
                    style={{
                      padding: "20px 22px",
                      background: "rgba(192,57,43,0.06)",
                      border: "1px solid rgba(192,57,43,0.15)",
                      borderRadius: 8,
                      marginBottom: 12,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        marginBottom: 10,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Instrument Serif', serif",
                          fontSize: 20,
                          color: "rgba(192,57,43,0.5)",
                          fontStyle: "italic",
                        }}
                      >
                        {SYSTEMS[key].icon}
                      </span>
                      <div>
                        <p
                          style={{
                            fontSize: 15,
                            fontWeight: 700,
                            color: "#e8e4df",
                            margin: 0,
                          }}
                        >
                          {SYSTEMS[key].name}
                        </p>
                        <p
                          style={{
                            fontSize: 12,
                            color: "rgba(255,255,255,0.3)",
                            margin: 0,
                          }}
                        >
                          {SYSTEMS[key].tagline}
                        </p>
                      </div>
                    </div>
                    <p
                      style={{
                        fontSize: 14,
                        color: "rgba(255,255,255,0.5)",
                        lineHeight: 1.65,
                        margin: 0,
                      }}
                    >
                      {SYSTEMS[key].weak}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Strong systems */}
            {strongSystems.length > 0 && (
              <div style={{ marginBottom: 36 }}>
                <h3
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontSize: 22,
                    fontWeight: 400,
                    color: "#f0ece6",
                    marginBottom: 20,
                  }}
                >
                  Where you're{" "}
                  <span style={{ fontStyle: "italic", color: "#2a9d6e" }}>
                    ahead
                  </span>
                </h3>
                {strongSystems.map(([key]) => (
                  <div
                    key={key}
                    style={{
                      padding: "20px 22px",
                      background: "rgba(42,157,110,0.06)",
                      border: "1px solid rgba(42,157,110,0.15)",
                      borderRadius: 8,
                      marginBottom: 12,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        marginBottom: 10,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Instrument Serif', serif",
                          fontSize: 20,
                          color: "rgba(42,157,110,0.5)",
                          fontStyle: "italic",
                        }}
                      >
                        {SYSTEMS[key].icon}
                      </span>
                      <div>
                        <p
                          style={{
                            fontSize: 15,
                            fontWeight: 700,
                            color: "#e8e4df",
                            margin: 0,
                          }}
                        >
                          {SYSTEMS[key].name}
                        </p>
                        <p
                          style={{
                            fontSize: 12,
                            color: "rgba(255,255,255,0.3)",
                            margin: 0,
                          }}
                        >
                          {SYSTEMS[key].tagline}
                        </p>
                      </div>
                    </div>
                    <p
                      style={{
                        fontSize: 14,
                        color: "rgba(255,255,255,0.5)",
                        lineHeight: 1.65,
                        margin: 0,
                      }}
                    >
                      {SYSTEMS[key].strong}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            <div
              style={{
                padding: "28px 24px",
                background: "linear-gradient(135deg, rgba(42,157,110,0.1), rgba(212,162,58,0.06))",
                border: "1px solid rgba(42,157,110,0.2)",
                borderRadius: 10,
                textAlign: "center",
                marginBottom: 20,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 22,
                  fontWeight: 400,
                  color: "#f0ece6",
                  marginBottom: 10,
                }}
              >
                Ready to build these systems?
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.6,
                  marginBottom: 22,
                  maxWidth: 380,
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                Zillim helps Tanzanian businesses build automated systems that
                run without depending on your memory or motivation.
              </p>
              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/255123456789?text=I%20just%20took%20the%20Zillim%20Business%20Systems%20Diagnostic.%20I%20want%20to%20learn%20more.",
                    "_blank"
                  )
                }
                style={{
                  padding: "14px 36px",
                  background: "#2a9d6e",
                  color: "#0c0f14",
                  border: "none",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: "'DM Sans', sans-serif",
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                }}
              >
                Talk to Zillim on WhatsApp
              </button>
            </div>

            <button
              onClick={() => {
                setScreen("landing");
                setCurrentQ(0);
                setAnswers({});
                setScores({});
                setContactInfo({ name: "", phone: "", email: "" });
              }}
              style={{
                display: "block",
                margin: "0 auto",
                padding: "8px 16px",
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.2)",
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Retake diagnostic
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
