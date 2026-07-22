// ===== SVG CHESS PIECES =====
const SVG_PIECES = {
  wK: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#fff" stroke="#000" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10.5 5 10.5V37z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g></svg>`,
  bK: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter" stroke="#fff" stroke-width="2.5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#333" stroke="#000" stroke-width="2.5" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10.5 5 10.5V37z" fill="#333" stroke="#000" stroke-width="2.5"/><path d="M20 8h5" stroke="#fff" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9" stroke="#fff" stroke-width="1.5"/></g></svg>`,
  wQ: `<svg viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/><circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/></g></svg>`,
  bQ: `<svg viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g fill="#333" stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" fill="#333" stroke="#000" stroke-width="2.5"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" fill="#333" stroke="#000" stroke-width="2.5"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="6" cy="12" r="2" fill="#fff" stroke="none"/><circle cx="14" cy="9" r="2" fill="#fff" stroke="none"/><circle cx="22.5" cy="8" r="2" fill="#fff" stroke="none"/><circle cx="31" cy="9" r="2" fill="#fff" stroke="none"/><circle cx="39" cy="12" r="2" fill="#fff" stroke="none"/></g></svg>`,
  wR: `<svg viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/></g></svg>`,
  bR: `<svg viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z"/><path d="M14 29.5v-13h17v13H14z" fill="#333" stroke-linecap="butt"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" fill="#333" stroke-linecap="butt"/><path d="M12 35.5v-20h21v20H12z" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M11 14h23" fill="none" stroke="#fff" stroke-width="1.5"/></g></svg>`,
  wB: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke="#000" stroke-width="2" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
  bB: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g fill="#333" stroke="#000" stroke-width="2" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#fff" stroke-width="1.5"/></g></svg>`,
  wN: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff" stroke="#000" stroke-width="2"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#fff" stroke="#000" stroke-width="2"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#000"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#000"/></g></svg>`,
  bN: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#333" stroke="#000" stroke-width="2.5"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#333" stroke="#000" stroke-width="2.5"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#fff" stroke="#fff"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#fff" stroke="#fff"/></g></svg>`,
  wP: `<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03C15.41 27.09 11 31.58 11 39h23c0-7.42-4.41-11.91-7.41-12.97C28.06 24.84 29 23.03 29 21c0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#000" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  bP: `<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03C15.41 27.09 11 31.58 11 39h23c0-7.42-4.41-11.91-7.41-12.97C28.06 24.84 29 23.03 29 21c0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#333" stroke="#000" stroke-width="2.5" stroke-linecap="round"/></svg>`
};

function getSVG(color, type) { return SVG_PIECES[color + type] || ''; }

// ===== SOUND (Web Audio) =====
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx;
function getAudioCtx() { if (!audioCtx) audioCtx = new AudioCtx(); return audioCtx; }

function playTone(freq, dur, vol, type) {
  try {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.08, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur);
  } catch(e) {}
}

function soundMove() { playTone(600, 0.08, 0.06, 'sine'); }
function soundCapture() { playTone(300, 0.15, 0.08, 'triangle'); playTone(500, 0.12, 0.05, 'sine'); }
function soundCheck() { playTone(800, 0.2, 0.07, 'square'); }
function soundCastle() { playTone(500, 0.1, 0.06, 'sine'); setTimeout(() => playTone(700, 0.1, 0.06, 'sine'), 60); }

// ===== GAME STATE =====
let board = [], turn = 'white', selectedSquare = null, legalMoves = [];
let castlingRights = { K: true, Q: true, k: true, q: true };
let enPassantTarget = null, capturedWhite = [], capturedBlack = [];
let moveHistory = [], gameOver = false, lastMove = null;
let flipped = false, aiThinking = false;
let aiMode = 'ai-black', aiDifficulty = 'medium';
let moveNumber = 0, moveList = [];
let animSlide = null;

