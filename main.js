// ============================================================
// SEO Analytics Dashboard — main.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  animateKPIs();
  initCharts();
  buildVitalsCards();
  buildRankingBreakdown();
  buildKeywordsTable();
  buildContentTable();
});

// ── TAB NAVIGATION ──────────────────────────────────────────
function initTabs() {
  const btns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });
}

// ── KPI COUNTER ANIMATION ────────────────────────────────────
function animateKPIs() {
  const targets = { 'kpi-traffic': 159, 'kpi-revenue': 182, 'kpi-keywords': 202 };
  Object.entries(targets).forEach(([id, target]) => {
    const el = document.getElementById(id);
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = '+' + Math.round(current) + '%';
      if (current >= target) clearInterval(timer);
    }, 20);
  });
}

// ── CHART DEFAULTS ───────────────────────────────────────────
Chart.defaults.color = '#6b7280';
Chart.defaults.font.family = "'DM Mono', monospace";
Chart.defaults.font.size = 11;

const COLORS = {
  accent:  '#f59e0b',
  accent2: '#10b981',
  accent3: '#6366f1',
  bad:     '#ef4444',
  dim:     'rgba(107,114,128,0.4)',
  gridLine: 'rgba(255,255,255,0.05)',
};

function initCharts() {
  buildTrafficChart();
  buildCtrChart();
  buildVitalsChart();
  buildRankingsChart();
  buildDaChart();
}

// ── TRAFFIC LINE CHART ───────────────────────────────────────
function buildTrafficChart() {
  const d = SEO_DATA.organicTraffic;
  const ctx = document.getElementById('trafficChart').getContext('2d');

  // Gradient fill
  const grad = ctx.createLinearGradient(0, 0, 0, 280);
  grad.addColorStop(0, 'rgba(16,185,129,0.3)');
  grad.addColorStop(1, 'rgba(16,185,129,0)');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.map(r => r.month),
      datasets: [{
        label: 'Organic Sessions',
        data: d.map(r => r.value),
        borderColor: COLORS.accent2,
        backgroundColor: grad,
        borderWidth: 2.5,
        pointBackgroundColor: d.map(r => r.phase === 'peak' ? COLORS.accent : COLORS.accent2),
        pointRadius: 5,
        pointHoverRadius: 8,
        fill: true,
        tension: 0.4,
      }]
    },
    options: {
      responsive: true,
      animation: { duration: 1200, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#191d24',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          callbacks: {
            label: ctx => ' ' + ctx.parsed.y.toLocaleString() + ' sessions',
          }
        },
        annotation: buildInterventionAnnotations()
      },
      scales: {
        x: { grid: { color: COLORS.gridLine }, border: { color: COLORS.gridLine } },
        y: {
          grid: { color: COLORS.gridLine },
          border: { color: COLORS.gridLine },
          ticks: { callback: v => (v/1000).toFixed(0) + 'k' },
          beginAtZero: false,
        }
      }
    }
  });
}

function buildInterventionAnnotations() {
  // Chart.js annotation plugin not loaded — draw lines manually via afterDraw
  return {};
}

// ── CTR BAR CHART ────────────────────────────────────────────
function buildCtrChart() {
  const d = SEO_DATA.ctrByPage;
  const ctx = document.getElementById('ctrChart').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.map(r => r.type),
      datasets: [
        {
          label: 'Before',
          data: d.map(r => r.before),
          backgroundColor: COLORS.dim,
          borderRadius: 4,
          barPercentage: 0.7,
        },
        {
          label: 'After',
          data: d.map(r => r.after),
          backgroundColor: COLORS.accent2,
          borderRadius: 4,
          barPercentage: 0.7,
        }
      ]
    },
    options: {
      responsive: true,
      animation: { duration: 1000, easing: 'easeOutQuart' },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 16 }
        },
        tooltip: {
          backgroundColor: '#191d24',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          callbacks: { label: ctx => ' ' + ctx.parsed.y + '%' }
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: {
          grid: { color: COLORS.gridLine },
          border: { color: COLORS.gridLine },
          ticks: { callback: v => v + '%' }
        }
      }
    }
  });
}

