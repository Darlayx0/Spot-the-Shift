import { useState, useEffect, useCallback, useRef } from 'react'
import './index.css'

const ALL_EMOJIS = [
  { char: '🍎', name: 'Apel Merah' }, { char: '📚', name: 'Buku Susun' }, { char: '🎸', name: 'Gitar Listrik' }, { char: '☕', name: 'Kopi Hitam' }, { char: '🪴', name: 'Tanaman Pot' },
  { char: '🎧', name: 'Headphone' }, { char: '🚀', name: 'Roket' }, { char: '🌈', name: 'Pelangi' }, { char: '🎯', name: 'Bidik Panah' }, { char: '🔮', name: 'Bola Kristal' },
  { char: '🦊', name: 'Rubah' }, { char: '🍕', name: 'Pizza' }, { char: '🎨', name: 'Palet Lukis' }, { char: '💎', name: 'Berlian Biru' }, { char: '🌙', name: 'Bulan Sabit' },
  { char: '🎪', name: 'Tenda Sirkus' }, { char: '🦋', name: 'Kupu Biru' }, { char: '🍩', name: 'Donat Manis' }, { char: '🔥', name: 'Api' }, { char: '⚡', name: 'Petir' },
  { char: '🌸', name: 'Bunga Sakura' }, { char: '🎭', name: 'Topeng' }, { char: '🧊', name: 'Es Batu' }, { char: '🪐', name: 'Saturnus' }, { char: '🎵', name: 'Not Balok' },
  { char: '🐙', name: 'Gurita' }, { char: '🍋', name: 'Lemon' }, { char: '🧩', name: 'Puzzle' }, { char: '🏆', name: 'Piala Emas' }, { char: '🌊', name: 'Ombak' },
  { char: '🚗', name: 'Mobil Merah' }, { char: '🎈', name: 'Balon' }, { char: '🧸', name: 'Boneka' }, { char: '⚽', name: 'Bola Sepak' }, { char: '🎲', name: 'Dadu' },
  { char: '🎬', name: 'Papan Klip' }, { char: '📸', name: 'Kamera' }, { char: '💡', name: 'Bohlam' }, { char: '🍔', name: 'Burger' }, { char: '🍟', name: 'Kentang' },
  { char: '🍇', name: 'Anggur' }, { char: '🍉', name: 'Semangka' }, { char: '🍊', name: 'Jeruk' }, { char: '🍌', name: 'Pisang' }, { char: '🍍', name: 'Nanas' },
  { char: '🥭', name: 'Mangga' }, { char: '🍏', name: 'Apel Hijau' }, { char: '🍑', name: 'Persik' }, { char: '🍒', name: 'Ceri' }, { char: '🍓', name: 'Stroberi' },
  { char: '🥝', name: 'Kiwi' }, { char: '🍅', name: 'Tomat' }, { char: '🥥', name: 'Kelapa' }, { char: '🥑', name: 'Alpukat' }, { char: '🍆', name: 'Terong' },
  { char: '🥔', name: 'Kentang' }, { char: '🥕', name: 'Wortel' }, { char: '🌽', name: 'Jagung' }, { char: '🌶️', name: 'Cabai Merah' }, { char: '🫑', name: 'Paprika' },
  { char: '🥒', name: 'Mentimun' }, { char: '🥬', name: 'Selada' }, { char: '🥦', name: 'Brokoli' }, { char: '🧄', name: 'Bawang Putih' }, { char: '🧅', name: 'Bawang Bombay' },
  { char: '🍄', name: 'Jamur' }, { char: '🥜', name: 'Kacang Tanah' }, { char: '🌰', name: 'Chestnut' }, { char: '🍞', name: 'Roti' }, { char: '🥐', name: 'Croissant' },
  { char: '🥖', name: 'Baguette' }, { char: '🫓', name: 'Roti Pita' }, { char: '🥨', name: 'Pretzel' }, { char: '🥯', name: 'Bagel' }, { char: '🥞', name: 'Panekuk' },
  { char: '🧇', name: 'Wafel' }, { char: '🧀', name: 'Keju' }, { char: '🍖', name: 'Daging Tulang' }, { char: '🍗', name: 'Paha Ayam' }, { char: '🥩', name: 'Steak' },
  { char: '🥓', name: 'Bacon' }, { char: '🌭', name: 'Hotdog' }, { char: '🥪', name: 'Sandwich' }, { char: '🌮', name: 'Taco' }, { char: '🌯', name: 'Burrito' },
  { char: '🫔', name: 'Tamale' }, { char: '🥙', name: 'Kebab' }, { char: '🧆', name: 'Falafel' }, { char: '🥚', name: 'Telur' }, { char: '🍳', name: 'Telur Goreng' },
  { char: '🥘', name: 'Paella' }, { char: '🍲', name: 'Rebusan' }, { char: '🫕', name: 'Fondue' }, { char: '🥣', name: 'Mangkuk Terakota' }, { char: '🥗', name: 'Salad' },
  { char: '🍿', name: 'Popcorn' }, { char: '🧈', name: 'Mentega' }
]

const MathFloor = Math.floor;
const MathRandom = Math.random;

const GRID_COLS = 12
const GRID_ROWS = 7
const GRID_SIZE = GRID_COLS * GRID_ROWS

// ====================================================================
// V14 FIX KRITIS: Static Color Class Map
// Tailwind CSS melakukan static analysis saat build.
// Class dinamis seperti `bg-${color}-500` TIDAK TERDETEKSI.
// Solusi: Semua variasi warna ditulis LENGKAP di sini.
// ====================================================================
const COLOR_CLASSES = {
  emerald: {
    dotActive: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]',
    dotRing: 'ring-2 ring-emerald-400/40',
    glowBg: 'bg-emerald-500',
    bgFrom: 'from-emerald-950/60',
    selectBg: 'bg-emerald-500/30',
    viaLine: 'via-emerald-400/40',
    scoreLabelColor: 'text-emerald-400',
  },
  sky: {
    dotActive: 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]',
    dotRing: 'ring-2 ring-sky-400/40',
    glowBg: 'bg-sky-500',
    bgFrom: 'from-sky-950/60',
    selectBg: 'bg-sky-500/30',
    viaLine: 'via-sky-400/40',
    scoreLabelColor: 'text-sky-400',
  },
  amber: {
    dotActive: 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]',
    dotRing: 'ring-2 ring-amber-400/40',
    glowBg: 'bg-amber-500',
    bgFrom: 'from-amber-950/60',
    selectBg: 'bg-amber-500/30',
    viaLine: 'via-amber-400/40',
    scoreLabelColor: 'text-amber-400',
  },
  rose: {
    dotActive: 'bg-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.8)]',
    dotRing: 'ring-2 ring-rose-400/40',
    glowBg: 'bg-rose-500',
    bgFrom: 'from-rose-950/60',
    selectBg: 'bg-rose-500/30',
    viaLine: 'via-rose-400/40',
    scoreLabelColor: 'text-rose-400',
  },
  violet: {
    dotActive: 'bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]',
    dotRing: 'ring-2 ring-violet-400/40',
    glowBg: 'bg-violet-500',
    bgFrom: 'from-violet-950/60',
    selectBg: 'bg-violet-500/30',
    viaLine: 'via-violet-400/40',
    scoreLabelColor: 'text-violet-400',
  }
}

