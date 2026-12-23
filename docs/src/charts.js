export function monthlyReturns(data) {
  let previous = data[0].nav;
  const ends = new Map();
  for (const row of data) ends.set(row.date.slice(0, 7), row);
  return [...ends].map(([date, row]) => {
    const value = (row.nav / previous - 1) * 100;
    previous = row.nav;
    return { date, value };
  });
}

export function drawdowns(data) {
  let peak = -Infinity;
  return data.map(row => {
    peak = Math.max(peak, row.nav);
    return { date: row.date, value: (row.nav / peak - 1) * 100 };
  });
}

// Each bar occupies one slot. A line instead spans the first and last points.
export function chartIndexAt(ratio, count, mode) {
  const index = mode === 'monthly' ? Math.floor(ratio * count) : Math.round(ratio * (count - 1));
  return Math.max(0, Math.min(count - 1, index));
}

const safe = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function mountChart(svg, data) {
  const figure = svg.closest('figure');
  const plot = svg.closest('.chart-plot');
  const tabs = [...figure.querySelectorAll('[data-chart-mode]')];
  const panel = figure.querySelector('[role="tabpanel"]');
  let output = figure.querySelector('output');
  if (!output) {
    output = document.createElement('output');
    output.className = 'chart-readout';
    output.setAttribute('aria-live', 'polite');
    figure.querySelector('.figure-toolbar').append(output);
  }
  let mode = 'nav';
  let rows = data.map(row => ({ date: row.date, value: row.nav }));
  let index = rows.length - 1;
  let width = 1120;
  let height = 370;
  const left = 52, rightMargin = 20;
  let cursor;
  let point;
  let x;
  let y;

  function select(next) {
    index = Math.max(0, Math.min(rows.length - 1, next));
    const row = rows[index];
    const value = mode === 'nav' ? `${row.value.toFixed(4)} NAV` : `${row.value >= 0 ? '+' : ''}${row.value.toFixed(2)}%`;
    output.textContent = `${row.date} · ${value}`;
    plot.setAttribute('aria-label', `${mode === 'nav' ? 'Net asset value' : mode === 'monthly' ? 'Monthly return' : 'Drawdown'}. ${row.date}: ${value}. Use left and right arrow keys to inspect.`);
    cursor.setAttribute('x1', x(index));
    cursor.setAttribute('x2', x(index));
    point.setAttribute('cx', x(index));
    point.setAttribute('cy', y(row.value));
  }

  function render() {
    // More vertical room and fewer labels on phones; no horizontal page scrolling.
    const mobile = plot.clientWidth < 600;
    width = mobile ? 600 : 1120;
    height = mobile ? 380 : 370;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    const modeLabel = mode === 'nav' ? 'Net asset value' : mode === 'monthly' ? 'Monthly return' : 'Drawdown';
    svg.setAttribute('aria-label', `${modeLabel}. Reported history from 2022-09-01 to 2026-10-09.`);
    const sourceTitle = figure.querySelector('#nav-title');
    if (sourceTitle) sourceTitle.textContent = `CTA composite · ${mode === 'drawdown' ? 'Drawdown' : 'Reported NAV'}`;
    rows = mode === 'monthly' ? monthlyReturns(data) : mode === 'drawdown' ? drawdowns(data) : data.map(row => ({ date: row.date, value: row.nav }));
    const right = width - rightMargin, top = 20, bottom = height - 45;
    let min = 0, max = 3;
    if (mode === 'monthly') { min = -4; max = 8; }
    if (mode === 'drawdown') { min = -10; max = 0; }
    x = i => left + (mode === 'monthly' ? (i + .5) / rows.length : i / (rows.length - 1)) * (right - left);
    y = value => bottom - (value - min) / (max - min) * (bottom - top);
    let content = '';
    const ticks = mode === 'nav' ? [0, 1, 2, 3] : mode === 'monthly' ? [-4, 0, 4, 8] : [-10, -5, 0];
    for (const value of ticks) {
      content += `<line class="chart-grid" x1="${left}" y1="${y(value)}" x2="${right}" y2="${y(value)}"/><text class="chart-axis" x="${left - 12}" y="${y(value) + 4}" text-anchor="end">${value}${mode === 'nav' ? '' : '%'}</text>`;
    }
    const dateIndices = mobile ? [0, Math.floor(rows.length / 2), rows.length - 1] : [0, .25, .5, .75, 1].map(r => Math.floor(r * (rows.length - 1)));
    for (const i of dateIndices) content += `<text class="chart-axis" x="${x(i)}" y="${height - 12}" text-anchor="${i === 0 ? 'start' : i === rows.length - 1 ? 'end' : 'middle'}">${safe(rows[i].date.slice(0, 7))}</text>`;
    if (mode === 'monthly') {
      const barWidth = (right - left) / rows.length * .6;
      rows.forEach((row, i) => {
        content += `<rect class="chart-bar ${row.value < 0 ? 'negative' : ''}" x="${x(i) - barWidth / 2}" y="${Math.min(y(0), y(row.value))}" width="${barWidth}" height="${Math.max(.6, Math.abs(y(row.value) - y(0)))}"><title>${safe(row.date)}: ${row.value.toFixed(2)}%</title></rect>`;
      });
    } else {
      const points = rows.map((row, i) => `${x(i).toFixed(2)},${y(row.value).toFixed(2)}`).join(' ');
      content += `<polygon class="chart-area" points="${left},${y(0)} ${points} ${right},${y(0)}"/><polyline class="chart-data" points="${points}"/>`;
    }
    content += `<line class="chart-cursor" y1="${top}" y2="${bottom}"/><circle class="chart-point" r="4"/>`;
    svg.innerHTML = content;
    // ViewBox units shrink in both the mobile plot and the narrower article column.
    const labelSize = Math.max(12, Math.ceil(12 * width / Math.max(1, plot.clientWidth)));
    svg.querySelectorAll('.chart-axis').forEach(label => label.setAttribute('style', `font-size:${labelSize}px`));
    cursor = svg.querySelector('.chart-cursor');
    point = svg.querySelector('.chart-point');
    select(Math.min(index, rows.length - 1));
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      mode = tab.dataset.chartMode;
      for (const item of tabs) {
        item.setAttribute('aria-selected', String(item === tab));
        item.tabIndex = item === tab ? 0 : -1;
      }
      panel?.setAttribute('aria-labelledby', tab.id);
      index = mode === 'monthly' ? monthlyReturns(data).length - 1 : data.length - 1;
      render();
    });
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs.at(-1);
      if (next) { event.preventDefault(); next.focus(); next.click(); }
    });
  });
  function inspectPointer(event) {
    const bounds = svg.getBoundingClientRect();
    if (!bounds.width) return;
    const position = (event.clientX - bounds.left) / bounds.width * width;
    const ratio = (position - left) / (width - left - rightMargin);
    select(chartIndexAt(ratio, rows.length, mode));
  }
  plot.addEventListener('pointerdown', inspectPointer);
  plot.addEventListener('pointermove', inspectPointer);
  plot.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    select(event.key === 'Home' ? 0 : event.key === 'End' ? rows.length - 1 : index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  const observer = new ResizeObserver(render);
  observer.observe(plot);
  render();
  return () => observer.disconnect();
}
