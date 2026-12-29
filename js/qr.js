/* Zero-dependency ISO/IEC 18004 Byte-mode QR Code SVG Generator (ECC Level L, v1-v20) */
window.LocalQR = (() => {
  // GF(256) exp/log tables with primitive polynomial 0x11D
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (() => {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = new Uint8Array([1]);
    for (let i = 0; i < degree; i++) {
      const next = new Uint8Array(poly.length + 1);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // [totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] for ECC Level L, v1..v20
  const VERSIONS = [
    null,
    [26, 7, 1, 19, 0, 0],
    [44, 10, 1, 34, 0, 0],
    [70, 15, 1, 55, 0, 0],
    [100, 20, 1, 80, 0, 0],
    [134, 26, 1, 108, 0, 0],
    [172, 18, 2, 68, 0, 0],
    [196, 20, 2, 78, 0, 0],
    [242, 24, 2, 97, 0, 0],
    [292, 30, 2, 116, 0, 0],
    [346, 18, 2, 68, 2, 69],
    [404, 20, 4, 81, 0, 0],
    [466, 24, 2, 92, 2, 93],
    [532, 26, 4, 107, 0, 0],
    [581, 30, 3, 115, 1, 116],
    [655, 22, 5, 87, 1, 88],
    [733, 24, 5, 98, 1, 99],
    [815, 28, 1, 107, 5, 108],
    [901, 30, 5, 120, 1, 121],
    [991, 28, 3, 113, 4, 114],
    [1085, 28, 3, 107, 5, 108]
  ];

  const ALIGN = [
    null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
    [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
    [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66],
    [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78],
    [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90]
  ];

  function selectVersion(byteLen) {
    for (let v = 1; v < VERSIONS.length; v++) {
      const [, , b1, d1, b2, d2] = VERSIONS[v];
      const cap = b1 * d1 + b2 * d2;
      const ccBits = v < 10 ? 8 : 16;
      const neededBytes = Math.ceil((4 + ccBits + byteLen * 8) / 8);
      if (neededBytes <= cap) return v;
    }
    return -1;
  }

  function buildDataCodewords(bytes, version) {
    const [, ecPerBlock, b1, d1, b2, d2] = VERSIONS[version];
    const totalData = b1 * d1 + b2 * d2;
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, version < 10 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    const maxBits = totalData * 8;
    const term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (data.length < totalData) {
      data.push(pads[p & 1]);
      p++;
    }

    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < b1; i++) {
      const blk = Uint8Array.from(data.slice(offset, offset + d1));
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecPerBlock));
      offset += d1;
    }
    for (let i = 0; i < b2; i++) {
      const blk = Uint8Array.from(data.slice(offset, offset + d2));
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecPerBlock));
      offset += d2;
    }

    const out = [];
    const maxDataLen = Math.max(d1, d2);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) out.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        out.push(ecBlocks[b][i]);
      }
    }
    return out;
  }

  function bchFormat(data) {
    // ECC L = 01
    let d = data << 10;
    const g = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((d >>> i) & 1) d ^= g << (i - 10);
    }
    return ((data << 10) | d) ^ 0x5412;
  }

  function bchVersion(version) {
    let d = version << 12;
    const g = 0x1f25;
    for (let i = 17; i >= 12; i--) {
      if ((d >>> i) & 1) d ^= g << (i - 12);
    }
    return (version << 12) | d;
  }

  function createMatrix(size) {
    return Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  }

  function placeFinder(m, row, col) {
    const size = m.length;
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = row + r, cc = col + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        m[rr][cc] = inOuter && (isBorder || isCenter) ? 1 : 0;
      }
    }
  }

  function placeAlignment(m, cr, cc) {
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const dark = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
        m[cr + r][cc + c] = dark ? 1 : 0;
      }
    }
  }

  function buildBaseMatrix(version) {
    const size = version * 4 + 17;
    const m = createMatrix(size);
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    placeFinder(m, 0, 0);
    placeFinder(m, 0, size - 7);
    placeFinder(m, size - 7, 0);

    // Alignment patterns
    const pos = ALIGN[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const r = pos[i], c = pos[j];
        if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
        placeAlignment(m, r, c);
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      if (m[6][i] === -1) m[6][i] = i % 2 === 0 ? 1 : 0;
      if (m[i][6] === -1) m[i][6] = i % 2 === 0 ? 1 : 0;
    }

    // Dark module
    m[size - 8][8] = 1;

    // Reserve format info cells
    for (let i = 0; i < 9; i++) {
      if (m[8][i] === -1) m[8][i] = 0;
      if (m[i][8] === -1) m[i][8] = 0;
    }
    for (let i = 0; i < 8; i++) {
      if (m[8][size - 1 - i] === -1) m[8][size - 1 - i] = 0;
      if (m[size - 1 - i][8] === -1) m[size - 1 - i][8] = 0;
    }

    // Version info (v >= 7)
    if (version >= 7) {
      const vb = bchVersion(version);
      for (let i = 0; i < 18; i++) {
        const bit = (vb >>> i) & 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        m[r][c] = bit;
        m[c][r] = bit;
      }
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (m[r][c] !== -1) isFunc[r][c] = 1;
      }
    }
    return { m, isFunc };
  }

  function applyFormat(m, mask) {
    const size = m.length;
    const fmt = bchFormat((0b01 << 3) | mask); // ECC L = 01
    for (let i = 0; i < 6; i++) m[8][i] = (fmt >>> i) & 1;
    m[8][7] = (fmt >>> 6) & 1;
    m[8][8] = (fmt >>> 7) & 1;
    m[7][8] = (fmt >>> 8) & 1;
    for (let i = 9; i < 15; i++) m[14 - i][8] = (fmt >>> i) & 1;

    for (let i = 0; i < 8; i++) m[size - 1 - i][8] = (fmt >>> i) & 1;
    for (let i = 8; i < 15; i++) m[8][size - 15 + i] = (fmt >>> i) & 1;
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  }

  function scoreMatrix(m) {
    const size = m.length;
    let pen = 0;
    // Runs in rows & cols
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (m[r][c] === m[r][c - 1]) run++;
        else { if (run >= 5) pen += run - 2; run = 1; }
      }
      if (run >= 5) pen += run - 2;
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (m[r][c] === m[r - 1][c]) run++;
        else { if (run >= 5) pen += run - 2; run = 1; }
      }
      if (run >= 5) pen += run - 2;
    }
    // 2x2 blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = m[r][c];
        if (m[r][c + 1] === v && m[r + 1][c] === v && m[r + 1][c + 1] === v) pen += 3;
      }
    }
    // Balance
    let dark = 0;
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (m[r][c] === 1) dark++;
    pen += Math.floor(Math.abs(dark * 100 / (size * size) - 50) / 5) * 10;
    return pen;
  }

  function generateMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    const version = selectVersion(bytes.length);
    if (version < 0) {
      throw new Error(`QR veri boyutu çok büyük (${bytes.length} byte). 'Hafif Sync' seçeneğini açın.`);
    }
    const codewords = buildDataCodewords(bytes, version);
    const { m: base, isFunc } = buildBaseMatrix(version);
    const size = base.length;

    // Place data bits in zig-zag columns
    const placed = base.map((row) => new Int8Array(row));
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col = 5;
      const upward = ((size - 1 - col) >> 1) % 2 === 0;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (isFunc[r][c]) continue;
          const bit = bitIdx < totalBits ? (codewords[bitIdx >> 3] >>> (7 - (bitIdx & 7))) & 1 : 0;
          placed[r][c] = bit;
          bitIdx++;
        }
      }
    }

    let bestMask = 0;
    let bestScore = Infinity;
    let bestMat = null;
    for (let mask = 0; mask < 8; mask++) {
      const candidate = placed.map((row) => new Int8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && maskBit(mask, r, c)) candidate[r][c] ^= 1;
        }
      }
      applyFormat(candidate, mask);
      const s = scoreMatrix(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestMask = mask;
        bestMat = candidate;
      }
    }
    return bestMat;
  }

  function toSVG(text, { margin = 4, sizePx = 240 } = {}) {
    const mat = generateMatrix(text);
    const n = mat.length;
    const dim = n + margin * 2;
    let path = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (mat[r][c] === 1) path += `M${c + margin},${r + margin}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" role="img" aria-label="Sync QR Kodu"><rect width="${dim}" height="${dim}" fill="#ffffff"/><path d="${path}" fill="#000000"/></svg>`;
  }

  return { toSVG, generateMatrix };
})();