const DIFFICULTIES = {
  EASY: { id: 'EASY', label: 'EASY', lives: 3, memTime: 20, blindTime: 1000, hasTooltip: true, autoGuess: true, timerGuessBase: null, timerGuessAdd: null, color: 'emerald', icon: '🌱', anomalyTypes: ['MUNCUL', 'HILANG', 'BERUBAH', 'PINDAH_TEMPAT'] },
  NORMAL: { id: 'NORMAL', label: 'NORMAL', lives: 3, memTime: 10, blindTime: 2000, hasTooltip: true, autoGuess: false, timerGuessBase: null, timerGuessAdd: null, color: 'sky', icon: '🧬', anomalyTypes: ['MUNCUL', 'HILANG', 'BERUBAH', 'PINDAH_TEMPAT'] },
  HARD: { id: 'HARD', label: 'HARD', lives: 1, memTime: 10, blindTime: 3000, hasTooltip: true, autoGuess: false, timerGuessBase: null, timerGuessAdd: null, color: 'amber', icon: '🔥', anomalyTypes: ['MUNCUL', 'HILANG', 'BERUBAH', 'TELEPORTASI', 'BERTUKAR', 'GESER'] },
  EXPERT: { id: 'EXPERT', label: 'EXPERT', lives: 1, memTime: 5, blindTime: 3000, hasTooltip: false, autoGuess: false, timerGuessBase: 10, timerGuessAdd: 5, color: 'rose', icon: '⚡', anomalyTypes: ['MUNCUL', 'HILANG', 'BERUBAH', 'TELEPORTASI', 'BERTUKAR', 'GESER'] },
  MASTER: { id: 'MASTER', label: 'MASTER', lives: 1, memTime: 3, blindTime: 5000, hasTooltip: false, autoGuess: false, timerGuessBase: 5, timerGuessAdd: 3, color: 'violet', icon: '👁️', anomalyTypes: ['MUNCUL', 'HILANG', 'BERUBAH', 'TELEPORTASI', 'BERTUKAR', 'GESER'] }
}

const DIFF_KEYS = Object.keys(DIFFICULTIES)

const ANOMALY_TYPES = [
  { id: 'MUNCUL', label: 'Objek Muncul', failColor: 'emerald', icon: '✨' },
  { id: 'HILANG', label: 'Objek Lenyap', failColor: 'rose', icon: '💨' },
  { id: 'BERUBAH', label: 'Objek Berubah', failColor: 'sky', icon: '🎭' },
  { id: 'PINDAH_TEMPAT', label: 'Berpindah Posisi', failColor: 'violet', icon: '🚀' },
  { id: 'TELEPORTASI', label: 'Teleportasi', failColor: 'violet', icon: '🛸' },
  { id: 'BERTUKAR', label: 'Objek Bertukar', failColor: 'amber', icon: '🔀' },
  { id: 'GESER', label: 'Objek Bergeser', failColor: 'emerald', icon: '↔️' }
]