const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
const FILES = 'abcdefgh';

const PST = {
  P:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
  N:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
  B:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
  R:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
  Q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
  K:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
  K_END:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]
};

const INITIAL_BOARD = [
  ['r','n','b','q','k','b','n','r'],
  ['p','p','p','p','p','p','p','p'],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  ['P','P','P','P','P','P','P','P'],
  ['R','N','B','Q','K','B','N','R']
];

// ===== UTILITY =====
function isWhite(p) { return p && p === p.toUpperCase(); }
function isBlack(p) { return p && p === p.toLowerCase(); }
function pieceColor(p) { return isWhite(p) ? 'white' : isBlack(p) ? 'black' : null; }
function cloneBoard(b) { return b.map(r => [...r]); }
function cloneRights(r) { return { ...r }; }

function materialCount(b, c) {
  let s = 0;
  for (let r = 0; r < 8; r++) for (let col = 0; col < 8; col++) {
    const p = b[r][col];
    if (p && pieceColor(p) === c) s += PIECE_VALUES[p.toUpperCase()];
  }
  return s;
}

// ===== ATTACK =====
function isSquareAttacked(b, r, c, byColor) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const p = b[row][col];
      if (!p || pieceColor(p) !== byColor) continue;
      const t = p.toUpperCase();
      const dr = r - row, dc = c - col;
      const ar = Math.abs(dr), ac = Math.abs(dc);
      if (t === 'P') {
        if (dr === (byColor === 'white' ? -1 : 1) && ac === 1) return true;
      } else if (t === 'N') {
        if ((ar === 2 && ac === 1) || (ar === 1 && ac === 2)) return true;
      } else if (t === 'K') {
        if (ar <= 1 && ac <= 1 && ar + ac > 0) return true;
      }
      if (t === 'B' || t === 'Q') {
        if (ar === ac && ar > 0) {
          const sr = dr > 0 ? 1 : -1, sc = dc > 0 ? 1 : -1;
          let ok = true;
          for (let i = 1; i < ar; i++) if (b[row + sr*i][col + sc*i]) { ok = false; break; }
          if (ok) return true;
        }
      }
      if (t === 'R' || t === 'Q') {
        if ((dr === 0 || dc === 0) && ar + ac > 0) {
          const sr = dr === 0 ? 0 : (dr > 0 ? 1 : -1);
          const sc = dc === 0 ? 0 : (dc > 0 ? 1 : -1);
          const steps = Math.max(ar, ac);
          let ok = true;
          for (let i = 1; i < steps; i++) if (b[row + sr*i][col + sc*i]) { ok = false; break; }
          if (ok) return true;
        }
      }
    }
  }
  return false;
}

function findKing(b, color) {
  const k = color === 'white' ? 'K' : 'k';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (b[r][c] === k) return [r, c];
  return null;
}

function isInCheck(b, color) {
  const k = findKing(b, color);
  return k ? isSquareAttacked(b, k[0], k[1], color === 'white' ? 'black' : 'white') : false;
}

