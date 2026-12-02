"use client";

import { useRef, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

type GameDayTab = {
  id: string;
  label: string;
  detail: string;
  content: ReactNode;
};

const changeEvent = "sloan-park-tab-change";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

export function GameDayTabs({ tabs }: { tabs: GameDayTab[] }) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const active = useSyncExternalStore(
    subscribe,
    () => tabs.find((tab) => `#${tab.id}` === window.location.hash)?.id ?? tabs[0].id,
    () => tabs[0].id,
  );

  function select(index: number, focus = false) {
    window.history.replaceState(window.history.state, "", `#${tabs[index].id}`);
    window.dispatchEvent(new Event(changeEvent));
    if (focus) buttons.current[index]?.focus({ preventScroll: true });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": case "ArrowDown": next = (index + 1) % tabs.length; break;
      case "ArrowLeft": case "ArrowUp": next = (index + tabs.length - 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    select(next, true);
  }

  return (
    <div className="game-day-tabs">
      <noscript>
        <style>{`
          .game-tab-list { display: none !important; }
          .park-guide .game-day-tabs { display: block !important; }
          .park-guide .game-tab-panel { margin-bottom: 36px; }
          @layer base { .game-tab-panel[hidden] { display: block !important; } }
          .game-panel-heading { position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 1.5rem 0 1rem !important; overflow: visible !important; clip: auto !important; white-space: normal !important; }
        `}</style>
      </noscript>
      <div className="game-tab-list" role="tablist" aria-label="Explore Sloan Park" aria-orientation="vertical">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-controls={tab.id}
            aria-selected={active === tab.id}
            tabIndex={active === tab.id ? 0 : -1}
            ref={(button) => { buttons.current[index] = button; }}
            onClick={() => select(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span className="park-choice-label">{tab.label}</span>
            <span className="park-choice-detail">{tab.detail}</span>
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <section
          className="game-tab-panel"
          key={tab.id}
          id={tab.id}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          tabIndex={0}
          hidden={active !== tab.id}
        >
          <h2 className="game-panel-heading sr-only">{tab.label}</h2>
          {tab.content}
        </section>
      ))}
    </div>
  );
}