const FAIL_COLORS = {
  'emerald': 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 ring-4 ring-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.4)]',
  'rose': 'bg-rose-500/20 border-rose-500/40 text-rose-300 ring-4 ring-rose-500/40 shadow-[0_0_30px_rgba(243,64,121,0.4)]',
  'sky': 'bg-sky-500/20 border-sky-500/40 text-sky-300 ring-4 ring-sky-500/40 shadow-[0_0_30px_rgba(14,165,233,0.4)]',
  'violet': 'bg-violet-500/20 border-violet-500/40 text-violet-300 ring-4 ring-violet-500/40 shadow-[0_0_30px_rgba(139,92,246,0.4)]',
  'amber': 'bg-amber-500/20 border-amber-500/40 text-amber-300 ring-4 ring-amber-500/40 shadow-[0_0_30px_rgba(245,158,11,0.4)]'
}

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = MathFloor(MathRandom() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function pickRandom(arr) {
  return arr[MathFloor(MathRandom() * arr.length)]
}

function getEmojiRange(stage) {
  const baseMin = 5;
  const stageAdd = MathFloor((stage - 1) / 2);
  return { minEmojis: baseMin + stageAdd, maxEmojis: baseMin + 2 + stageAdd }
}

function getAnomalyCount(stage) {
  return MathFloor((stage - 1) / 8) + 1
}

function generateRound(emojiCount) {
  const emojis = shuffleArray(ALL_EMOJIS).slice(0, emojiCount)
  const positions = shuffleArray(Array.from({ length: GRID_SIZE }, (_, i) => i)).slice(0, emojiCount)
  const grid = Array(GRID_SIZE).fill(null)
  positions.forEach((pos, i) => { grid[pos] = emojis[i] })
  return grid
}

function applyChanges(originalGrid, count, difficultyId) {
  const grid = [...originalGrid]
  const changes = []
  const diff = DIFFICULTIES[difficultyId]
  const allowedTypes = diff ? diff.anomalyTypes : ['MUNCUL', 'HILANG', 'BERUBAH', 'PINDAH_TEMPAT']
  const COLS = 12
  for (let i = 0; i < count; i++) {
    const occupiedCells = [], emptyCells = []
    grid.forEach((cell, idx) => {
      if (changes.some(c => c.cellIndex === idx || (c.cellIndex2 !== undefined && c.cellIndex2 === idx))) return
      if (cell) occupiedCells.push(idx); else emptyCells.push(idx)
    })
    const usedChars = grid.filter(Boolean).map(e => e.char)
    const available = ALL_EMOJIS.filter(e => !usedChars.includes(e.char))
    const types = []
    if (emptyCells.length > 0 && available.length > 0 && allowedTypes.includes('MUNCUL')) types.push('add')
    if (occupiedCells.length > 0 && allowedTypes.includes('HILANG')) types.push('remove')
    if (occupiedCells.length > 0 && available.length > 0 && allowedTypes.includes('BERUBAH')) types.push('swap')
    if (emptyCells.length > 0 && occupiedCells.length > 0 && (allowedTypes.includes('PINDAH_TEMPAT') || allowedTypes.includes('TELEPORTASI'))) types.push('move')
    if (occupiedCells.length >= 2 && allowedTypes.includes('BERTUKAR')) types.push('exchange')
    if (occupiedCells.length >= 2 && allowedTypes.includes('GESER')) types.push('shift')
    if (types.length === 0) break
    const ct = pickRandom(types); let tc = -1, tt = ''
    switch (ct) {
      case 'add': { tc = pickRandom(emptyCells); grid[tc] = pickRandom(available); tt = 'MUNCUL'; break }
      case 'remove': { tc = pickRandom(occupiedCells); grid[tc] = null; tt = 'HILANG'; break }
      case 'swap': { tc = pickRandom(occupiedCells); grid[tc] = pickRandom(available); tt = 'BERUBAH'; break }
      case 'move': {
        const f = pickRandom(occupiedCells), t = pickRandom(emptyCells)
        grid[t] = grid[f]; grid[f] = null; tc = t
        tt = allowedTypes.includes('TELEPORTASI') ? 'TELEPORTASI' : 'PINDAH_TEMPAT'
        break
      }
      case 'exchange': {
        const a = pickRandom(occupiedCells)
        const bPool = occupiedCells.filter(x => x !== a)
        if (bPool.length === 0) break
        const b = pickRandom(bPool)
        const tmp = grid[a]; grid[a] = grid[b]; grid[b] = tmp
        tc = a; tt = 'BERTUKAR'
        changes.push({ cellIndex: a, cellIndex2: b, textType: 'BERTUKAR' })
        continue
      }
      case 'shift': {
        // Pick a random occupied cell and shift it to an adjacent occupied cell's position
        const a = pickRandom(occupiedCells)
        const row = MathFloor(a / COLS)
        const col = a % COLS
        // Find adjacent occupied cells
        const adjacents = []
        if (col > 0 && grid[a - 1]) adjacents.push(a - 1)
        if (col < COLS - 1 && grid[a + 1]) adjacents.push(a + 1)
        if (row > 0 && grid[a - COLS]) adjacents.push(a - COLS)
        if (row < 6 && grid[a + COLS]) adjacents.push(a + COLS)
        const validAdj = adjacents.filter(x => !changes.some(c => c.cellIndex === x || (c.cellIndex2 !== undefined && c.cellIndex2 === x)))
        if (validAdj.length === 0) { i--; continue }
        const b = pickRandom(validAdj)
        const tmp = grid[a]; grid[a] = grid[b]; grid[b] = tmp
        tc = a; tt = 'GESER'
        changes.push({ cellIndex: a, cellIndex2: b, textType: 'GESER' })
        continue
      }
    }
    changes.push({ cellIndex: tc, textType: tt })
  }
  return { grid, changes }
}

// ══════════════════════════════════════════════════════════════
// V14: COMPLETE UI OVERHAUL — STATIC CLASSES, FIXED LAYOUT
// ══════════════════════════════════════════════════════════════

function StartScreen({ onStart, activeDiffKey, setActiveDiffKey, highScores, onResetHighScores }) {
  const currentDiff = DIFFICULTIES[activeDiffKey]
  const cc = COLOR_CLASSES[currentDiff.color]
  const activeHighScore = highScores[activeDiffKey] || 0
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  return (
    <div className="absolute inset-0 w-full h-full flex items-center justify-center p-6 sm:p-10 m-auto z-10 animate-fade-in pointer-events-auto overflow-y-auto">
      <div className="w-full max-w-lg mx-auto flex flex-col items-center text-center gap-6 lg:gap-8 py-8">

        {/* 3D Orbital Logo */}
        <div className="relative group">
          <div className={`absolute -inset-8 ${cc.glowBg} blur-[60px] opacity-25 group-hover:opacity-40 transition-opacity duration-700 rounded-full`}></div>
          <div className="relative w-24 h-24 lg:w-28 lg:h-28 mx-auto z-10" style={{ perspective: '400px' }}>
            <div className="absolute inset-1 mutation-orbit mutation-orbit-1" style={{ borderWidth: '1.5px' }}></div>
            <div className="absolute inset-4 mutation-orbit mutation-orbit-2" style={{ borderWidth: '1.5px' }}></div>
            <div className="absolute inset-7 mutation-orbit mutation-orbit-3" style={{ borderWidth: '1.5px' }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 mutation-core" style={{ animationDuration: '3s' }}></div>
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter mb-2 text-white leading-none">
            Spot the Shift
          </h1>
          <p className="text-zinc-600 text-xs md:text-sm font-medium">Temukan anomali di dalam matriks klasifikasi</p>
        </div>

        {/* Difficulty Selector */}
        <div className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl p-2">
          <div className="flex items-center gap-1.5">
            {DIFF_KEYS.map(key => {
              const isActive = key === activeDiffKey;
              const d = DIFFICULTIES[key];
              const dcc = COLOR_CLASSES[d.color];
              return (
                <button key={key} onClick={() => setActiveDiffKey(key)}
                  className={`relative flex-1 px-2 py-3.5 md:py-4 rounded-xl font-black text-[9px] md:text-[11px] uppercase tracking-wider transition-all duration-300 focus:outline-none whitespace-nowrap
                    ${isActive ? 'text-black z-10 shadow-lg scale-[1.02]' : 'text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.04] z-0'}`}>
                  {isActive && <span className="absolute inset-0 bg-white rounded-xl -z-10"></span>}
                  <span className="mr-1">{d.icon}</span>{d.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="w-full grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] rounded-2xl p-5 md:p-6 text-center">
            <div className="text-2xl mb-1.5">❤️</div>
            <div className="text-white text-xl md:text-2xl font-black tabular-nums">{currentDiff.lives}</div>
            <div className="text-zinc-500 text-[9px] font-bold uppercase tracking-widest mt-1">Nyawa</div>
          </div>
          <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] rounded-2xl p-5 md:p-6 text-center">
            <div className="text-2xl mb-1.5">🧠</div>
            <div className="text-white text-xl md:text-2xl font-black tabular-nums">{currentDiff.memTime}s</div>
            <div className="text-zinc-500 text-[9px] font-bold uppercase tracking-widest mt-1">Hafal</div>
          </div>
          <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] rounded-2xl p-5 md:p-6 text-center">
            <div className="text-2xl mb-1.5">⚡</div>
            <div className="text-white text-xl md:text-2xl font-black tabular-nums">{currentDiff.blindTime / 1000}s</div>
            <div className="text-zinc-500 text-[9px] font-bold uppercase tracking-widest mt-1">Mutasi</div>
          </div>
        </div>

        {/* Feature tags */}
        <div className="w-full flex flex-wrap justify-center gap-2 text-[8px] md:text-[9px] font-bold uppercase tracking-wider">
          {currentDiff.autoGuess && <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">✅ Auto Deteksi</span>}
          {currentDiff.timerGuessBase && <span className="px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400">⏱ {currentDiff.timerGuessBase}s Batas</span>}
          {!currentDiff.hasTooltip && <span className="px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400">🚫 Tanpa Tooltip</span>}
          <span className="px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400">🧩 {currentDiff.anomalyTypes.length} Anomali</span>
        </div>

        {/* Start Button */}
        <button onClick={onStart}
          className="group relative w-full py-5 lg:py-6 rounded-2xl font-black text-base lg:text-lg text-black bg-white hover:bg-zinc-100
                     transition-all duration-200 active:scale-[0.97] shadow-[0_0_50px_rgba(255,255,255,0.15)] flex items-center justify-center gap-3 border border-white/80">
          <span className="tracking-tight uppercase">Mulai {currentDiff.label}</span>
          <svg className="w-5 h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>

        {/* High Score */}
        <div className="w-full flex items-center gap-3">
          <div className="flex-1 flex items-center justify-center gap-3 px-5 py-4 rounded-2xl bg-gradient-to-r from-white/[0.04] to-white/[0.02] border border-white/[0.08]">
            <span className="text-xl">🏆</span>
            <span className="text-xs font-black uppercase tracking-widest text-zinc-400">Rekor</span>
            <span className="text-2xl font-black text-white tabular-nums">
              {activeHighScore > 0 ? activeHighScore : '—'}
            </span>
          </div>
          <button onClick={() => setShowResetConfirm(true)} title="Reset semua rekor"
            className="p-4 rounded-2xl bg-white/[0.03] hover:bg-rose-500/15 border border-white/[0.08] hover:border-rose-500/30 text-zinc-600 hover:text-rose-400 transition-all active:scale-95 focus:outline-none">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
          </button>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-2xl flex items-center justify-center p-6 animate-fade-in" onClick={() => setShowResetConfirm(false)}>
          <div className="w-full max-w-sm bg-zinc-950 border border-zinc-800 rounded-3xl p-10 md:p-12 text-center shadow-[0_0_80px_rgba(0,0,0,0.8)] animate-pop-in flex flex-col gap-6" onClick={e => e.stopPropagation()}>
            <div className="text-5xl">⚠️</div>
            <div>
              <h3 className="text-2xl font-black text-white mb-2">Reset Semua Rekor?</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">Semua skor tertinggi dari seluruh tingkat kesulitan akan dihapus permanen.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 font-bold text-sm uppercase tracking-wider transition-all active:scale-95 focus:outline-none">
                Batal
              </button>
              <button onClick={() => { onResetHighScores(); setShowResetConfirm(false); }}
                className="flex-1 py-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm uppercase tracking-wider transition-all active:scale-95 focus:outline-none shadow-[0_0_30px_rgba(244,63,94,0.3)]">
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function AppTopBar({ score, stage, phase, countdown, guessTimeLeft, activeDiff, targetAnomalies, foundAnomalies, lives, onSkipMemorize, onGoHome }) {
  const diffLives = activeDiff.lives;
  const cc = COLOR_CLASSES[activeDiff.color]

  return (
    <div className="w-full shrink-0 z-40 relative">
      {/* Main bar */}
      <div className="flex items-center justify-between px-3 py-2.5 md:px-5 md:py-3 bg-black/60 backdrop-blur-3xl border-b border-white/[0.06]">

        {/* Left: Home + Difficulty badge */}
        <div className="flex items-center gap-2">
          <button onClick={onGoHome} className="p-2 md:p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/[0.06] text-zinc-500 hover:text-white transition-all active:scale-95 focus:outline-none" title="Main Menu">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
          </button>
          <div className={`px-3 py-1.5 rounded-lg text-[8px] md:text-[9px] font-black uppercase tracking-widest border ${cc.selectBg} ${cc.dotRing} border-white/10`}>
            {activeDiff.icon} {activeDiff.label}
          </div>
        </div>

        {/* Center: Stats pills */}
        <div className="flex items-center gap-1.5 md:gap-2">
          {/* Lives pill */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 md:px-3 md:py-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
            <span className="text-xs">❤️</span>
            <div className="flex items-center gap-1">
              {diffLives > 0 ? Array.from({ length: diffLives }).map((_, i) => (
                <div key={i} className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-300 ${i < lives ? `${cc.dotActive} ${cc.dotRing}` : 'bg-zinc-800'}`}></div>
              )) : <span className="text-[8px] font-bold text-rose-500">☠️</span>}
            </div>
          </div>

          {/* Stage pill */}
          <div className="flex items-center gap-1 px-2.5 py-1.5 md:px-3 md:py-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
            <span className="text-xs">📊</span>
            <span className="text-sm md:text-base font-black text-white tabular-nums">{stage}</span>
          </div>

          {/* Score pill */}
          <div className="flex items-center gap-1 px-2.5 py-1.5 md:px-3 md:py-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
            <span className="text-xs">⭐</span>
            <span className="text-sm md:text-base font-black text-white tabular-nums drop-shadow-[0_0_6px_rgba(255,255,255,0.4)]">{score}</span>
          </div>
        </div>

        {/* Right: Phase status + Skip */}
        <div className="flex items-center gap-1.5 md:gap-2">
          <div className="min-w-[120px] md:min-w-[160px] relative h-[32px] md:h-[36px] flex items-center justify-center">
            {phase === 'memorize' && (
              <div className="absolute inset-x-0 h-full flex items-center justify-center gap-1.5 px-3 rounded-lg bg-white text-black animate-fade-in shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                <span className="text-xs">🧠</span>
                <span className="text-sm md:text-base font-black tabular-nums">{countdown}</span>
              </div>
            )}
            {phase === 'blind' && (
              <div className="absolute inset-x-0 h-full flex items-center justify-center gap-1.5 px-3 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 animate-fade-in">
                <span className="text-xs">⚡</span>
                <span className="tracking-wider font-black text-[8px] md:text-[9px] uppercase">Mutasi</span>
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 rounded-full bg-amber-400 animate-pulse"></div>
                  <div className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" style={{ animationDelay: '200ms' }}></div>
                  <div className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" style={{ animationDelay: '400ms' }}></div>
                </div>
              </div>
            )}
            {phase === 'guess' && (
              <div className={`absolute inset-x-0 h-full flex items-center justify-center gap-1.5 px-3 rounded-lg border animate-fade-in ${guessTimeLeft !== null && guessTimeLeft <= 3 ? 'bg-rose-500/15 border-rose-500/40 animate-pulse' : 'bg-indigo-500/10 border-indigo-500/25'}`}>
                <span className="text-xs">🔍</span>
                {guessTimeLeft !== null ? (
                  <span className={`text-sm md:text-base font-black tabular-nums ${guessTimeLeft <= 3 ? 'text-rose-400' : 'text-indigo-300'}`}>{guessTimeLeft}s</span>
                ) : (
                  <span className="font-bold tracking-wider uppercase text-[8px] text-indigo-300">Cari</span>
                )}
                <div className="flex items-center text-sm font-black gap-0.5 bg-black/40 px-1.5 py-0.5 rounded-md">
                  <span className="text-white">{foundAnomalies}</span>
                  <span className="text-zinc-600 text-[10px]">/</span>
                  <span className="text-indigo-400">{targetAnomalies}</span>
                </div>
              </div>
            )}
            {phase === 'correct' && (
              <div className="absolute inset-x-0 h-full flex items-center justify-center gap-1.5 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 animate-fade-in">
                <span className="text-xs">✅</span>
                <span className="text-emerald-300 font-black tracking-wider text-[8px] uppercase">Pulih</span>
              </div>
            )}
            {(phase === 'reveal' || phase === 'stageComplete') && (
              <div className="absolute inset-x-0 h-full flex items-center justify-center gap-1.5 px-3 rounded-lg bg-rose-500/10 border border-rose-500/30 animate-pulse">
                <span className="text-xs">💀</span>
                <span className="text-rose-300 font-black tracking-wider text-[8px] uppercase">Gagal</span>
              </div>
            )}
          </div>

          {/* Skip */}
          {phase === 'memorize' && (
            <button onClick={onSkipMemorize}
              className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-white/[0.06] hover:bg-white/15 border border-white/[0.08] text-zinc-500 hover:text-white text-[8px] md:text-[9px] font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 5l7 7-7 7M5 5l7 7-7 7"></path></svg>
              Skip
            </button>
          )}
        </div>
      </div>
      {/* Bottom accent line */}
      <div className={`h-px bg-gradient-to-r from-transparent ${cc.viaLine} to-transparent`}></div>
    </div>
  )
}

function GameGridContainer({ grid, phase, onGuessSubmit, changes, foundCells, wrongCells, activeDiff }) {
  const isBlind = phase === 'blind'
  const isMemorize = phase === 'memorize'
  const isGuessing = phase === 'guess'
  const isReveal = phase === 'reveal'
  const hasTooltip = activeDiff.hasTooltip
  const isAutoGuess = activeDiff.autoGuess
  const cc = COLOR_CLASSES[activeDiff.color]
  const COLS = 12
  const ROWS = 7

  const [selectedCell, setSelectedCell] = useState(null)
  const [hoveredCell, setHoveredCell] = useState(null)

  useEffect(() => { if (!isGuessing) setSelectedCell(null) }, [isGuessing])
  useEffect(() => { if (!isMemorize) setHoveredCell(null) }, [isMemorize])

  const handleCellClick = useCallback((index) => {
    if (!isGuessing) return
    if (foundCells.some(f => f.index === index)) return
    if (isAutoGuess) {
      const hit = changes.find(c => c.cellIndex === index)
      if (hit) {
        onGuessSubmit(index, hit.textType)
      } else {
        onGuessSubmit(index, 'MUNCUL')
      }
    } else {
      setSelectedCell(index)
    }
  }, [isGuessing, isAutoGuess, changes, foundCells, onGuessSubmit])

  const getTooltipPosition = (index) => {
    const row = Math.floor(index / COLS)
    const col = index % COLS
    const isTopHalf = row < ROWS / 2
    return { isTopHalf, col }
  }

  const hoveredEmojiName = hoveredCell !== null && grid[hoveredCell] ? grid[hoveredCell].name : null

  return (
    <div className="flex-1 w-full min-h-0 flex flex-col relative overflow-hidden p-2 sm:p-3 md:p-5 lg:p-8">

      {isBlind && (
        <div className="absolute inset-0 w-full h-full z-40 bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center m-auto animate-fade-in">
          {/* Ambient glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1),transparent_60%)] pointer-events-none"></div>
          <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_3px,rgba(139,92,246,0.015)_3px,rgba(139,92,246,0.015)_6px)] pointer-events-none"></div>

          <div className="flex flex-col items-center justify-center animate-pop-in relative text-center gap-8">
            {/* 3D Orbital Object */}
            <div className="relative w-36 h-36 md:w-44 md:h-44" style={{ perspective: '600px' }}>
              {/* Orbiting rings */}
              <div className="absolute inset-2 mutation-orbit mutation-orbit-1"></div>
              <div className="absolute inset-5 mutation-orbit mutation-orbit-2"></div>
              <div className="absolute inset-8 mutation-orbit mutation-orbit-3"></div>
              {/* Core sphere */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 mutation-core"></div>
              </div>
              {/* Floating particles */}
              <div className="absolute top-4 right-6 w-1.5 h-1.5 rounded-full bg-violet-400/60 animate-pulse"></div>
              <div className="absolute bottom-8 left-4 w-1 h-1 rounded-full bg-indigo-400/50 animate-pulse" style={{ animationDelay: '500ms' }}></div>
              <div className="absolute top-1/2 right-2 w-1 h-1 rounded-full bg-purple-400/40 animate-pulse" style={{ animationDelay: '1000ms' }}></div>
            </div>

            <div>
              <div className="text-white text-base md:text-lg font-black tracking-[0.3em] uppercase mb-2">Mutasi Berlangsung</div>
              <div className="text-zinc-600 text-[10px] md:text-xs font-bold tracking-widest uppercase">Menyuntik Anomali ke Matriks...</div>
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className={`w-full h-full flex items-center justify-center transition-opacity duration-300 ${isBlind ? 'opacity-0' : 'opacity-100'} m-auto overflow-hidden max-w-[1400px]`}>
        <div className="grid grid-cols-12 grid-rows-7 w-full h-full gap-1 sm:gap-1.5 md:gap-2 lg:gap-3">
          {grid.map((cellData, index) => {
            const foundData = foundCells.find(f => f.index === index)
            const isWrong = wrongCells.includes(index)
            const isSelected = selectedCell === index
            const undetectedChange = isReveal ? changes.find(c => (c.cellIndex === index || (c.cellIndex2 !== undefined && c.cellIndex2 === index)) && !foundCells.some(fc => fc.index === index)) : null;
            const emojiChar = cellData ? cellData.char : null
            const emojiName = cellData ? cellData.name : ''

            let cellClass = 'group relative w-full h-full rounded-xl flex items-center justify-center text-2xl sm:text-3xl md:text-4xl transition-all duration-200 select-none '

            if (undetectedChange) {
              const typeInfo = ANOMALY_TYPES.find(t => t.id === undetectedChange.textType)
              cellClass += (FAIL_COLORS[typeInfo.failColor] || '')
            } else if (foundData) {
              cellClass += 'bg-emerald-500/20 border border-emerald-500/40 ring-2 ring-emerald-500/30 z-10'
            } else if (isWrong) {
              cellClass += 'bg-rose-500/20 border border-rose-500/50 ring-2 ring-rose-500/30 animate-shake'
            } else if (isGuessing) {
              cellClass += 'bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.08] hover:border-white/25 active:scale-95 cursor-pointer'
              if (isSelected) cellClass += ' bg-white/15 border-white/40 ring-2 ring-white/40 z-20 scale-105'
            } else {
              // V14: Grid cells lebih visible saat memorize
              cellClass += 'bg-white/[0.025] border border-white/[0.07]'
            }

            return (
              <div
                key={index}
                className={cellClass}
                onClick={() => handleCellClick(index)}
                onMouseEnter={() => { if (isMemorize && hasTooltip && emojiChar) setHoveredCell(index) }}
                onMouseLeave={() => { if (isMemorize) setHoveredCell(null) }}
              >
                <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
                  <span className={`transition-all duration-200 drop-shadow-lg ${undetectedChange ? 'opacity-60 scale-90 grayscale' : ''}`}>
                    {emojiChar || ''}
                  </span>

                  {/* Per-cell tooltip */}
                  {isMemorize && hasTooltip && hoveredCell === index && emojiChar && (() => {
                    const pos = getTooltipPosition(index)
                    return (
                      <div className={`absolute left-1/2 -translate-x-1/2 z-[100] pointer-events-none animate-fade-in ${pos.isTopHalf ? 'top-full mt-1' : 'bottom-full mb-1'}`}>
                        <div className="bg-black/90 backdrop-blur-xl border border-white/20 text-white shadow-2xl px-2.5 py-1 md:px-3 md:py-1.5 rounded-lg whitespace-nowrap">
                          <span className="text-[8px] md:text-[9px] font-black uppercase tracking-wider">
                            {grid[index]?.name || ''}
                          </span>
                        </div>
                      </div>
                    )
                  })()}

                  {foundData && (
                    <div className="absolute inset-x-0 bottom-1 md:bottom-2 flex justify-center pointer-events-none">
                      <span className="text-[7px] md:text-[8px] text-emerald-100 font-black bg-emerald-600/90 px-1.5 py-0.5 md:px-2 md:py-1 rounded-md truncate max-w-[95%] uppercase tracking-wider border border-emerald-400/50">
                        {foundData.label}
                      </span>
                    </div>
                  )}

                  {undetectedChange && (
                    <div className="absolute inset-x-0 bottom-1 md:bottom-2 flex justify-center pointer-events-none z-10">
                      <span className="text-[7px] md:text-[8px] text-white font-black bg-rose-600/90 px-1.5 py-0.5 md:px-2 md:py-1 rounded-md truncate max-w-[95%] uppercase tracking-wider border border-rose-400/50">
                        {ANOMALY_TYPES.find(t => t.id === undetectedChange.textType).label}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Modal Investigasi (only for non-autoGuess modes) */}
      {selectedCell !== null && isGuessing && !isAutoGuess && (
        <div className="absolute inset-0 w-full h-full z-50 bg-black/80 backdrop-blur-3xl flex items-center justify-center p-6 sm:p-8 m-auto animate-fade-in"
          onClick={() => setSelectedCell(null)}>

          <div className="w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.9)] relative mx-auto animate-pop-in overflow-hidden"
            onClick={e => e.stopPropagation()}>

            {/* Accent line top */}
            <div className={`h-1 w-full bg-gradient-to-r from-transparent ${cc.viaLine} to-transparent`}></div>

            {/* Close */}
            <button onClick={(e) => { e.stopPropagation(); setSelectedCell(null); }} className="absolute top-5 right-5 md:top-7 md:right-7 text-zinc-600 hover:text-white transition-all p-2.5 bg-white/[0.04] hover:bg-white/10 border border-white/[0.06] focus:outline-none rounded-lg z-20 active:scale-95 cursor-pointer">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            <div className="p-10 md:p-12 flex flex-col gap-8">
              {/* Header */}
              <div>
                <div className="text-4xl mb-3">🔬</div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-2 tracking-tight">Investigasi Anomali</h2>
                <p className="text-zinc-500 text-xs md:text-sm font-medium">Identifikasi jenis mutasi yang terdeteksi pada sel ini</p>
              </div>

              {/* Anomaly buttons */}
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {ANOMALY_TYPES.filter(t => activeDiff.anomalyTypes.includes(t.id)).map(type => (
                  <button
                    key={type.id}
                    onClick={() => { onGuessSubmit(selectedCell, type.id); setSelectedCell(null); }}
                    className="group flex items-center gap-4 py-5 px-5 md:py-6 md:px-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200 text-left focus:outline-none active:scale-[0.97] hover:-translate-y-0.5"
                  >
                    <span className="text-3xl md:text-4xl group-hover:scale-110 transition-transform duration-300 shrink-0">{type.icon}</span>
                    <span className="text-[10px] md:text-xs font-black text-zinc-500 group-hover:text-white transition-colors uppercase tracking-wider leading-tight">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function GameOverScreen({ score, highScore, stage, onRetry, onGoHome, activeDiff }) {
  const isNewRecord = score > 0 && score >= highScore
  const cc = COLOR_CLASSES[activeDiff.color]
  return (
    <div className="absolute inset-0 w-full h-full flex items-center justify-center p-6 md:p-10 bg-black/95 backdrop-blur-[60px] z-50 animate-fade-in m-auto pointer-events-auto">
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.08),transparent_70%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_4px,rgba(244,63,94,0.008)_4px,rgba(244,63,94,0.008)_8px)] pointer-events-none"></div>

      <div className="w-full max-w-lg mx-auto flex flex-col items-center text-center gap-8 animate-pop-in">

        {/* Skull with glow */}
        <div className="relative">
          <div className="absolute -inset-8 bg-rose-500/20 blur-[80px] rounded-full"></div>
          <div className="text-8xl md:text-9xl relative z-10 animate-bounce" style={{ animationDuration: '2s', animationIterationCount: 3 }}>💀</div>
        </div>

        <div>
          <h2 className="text-6xl md:text-7xl font-black mb-3 text-white tracking-tighter leading-none">MISI GAGAL</h2>
          <p className="text-rose-400/60 text-sm md:text-base font-bold tracking-[0.25em] uppercase">
            {activeDiff.icon} {activeDiff.label} — Tahap {stage}
          </p>
        </div>

        {/* Score display */}
        <div className="w-full flex gap-4">
          <div className="flex-1 bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-7 md:p-8 border border-white/[0.08] text-center">
            <div className="text-3xl mb-3">⭐</div>
            <div className="text-4xl md:text-5xl font-black text-white tabular-nums mb-2">{score}</div>
            <div className="text-[10px] md:text-xs text-zinc-500 font-bold uppercase tracking-widest">Skor Akhir</div>
          </div>
          <div className={`flex-1 rounded-2xl p-7 md:p-8 border text-center ${isNewRecord ? 'bg-gradient-to-b from-amber-500/15 to-amber-500/5 border-amber-500/25' : 'bg-gradient-to-b from-white/[0.06] to-white/[0.02] border-white/[0.08]'}`}>
            <div className="text-3xl mb-3">{isNewRecord ? '🏆' : '📊'}</div>
            <div className={`text-4xl md:text-5xl font-black tabular-nums mb-2 ${isNewRecord ? 'text-amber-300 drop-shadow-[0_0_20px_rgba(251,191,36,0.5)]' : 'text-white'}`}>{highScore}</div>
            <div className={`text-[10px] md:text-xs font-bold uppercase tracking-widest ${isNewRecord ? 'text-amber-400' : 'text-zinc-500'}`}>{isNewRecord ? '✨ Rekor Baru!' : 'Tertinggi'}</div>
          </div>
        </div>

        {/* Tahap indicator */}
        <div className="w-full flex items-center justify-center gap-3 text-zinc-600">
          <span className="text-sm">📊</span>
          <span className="text-xs font-bold uppercase tracking-widest">Tahap Tercapai</span>
          <span className="text-xl font-black text-white tabular-nums">{stage}</span>
        </div>

        {/* Action Buttons */}
        <div className="w-full flex gap-3">
          <button onClick={onGoHome}
            className="flex-[0.35] py-5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/20 text-zinc-400 hover:text-white font-black uppercase tracking-wider text-sm transition-all duration-200 active:scale-[0.97] focus:outline-none rounded-2xl flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            Menu
          </button>
          <button onClick={onRetry}
            className="group flex-[0.65] py-5 bg-white hover:bg-zinc-100 text-black font-black uppercase tracking-[0.15em] text-base md:text-lg transition-all duration-200 active:scale-[0.97] focus:outline-none rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.12)] flex items-center justify-center gap-3">
            <svg className="w-6 h-6 group-hover:-rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            Coba Lagi
          </button>
        </div>
      </div>
    </div>
  )
}

function StageCompleteScreen({ stage, score, lives, activeDiff, onContinue }) {
  return (
    <div className="absolute inset-0 w-full h-full flex items-center justify-center p-6 md:p-10 bg-black/80 backdrop-blur-[30px] z-50 animate-fade-in m-auto pointer-events-auto">
      <div className="w-full max-w-md bg-zinc-950/95 border border-zinc-800 rounded-3xl p-10 md:p-12 shadow-2xl text-center relative overflow-hidden mx-auto animate-pop-in flex flex-col gap-6">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
        <div className="text-6xl md:text-7xl animate-bounce" style={{ animationDuration: '1s', animationIterationCount: 2 }}>🎉</div>
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">Stage {stage} Selesai!</h2>
          <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">{activeDiff.icon} {activeDiff.label}</p>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-6 border border-white/[0.08]">
            <div className="text-xs text-zinc-500 font-black uppercase tracking-wider mb-2">⭐ Skor</div>
            <div className="text-3xl font-black text-white tabular-nums">{score}</div>
          </div>
          <div className="flex-1 bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-6 border border-white/[0.08]">
            <div className="text-xs text-zinc-500 font-black uppercase tracking-wider mb-2">❤️ Nyawa</div>
            <div className="text-3xl font-black text-emerald-400 tabular-nums">{lives}/{activeDiff.lives}</div>
          </div>
        </div>
        <button onClick={onContinue}
          className="group w-full py-5 bg-white hover:bg-zinc-100 text-black font-black uppercase tracking-wider text-base transition-all duration-200 active:scale-[0.97] focus:outline-none rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center justify-center gap-3">
          Lanjutkan Stage {stage + 1}
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>
    </div>
  )
}

// ─── Main App Engine ───

export default function App() {
  const [activeDiffKey, setActiveDiffKey] = useState('NORMAL')
  const [gameState, setGameState] = useState('start')
  const [phase, setPhase] = useState('memorize')

  const [score, setScore] = useState(0)
  const [stage, setStage] = useState(1)
  const [lives, setLives] = useState(DIFFICULTIES.NORMAL.lives)

  const [highScores, setHighScores] = useState(() => {
    const def = { EASY: 0, NORMAL: 0, HARD: 0, EXPERT: 0, MASTER: 0 }
    const s = localStorage.getItem('spot-the-shift-scores-v12')
    if (s) { try { return { ...def, ...JSON.parse(s) } } catch { return def } }
    return def
  })

  const handleResetHighScores = useCallback(() => {
    const def = { EASY: 0, NORMAL: 0, HARD: 0, EXPERT: 0, MASTER: 0 }
    setHighScores(def)
    localStorage.setItem('spot-the-shift-scores-v12', JSON.stringify(def))
  }, [])

  const [originalGrid, setOriginalGrid] = useState([])
  const [displayGrid, setDisplayGrid] = useState([])
  const [countdown, setCountdown] = useState(0)
  const [guessTimeLeft, setGuessTimeLeft] = useState(null)
  const [targetChanges, setTargetChanges] = useState([])
  const [foundCells, setFoundCells] = useState([])
  const [wrongCells, setWrongCells] = useState([])

  const timerRef = useRef(null)
  const phaseTimeoutRef = useRef(null)

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (phaseTimeoutRef.current) clearTimeout(phaseTimeoutRef.current)
  }, [])

  const triggerTimeoutGameOver = useCallback(() => {
    setLives(0);
    setPhase('reveal')
    phaseTimeoutRef.current = setTimeout(() => { clearTimers(); setGameState('gameover') }, 3000)
  }, [clearTimers])

  const enterBlindPhase = useCallback((grid, anomalyCount, playDifficulty) => {
    clearTimers()
    setPhase('blind')
    phaseTimeoutRef.current = setTimeout(() => {
      const { grid: ng, changes } = applyChanges(grid, anomalyCount, playDifficulty.id)
      setDisplayGrid(ng); setTargetChanges(changes); setPhase('guess')
      if (playDifficulty.timerGuessBase !== null) {
        const total = playDifficulty.timerGuessBase + ((anomalyCount - 1) * playDifficulty.timerGuessAdd)
        setGuessTimeLeft(total)
        let gr = total
        timerRef.current = setInterval(() => {
          gr--; setGuessTimeLeft(Math.max(0, gr))
          if (gr <= 0) { clearInterval(timerRef.current); triggerTimeoutGameOver() }
        }, 1000)
      }
    }, playDifficulty.blindTime)
  }, [clearTimers, triggerTimeoutGameOver])

  const stageGridRef = useRef(null)
  const stageAnomalyRef = useRef(0)

  const startStage = useCallback((currentStage, playDifficulty) => {
    clearTimers()
    const { minEmojis, maxEmojis } = getEmojiRange(currentStage)
    const safeMax = Math.min(maxEmojis, GRID_SIZE - 5)
    const emojiCount = MathFloor(MathRandom() * (safeMax - minEmojis + 1)) + minEmojis;
    const anomalyCount = getAnomalyCount(currentStage)
    const grid = generateRound(emojiCount)
    stageGridRef.current = grid
    stageAnomalyRef.current = anomalyCount
    setOriginalGrid(grid); setDisplayGrid(grid)
    setTargetChanges([]); setFoundCells([]); setWrongCells([]); setGuessTimeLeft(null)
    setPhase('memorize')
    const memTime = playDifficulty.memTime;
    setCountdown(memTime)
    let rem = memTime
    timerRef.current = setInterval(() => {
      rem--; setCountdown(rem)
      if (rem <= 0) {
        clearInterval(timerRef.current)
        enterBlindPhase(grid, anomalyCount, playDifficulty)
      }
    }, 1000)
  }, [clearTimers, enterBlindPhase])

  const handleStart = useCallback(() => {
    setGameState('playing'); setScore(0); setStage(1)
    const curDiff = DIFFICULTIES[activeDiffKey]
    setLives(curDiff.lives); startStage(1, curDiff)
  }, [startStage, activeDiffKey])

  const handleGuessSubmit = useCallback((index, guessType) => {
    if (phase !== 'guess' || lives <= 0) return
    // For BERTUKAR/GESER, either cell of the pair is valid
    const hit = targetChanges.find(c => c.cellIndex === index || (c.cellIndex2 !== undefined && c.cellIndex2 === index))
    const curDiff = DIFFICULTIES[activeDiffKey]
    if (hit && hit.textType === guessType) {
      setFoundCells(prev => {
        // Don't double-count if this anomaly was already found
        if (prev.some(f => f.changeRef === hit)) return prev
        const info = ANOMALY_TYPES.find(t => t.id === guessType)
        const nf = [...prev, { index, label: info.label, changeRef: hit }]
        // For dual-cell anomalies, mark both cells visually
        if (hit.cellIndex2 !== undefined) {
          nf.push({ index: hit.cellIndex2 === index ? hit.cellIndex : hit.cellIndex2, label: info.label, changeRef: hit })
        }
        setScore(cs => {
          const ns = cs + 1
          setHighScores(ps => {
            if (ns > ps[activeDiffKey]) {
              const no = { ...ps, [activeDiffKey]: ns }
              localStorage.setItem('spot-the-shift-scores-v12', JSON.stringify(no))
              return no
            }
            return ps
          })
          return ns
        })
        // Count unique anomalies found (by changeRef)
        const uniqueFound = new Set(nf.map(f => f.changeRef))
        if (uniqueFound.size === targetChanges.length) {
          clearTimers(); setGuessTimeLeft(null)
          setLives(curDiff.lives)
          setPhase('stageComplete')
        }
        return nf
      })
    } else {
      setWrongCells(p => [...p, index])
      setTimeout(() => { setWrongCells(p => p.filter(i => i !== index)) }, 500)
      setLives(pl => {
        const nl = pl - 1
        if (nl <= 0) {
          clearTimers(); setPhase('reveal')
          phaseTimeoutRef.current = setTimeout(() => { setGameState('gameover') }, 3000)
        }
        return nl
      })
    }
  }, [phase, lives, targetChanges, activeDiffKey, startStage, clearTimers])

  const handleGoHome = useCallback(() => {
    clearTimers()
    setGameState('start'); setScore(0); setStage(1)
    setLives(DIFFICULTIES[activeDiffKey].lives)
    setPhase('memorize')
  }, [activeDiffKey, clearTimers])

  const handleRetry = useCallback(() => {
    setGameState('start'); setScore(0); setStage(1)
    setLives(DIFFICULTIES[activeDiffKey].lives)
  }, [activeDiffKey])

  useEffect(() => { return clearTimers }, [clearTimers])

  const adc = DIFFICULTIES[activeDiffKey]
  const cc = COLOR_CLASSES[adc.color]

  return (
    <div className={`min-h-screen flex items-center justify-center p-2 sm:p-4 lg:p-8 font-sans text-white
                    bg-zinc-950 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] ${cc.bgFrom} via-zinc-950 to-zinc-950 overflow-hidden relative ${cc.selectBg.replace('bg-', 'selection:bg-')} transition-colors duration-700`}>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-60"></div>

      <div className="w-full max-w-[1400px] h-[98vh] sm:h-[96vh]
         flex flex-col bg-black/50 backdrop-blur-3xl border border-white/[0.08] shadow-[0_30px_100px_rgba(0,0,0,1)] overflow-hidden relative
         rounded-2xl sm:rounded-3xl z-10">

        <div className={`absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent ${cc.viaLine} to-transparent pointer-events-none z-50 transition-colors duration-700`}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.015] to-transparent pointer-events-none"></div>

        {gameState === 'start' && (
          <StartScreen onStart={handleStart} activeDiffKey={activeDiffKey} setActiveDiffKey={setActiveDiffKey} highScores={highScores} onResetHighScores={handleResetHighScores} />
        )}

        {gameState === 'playing' && (
          <div className="absolute inset-0 w-full h-full z-10 flex flex-col pointer-events-auto overflow-hidden">
            <AppTopBar score={score} stage={stage} phase={phase} countdown={countdown}
              guessTimeLeft={guessTimeLeft} activeDiff={adc} lives={lives}
              targetAnomalies={targetChanges.length} foundAnomalies={foundCells.length}
              onGoHome={handleGoHome}
              onSkipMemorize={() => {
                if (phase === 'memorize' && stageGridRef.current) {
                  clearTimers()
                  enterBlindPhase(stageGridRef.current, stageAnomalyRef.current, adc)
                }
              }} />
            <GameGridContainer grid={displayGrid} phase={phase} onGuessSubmit={handleGuessSubmit} activeDiff={adc}
              changes={targetChanges} foundCells={foundCells} wrongCells={wrongCells} />
            {phase === 'stageComplete' && (
              <StageCompleteScreen stage={stage} score={score} lives={lives} activeDiff={adc}
                onContinue={() => {
                  setStage(cs => { const ns = cs + 1; startStage(ns, adc); return ns })
                }} />
            )}
          </div>
        )}

        {gameState === 'gameover' && (
          <GameOverScreen score={score} highScore={highScores[activeDiffKey]} stage={stage} onRetry={handleRetry} onGoHome={handleGoHome} activeDiff={adc} />
        )}
      </div>
    </div>
  )
}
