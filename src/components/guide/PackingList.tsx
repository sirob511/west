"use client";
import { useState } from "react";
const items = [
  "Mobile tickets loaded",
  "Card or mobile wallet",
  "Hat & sunglasses",
  "Lotion sunscreen",
  "Refillable water bottle",
  "Small bag",
  "Blanket for the lawn",
  "A light layer",
];
export function PackingList() {
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <div className="packing-list">
      <div className="packing-heading">
        <h3>Your game-day bag</h3>
        <span aria-live="polite">
          {checked.length} / {items.length} packed
        </span>
      </div>
      <div className="packing-items">
        {items.map((item) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={checked.includes(item)}
              onChange={(e) =>
                setChecked((old) =>
                  e.target.checked
                    ? [...old, item]
                    : old.filter((x) => x !== item),
                )
              }
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
      <p className="fine-print">
        Use this checklist while you plan. Your selections reset when you leave
        this page.
      </p>
    </div>
  );
}
