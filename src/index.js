// si-didy-close SDK · sovereign single-file library · MIT · AI-Native Solutions
// Extracted from si-didy-close/index.html · 8116 bytes of source logic
// Public-safe: no primes/glyphs/dyad references

import { openSiDidyClose } from './si-didy-close.js';
const state = {
  session: null,
  close: null
};
function fresh() {
  return {
    id: 'sess-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8),
    name: '',
    started_at: new Date().toISOString(),
    forkPub: null,
    calls: [],
    audit: [],
    envelopes: [],
    commitments: [],
    prev_resolve_cid: null
  };
}
function log(kind, msg) {
  const row = document.createElement('div');
  row.className = 'row';
  row.innerHTML = `<span class="ts">${new Date().toLocaleTimeString()}</span> <span class="k">${kind}</span> ${msg}`;
  el.prepend(row);
}
  const c = {
    ts: new Date().toISOString(),
    model: 'claude-opus-4-7',
    in_tokens: 200 + (Math.random() * 400 | 0),
    out_tokens: 80 + (Math.random() * 300 | 0),
    request_hash: 'r_' + Math.random().toString(36).slice(2, 10),
    response_hash: 'p_' + Math.random().toString(36).slice(2, 10)
  };
  state.session.calls.push(c);
  log('claude_call', `${c.in_tokens}→${c.out_tokens} tok`);
  refresh();
};
  const c = { text: 'commit-' + state.session.commitments.length, done: !!met, ts: new Date().toISOString() };
  state.session.commitments.push(c);
  state.session.audit.push({ kind: met ? 'commit_met' : 'commit_pending', ts: c.ts, payload: c });
  log(met ? 'commit_met' : 'commit_pending', c.text);
  refresh();
};
  state.session.audit.push({ kind: 'error', ts: new Date().toISOString(), payload: { error: 'simulated' } });
  log('error', 'simulated');
  refresh();
};
  state.session = fresh();
  refresh();
};
async function refresh() {
  const chain = await state.close._gatherChain(state.session);
  const summary = state.close._summarise(state.session, chain);
  renderChain(chain);
  renderSummary(summary);
}
function renderChain(chain) {
  if (!chain.length) { el.innerHTML = '<div style="color:#5a544c;font-family:var(--mono);font-size:11px">— no events yet —</div>'; drawSvg([]); return; }
  el.innerHTML = chain.map(l => `
    <div class="link">
      <span class="seq">#${l.seq}</span>
      <span class="kind">${l.kind}</span>
      <span class="hash">${l.prev_hash ? l.prev_hash.slice(0, 32) + '…' : 'genesis'}</span>
    </div>`).join('');
  drawSvg(chain);
}
function drawSvg(chain) {
  if (!chain.length) { svg.innerHTML = '<text x="400" y="90" fill="#5a544c" font-family="monospace" font-size="12" text-anchor="middle">no chain</text>'; return; }
  const n = Math.min(chain.length, 12);
  const step = 720 / Math.max(n - 1, 1);
  const y = 90;
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = 40 + i * step;
    if (i > 0) out += `<line x1="${40 + (i - 1) * step + 12}" y1="${y}" x2="${x - 12}" y2="${y}" stroke="#b8974a" stroke-width="1"/>`;
    out += `<circle cx="${x}" cy="${y}" r="10" fill="#0b0a0f" stroke="#b8974a" stroke-width="1.5"/>`;
    out += `<text x="${x}" y="${y + 4}" fill="#b8974a" font-family="monospace" font-size="10" text-anchor="middle">${chain[i].seq}</text>`;
    out += `<text x="${x}" y="${y + 28}" fill="#8a8579" font-family="monospace" font-size="9" text-anchor="middle">${chain[i].kind.slice(0, 8)}</text>`;
  }
  if (chain.length > 12) out += `<text x="760" y="${y + 4}" fill="#5a544c" font-family="monospace" font-size="10">+${chain.length - 12}</text>`;
  svg.innerHTML = out;
}
function renderSummary(s) {
    <div class="stat"><span>calls</span><span class="v">${s.calls}</span></div>
    <div class="stat"><span>total events</span><span class="v">${s.total_events}</span></div>
    <div class="stat"><span>in tokens</span><span class="v">${s.in_tokens}</span></div>
    <div class="stat"><span>out tokens</span><span class="v">${s.out_tokens}</span></div>
    <div class="stat"><span>errors</span><span class="v ${s.errors ? 'err' : 'ok'}">${s.errors}</span></div>
    <div class="stat"><span>commitments met</span><span class="v ok">${s.commitments_met}</span></div>
    <div class="stat"><span>commitments pending</span><span class="v ${s.commitments_pending ? 'warn' : 'ok'}">${s.commitments_pending}</span></div>
    <div class="stat"><span>v21 alignment</span><span class="v">${(s.v21_alignment * 100).toFixed(1)}%</span></div>
  `;
}
  btn.disabled = true;
  status.textContent = 'gathering chain…';
  try {
    status.textContent = 'signing + storing…';
    const result = await state.close.finalise(state.session);
      <div class="stat"><span>CID</span><span class="v" style="font-size:10px;word-break:break-all">${result.cid}</span></div>
      <div class="stat"><span>hash</span><span class="v" style="font-size:10px;word-break:break-all">${result.hash}</span></div>
      <div class="stat"><span>storage</span><span class="v">${result.resolve_url}</span></div>
      <label style="margin-top:12px">Signed blob</label>
      <pre>${JSON.stringify(result.blob, null, 2)}</pre>
    `;
    log('session_closed', result.cid.slice(0, 24) + '…');
    await loadPriors();
  } catch (e) {
    status.innerHTML = `<span class="err">failed:</span> ${e.message}`;
  }
  btn.disabled = false;
};
async function loadPriors() {
  const list = await state.close.listResolves();
  if (!list.length) { el.innerHTML = '<div style="color:#5a544c;font-family:var(--mono);font-size:11px">— none yet —</div>'; return; }
  el.innerHTML = list.slice().reverse().slice(0, 8).map(r => `
      <div class="id">${r.session_id}</div>
      <div class="cid">${r.cid}</div>
    </div>`).join('');
}
  if (!cid) return;
  out.textContent = 'verifying…';
  const r = await state.close.verify(cid);
  if (r.ok) {
  } else {
    out.innerHTML = `<span class="err">chain invalid:</span> ${r.reason}${r.at != null ? ' @ #' + r.at : ''}`;
  }
};
// ── boot ─────────────────────────────────────────────────────────
(async () => {
  state.close = await openSiDidyClose({});
  state.session = fresh();
  await refresh();
  await loadPriors();
  log('boot', 'si-didy-close ready');
  // Register SW
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => { });
})();

// Named exports for the primary API surface
export { fresh };
export { log };
export { refresh };
export { renderChain };
export { drawSvg };
export { renderSummary };
export { loadPriors };


