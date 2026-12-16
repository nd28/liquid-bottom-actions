import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { LiquidBottomActions, type LiquidActionItem } from "../src";
import "../src/styles.css";
import "./styles.css";

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    {children}
  </svg>
);

function App() {
  const [active, setActive] = useState("home");
  const [mode, setMode] = useState<"home" | "detail">("home");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [inboxCount, setInboxCount] = useState(2);
  const [toast, setToast] = useState("Ready");
  const [cards, setCards] = useState([
    { title: "Refine motion timing", meta: "Prototype review" },
    { title: "Package CSS variables", meta: "Theme system" },
    { title: "Test safe area inset", meta: "Mobile QA" },
    { title: "Write install guide", meta: "Release prep" },
    { title: "Sketch compact mode", meta: "Interaction design" },
    { title: "Prepare first release", meta: "NPM checklist" },
  ]);

  const show = (message: string) => {
    setToast(message);
  };

  const navItems: LiquidActionItem[] = [
    {
      id: "home",
      label: "Home",
      active: active === "home",
      onClick: () => {
        setActive("home");
        setMode("home");
        show("Home selected");
      },
      icon: (
        <Icon>
          <path d="M3 11.5 12 4l9 7.5" />
          <path d="M5.5 10.5V20h13v-9.5" />
        </Icon>
      ),
    },
    {
      id: "search",
      label: "Search",
      active: active === "search",
      onClick: () => {
        setActive("search");
        setMode("home");
        show("Search selected");
      },
      icon: (
        <Icon>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </Icon>
      ),
    },
    {
      id: "inbox",
      label: "Inbox",
      active: active === "inbox",
      badge: inboxCount ? inboxCount : undefined,
      onClick: () => {
        setActive("inbox");
        setMode("home");
        setInboxCount(0);
        show("Inbox cleared");
      },
      icon: (
        <Icon>
          <path d="M4 6h16v12H4z" />
          <path d="m4 8 8 6 8-6" />
        </Icon>
      ),
    },
  ];

  const visibleCards =
    active === "search"
      ? cards.filter(
          (card) =>
            card.title.toLowerCase().includes("mode") ||
            card.title.toLowerCase().includes("motion"),
        )
      : active === "inbox"
        ? [
            { title: "New mention in design review", meta: "Inbox" },
            { title: "Build completed successfully", meta: "Automation" },
          ]
        : cards;

  const compose = () => {
    const next = {
      title: `New action idea ${cards.length + 1}`,
      meta: "Draft",
    };
    setCards([next, ...cards]);
    setActive("home");
    setMode("detail");
    show("Opened a new draft");
  };

  return (
    <main className="demo-page" data-theme={theme}>
      <section className="demo-phone" aria-label="Liquid Bottom Actions demo">
        <div className="demo-content">
          <div className="demo-controls">
            <div className="demo-topbar" role="group" aria-label="Demo mode">
              <button
                type="button"
                onClick={() => {
                  setMode("home");
                  show("Home layout");
                }}
                aria-pressed={mode === "home"}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("detail");
                  show("Detail layout");
                }}
                aria-pressed={mode === "detail"}
              >
                Detail
              </button>
            </div>
            <button
              type="button"
              className="demo-theme"
              onClick={() => {
                setTheme(theme === "light" ? "dark" : "light");
                show(theme === "light" ? "Dark mode" : "Light mode");
              }}
              aria-label="Toggle theme"
            >
              {theme === "light" ? "Dark" : "Light"}
            </button>
          </div>
          <p className="demo-kicker">{toast}</p>
          <h1>{mode === "home" ? "Action Studio" : "Project Thread"}</h1>
          <button
            type="button"
            className="demo-open"
            onClick={() => {
              setMode("detail");
              show("Opened thread");
            }}
          >
            Open current thread
          </button>
          <div className="demo-stack">
            {visibleCards.map((card, index) => (
              <button
                type="button"
                className="demo-card"
                key={`${card.title}-${index}`}
                onClick={() => {
                  setMode("detail");
                  show(`Opened ${card.title}`);
                }}
              >
                <span />
                <div>
                  <h2>{card.title}</h2>
                  <p>{card.meta}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <LiquidBottomActions
          mode={mode}
          theme={theme}
          position="absolute"
          inset={12}
          items={navItems}
          leadingAction={
            mode === "detail"
              ? {
                  id: "back",
                  label: "Back",
                  onClick: () => {
                    setMode("home");
                    show("Back to home");
                  },
                  icon: (
                    <Icon>
                      <path d="m15 5-7 7 7 7" />
                    </Icon>
                  ),
                }
              : undefined
          }
          primaryAction={{
            id: mode === "home" ? "compose" : "send",
            label: mode === "home" ? "Compose" : "Send",
            onClick:
              mode === "home"
                ? compose
                : () => {
                    setMode("home");
                    show("Sent");
                  },
            icon: (
              <Icon>
                {mode === "home" ? (
                  <>
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </>
                ) : (
                  <>
                    <path d="m4 12 16-8-5 16-3-7-8-1z" />
                    <path d="m12 13 8-9" />
                  </>
                )}
              </Icon>
            ),
          }}
        />
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