// ===== MOVE GENERATION =====
function pseudoLegalMoves(b, r, c, cr, ep) {
  const p = b[r][c];
  if (!p) return [];
  const color = pieceColor(p), t = p.toUpperCase(), moves = [];
  const enemy = color === 'white' ? 'black' : 'white';
  function add(nr, nc) {
    if (nr < 0 || nr > 7 || nc < 0 || nc > 7) return false;
    const tgt = b[nr][nc];
    if (tgt && pieceColor(tgt) === color) return false;
    moves.push([nr, nc]);
    return !tgt;
  }
  if (t === 'P') {
    const dir = color === 'white' ? -1 : 1, startRow = color === 'white' ? 6 : 1;
    if (b[r + dir] && !b[r + dir][c]) {
      moves.push([r + dir, c]);
      if (r === startRow && !b[r + 2*dir][c]) moves.push([r + 2*dir, c]);
    }
    for (const dc of [-1, 1]) {
      const nc = c + dc;
      if (nc < 0 || nc > 7) continue;
      if (ep && ep[0] === r + dir && ep[1] === nc) moves.push([r + dir, nc]);
      else if (b[r + dir] && b[r + dir][nc] && pieceColor(b[r + dir][nc]) === enemy) moves.push([r + dir, nc]);
    }
  } else if (t === 'N') {
    for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) add(r+dr, c+dc);
  } else if (t === 'K') {
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr||dc) add(r+dr, c+dc);
    const row = color === 'white' ? 7 : 0;
    const kKey = color === 'white' ? 'K' : 'k', qKey = color === 'white' ? 'Q' : 'q';
    if (r === row && c === 4) {
      if (cr[kKey] && !b[row][5] && !b[row][6] && b[row][7]?.toUpperCase() === 'R' && pieceColor(b[row][7]) === color &&
          !isSquareAttacked(b, row, 4, enemy) && !isSquareAttacked(b, row, 5, enemy) && !isSquareAttacked(b, row, 6, enemy))
        moves.push([row, 6]);
      if (cr[qKey] && !b[row][3] && !b[row][2] && !b[row][1] && b[row][0]?.toUpperCase() === 'R' && pieceColor(b[row][0]) === color &&
          !isSquareAttacked(b, row, 4, enemy) && !isSquareAttacked(b, row, 3, enemy) && !isSquareAttacked(b, row, 2, enemy))
        moves.push([row, 2]);
    }
  } else {
    const dirs = [];
    if (t === 'B' || t === 'Q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
    if (t === 'R' || t === 'Q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
    for (const [dr, dc] of dirs) {
      let nr = r+dr, nc = c+dc;
      while (nr >= 0 && nr <= 7 && nc >= 0 && nc <= 7) {
        const tgt = b[nr][nc];
        if (tgt) { if (pieceColor(tgt) === enemy) moves.push([nr, nc]); break; }
        moves.push([nr, nc]); nr += dr; nc += dc;
      }
    }
  }
  return moves;
}

function getLegalMoves(b, r, c, cr, ep) {
  const p = b[r][c];
  if (!p) return [];
  const color = pieceColor(p);
  return pseudoLegalMoves(b, r, c, cr, ep).filter(([nr, nc]) => {
    const tb = cloneBoard(b);
    tb[nr][nc] = tb[r][c]; tb[r][c] = null;
    if (p.toUpperCase() === 'P' && ep && nr === ep[0] && nc === ep[1])
      tb[color === 'white' ? ep[0]+1 : ep[0]-1][ep[1]] = null;
    return !isInCheck(tb, color);
  });
}

function hasAnyLegalMoves(b, color, cr, ep) {
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
    if (b[r][c] && pieceColor(b[r][c]) === color && getLegalMoves(b, r, c, cr, ep).length > 0) return true;
  return false;
}

function getAllLegalMoves(b, color, cr, ep) {
  const moves = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
    if (b[r][c] && pieceColor(b[r][c]) === color)
      for (const [tr, tc] of getLegalMoves(b, r, c, cr, ep)) moves.push({ fr: r, fc: c, tr, tc });
  return moves;
}

// ===== MAKE MOVE =====
function makeMove(b, fr, fc, tr, tc, cr, ep) {
  const p = b[fr][fc], color = pieceColor(p), t = p.toUpperCase();
  const captured = b[tr][tc];
  const newCr = cloneRights(cr);
  let newEp = null, castlingRook = null, epCaptured = null;
  const promoRow = color === 'white' ? 0 : 7;

  if (t === 'K') {
    if (color === 'white') { newCr.K = false; newCr.Q = false; }
    else { newCr.k = false; newCr.q = false; }
    if (Math.abs(tc - fc) === 2) castlingRook = tc === 6 ? { fr, fc: 7, tr, tc: 5 } : { fr, fc: 0, tr, tc: 3 };
  }
  if (t === 'R') {
    if (fr === 7 && fc === 7) newCr.K = false; if (fr === 7 && fc === 0) newCr.Q = false;
    if (fr === 0 && fc === 7) newCr.k = false; if (fr === 0 && fc === 0) newCr.q = false;
  }
  if (captured) {
    if (tr === 7 && tc === 7) newCr.K = false; if (tr === 7 && tc === 0) newCr.Q = false;
    if (tr === 0 && tc === 7) newCr.k = false; if (tr === 0 && tc === 0) newCr.q = false;
  }
  if (t === 'P' && Math.abs(tr - fr) === 2) newEp = [(fr + tr) / 2, fc];
  if (t === 'P' && ep && tr === ep[0] && tc === ep[1]) {
    const epRow = color === 'white' ? ep[0]+1 : ep[0]-1;
    epCaptured = b[epRow][ep[1]];
    b[epRow][ep[1]] = null;
  }
  b[tr][tc] = b[fr][fc]; b[fr][fc] = null;
  if (castlingRook) { b[castlingRook.tr][castlingRook.tc] = b[castlingRook.fr][castlingRook.fc]; b[castlingRook.fr][castlingRook.fc] = null; }
  if (t === 'P' && tr === promoRow) b[tr][tc] = color === 'white' ? 'Q' : 'q';
  return { captured, epCaptured, newCr, newEp, castlingRook };
}

// ===== EVALUATION =====
function evaluate(b, aiCol) {
  let score = 0;
  const totalMat = materialCount(b, 'white') + materialCount(b, 'black');
  const isEndGame = totalMat < 3000;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = b[r][c];
    if (!p) continue;
    const t = p.toUpperCase(), val = PIECE_VALUES[t];
    const pstKey = isEndGame && t === 'K' ? 'K_END' : t;
    if (isWhite(p)) score += val + (PST[pstKey]?.[r * 8 + c] || 0);
    else { const fr = 7 - r; score -= val + (PST[pstKey]?.[fr * 8 + c] || 0); }
  }
  return aiCol === 'white' ? score : -score;
}