// ── VITALS RADAR / BAR ───────────────────────────────────────
function buildVitalsChart() {
  const v = SEO_DATA.coreWebVitals;
  const keys = ['lcp','cls','fid','tbt'];
  const ctx = document.getElementById('vitalsChart').getContext('2d');

  // Normalize to percentage-of-good (lower is better)
  const norm = k => {
    const b4 = v.before[k] / v.good[k] * 100;
    const af = v.after[k] / v.good[k] * 100;
    return { before: Math.min(b4, 200), after: Math.min(af, 200) };
  };

  const labels = keys.map(k => v.labels[k]);
  const before = keys.map(k => norm(k).before);
  const after  = keys.map(k => norm(k).after);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Before (% of good threshold)', data: before, backgroundColor: 'rgba(239,68,68,0.6)', borderRadius: 4, barPercentage: 0.6 },
        { label: 'After  (% of good threshold)', data: after,  backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 4, barPercentage: 0.6 }
      ]
    },
    options: {
      responsive: true,
      animation: { duration: 1000 },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16 } },
        tooltip: {
          backgroundColor: '#191d24',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          callbacks: {
            label: ctx => ' ' + ctx.parsed.y.toFixed(0) + '% of good threshold',
            afterLabel: ctx => ctx.parsed.y <= 100 ? '✓ Passing' : '✗ Failing'
          }
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: {
          grid: { color: COLORS.gridLine },
          border: { color: COLORS.gridLine },
          ticks: { callback: v => v + '%' },
          max: 260,
        }
      }
    }
  });

  // Draw "good" threshold line
  const goodPlugin = {
    id: 'goodLine',
    afterDraw(chart) {
      const { ctx, chartArea, scales } = chart;
      const y = scales.y.getPixelForValue(100);
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = COLORS.accent;
      ctx.lineWidth = 1.5;
      ctx.moveTo(chartArea.left, y);
      ctx.lineTo(chartArea.right, y);
      ctx.stroke();
      ctx.fillStyle = COLORS.accent;
      ctx.font = '10px DM Mono, monospace';
      ctx.fillText('Good threshold (100%)', chartArea.left + 8, y - 6);
      ctx.restore();
    }
  };
  Chart.register(goodPlugin);
}

// ── RANKINGS DONUT ───────────────────────────────────────────
function buildRankingsChart() {
  const r = SEO_DATA.keywordRankings;
  const ctx = document.getElementById('rankingsChart').getContext('2d');

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Top 3', 'Top 4–10', 'Top 11–30', 'Beyond 30'],
      datasets: [
        {
          label: 'Before',
          data: [r.before.top3, r.before.top10, r.before.top30, r.before.beyond],
          backgroundColor: ['rgba(245,158,11,0.2)','rgba(16,185,129,0.2)','rgba(99,102,241,0.2)','rgba(107,114,128,0.2)'],
          borderColor: ['rgba(245,158,11,0.4)','rgba(16,185,129,0.4)','rgba(99,102,241,0.4)','rgba(107,114,128,0.3)'],
          borderWidth: 1,
        },
        {
          label: 'After',
          data: [r.after.top3, r.after.top10, r.after.top30, r.after.beyond],
          backgroundColor: [COLORS.accent, COLORS.accent2, COLORS.accent3, COLORS.dim],
          borderColor: ['transparent'],
          borderWidth: 1,
        }
      ]
    },
    options: {
      responsive: true,
      animation: { duration: 1000 },
      cutout: '50%',
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } },
        tooltip: {
          backgroundColor: '#191d24',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          callbacks: { label: ctx => ' ' + ctx.parsed + ' keywords' }
        }
      }
    }
  });
}

// ── DA LINE CHART ────────────────────────────────────────────
function buildDaChart() {
  const d = SEO_DATA.domainAuthority;
  const ctx = document.getElementById('daChart').getContext('2d');

  const gradBL = ctx.createLinearGradient(0, 0, 0, 280);
  gradBL.addColorStop(0, 'rgba(99,102,241,0.25)');
  gradBL.addColorStop(1, 'rgba(99,102,241,0)');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.map(r => r.month),
      datasets: [
        {
          type: 'line',
          label: 'Domain Authority',
          data: d.map(r => r.da),
          borderColor: COLORS.accent,
          backgroundColor: 'transparent',
          borderWidth: 2.5,
          pointBackgroundColor: COLORS.accent,
          pointRadius: 5,
          tension: 0.4,
          yAxisID: 'yDA',
        },
        {
          type: 'bar',
          label: 'Backlinks',
          data: d.map(r => r.backlinks),
          backgroundColor: gradBL,
          borderColor: COLORS.accent3,
          borderWidth: 1,
          borderRadius: 4,
          yAxisID: 'yBL',
        }
      ]
    },
    options: {
      responsive: true,
      animation: { duration: 1200, easing: 'easeOutQuart' },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16 } },
        tooltip: {
          backgroundColor: '#191d24',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        yDA: {
          position: 'left',
          grid: { color: COLORS.gridLine },
          border: { color: COLORS.gridLine },
          title: { display: true, text: 'Domain Authority', color: COLORS.accent, font: { size: 10 } }
        },
        yBL: {
          position: 'right',
          grid: { display: false },
          border: { display: false },
          title: { display: true, text: 'Backlinks', color: COLORS.accent3, font: { size: 10 } }
        }
      }
    }
  });
}

