// ============================================================
// SEO Analytics Dataset
// Author: [Your Name]
// Description: 6-month SEO optimization project data
// ============================================================

const SEO_DATA = {
  meta: {
    project: "E-Commerce SEO Turnaround",
    period: "Aug 2024 – Jan 2025",
    analyst: "Your Name",
    industry: "Consumer Electronics",
    interventions: [
      { date: "2024-09-15", label: "Technical Audit & Core Web Vitals Fix", color: "#f59e0b" },
      { date: "2024-10-20", label: "Content Cluster Strategy Launched", color: "#10b981" },
      { date: "2024-11-28", label: "Backlink Outreach Campaign", color: "#6366f1" },
    ]
  },
  organicTraffic: [
    { month: "Aug '24", value: 18400, phase: "baseline" },
    { month: "Sep '24", value: 17900, phase: "baseline" },
    { month: "Oct '24", value: 21300, phase: "growth" },
    { month: "Nov '24", value: 28700, phase: "growth" },
    { month: "Dec '24", value: 36200, phase: "growth" },
    { month: "Jan '25", value: 47800, phase: "peak" },
  ],
  keywordRankings: {
    before: { top3: 12, top10: 41, top30: 98, beyond: 312 },
    after:  { top3: 38, top10: 124, top30: 267, beyond: 189 },
  },
  coreWebVitals: {
    before: { lcp: 4.8, cls: 0.31, fid: 180, tbt: 620 },
    after:  { lcp: 2.1, cls: 0.04, fid: 42,  tbt: 120 },
    unit:   { lcp: "s", cls: "", fid: "ms", tbt: "ms" },
    labels: { lcp: "LCP", cls: "CLS", fid: "FID", tbt: "TBT" },
    good:   { lcp: 2.5, cls: 0.1, fid: 100, tbt: 200 },
    description: {
      lcp: "Largest Contentful Paint",
      cls: "Cumulative Layout Shift",
      fid: "First Input Delay",
      tbt: "Total Blocking Time"
    }
  },
  ctrByPage: [
    { type: "Product Pages",  before: 2.1, after: 4.7 },
    { type: "Category Pages", before: 3.4, after: 6.2 },
    { type: "Blog / Content", before: 1.8, after: 5.9 },
    { type: "Landing Pages",  before: 4.2, after: 8.1 },
    { type: "Home",           before: 5.1, after: 7.4 },
  ],
  domainAuthority: [
    { month: "Aug '24", da: 28, backlinks: 1240 },
    { month: "Sep '24", da: 29, backlinks: 1310 },
    { month: "Oct '24", da: 31, backlinks: 1490 },
    { month: "Nov '24", da: 34, backlinks: 1920 },
    { month: "Dec '24", da: 38, backlinks: 2680 },
    { month: "Jan '25", da: 43, backlinks: 3410 },
  ],
  topKeywords: [
    { keyword: "wireless earbuds under $50",       before: 47,  after: 3,  volume: 18500, delta: 44 },
    { keyword: "best noise cancelling headphones",  before: 62,  after: 8,  volume: 22000, delta: 54 },
    { keyword: "bluetooth speaker waterproof",      before: 38,  after: 5,  volume: 14200, delta: 33 },
    { keyword: "gaming headset review 2024",        before: 91,  after: 12, volume: 9800,  delta: 79 },
    { keyword: "true wireless earbuds review",      before: 55,  after: 7,  volume: 11300, delta: 48 },
    { keyword: "headphone buying guide",            before: 78,  after: 4,  volume: 8600,  delta: 74 },
    { keyword: "sony vs bose headphones",           before: 103, after: 9,  volume: 7200,  delta: 94 },
    { keyword: "budget earbuds 2024",               before: 44,  after: 6,  volume: 12700, delta: 38 },
  ],
  revenueImpact: {
    organicRevBefore: 42000,
    organicRevAfter:  118500,
    conversionBefore: 1.8,
    conversionAfter:  2.6,
    avgOrderValue: 87,
  },
  contentPerformance: [
    { title: "Ultimate Headphone Buying Guide 2024", clicks: 8200, impressions: 124000, ctr: 6.6, position: 3.2 },
    { title: "Best Budget Earbuds: Tested & Ranked", clicks: 6100, impressions: 98000,  ctr: 6.2, position: 4.1 },
    { title: "Sony WH-1000XM5 vs Bose QC45 Review",  clicks: 4800, impressions: 61000,  ctr: 7.9, position: 2.8 },
    { title: "How to Choose Wireless Earbuds",        clicks: 3900, impressions: 78000,  ctr: 5.0, position: 5.6 },
    { title: "Top 10 Gaming Headsets Under $100",     clicks: 5400, impressions: 89000,  ctr: 6.1, position: 3.7 },
  ]
};
