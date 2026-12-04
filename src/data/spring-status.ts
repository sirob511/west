// Editorial snapshot. Update the date only after checking the linked reporting.
// This is deliberately not a live feed or an automatically advancing timestamp.
export const springStatus = {
  published: "2026-12-02",
  checked: "2026-12-04",
  checkedLabel: "December 4, 2026",
  checkedShort: "Dec 4",
  path: "/spring-training/2027/updates",
  headline: "Still scheduled. MLB is in a lockout.",
  summary: "MLB says it is planning for spring training to start on time. The lockout creates uncertainty; published game dates are not a guarantee.",
  banner: "MLB lockout: 2027 spring training is still scheduled.",
  sources: {
    convention: "https://www.mlb.com/news/cubs-cancel-2027-cubs-convention",
    announcement: "https://www.mlb.com/news/mlb-lockout-begins-december-2-2026",
    outlook: "https://www.mlb.com/news/why-is-there-a-lockout-in-mlb-2026-27",
    reporting: "https://apnews.com/article/220b246da55c482cba2f517a3cf3e371",
    schedule: "https://www.mlb.com/press-release/press-release-mlb-announces-2027-spring-training-schedule",
  },
} as const;