// ── VITALS CARDS ─────────────────────────────────────────────
function buildVitalsCards() {
  const v = SEO_DATA.coreWebVitals;
  const grid = document.getElementById('vitalsGrid');
  const keys = ['lcp','cls','fid','tbt'];

  keys.forEach(k => {
    const before = v.before[k];
    const after  = v.after[k];
    const unit   = v.unit[k];
    const good   = v.good[k];
    const isPassing = after <= good;
    const pct = Math.round((1 - after / before) * 100);

    grid.innerHTML += `
      <div class="vital-card status-${isPassing ? 'good' : 'bad'}">
        <div class="vital-name">${v.labels[k]}</div>
        <div class="vital-desc">${v.description[k]}</div>
        <div class="vital-values">
          <div>
            <div class="vital-before-val">${before}${unit}</div>
            <div class="vital-unit" style="color:#4b5563">before</div>
          </div>
          <div style="color:#374151;font-size:1.2rem;padding-bottom:4px">→</div>
          <div>
            <div class="vital-after-val">${after}${unit}</div>
            <div class="vital-unit" style="color:#10b981">after</div>
          </div>
        </div>
        <div class="vital-change">−${pct}% ${isPassing ? '✓ Good' : '⚠ Improving'}</div>
      </div>`;
  });
}

// ── RANKING BREAKDOWN ─────────────────────────────────────────
function buildRankingBreakdown() {
  const r = SEO_DATA.keywordRankings;
  const total = r.after.top3 + r.after.top10 + r.after.top30 + r.after.beyond;
  const wrap = document.getElementById('rankingBreakdown');

  const rows = [
    { label: 'Top 3', bv: r.before.top3, av: r.after.top3, color: '#f59e0b' },
    { label: 'Top 4–10', bv: r.before.top10, av: r.after.top10, color: '#10b981' },
    { label: 'Top 11–30', bv: r.before.top30, av: r.after.top30, color: '#6366f1' },
    { label: 'Beyond 30', bv: r.before.beyond, av: r.after.beyond, color: '#374151' },
  ];

  rows.forEach(row => {
    const bPct = Math.round(row.bv / total * 100);
    const aPct = Math.round(row.av / total * 100);
    const delta = row.av - row.bv;
    const sign = delta > 0 ? '+' : '';

    wrap.innerHTML += `
      <div class="rank-row">
        <div class="rank-label">
          <span>${row.label}</span>
          <span style="color:${row.color}">${sign}${delta} keywords</span>
        </div>
        <div class="rank-bars">
          <div class="rank-bar-wrap">
            <div class="rank-bar before" style="width:${bPct * 2}px;background:rgba(107,114,128,0.3)"></div>
            <span class="rank-bar-label">${row.bv} before</span>
          </div>
          <div class="rank-bar-wrap">
            <div class="rank-bar after" style="width:${aPct * 2}px;background:${row.color}"></div>
            <span class="rank-bar-label">${row.av} after</span>
          </div>
        </div>
      </div>`;
  });
}

// ── KEYWORDS TABLE ────────────────────────────────────────────
function buildKeywordsTable() {
  const kw = SEO_DATA.topKeywords;
  const wrap = document.getElementById('keywordsTable');

  wrap.innerHTML = `
    <div class="kw-row header">
      <span>Keyword</span>
      <span>Volume/mo</span>
      <span style="text-align:center">Before</span>
      <span style="text-align:center">After</span>
      <span style="text-align:center">Δ Positions</span>
    </div>
    ${kw.map(k => `
      <div class="kw-row">
        <span class="kw-name">${k.keyword}</span>
        <span class="kw-vol">${k.volume.toLocaleString()}</span>
        <span class="kw-pos before">#${k.before}</span>
        <span class="kw-pos after">#${k.after}</span>
        <span><span class="kw-delta">▲ ${k.delta}</span></span>
      </div>`).join('')}`;
}

// ── CONTENT TABLE ─────────────────────────────────────────────
function buildContentTable() {
  const c = SEO_DATA.contentPerformance;
  const wrap = document.getElementById('contentTable');

  wrap.innerHTML = `
    <div class="ct-row header">
      <span>Content Title</span>
      <span style="text-align:center">Clicks</span>
      <span style="text-align:center">Impressions</span>
      <span style="text-align:center">CTR</span>
      <span style="text-align:center">Avg Position</span>
    </div>
    ${c.map(item => `
      <div class="ct-row">
        <span class="ct-title">${item.title}</span>
        <span class="ct-num">${item.clicks.toLocaleString()}</span>
        <span class="ct-num">${(item.impressions/1000).toFixed(0)}K</span>
        <span class="ct-ctr">${item.ctr}%</span>
        <span class="ct-pos">#${item.position}</span>
      </div>`).join('')}`;
}