function countMobility(b, color) {
  let count = 0;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
    if (b[r][c] && pieceColor(b[r][c]) === color) count += getLegalMoves(b, r, c, castlingRights, enPassantTarget).length;
  return count;
}

// ===== AI =====
function orderMoves(b, moves) {
  return moves.sort((a, bm) => {
    let sa = 0, sb = 0;
    if (b[a.tr][a.tc]) sa += PIECE_VALUES[b[a.tr][a.tc].toUpperCase()] + 10000;
    if (b[bm.tr][bm.tc]) sb += PIECE_VALUES[b[bm.tr][bm.tc].toUpperCase()] + 10000;
    if (b[a.fr][a.fc].toUpperCase() === 'P' && (a.tr === 0 || a.tr === 7)) sa += 9000;
    if (b[bm.fr][bm.fc].toUpperCase() === 'P' && (bm.tr === 0 || bm.tr === 7)) sb += 9000;
    return sb - sa;
  });
}

function minimax(b, depth, alpha, beta, isMax, aiCol, cr, ep) {
  if (depth === 0) {
    const e = evaluate(b, aiCol);
    const mob = countMobility(b, isMax ? aiCol : (aiCol === 'white' ? 'black' : 'white'));
    return e + mob * 3;
  }
  const currentColor = isMax ? aiCol : (aiCol === 'white' ? 'black' : 'white');
  let moves = getAllLegalMoves(b, currentColor, cr, ep);
  if (moves.length === 0) {
    if (isInCheck(b, currentColor)) return isMax ? -99999 + depth : 99999 - depth;
    return 0;
  }
  moves = orderMoves(b, moves);
  if (isMax) {
    let maxEval = -Infinity;
    for (const m of moves) {
      const tb = cloneBoard(b);
      const res = makeMove(tb, m.fr, m.fc, m.tr, m.tc, cr, ep);
      const ev = minimax(tb, depth - 1, alpha, beta, false, aiCol, res.newCr, res.newEp);
      if (ev > maxEval) maxEval = ev;
      alpha = Math.max(alpha, ev);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const m of moves) {
      const tb = cloneBoard(b);
      const res = makeMove(tb, m.fr, m.fc, m.tr, m.tc, cr, ep);
      const ev = minimax(tb, depth - 1, alpha, beta, true, aiCol, res.newCr, res.newEp);
      if (ev < minEval) minEval = ev;
      beta = Math.min(beta, ev);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

function getAIMove(b, aiCol, difficulty) {
  const depths = { easy: 1, medium: 3, hard: 4 };
  const depth = depths[difficulty] || 2;
  let moves = getAllLegalMoves(b, aiCol, castlingRights, enPassantTarget);
  if (moves.length === 0) return null;
  if (difficulty === 'easy') {
    const rand = moves.filter(() => Math.random() < 0.3);
    if (rand.length > 0) moves = rand;
  }
  moves = orderMoves(b, moves);
  let bestMove = moves[0], bestEval = -Infinity;
  for (const m of moves) {
    const tb = cloneBoard(b);
    const res = makeMove(tb, m.fr, m.fc, m.tr, m.tc, castlingRights, enPassantTarget);
    let ev;
    if (difficulty === 'easy') ev = evaluate(tb, aiCol) + (Math.random() * 80 - 40);
    else ev = minimax(tb, depth - 1, -Infinity, Infinity, false, aiCol, res.newCr, res.newEp);
    if (ev > bestEval) { bestEval = ev; bestMove = m; }
  }
  if (difficulty === 'medium') {
    const top = moves.filter(m => {
      const tb = cloneBoard(b);
      const res = makeMove(tb, m.fr, m.fc, m.tr, m.tc, castlingRights, enPassantTarget);
      return minimax(tb, 2, -Infinity, Infinity, false, aiCol, res.newCr, res.newEp) >= bestEval - 30;
    });
    if (top.length > 0) return top[Math.floor(Math.random() * top.length)];
  }
  return bestMove;
}

// ===== NOTATION =====
function squareName(r, c) { return FILES[c] + (8 - r); }

function moveToNotation(piece, fr, fc, tr, tc, result) {
  const t = piece.toUpperCase();
  if (result.castlingRook) return tc === 6 ? 'O-O' : 'O-O-O';
  const cap = result.captured || result.epCaptured;
  if (t === 'P') {
    if (fc !== tc) return FILES[fc] + 'x' + squareName(tr, tc);
    return squareName(tr, tc);
  }
  let note = t;
  if (cap) note += 'x';
  note += squareName(tr, tc);
  return note;
}

function addMoveToList(fr, fc, tr, tc, result, color, piece) {
  const notation = moveToNotation(piece, fr, fc, tr, tc, result);
  const check = isInCheck(board, turn);
  const hasLegal = hasAnyLegalMoves(board, turn, castlingRights, enPassantTarget);
  let final = notation;
  if (!hasLegal && check) final += '#';
  else if (check) final += '+';
  if (color === 'white') {
    moveList.push({ white: final, black: null });
  } else {
    if (moveList.length > 0) moveList[moveList.length - 1].black = final;
    else moveList.push({ white: null, black: final });
  }
  moveNumber++;
  renderMoveList();
}

function renderMoveList() {
  const el = document.getElementById('moveHistory');
  if (!el) return;
  el.innerHTML = moveList.map((m, i) => {
    let line = `<span class="text-gray-600">${i + 1}.</span>`;
    if (m.white) line += `<span class="text-gray-300">${m.white}</span>`;
    if (m.black) line += `<span class="text-gray-400">${m.black}</span>`;
    return line;
  }).join('');
  el.scrollTop = el.scrollHeight;
}

// ===== RENDERING =====
function renderBoard() {
  const boardEl = document.getElementById('board');
  boardEl.innerHTML = '';

  for (let ri = 0; ri < 8; ri++) {
    for (let ci = 0; ci < 8; ci++) {
      const r = flipped ? 7 - ri : ri;
      const c = flipped ? 7 - ci : ci;
      const sq = document.createElement('div');
      sq.className = `square ${(r + c) % 2 === 0 ? 'light-square' : 'dark-square'}`;

      if (lastMove) {
        if (r === lastMove.fr && c === lastMove.fc) sq.classList.add('last-from');
        if (r === lastMove.tr && c === lastMove.tc) sq.classList.add('last-to');
      }
      if (selectedSquare && selectedSquare[0] === r && selectedSquare[1] === c) sq.classList.add('selected');
      if (legalMoves.some(([mr, mc]) => mr === r && mc === c))
        sq.classList.add(board[r][c] ? 'legal-capture' : 'legal-move');

      const piece = board[r][c];
      if (piece) {
        const color = pieceColor(piece), type = piece.toUpperCase();
        const svg = getSVG(color === 'white' ? 'w' : 'b', type);
        if (svg) {
          const wrapper = document.createElement('div');
          wrapper.innerHTML = svg;
          const svgEl = wrapper.firstElementChild;
          svgEl.classList.add('piece-svg', color === 'white' ? 'piece-white' : 'piece-black');

          if (animSlide && r === animSlide.tr && c === animSlide.tc) {
            const sqSize = boardEl.querySelector('.square')?.offsetWidth || 60;
            const dx = (animSlide.fc - animSlide.tc) * sqSize;
            const dy = (animSlide.fr - animSlide.tr) * sqSize;
            svgEl.style.setProperty('--from-x', dx + 'px');
            svgEl.style.setProperty('--from-y', dy + 'px');
            svgEl.classList.add('piece-slide');
          }

          sq.appendChild(svgEl);
        }
        if (type === 'K' && isInCheck(board, pieceColor(piece))) sq.classList.add('in-check');
      }

      if (ci === 0) {
        const lbl = document.createElement('span');
        lbl.className = 'rank-label'; lbl.textContent = 8 - r;
        sq.appendChild(lbl);
      }
      if (ri === 7) {
        const lbl = document.createElement('span');
        lbl.className = 'file-label'; lbl.textContent = FILES[c];
        sq.appendChild(lbl);
      }

      sq.addEventListener('click', () => onSquareClick(r, c));
      boardEl.appendChild(sq);
    }
  }
  updateStatus();
  updateCaptured();
}

function update3DFlip() {
  const el = document.getElementById('board3d');
  if (el) el.classList.toggle('flipped', flipped);
}

function updateCaptured() {
  function renderCap(arr) {
    return arr.sort((a, b) => PIECE_VALUES[b.toUpperCase()] - PIECE_VALUES[a.toUpperCase()])
      .map(p => {
        const c = pieceColor(p), t = p.toUpperCase();
        return `<span class="inline-block w-4 h-4">${getSVG(c === 'white' ? 'w' : 'b', t)}</span>`;
      }).join('');
  }
  function capScore(arr) {
    const s = arr.reduce((sum, p) => sum + PIECE_VALUES[p.toUpperCase()], 0);
    return s > 0 ? `+${s}` : '';
  }
  const ids = [
    ['capturedBlack', 'capturedBlackMobile'],
    ['capturedWhite', 'capturedWhiteMobile']
  ];
  const arrs = [capturedBlack, capturedWhite];
  const scoreIds = ['capBlackScore', 'capWhiteScore'];
  for (let i = 0; i < 2; i++) {
    ids[i].forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = renderCap(arrs[i]); });
    const sel = document.getElementById(scoreIds[i]);
    if (sel) sel.textContent = capScore(arrs[i]);
  }
}

function updateStatus() {
  const el = document.getElementById('status');
  if (!el) return;
  el.classList.remove('check', 'checkmate', 'stalemate', 'thinking');
  if (gameOver) return;
  const check = isInCheck(board, turn);
  const hasLegal = hasAnyLegalMoves(board, turn, castlingRights, enPassantTarget);
  if (!hasLegal) {
    gameOver = true;
    if (check) {
      const winner = turn === 'white' ? 'Black' : 'White';
      el.textContent = `Checkmate! ${winner} wins!`;
      el.classList.add('checkmate');
    } else {
      el.textContent = 'Draw - Stalemate';
      el.classList.add('stalemate');
    }
    return;
  }
  const isAI = (aiMode === 'ai-black' && turn === 'black') || (aiMode === 'ai-white' && turn === 'white');
  el.textContent = isAI ? 'AI thinking...' : `${turn === 'white' ? 'White' : 'Black'}'s turn${check ? ' - Check!' : ''}`;
  if (check) el.classList.add('check');
  if (isAI) el.classList.add('thinking');
}

// ===== CLICK HANDLER =====
function onSquareClick(r, c) {
  if (gameOver || aiThinking) return;
  const isAI = (aiMode === 'ai-black' && turn === 'black') || (aiMode === 'ai-white' && turn === 'white');
  if (isAI) return;
  const piece = board[r][c];

  if (selectedSquare) {
    const [sr, sc] = selectedSquare;
    if (legalMoves.some(([mr, mc]) => mr === r && mc === c)) {
      const movingPiece = board[sr][sc];
      saveState();
      const result = makeMove(board, sr, sc, r, c, castlingRights, enPassantTarget);
      if (result.captured) { if (turn === 'white') capturedBlack.push(result.captured); else capturedWhite.push(result.captured); }
      if (result.epCaptured) { if (turn === 'white') capturedBlack.push(result.epCaptured); else capturedWhite.push(result.epCaptured); }
      const prevCr = castlingRights;
      castlingRights = result.newCr;
      enPassantTarget = result.newEp;
      lastMove = { fr: sr, fc: sc, tr: r, tc: c };

      // Sound
      if (result.castlingRook) soundCastle();
      else if (result.captured || result.epCaptured) soundCapture();
      else soundMove();

      turn = turn === 'white' ? 'black' : 'white';
      selectedSquare = null;
      legalMoves = [];

      addMoveToList(sr, sc, r, c, result, turn === 'black' ? 'white' : 'black', movingPiece);

      if (isInCheck(board, turn)) soundCheck();

      animSlide = { fr: sr, fc: sc, tr: r, tc: c };
      renderBoard();
      animSlide = null;
      maybeAIMove();
      return;
    }
    if (piece && pieceColor(piece) === turn) {
      selectedSquare = [r, c];
      legalMoves = getLegalMoves(board, r, c, castlingRights, enPassantTarget);
      renderBoard();
      return;
    }
    selectedSquare = null;
    legalMoves = [];
    renderBoard();
    return;
  }

  if (piece && pieceColor(piece) === turn) {
    selectedSquare = [r, c];
    legalMoves = getLegalMoves(board, r, c, castlingRights, enPassantTarget);
    renderBoard();
  }
}

function saveState() {
  moveHistory.push({
    board: cloneBoard(board), turn,
    castlingRights: cloneRights(castlingRights),
    enPassantTarget,
    capturedWhite: [...capturedWhite],
    capturedBlack: [...capturedBlack],
    lastMove, moveList: JSON.parse(JSON.stringify(moveList)), moveNumber
  });
}

// ===== AI =====
function maybeAIMove() {
  const isAI = (aiMode === 'ai-black' && turn === 'black') || (aiMode === 'ai-white' && turn === 'white');
  if (!isAI || gameOver) return;
  aiThinking = true;
  renderBoard();
  setTimeout(() => {
    const move = getAIMove(board, turn, aiDifficulty);
    if (move) {
      const aiMovingPiece = board[move.fr][move.fc];
      saveState();
      const result = makeMove(board, move.fr, move.fc, move.tr, move.tc, castlingRights, enPassantTarget);
      if (result.captured) { if (turn === 'white') capturedBlack.push(result.captured); else capturedWhite.push(result.captured); }
      if (result.epCaptured) { if (turn === 'white') capturedBlack.push(result.epCaptured); else capturedWhite.push(result.epCaptured); }
      castlingRights = result.newCr;
      enPassantTarget = result.newEp;
      lastMove = { fr: move.fr, fc: move.fc, tr: move.tr, tc: move.tc };

      if (result.castlingRook) soundCastle();
      else if (result.captured || result.epCaptured) soundCapture();
      else soundMove();

      turn = turn === 'white' ? 'black' : 'white';
      aiThinking = false;
      selectedSquare = null;
      legalMoves = [];

      addMoveToList(move.fr, move.fc, move.tr, move.tc, result, turn === 'black' ? 'white' : 'black', aiMovingPiece);

      if (isInCheck(board, turn)) soundCheck();

      animSlide = { fr: move.fr, fc: move.fc, tr: move.tr, tc: move.tc };
      renderBoard();
      animSlide = null;
    } else {
      aiThinking = false;
      renderBoard();
    }
  }, 100);
}

function undoMove() {
  if (moveHistory.length === 0 || aiThinking) return;
  const isAI = aiMode === 'ai-black' || aiMode === 'ai-white';
  let n = 1;
  if (isAI && !gameOver && moveHistory.length >= 2) {
    const last = moveHistory[moveHistory.length - 1];
    if (last.turn === (aiMode === 'ai-black' ? 'black' : 'white')) n = 2;
  }
  for (let i = 0; i < n && moveHistory.length > 0; i++) {
    const s = moveHistory.pop();
    board = s.board; turn = s.turn; castlingRights = s.castlingRights;
    enPassantTarget = s.enPassantTarget; capturedWhite = s.capturedWhite;
    capturedBlack = s.capturedBlack; lastMove = s.lastMove;
    moveList = s.moveList || []; moveNumber = s.moveNumber || 0;
  }
  gameOver = false;
  selectedSquare = null;
  legalMoves = [];
  renderMoveList();
  renderBoard();
}

function newGame() {
  board = cloneBoard(INITIAL_BOARD);
  turn = 'white';
  selectedSquare = null;
  legalMoves = [];
  castlingRights = { K: true, Q: true, k: true, q: true };
  enPassantTarget = null;
  capturedWhite = [];
  capturedBlack = [];
  moveHistory = [];
  gameOver = false;
  lastMove = null;
  aiThinking = false;
  moveNumber = 0;
  moveList = [];
  animSlide = null;
  renderMoveList();
  renderBoard();
  maybeAIMove();
}

// ===== EVENTS =====
document.getElementById('newGame').addEventListener('click', newGame);
document.getElementById('undoBtn').addEventListener('click', undoMove);
document.getElementById('flipBtn').addEventListener('click', () => { flipped = !flipped; update3DFlip(); renderBoard(); });

function setupAIMode(sel) {
  sel.addEventListener('change', e => {
    aiMode = e.target.value;
    document.querySelectorAll('#aiMode, #aiModeMobile').forEach(s => { if (s !== sel) s.value = aiMode; });
    newGame();
  });
}
setupAIMode(document.getElementById('aiMode'));
setupAIMode(document.getElementById('aiModeMobile'));

document.querySelectorAll('#diffBtns').forEach(container => {
  container.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      aiDifficulty = btn.dataset.diff;
      container.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active-diff'));
      btn.classList.add('active-diff');
      newGame();
    });
  });
});

document.getElementById('diffMobile')?.addEventListener('change', e => {
  aiDifficulty = e.target.value;
  newGame();
});

newGame();
