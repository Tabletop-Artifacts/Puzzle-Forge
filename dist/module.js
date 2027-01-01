var wy = Object.defineProperty;
var Sy = (s, i, c) => i in s ? wy(s, i, { enumerable: !0, configurable: !0, writable: !0, value: c }) : s[i] = c;
var Na = (s, i, c) => Sy(s, typeof i != "symbol" ? i + "" : i, c);
const ky = [
  // Family 1: Forked Prongs (6 look-alike trident/tuning-fork variants)
  "fork-a",
  "fork-b",
  "fork-c",
  "fork-d",
  "fork-e",
  "fork-f",
  // Family 2: Split Crescents / Hooked Arcs (6 look-alike C-hook variants)
  "crescent-a",
  "crescent-b",
  "crescent-c",
  "crescent-d",
  "crescent-e",
  "crescent-f",
  // Family 3: Intersecting Spires / Hourglass Triangles (6 look-alike triangle/chevron variants)
  "spire-a",
  "spire-b",
  "spire-c",
  "spire-d",
  "spire-e",
  "spire-f",
  // Family 4: Twin Gates / Arched Pillars (6 look-alike pillar/arch variants)
  "gate-a",
  "gate-b",
  "gate-c",
  "gate-d",
  "gate-e",
  "gate-f",
  // Family 5: Broken Labyrinths / Boxed Hooks (6 look-alike square-maze variants)
  "labyrinth-a",
  "labyrinth-b",
  "labyrinth-c",
  "labyrinth-d",
  "labyrinth-e",
  "labyrinth-f",
  // Family 6: Slit Lozenges / Diamond Eyes (6 look-alike diamond-ring variants)
  "lozenge-a",
  "lozenge-b",
  "lozenge-c",
  "lozenge-d",
  "lozenge-e",
  "lozenge-f"
], ha = [
  "fork",
  "crescent",
  "spire",
  "gate",
  "labyrinth",
  "lozenge"
], Bd = [
  /* ==========================================================================
   * Family 1: Forked Prongs (subtle flips, crossbars, dots, missing tines)
   * ======================================================================== */
  {
    id: "fork-a",
    label: "Fork I",
    family: "fork",
    visualClue: "an upright three-pronged fork with a single horizontal crossbar near the base",
    svgBody: '<path d="M6 4V11C6 13.5 8.5 14.5 12 14.5C15.5 14.5 18 13.5 18 11V4M12 4V20M8.5 18H15.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "fork-b",
    label: "Fork II",
    family: "fork",
    visualClue: "an upright three-pronged fork with a floating dot beneath its stem and no crossbar",
    svgBody: '<path d="M6 4V11C6 13.5 8.5 14.5 12 14.5C15.5 14.5 18 13.5 18 11V4M12 4V17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="20.2" r="1.5" fill="currentColor"/>'
  },
  {
    id: "fork-c",
    label: "Fork III",
    family: "fork",
    visualClue: "an inverted three-pronged fork pointing downward with a cap bar across its crown",
    svgBody: '<path d="M6 20V13C6 10.5 8.5 9.5 12 9.5C15.5 9.5 18 10.5 18 13V20M12 20V4M8.5 6H15.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "fork-d",
    label: "Fork IV",
    family: "fork",
    visualClue: "an upright two-pronged fork with a dot hovering between its open tines and a crossed stem",
    svgBody: '<path d="M6 4V11C6 13.5 8.5 14.5 12 14.5C15.5 14.5 18 13.5 18 11V4M12 14.5V20M8.5 18H15.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="8.5" r="1.6" fill="currentColor"/>'
  },
  {
    id: "fork-e",
    label: "Fork V",
    family: "fork",
    visualClue: "an upright three-pronged fork whose middle tine is capped by a small horizontal bar",
    svgBody: '<path d="M6 5V11.5C6 14 8.5 15 12 15C15.5 15 18 14 18 11.5V5M12 4V20M9.5 4H14.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
  },
  {
    id: "fork-f",
    label: "Fork VI",
    family: "fork",
    visualClue: "an upright three-pronged fork with a hollow diamond seated at the foot of its stem",
    svgBody: '<path d="M6 4V10.5C6 13 8.5 14 12 14C15.5 14 18 13 18 10.5V4M12 4V16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M12 16L15 18.8L12 21.5L9 18.8Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'
  },
  /* ==========================================================================
   * Family 2: Split Crescents / Hooked Arcs (flips, inner/outer dots, slashes)
   * ======================================================================== */
  {
    id: "crescent-a",
    label: "Arc I",
    family: "crescent",
    visualClue: "a hooked arc opening right with a single dot nestled inside the curve",
    svgBody: '<path d="M16.5 5.5A7.5 7.5 0 1 0 16.5 18.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="13.5" cy="12" r="1.7" fill="currentColor"/>'
  },
  {
    id: "crescent-b",
    label: "Arc II",
    family: "crescent",
    visualClue: "a hooked arc opening left with a single dot nestled inside the curve",
    svgBody: '<path d="M7.5 5.5A7.5 7.5 0 1 1 7.5 18.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10.5" cy="12" r="1.7" fill="currentColor"/>'
  },
  {
    id: "crescent-c",
    label: "Arc III",
    family: "crescent",
    visualClue: "a hooked arc opening right pierced horizontally through its spine by a short bar",
    svgBody: '<path d="M16.5 5.5A7.5 7.5 0 1 0 16.5 18.5M3.5 12H12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  },
  {
    id: "crescent-d",
    label: "Arc IV",
    family: "crescent",
    visualClue: "a hooked arc opening right with two stacked dots facing its open mouth",
    svgBody: '<path d="M16 5.5A7.5 7.5 0 1 0 16 18.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16.5" cy="9.5" r="1.4" fill="currentColor"/><circle cx="16.5" cy="14.5" r="1.4" fill="currentColor"/>'
  },
  {
    id: "crescent-e",
    label: "Arc V",
    family: "crescent",
    visualClue: "a double-walled arc opening right with a hollow center and no dots",
    svgBody: '<path d="M16.5 5.5A7.5 7.5 0 1 0 16.5 18.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M15.5 8.5A4.2 4.2 0 1 0 15.5 15.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'
  },
  {
    id: "crescent-f",
    label: "Arc VI",
    family: "crescent",
    visualClue: "a hooked arc opening left pierced horizontally through its spine by a short bar",
    svgBody: '<path d="M7.5 5.5A7.5 7.5 0 1 1 7.5 18.5M11.5 12H20.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  },
  /* ==========================================================================
   * Family 3: Intersecting Spires / Hourglass Triangles
   * ======================================================================== */
  {
    id: "spire-a",
    label: "Spire I",
    family: "spire",
    visualClue: "two opposing triangles meeting at a waist with a horizontal bar slicing the center",
    svgBody: '<path d="M6 4H18L12 12L18 20H6L12 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
  },
  {
    id: "spire-b",
    label: "Spire II",
    family: "spire",
    visualClue: "two opposing triangles meeting at a waist with a vertical spine running top to bottom",
    svgBody: '<path d="M6 4H18L12 12L18 20H6L12 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="12" y1="2.5" x2="12" y2="21.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
  },
  {
    id: "spire-c",
    label: "Spire III",
    family: "spire",
    visualClue: "two opposing triangles whose upper chamber holds a dot and lower chamber is hollow",
    svgBody: '<path d="M6 4H18L12 12L18 20H6L12 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="7.5" r="1.6" fill="currentColor"/>'
  },
  {
    id: "spire-d",
    label: "Spire IV",
    family: "spire",
    visualClue: "two opposing triangles whose lower chamber holds a dot and upper chamber is hollow",
    svgBody: '<path d="M6 4H18L12 12L18 20H6L12 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="16.5" r="1.6" fill="currentColor"/>'
  },
  {
    id: "spire-e",
    label: "Spire V",
    family: "spire",
    visualClue: "an hourglass frame with its top lid missing and two flanking dots at its waist",
    svgBody: '<path d="M6 4L12 12L18 4M12 12L18 20H6L12 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="12" r="1.3" fill="currentColor"/><circle cx="17.5" cy="12" r="1.3" fill="currentColor"/>'
  },
  {
    id: "spire-f",
    label: "Spire VI",
    family: "spire",
    visualClue: "an hourglass frame with its bottom base missing and a small circle at its waist",
    svgBody: '<path d="M6 4H18L12 12L6 4ZM12 12L6 20M12 12L18 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.2" fill="var(--pf-surface, #111)" stroke="currentColor" stroke-width="1.6"/>'
  },
  /* ==========================================================================
   * Family 4: Twin Gates / Arched Pillars
   * ======================================================================== */
  {
    id: "gate-a",
    label: "Gate I",
    family: "gate",
    visualClue: "a flat-topped doorway with a single diagonal slash leaning right",
    svgBody: '<path d="M6 20V5H18V20M6 17L18 8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "gate-b",
    label: "Gate II",
    family: "gate",
    visualClue: "a flat-topped doorway with a single diagonal slash leaning left",
    svgBody: '<path d="M6 20V5H18V20M6 8L18 17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "gate-c",
    label: "Gate III",
    family: "gate",
    visualClue: "a flat-topped doorway with a central hanging pillar stopping above a lone dot",
    svgBody: '<path d="M6 20V5H18V20M12 5V14.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="18.5" r="1.6" fill="currentColor"/>'
  },
  {
    id: "gate-d",
    label: "Gate IV",
    family: "gate",
    visualClue: "a rounded arch doorway bridged across the middle by a horizontal lintel",
    svgBody: '<path d="M6 20V11A6 6 0 0 1 18 11V20M6 13H18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
  },
  {
    id: "gate-e",
    label: "Gate V",
    family: "gate",
    visualClue: "a rounded arch doorway with a dot suspended beneath the crown and no crossbar",
    svgBody: '<path d="M6 20V11A6 6 0 0 1 18 11V20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="10.5" r="1.7" fill="currentColor"/>'
  },
  {
    id: "gate-f",
    label: "Gate VI",
    family: "gate",
    visualClue: "a flat-topped doorway crowned by a tiny upward chevron and crossed by a mid-bar",
    svgBody: '<path d="M6 20V7H18V20M6 13.5H18M9 7L12 3.5L15 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  /* ==========================================================================
   * Family 5: Broken Labyrinths / Boxed Hooks
   * ======================================================================== */
  {
    id: "labyrinth-a",
    label: "Maze I",
    family: "labyrinth",
    visualClue: "a square frame open at the bottom-right corner with a single central dot",
    svgBody: '<path d="M19 13V5H5V19H13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>'
  },
  {
    id: "labyrinth-b",
    label: "Maze II",
    family: "labyrinth",
    visualClue: "a square frame open at the top-left corner with a single central dot",
    svgBody: '<path d="M11 5H19V19H5V11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>'
  },
  {
    id: "labyrinth-c",
    label: "Maze III",
    family: "labyrinth",
    visualClue: "a square spiral coiling inward clockwise from the bottom edge",
    svgBody: '<path d="M10 19H5V5H19V19H14V9.5H9.5V14.5H14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "labyrinth-d",
    label: "Maze IV",
    family: "labyrinth",
    visualClue: "a square spiral coiling inward counter-clockwise from the top edge",
    svgBody: '<path d="M14 5H19V19H5V5H10V14.5H14.5V9.5H10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "labyrinth-e",
    label: "Maze V",
    family: "labyrinth",
    visualClue: "a square frame open at the bottom-right corner containing a short vertical bar",
    svgBody: '<path d="M19 13V5H5V19H13M12 9V15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "labyrinth-f",
    label: "Maze VI",
    family: "labyrinth",
    visualClue: "a square frame open at the bottom-right corner containing a short horizontal bar",
    svgBody: '<path d="M19 13V5H5V19H13M9 12H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  /* ==========================================================================
   * Family 6: Slit Lozenges / Diamond Eyes
   * ======================================================================== */
  {
    id: "lozenge-a",
    label: "Lozenge I",
    family: "lozenge",
    visualClue: "a diamond outline enclosing a vertical slit",
    svgBody: '<path d="M12 3.5L20.5 12L12 20.5L3.5 12Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  },
  {
    id: "lozenge-b",
    label: "Lozenge II",
    family: "lozenge",
    visualClue: "a diamond outline enclosing a horizontal slit",
    svgBody: '<path d="M12 3.5L20.5 12L12 20.5L3.5 12Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  },
  {
    id: "lozenge-c",
    label: "Lozenge III",
    family: "lozenge",
    visualClue: "a diamond outline enclosing a solid central dot with a tiny tick at its peak",
    svgBody: '<path d="M12 4.5L20 12L12 19.5L4 12Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" fill="currentColor"/><line x1="12" y1="2" x2="12" y2="4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
  },
  {
    id: "lozenge-d",
    label: "Lozenge IV",
    family: "lozenge",
    visualClue: "a diamond outline enclosing a solid central dot with a tiny tick at its foot",
    svgBody: '<path d="M12 4.5L20 12L12 19.5L4 12Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" fill="currentColor"/><line x1="12" y1="19.5" x2="12" y2="22" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
  },
  {
    id: "lozenge-e",
    label: "Lozenge V",
    family: "lozenge",
    visualClue: "a nested double-diamond outline with a hollow core",
    svgBody: '<path d="M12 3.5L20.5 12L12 20.5L3.5 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 8L16 12L12 16L8 12Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'
  },
  {
    id: "lozenge-f",
    label: "Lozenge VI",
    family: "lozenge",
    visualClue: "a diamond outline bisected into four quadrants by an inner plus cross",
    svgBody: '<path d="M12 3.5L20.5 12L12 20.5L3.5 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="1.6"/>'
  }
], cg = new Map(Bd.map((s) => [s.id, s]));
function ut(s) {
  return cg.get(s);
}
function fl(s) {
  return Bd.filter((i) => i.family === s);
}
function Ya(s, i = "pf-glyph-svg") {
  const c = cg.get(s);
  return c ? `<svg class="${i}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${c.svgBody}</svg>` : "";
}
function _y(s) {
  const i = String(s);
  let c = 2166136261;
  for (let o = 0; o < i.length; o++)
    c ^= i.charCodeAt(o), c = Math.imul(c, 16777619);
  return c >>> 0;
}
function Ty(s) {
  let i = _y(s) || 2654435769;
  const c = () => {
    i |= 0, i = i + 1831565813 | 0;
    let g = Math.imul(i ^ i >>> 15, 1 | i);
    return g = g + Math.imul(g ^ g >>> 7, 61 | g) ^ g, ((g ^ g >>> 14) >>> 0) / 4294967296;
  };
  return { next: c, int: (g, v) => v <= g ? g : Math.floor(c() * (v - g + 1)) + g, pick: (g) => {
    if (g.length === 0)
      throw new Error("Cannot pick from an empty array");
    return g[Math.floor(c() * g.length)];
  }, shuffle: (g) => {
    const v = [...g];
    for (let z = v.length - 1; z > 0; z--) {
      const x = Math.floor(c() * (z + 1)), y = v[z];
      v[z] = v[x], v[x] = y;
    }
    return v;
  }, bool: (g = 0.5) => c() < g };
}
var He;
(function(s) {
  s.assertEqual = (u) => {
  };
  function i(u) {
  }
  s.assertIs = i;
  function c(u) {
    throw new Error();
  }
  s.assertNever = c, s.arrayToEnum = (u) => {
    const f = {};
    for (const m of u)
      f[m] = m;
    return f;
  }, s.getValidEnumValues = (u) => {
    const f = s.objectKeys(u).filter((g) => typeof u[u[g]] != "number"), m = {};
    for (const g of f)
      m[g] = u[g];
    return s.objectValues(m);
  }, s.objectValues = (u) => s.objectKeys(u).map(function(f) {
    return u[f];
  }), s.objectKeys = typeof Object.keys == "function" ? (u) => Object.keys(u) : (u) => {
    const f = [];
    for (const m in u)
      Object.prototype.hasOwnProperty.call(u, m) && f.push(m);
    return f;
  }, s.find = (u, f) => {
    for (const m of u)
      if (f(m))
        return m;
  }, s.isInteger = typeof Number.isInteger == "function" ? (u) => Number.isInteger(u) : (u) => typeof u == "number" && Number.isFinite(u) && Math.floor(u) === u;
  function o(u, f = " | ") {
    return u.map((m) => typeof m == "string" ? `'${m}'` : m).join(f);
  }
  s.joinValues = o, s.jsonStringifyReplacer = (u, f) => typeof f == "bigint" ? f.toString() : f;
})(He || (He = {}));
var _0;
(function(s) {
  s.mergeShapes = (i, c) => ({
    ...i,
    ...c
    // second overwrites first
  });
})(_0 || (_0 = {}));
const se = He.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), Zl = (s) => {
  switch (typeof s) {
    case "undefined":
      return se.undefined;
    case "string":
      return se.string;
    case "number":
      return Number.isNaN(s) ? se.nan : se.number;
    case "boolean":
      return se.boolean;
    case "function":
      return se.function;
    case "bigint":
      return se.bigint;
    case "symbol":
      return se.symbol;
    case "object":
      return Array.isArray(s) ? se.array : s === null ? se.null : s.then && typeof s.then == "function" && s.catch && typeof s.catch == "function" ? se.promise : typeof Map < "u" && s instanceof Map ? se.map : typeof Set < "u" && s instanceof Set ? se.set : typeof Date < "u" && s instanceof Date ? se.date : se.object;
    default:
      return se.unknown;
  }
}, W = He.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class ml extends Error {
  get errors() {
    return this.issues;
  }
  constructor(i) {
    super(), this.issues = [], this.addIssue = (o) => {
      this.issues = [...this.issues, o];
    }, this.addIssues = (o = []) => {
      this.issues = [...this.issues, ...o];
    };
    const c = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, c) : this.__proto__ = c, this.name = "ZodError", this.issues = i;
  }
  format(i) {
    const c = i || function(f) {
      return f.message;
    }, o = { _errors: [] }, u = (f) => {
      for (const m of f.issues)
        if (m.code === "invalid_union")
          m.unionErrors.map(u);
        else if (m.code === "invalid_return_type")
          u(m.returnTypeError);
        else if (m.code === "invalid_arguments")
          u(m.argumentsError);
        else if (m.path.length === 0)
          o._errors.push(c(m));
        else {
          let g = o, v = 0;
          for (; v < m.path.length; ) {
            const z = m.path[v];
            v === m.path.length - 1 ? (g[z] = g[z] || { _errors: [] }, g[z]._errors.push(c(m))) : g[z] = g[z] || { _errors: [] }, g = g[z], v++;
          }
        }
    };
    return u(this), o;
  }
  static assert(i) {
    if (!(i instanceof ml))
      throw new Error(`Not a ZodError: ${i}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, He.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(i = (c) => c.message) {
    const c = {}, o = [];
    for (const u of this.issues)
      if (u.path.length > 0) {
        const f = u.path[0];
        c[f] = c[f] || [], c[f].push(i(u));
      } else
        o.push(i(u));
    return { formErrors: o, fieldErrors: c };
  }
  get formErrors() {
    return this.flatten();
  }
}
ml.create = (s) => new ml(s);
const Nd = (s, i) => {
  let c;
  switch (s.code) {
    case W.invalid_type:
      s.received === se.undefined ? c = "Required" : c = `Expected ${s.expected}, received ${s.received}`;
      break;
    case W.invalid_literal:
      c = `Invalid literal value, expected ${JSON.stringify(s.expected, He.jsonStringifyReplacer)}`;
      break;
    case W.unrecognized_keys:
      c = `Unrecognized key(s) in object: ${He.joinValues(s.keys, ", ")}`;
      break;
    case W.invalid_union:
      c = "Invalid input";
      break;
    case W.invalid_union_discriminator:
      c = `Invalid discriminator value. Expected ${He.joinValues(s.options)}`;
      break;
    case W.invalid_enum_value:
      c = `Invalid enum value. Expected ${He.joinValues(s.options)}, received '${s.received}'`;
      break;
    case W.invalid_arguments:
      c = "Invalid function arguments";
      break;
    case W.invalid_return_type:
      c = "Invalid function return type";
      break;
    case W.invalid_date:
      c = "Invalid date";
      break;
    case W.invalid_string:
      typeof s.validation == "object" ? "includes" in s.validation ? (c = `Invalid input: must include "${s.validation.includes}"`, typeof s.validation.position == "number" && (c = `${c} at one or more positions greater than or equal to ${s.validation.position}`)) : "startsWith" in s.validation ? c = `Invalid input: must start with "${s.validation.startsWith}"` : "endsWith" in s.validation ? c = `Invalid input: must end with "${s.validation.endsWith}"` : He.assertNever(s.validation) : s.validation !== "regex" ? c = `Invalid ${s.validation}` : c = "Invalid";
      break;
    case W.too_small:
      s.type === "array" ? c = `Array must contain ${s.exact ? "exactly" : s.inclusive ? "at least" : "more than"} ${s.minimum} element(s)` : s.type === "string" ? c = `String must contain ${s.exact ? "exactly" : s.inclusive ? "at least" : "over"} ${s.minimum} character(s)` : s.type === "number" ? c = `Number must be ${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}${s.minimum}` : s.type === "bigint" ? c = `Number must be ${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}${s.minimum}` : s.type === "date" ? c = `Date must be ${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(s.minimum))}` : c = "Invalid input";
      break;
    case W.too_big:
      s.type === "array" ? c = `Array must contain ${s.exact ? "exactly" : s.inclusive ? "at most" : "less than"} ${s.maximum} element(s)` : s.type === "string" ? c = `String must contain ${s.exact ? "exactly" : s.inclusive ? "at most" : "under"} ${s.maximum} character(s)` : s.type === "number" ? c = `Number must be ${s.exact ? "exactly" : s.inclusive ? "less than or equal to" : "less than"} ${s.maximum}` : s.type === "bigint" ? c = `BigInt must be ${s.exact ? "exactly" : s.inclusive ? "less than or equal to" : "less than"} ${s.maximum}` : s.type === "date" ? c = `Date must be ${s.exact ? "exactly" : s.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(s.maximum))}` : c = "Invalid input";
      break;
    case W.custom:
      c = "Invalid input";
      break;
    case W.invalid_intersection_types:
      c = "Intersection results could not be merged";
      break;
    case W.not_multiple_of:
      c = `Number must be a multiple of ${s.multipleOf}`;
      break;
    case W.not_finite:
      c = "Number must be finite";
      break;
    default:
      c = i.defaultError, He.assertNever(s);
  }
  return { message: c };
};
let Ny = Nd;
function Cy() {
  return Ny;
}
const jy = (s) => {
  const { data: i, path: c, errorMaps: o, issueData: u } = s, f = [...c, ...u.path || []], m = {
    ...u,
    path: f
  };
  if (u.message !== void 0)
    return {
      ...u,
      path: f,
      message: u.message
    };
  let g = "";
  const v = o.filter((z) => !!z).slice().reverse();
  for (const z of v)
    g = z(m, { data: i, defaultError: g }).message;
  return {
    ...u,
    path: f,
    message: g
  };
};
function le(s, i) {
  const c = Cy(), o = jy({
    issueData: i,
    data: s.data,
    path: s.path,
    errorMaps: [
      s.common.contextualErrorMap,
      // contextual error map is first priority
      s.schemaErrorMap,
      // then schema-bound map if available
      c,
      // then global override map
      c === Nd ? void 0 : Nd
      // then global default map
    ].filter((u) => !!u)
  });
  s.common.issues.push(o);
}
class Rt {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(i, c) {
    const o = [];
    for (const u of c) {
      if (u.status === "aborted")
        return ye;
      u.status === "dirty" && i.dirty(), o.push(u.value);
    }
    return { status: i.value, value: o };
  }
  static async mergeObjectAsync(i, c) {
    const o = [];
    for (const u of c) {
      const f = await u.key, m = await u.value;
      o.push({
        key: f,
        value: m
      });
    }
    return Rt.mergeObjectSync(i, o);
  }
  static mergeObjectSync(i, c) {
    const o = {};
    for (const u of c) {
      const { key: f, value: m } = u;
      if (f.status === "aborted" || m.status === "aborted")
        return ye;
      f.status === "dirty" && i.dirty(), m.status === "dirty" && i.dirty(), f.value !== "__proto__" && (typeof m.value < "u" || u.alwaysSet) && (o[f.value] = m.value);
    }
    return { status: i.value, value: o };
  }
}
const ye = Object.freeze({
  status: "aborted"
}), Er = (s) => ({ status: "dirty", value: s }), va = (s) => ({ status: "valid", value: s }), T0 = (s) => s.status === "aborted", N0 = (s) => s.status === "dirty", zi = (s) => s.status === "valid", Sc = (s) => typeof Promise < "u" && s instanceof Promise;
var he;
(function(s) {
  s.errToObj = (i) => typeof i == "string" ? { message: i } : i || {}, s.toString = (i) => typeof i == "string" ? i : i == null ? void 0 : i.message;
})(he || (he = {}));
class Xa {
  constructor(i, c, o, u) {
    this._cachedPath = [], this.parent = i, this.data = c, this._path = o, this._key = u;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const C0 = (s, i) => {
  if (zi(i))
    return { success: !0, data: i.value };
  if (!s.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const c = new ml(s.common.issues);
      return this._error = c, this._error;
    }
  };
};
function ke(s) {
  if (!s)
    return {};
  const { errorMap: i, invalid_type_error: c, required_error: o, description: u } = s;
  if (i && (c || o))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return i ? { errorMap: i, description: u } : { errorMap: (m, g) => {
    const { message: v } = s;
    return m.code === "invalid_enum_value" ? { message: v ?? g.defaultError } : typeof g.data > "u" ? { message: v ?? o ?? g.defaultError } : m.code !== "invalid_type" ? { message: g.defaultError } : { message: v ?? c ?? g.defaultError };
  }, description: u };
}
class De {
  get description() {
    return this._def.description;
  }
  _getType(i) {
    return Zl(i.data);
  }
  _getOrReturnCtx(i, c) {
    return c || {
      common: i.parent.common,
      data: i.data,
      parsedType: Zl(i.data),
      schemaErrorMap: this._def.errorMap,
      path: i.path,
      parent: i.parent
    };
  }
  _processInputParams(i) {
    return {
      status: new Rt(),
      ctx: {
        common: i.parent.common,
        data: i.data,
        parsedType: Zl(i.data),
        schemaErrorMap: this._def.errorMap,
        path: i.path,
        parent: i.parent
      }
    };
  }
  _parseSync(i) {
    const c = this._parse(i);
    if (Sc(c))
      throw new Error("Synchronous parse encountered promise.");
    return c;
  }
  _parseAsync(i) {
    const c = this._parse(i);
    return Promise.resolve(c);
  }
  parse(i, c) {
    const o = this.safeParse(i, c);
    if (o.success)
      return o.data;
    throw o.error;
  }
  safeParse(i, c) {
    const o = {
      common: {
        issues: [],
        async: (c == null ? void 0 : c.async) ?? !1,
        contextualErrorMap: c == null ? void 0 : c.errorMap
      },
      path: (c == null ? void 0 : c.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Zl(i)
    }, u = this._parseSync({ data: i, path: o.path, parent: o });
    return C0(o, u);
  }
  "~validate"(i) {
    var o, u;
    const c = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Zl(i)
    };
    if (!this["~standard"].async)
      try {
        const f = this._parseSync({ data: i, path: [], parent: c });
        return zi(f) ? {
          value: f.value
        } : {
          issues: c.common.issues
        };
      } catch (f) {
        (u = (o = f == null ? void 0 : f.message) == null ? void 0 : o.toLowerCase()) != null && u.includes("encountered") && (this["~standard"].async = !0), c.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: i, path: [], parent: c }).then((f) => zi(f) ? {
      value: f.value
    } : {
      issues: c.common.issues
    });
  }
  async parseAsync(i, c) {
    const o = await this.safeParseAsync(i, c);
    if (o.success)
      return o.data;
    throw o.error;
  }
  async safeParseAsync(i, c) {
    const o = {
      common: {
        issues: [],
        contextualErrorMap: c == null ? void 0 : c.errorMap,
        async: !0
      },
      path: (c == null ? void 0 : c.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Zl(i)
    }, u = this._parse({ data: i, path: o.path, parent: o }), f = await (Sc(u) ? u : Promise.resolve(u));
    return C0(o, f);
  }
  refine(i, c) {
    const o = (u) => typeof c == "string" || typeof c > "u" ? { message: c } : typeof c == "function" ? c(u) : c;
    return this._refinement((u, f) => {
      const m = i(u), g = () => f.addIssue({
        code: W.custom,
        ...o(u)
      });
      return typeof Promise < "u" && m instanceof Promise ? m.then((v) => v ? !0 : (g(), !1)) : m ? !0 : (g(), !1);
    });
  }
  refinement(i, c) {
    return this._refinement((o, u) => i(o) ? !0 : (u.addIssue(typeof c == "function" ? c(o, u) : c), !1));
  }
  _refinement(i) {
    return new Sn({
      schema: this,
      typeName: xe.ZodEffects,
      effect: { type: "refinement", refinement: i }
    });
  }
  superRefine(i) {
    return this._refinement(i);
  }
  constructor(i) {
    this.spa = this.safeParseAsync, this._def = i, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (c) => this["~validate"](c)
    };
  }
  optional() {
    return hl.create(this, this._def);
  }
  nullable() {
    return kn.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return Qa.create(this);
  }
  promise() {
    return jc.create(this, this._def);
  }
  or(i) {
    return _c.create([this, i], this._def);
  }
  and(i) {
    return Tc.create(this, i, this._def);
  }
  transform(i) {
    return new Sn({
      ...ke(this._def),
      schema: this,
      typeName: xe.ZodEffects,
      effect: { type: "transform", transform: i }
    });
  }
  default(i) {
    const c = typeof i == "function" ? i : () => i;
    return new Ec({
      ...ke(this._def),
      innerType: this,
      defaultValue: c,
      typeName: xe.ZodDefault
    });
  }
  brand() {
    return new fg({
      typeName: xe.ZodBranded,
      type: this,
      ...ke(this._def)
    });
  }
  catch(i) {
    const c = typeof i == "function" ? i : () => i;
    return new Ac({
      ...ke(this._def),
      innerType: this,
      catchValue: c,
      typeName: xe.ZodCatch
    });
  }
  describe(i) {
    const c = this.constructor;
    return new c({
      ...this._def,
      description: i
    });
  }
  pipe(i) {
    return Gd.create(this, i);
  }
  readonly() {
    return Mc.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const Ey = /^c[^\s-]{8,}$/i, Ay = /^[0-9a-z]+$/, My = /^[0-9A-HJKMNP-TV-Z]{26}$/i, Oy = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, Ry = /^[a-z0-9_-]{21}$/i, Dy = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, Ly = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, Uy = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, Hy = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let gd;
const qy = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, By = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Vy = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Gy = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, $y = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Zy = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, og = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Iy = new RegExp(`^${og}$`);
function ug(s) {
  let i = "[0-5]\\d";
  s.precision ? i = `${i}\\.\\d{${s.precision}}` : s.precision == null && (i = `${i}(\\.\\d+)?`);
  const c = s.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${i})${c}`;
}
function Yy(s) {
  return new RegExp(`^${ug(s)}$`);
}
function Qy(s) {
  let i = `${og}T${ug(s)}`;
  const c = [];
  return c.push(s.local ? "Z?" : "Z"), s.offset && c.push("([+-]\\d{2}:?\\d{2})"), i = `${i}(${c.join("|")})`, new RegExp(`^${i}$`);
}
function Xy(s, i) {
  return !!((i === "v4" || !i) && qy.test(s) || (i === "v6" || !i) && Vy.test(s));
}
function Ky(s, i) {
  if (!Dy.test(s))
    return !1;
  try {
    const [c] = s.split(".");
    if (!c)
      return !1;
    const o = c.replace(/-/g, "+").replace(/_/g, "/").padEnd(c.length + (4 - c.length % 4) % 4, "="), u = JSON.parse(atob(o));
    return !(typeof u != "object" || u === null || "typ" in u && (u == null ? void 0 : u.typ) !== "JWT" || !u.alg || i && u.alg !== i);
  } catch {
    return !1;
  }
}
function Jy(s, i) {
  return !!((i === "v4" || !i) && By.test(s) || (i === "v6" || !i) && Gy.test(s));
}
class pl extends De {
  _parse(i) {
    if (this._def.coerce && (i.data = String(i.data)), this._getType(i) !== se.string) {
      const f = this._getOrReturnCtx(i);
      return le(f, {
        code: W.invalid_type,
        expected: se.string,
        received: f.parsedType
      }), ye;
    }
    const o = new Rt();
    let u;
    for (const f of this._def.checks)
      if (f.kind === "min")
        i.data.length < f.value && (u = this._getOrReturnCtx(i, u), le(u, {
          code: W.too_small,
          minimum: f.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: f.message
        }), o.dirty());
      else if (f.kind === "max")
        i.data.length > f.value && (u = this._getOrReturnCtx(i, u), le(u, {
          code: W.too_big,
          maximum: f.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: f.message
        }), o.dirty());
      else if (f.kind === "length") {
        const m = i.data.length > f.value, g = i.data.length < f.value;
        (m || g) && (u = this._getOrReturnCtx(i, u), m ? le(u, {
          code: W.too_big,
          maximum: f.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: f.message
        }) : g && le(u, {
          code: W.too_small,
          minimum: f.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: f.message
        }), o.dirty());
      } else if (f.kind === "email")
        Uy.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
          validation: "email",
          code: W.invalid_string,
          message: f.message
        }), o.dirty());
      else if (f.kind === "emoji")
        gd || (gd = new RegExp(Hy, "u")), gd.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
          validation: "emoji",
          code: W.invalid_string,
          message: f.message
        }), o.dirty());
      else if (f.kind === "uuid")
        Oy.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
          validation: "uuid",
          code: W.invalid_string,
          message: f.message
        }), o.dirty());
      else if (f.kind === "nanoid")
        Ry.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
          validation: "nanoid",
          code: W.invalid_string,
          message: f.message
        }), o.dirty());
      else if (f.kind === "cuid")
        Ey.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
          validation: "cuid",
          code: W.invalid_string,
          message: f.message
        }), o.dirty());
      else if (f.kind === "cuid2")
        Ay.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
          validation: "cuid2",
          code: W.invalid_string,
          message: f.message
        }), o.dirty());
      else if (f.kind === "ulid")
        My.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
          validation: "ulid",
          code: W.invalid_string,
          message: f.message
        }), o.dirty());
      else if (f.kind === "url")
        try {
          new URL(i.data);
        } catch {
          u = this._getOrReturnCtx(i, u), le(u, {
            validation: "url",
            code: W.invalid_string,
            message: f.message
          }), o.dirty();
        }
      else f.kind === "regex" ? (f.regex.lastIndex = 0, f.regex.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
        validation: "regex",
        code: W.invalid_string,
        message: f.message
      }), o.dirty())) : f.kind === "trim" ? i.data = i.data.trim() : f.kind === "includes" ? i.data.includes(f.value, f.position) || (u = this._getOrReturnCtx(i, u), le(u, {
        code: W.invalid_string,
        validation: { includes: f.value, position: f.position },
        message: f.message
      }), o.dirty()) : f.kind === "toLowerCase" ? i.data = i.data.toLowerCase() : f.kind === "toUpperCase" ? i.data = i.data.toUpperCase() : f.kind === "startsWith" ? i.data.startsWith(f.value) || (u = this._getOrReturnCtx(i, u), le(u, {
        code: W.invalid_string,
        validation: { startsWith: f.value },
        message: f.message
      }), o.dirty()) : f.kind === "endsWith" ? i.data.endsWith(f.value) || (u = this._getOrReturnCtx(i, u), le(u, {
        code: W.invalid_string,
        validation: { endsWith: f.value },
        message: f.message
      }), o.dirty()) : f.kind === "datetime" ? Qy(f).test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
        code: W.invalid_string,
        validation: "datetime",
        message: f.message
      }), o.dirty()) : f.kind === "date" ? Iy.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
        code: W.invalid_string,
        validation: "date",
        message: f.message
      }), o.dirty()) : f.kind === "time" ? Yy(f).test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
        code: W.invalid_string,
        validation: "time",
        message: f.message
      }), o.dirty()) : f.kind === "duration" ? Ly.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
        validation: "duration",
        code: W.invalid_string,
        message: f.message
      }), o.dirty()) : f.kind === "ip" ? Xy(i.data, f.version) || (u = this._getOrReturnCtx(i, u), le(u, {
        validation: "ip",
        code: W.invalid_string,
        message: f.message
      }), o.dirty()) : f.kind === "jwt" ? Ky(i.data, f.alg) || (u = this._getOrReturnCtx(i, u), le(u, {
        validation: "jwt",
        code: W.invalid_string,
        message: f.message
      }), o.dirty()) : f.kind === "cidr" ? Jy(i.data, f.version) || (u = this._getOrReturnCtx(i, u), le(u, {
        validation: "cidr",
        code: W.invalid_string,
        message: f.message
      }), o.dirty()) : f.kind === "base64" ? $y.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
        validation: "base64",
        code: W.invalid_string,
        message: f.message
      }), o.dirty()) : f.kind === "base64url" ? Zy.test(i.data) || (u = this._getOrReturnCtx(i, u), le(u, {
        validation: "base64url",
        code: W.invalid_string,
        message: f.message
      }), o.dirty()) : He.assertNever(f);
    return { status: o.value, value: i.data };
  }
  _regex(i, c, o) {
    return this.refinement((u) => i.test(u), {
      validation: c,
      code: W.invalid_string,
      ...he.errToObj(o)
    });
  }
  _addCheck(i) {
    return new pl({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  email(i) {
    return this._addCheck({ kind: "email", ...he.errToObj(i) });
  }
  url(i) {
    return this._addCheck({ kind: "url", ...he.errToObj(i) });
  }
  emoji(i) {
    return this._addCheck({ kind: "emoji", ...he.errToObj(i) });
  }
  uuid(i) {
    return this._addCheck({ kind: "uuid", ...he.errToObj(i) });
  }
  nanoid(i) {
    return this._addCheck({ kind: "nanoid", ...he.errToObj(i) });
  }
  cuid(i) {
    return this._addCheck({ kind: "cuid", ...he.errToObj(i) });
  }
  cuid2(i) {
    return this._addCheck({ kind: "cuid2", ...he.errToObj(i) });
  }
  ulid(i) {
    return this._addCheck({ kind: "ulid", ...he.errToObj(i) });
  }
  base64(i) {
    return this._addCheck({ kind: "base64", ...he.errToObj(i) });
  }
  base64url(i) {
    return this._addCheck({
      kind: "base64url",
      ...he.errToObj(i)
    });
  }
  jwt(i) {
    return this._addCheck({ kind: "jwt", ...he.errToObj(i) });
  }
  ip(i) {
    return this._addCheck({ kind: "ip", ...he.errToObj(i) });
  }
  cidr(i) {
    return this._addCheck({ kind: "cidr", ...he.errToObj(i) });
  }
  datetime(i) {
    return typeof i == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: i
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof (i == null ? void 0 : i.precision) > "u" ? null : i == null ? void 0 : i.precision,
      offset: (i == null ? void 0 : i.offset) ?? !1,
      local: (i == null ? void 0 : i.local) ?? !1,
      ...he.errToObj(i == null ? void 0 : i.message)
    });
  }
  date(i) {
    return this._addCheck({ kind: "date", message: i });
  }
  time(i) {
    return typeof i == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: i
    }) : this._addCheck({
      kind: "time",
      precision: typeof (i == null ? void 0 : i.precision) > "u" ? null : i == null ? void 0 : i.precision,
      ...he.errToObj(i == null ? void 0 : i.message)
    });
  }
  duration(i) {
    return this._addCheck({ kind: "duration", ...he.errToObj(i) });
  }
  regex(i, c) {
    return this._addCheck({
      kind: "regex",
      regex: i,
      ...he.errToObj(c)
    });
  }
  includes(i, c) {
    return this._addCheck({
      kind: "includes",
      value: i,
      position: c == null ? void 0 : c.position,
      ...he.errToObj(c == null ? void 0 : c.message)
    });
  }
  startsWith(i, c) {
    return this._addCheck({
      kind: "startsWith",
      value: i,
      ...he.errToObj(c)
    });
  }
  endsWith(i, c) {
    return this._addCheck({
      kind: "endsWith",
      value: i,
      ...he.errToObj(c)
    });
  }
  min(i, c) {
    return this._addCheck({
      kind: "min",
      value: i,
      ...he.errToObj(c)
    });
  }
  max(i, c) {
    return this._addCheck({
      kind: "max",
      value: i,
      ...he.errToObj(c)
    });
  }
  length(i, c) {
    return this._addCheck({
      kind: "length",
      value: i,
      ...he.errToObj(c)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(i) {
    return this.min(1, he.errToObj(i));
  }
  trim() {
    return new pl({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new pl({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new pl({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((i) => i.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((i) => i.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((i) => i.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((i) => i.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((i) => i.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((i) => i.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((i) => i.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((i) => i.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((i) => i.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((i) => i.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((i) => i.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((i) => i.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((i) => i.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((i) => i.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((i) => i.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((i) => i.kind === "base64url");
  }
  get minLength() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "min" && (i === null || c.value > i) && (i = c.value);
    return i;
  }
  get maxLength() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "max" && (i === null || c.value < i) && (i = c.value);
    return i;
  }
}
pl.create = (s) => new pl({
  checks: [],
  typeName: xe.ZodString,
  coerce: (s == null ? void 0 : s.coerce) ?? !1,
  ...ke(s)
});
function Fy(s, i) {
  const c = (s.toString().split(".")[1] || "").length, o = (i.toString().split(".")[1] || "").length, u = c > o ? c : o, f = Number.parseInt(s.toFixed(u).replace(".", "")), m = Number.parseInt(i.toFixed(u).replace(".", ""));
  return f % m / 10 ** u;
}
class wi extends De {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(i) {
    if (this._def.coerce && (i.data = Number(i.data)), this._getType(i) !== se.number) {
      const f = this._getOrReturnCtx(i);
      return le(f, {
        code: W.invalid_type,
        expected: se.number,
        received: f.parsedType
      }), ye;
    }
    let o;
    const u = new Rt();
    for (const f of this._def.checks)
      f.kind === "int" ? He.isInteger(i.data) || (o = this._getOrReturnCtx(i, o), le(o, {
        code: W.invalid_type,
        expected: "integer",
        received: "float",
        message: f.message
      }), u.dirty()) : f.kind === "min" ? (f.inclusive ? i.data < f.value : i.data <= f.value) && (o = this._getOrReturnCtx(i, o), le(o, {
        code: W.too_small,
        minimum: f.value,
        type: "number",
        inclusive: f.inclusive,
        exact: !1,
        message: f.message
      }), u.dirty()) : f.kind === "max" ? (f.inclusive ? i.data > f.value : i.data >= f.value) && (o = this._getOrReturnCtx(i, o), le(o, {
        code: W.too_big,
        maximum: f.value,
        type: "number",
        inclusive: f.inclusive,
        exact: !1,
        message: f.message
      }), u.dirty()) : f.kind === "multipleOf" ? Fy(i.data, f.value) !== 0 && (o = this._getOrReturnCtx(i, o), le(o, {
        code: W.not_multiple_of,
        multipleOf: f.value,
        message: f.message
      }), u.dirty()) : f.kind === "finite" ? Number.isFinite(i.data) || (o = this._getOrReturnCtx(i, o), le(o, {
        code: W.not_finite,
        message: f.message
      }), u.dirty()) : He.assertNever(f);
    return { status: u.value, value: i.data };
  }
  gte(i, c) {
    return this.setLimit("min", i, !0, he.toString(c));
  }
  gt(i, c) {
    return this.setLimit("min", i, !1, he.toString(c));
  }
  lte(i, c) {
    return this.setLimit("max", i, !0, he.toString(c));
  }
  lt(i, c) {
    return this.setLimit("max", i, !1, he.toString(c));
  }
  setLimit(i, c, o, u) {
    return new wi({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: c,
          inclusive: o,
          message: he.toString(u)
        }
      ]
    });
  }
  _addCheck(i) {
    return new wi({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  int(i) {
    return this._addCheck({
      kind: "int",
      message: he.toString(i)
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: he.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: he.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: he.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: he.toString(i)
    });
  }
  multipleOf(i, c) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: he.toString(c)
    });
  }
  finite(i) {
    return this._addCheck({
      kind: "finite",
      message: he.toString(i)
    });
  }
  safe(i) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: he.toString(i)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: he.toString(i)
    });
  }
  get minValue() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "min" && (i === null || c.value > i) && (i = c.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "max" && (i === null || c.value < i) && (i = c.value);
    return i;
  }
  get isInt() {
    return !!this._def.checks.find((i) => i.kind === "int" || i.kind === "multipleOf" && He.isInteger(i.value));
  }
  get isFinite() {
    let i = null, c = null;
    for (const o of this._def.checks) {
      if (o.kind === "finite" || o.kind === "int" || o.kind === "multipleOf")
        return !0;
      o.kind === "min" ? (c === null || o.value > c) && (c = o.value) : o.kind === "max" && (i === null || o.value < i) && (i = o.value);
    }
    return Number.isFinite(c) && Number.isFinite(i);
  }
}
wi.create = (s) => new wi({
  checks: [],
  typeName: xe.ZodNumber,
  coerce: (s == null ? void 0 : s.coerce) || !1,
  ...ke(s)
});
class Or extends De {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(i) {
    if (this._def.coerce)
      try {
        i.data = BigInt(i.data);
      } catch {
        return this._getInvalidInput(i);
      }
    if (this._getType(i) !== se.bigint)
      return this._getInvalidInput(i);
    let o;
    const u = new Rt();
    for (const f of this._def.checks)
      f.kind === "min" ? (f.inclusive ? i.data < f.value : i.data <= f.value) && (o = this._getOrReturnCtx(i, o), le(o, {
        code: W.too_small,
        type: "bigint",
        minimum: f.value,
        inclusive: f.inclusive,
        message: f.message
      }), u.dirty()) : f.kind === "max" ? (f.inclusive ? i.data > f.value : i.data >= f.value) && (o = this._getOrReturnCtx(i, o), le(o, {
        code: W.too_big,
        type: "bigint",
        maximum: f.value,
        inclusive: f.inclusive,
        message: f.message
      }), u.dirty()) : f.kind === "multipleOf" ? i.data % f.value !== BigInt(0) && (o = this._getOrReturnCtx(i, o), le(o, {
        code: W.not_multiple_of,
        multipleOf: f.value,
        message: f.message
      }), u.dirty()) : He.assertNever(f);
    return { status: u.value, value: i.data };
  }
  _getInvalidInput(i) {
    const c = this._getOrReturnCtx(i);
    return le(c, {
      code: W.invalid_type,
      expected: se.bigint,
      received: c.parsedType
    }), ye;
  }
  gte(i, c) {
    return this.setLimit("min", i, !0, he.toString(c));
  }
  gt(i, c) {
    return this.setLimit("min", i, !1, he.toString(c));
  }
  lte(i, c) {
    return this.setLimit("max", i, !0, he.toString(c));
  }
  lt(i, c) {
    return this.setLimit("max", i, !1, he.toString(c));
  }
  setLimit(i, c, o, u) {
    return new Or({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: c,
          inclusive: o,
          message: he.toString(u)
        }
      ]
    });
  }
  _addCheck(i) {
    return new Or({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: he.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: he.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: he.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: he.toString(i)
    });
  }
  multipleOf(i, c) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: he.toString(c)
    });
  }
  get minValue() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "min" && (i === null || c.value > i) && (i = c.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "max" && (i === null || c.value < i) && (i = c.value);
    return i;
  }
}
Or.create = (s) => new Or({
  checks: [],
  typeName: xe.ZodBigInt,
  coerce: (s == null ? void 0 : s.coerce) ?? !1,
  ...ke(s)
});
class Cd extends De {
  _parse(i) {
    if (this._def.coerce && (i.data = !!i.data), this._getType(i) !== se.boolean) {
      const o = this._getOrReturnCtx(i);
      return le(o, {
        code: W.invalid_type,
        expected: se.boolean,
        received: o.parsedType
      }), ye;
    }
    return va(i.data);
  }
}
Cd.create = (s) => new Cd({
  typeName: xe.ZodBoolean,
  coerce: (s == null ? void 0 : s.coerce) || !1,
  ...ke(s)
});
class kc extends De {
  _parse(i) {
    if (this._def.coerce && (i.data = new Date(i.data)), this._getType(i) !== se.date) {
      const f = this._getOrReturnCtx(i);
      return le(f, {
        code: W.invalid_type,
        expected: se.date,
        received: f.parsedType
      }), ye;
    }
    if (Number.isNaN(i.data.getTime())) {
      const f = this._getOrReturnCtx(i);
      return le(f, {
        code: W.invalid_date
      }), ye;
    }
    const o = new Rt();
    let u;
    for (const f of this._def.checks)
      f.kind === "min" ? i.data.getTime() < f.value && (u = this._getOrReturnCtx(i, u), le(u, {
        code: W.too_small,
        message: f.message,
        inclusive: !0,
        exact: !1,
        minimum: f.value,
        type: "date"
      }), o.dirty()) : f.kind === "max" ? i.data.getTime() > f.value && (u = this._getOrReturnCtx(i, u), le(u, {
        code: W.too_big,
        message: f.message,
        inclusive: !0,
        exact: !1,
        maximum: f.value,
        type: "date"
      }), o.dirty()) : He.assertNever(f);
    return {
      status: o.value,
      value: new Date(i.data.getTime())
    };
  }
  _addCheck(i) {
    return new kc({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  min(i, c) {
    return this._addCheck({
      kind: "min",
      value: i.getTime(),
      message: he.toString(c)
    });
  }
  max(i, c) {
    return this._addCheck({
      kind: "max",
      value: i.getTime(),
      message: he.toString(c)
    });
  }
  get minDate() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "min" && (i === null || c.value > i) && (i = c.value);
    return i != null ? new Date(i) : null;
  }
  get maxDate() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "max" && (i === null || c.value < i) && (i = c.value);
    return i != null ? new Date(i) : null;
  }
}
kc.create = (s) => new kc({
  checks: [],
  coerce: (s == null ? void 0 : s.coerce) || !1,
  typeName: xe.ZodDate,
  ...ke(s)
});
class j0 extends De {
  _parse(i) {
    if (this._getType(i) !== se.symbol) {
      const o = this._getOrReturnCtx(i);
      return le(o, {
        code: W.invalid_type,
        expected: se.symbol,
        received: o.parsedType
      }), ye;
    }
    return va(i.data);
  }
}
j0.create = (s) => new j0({
  typeName: xe.ZodSymbol,
  ...ke(s)
});
class jd extends De {
  _parse(i) {
    if (this._getType(i) !== se.undefined) {
      const o = this._getOrReturnCtx(i);
      return le(o, {
        code: W.invalid_type,
        expected: se.undefined,
        received: o.parsedType
      }), ye;
    }
    return va(i.data);
  }
}
jd.create = (s) => new jd({
  typeName: xe.ZodUndefined,
  ...ke(s)
});
class Ed extends De {
  _parse(i) {
    if (this._getType(i) !== se.null) {
      const o = this._getOrReturnCtx(i);
      return le(o, {
        code: W.invalid_type,
        expected: se.null,
        received: o.parsedType
      }), ye;
    }
    return va(i.data);
  }
}
Ed.create = (s) => new Ed({
  typeName: xe.ZodNull,
  ...ke(s)
});
class E0 extends De {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(i) {
    return va(i.data);
  }
}
E0.create = (s) => new E0({
  typeName: xe.ZodAny,
  ...ke(s)
});
class A0 extends De {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(i) {
    return va(i.data);
  }
}
A0.create = (s) => new A0({
  typeName: xe.ZodUnknown,
  ...ke(s)
});
class Il extends De {
  _parse(i) {
    const c = this._getOrReturnCtx(i);
    return le(c, {
      code: W.invalid_type,
      expected: se.never,
      received: c.parsedType
    }), ye;
  }
}
Il.create = (s) => new Il({
  typeName: xe.ZodNever,
  ...ke(s)
});
class M0 extends De {
  _parse(i) {
    if (this._getType(i) !== se.undefined) {
      const o = this._getOrReturnCtx(i);
      return le(o, {
        code: W.invalid_type,
        expected: se.void,
        received: o.parsedType
      }), ye;
    }
    return va(i.data);
  }
}
M0.create = (s) => new M0({
  typeName: xe.ZodVoid,
  ...ke(s)
});
class Qa extends De {
  _parse(i) {
    const { ctx: c, status: o } = this._processInputParams(i), u = this._def;
    if (c.parsedType !== se.array)
      return le(c, {
        code: W.invalid_type,
        expected: se.array,
        received: c.parsedType
      }), ye;
    if (u.exactLength !== null) {
      const m = c.data.length > u.exactLength.value, g = c.data.length < u.exactLength.value;
      (m || g) && (le(c, {
        code: m ? W.too_big : W.too_small,
        minimum: g ? u.exactLength.value : void 0,
        maximum: m ? u.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: u.exactLength.message
      }), o.dirty());
    }
    if (u.minLength !== null && c.data.length < u.minLength.value && (le(c, {
      code: W.too_small,
      minimum: u.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: u.minLength.message
    }), o.dirty()), u.maxLength !== null && c.data.length > u.maxLength.value && (le(c, {
      code: W.too_big,
      maximum: u.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: u.maxLength.message
    }), o.dirty()), c.common.async)
      return Promise.all([...c.data].map((m, g) => u.type._parseAsync(new Xa(c, m, c.path, g)))).then((m) => Rt.mergeArray(o, m));
    const f = [...c.data].map((m, g) => u.type._parseSync(new Xa(c, m, c.path, g)));
    return Rt.mergeArray(o, f);
  }
  get element() {
    return this._def.type;
  }
  min(i, c) {
    return new Qa({
      ...this._def,
      minLength: { value: i, message: he.toString(c) }
    });
  }
  max(i, c) {
    return new Qa({
      ...this._def,
      maxLength: { value: i, message: he.toString(c) }
    });
  }
  length(i, c) {
    return new Qa({
      ...this._def,
      exactLength: { value: i, message: he.toString(c) }
    });
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
Qa.create = (s, i) => new Qa({
  type: s,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: xe.ZodArray,
  ...ke(i)
});
function xi(s) {
  if (s instanceof ot) {
    const i = {};
    for (const c in s.shape) {
      const o = s.shape[c];
      i[c] = hl.create(xi(o));
    }
    return new ot({
      ...s._def,
      shape: () => i
    });
  } else return s instanceof Qa ? new Qa({
    ...s._def,
    type: xi(s.element)
  }) : s instanceof hl ? hl.create(xi(s.unwrap())) : s instanceof kn ? kn.create(xi(s.unwrap())) : s instanceof zn ? zn.create(s.items.map((i) => xi(i))) : s;
}
class ot extends De {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const i = this._def.shape(), c = He.objectKeys(i);
    return this._cached = { shape: i, keys: c }, this._cached;
  }
  _parse(i) {
    if (this._getType(i) !== se.object) {
      const z = this._getOrReturnCtx(i);
      return le(z, {
        code: W.invalid_type,
        expected: se.object,
        received: z.parsedType
      }), ye;
    }
    const { status: o, ctx: u } = this._processInputParams(i), { shape: f, keys: m } = this._getCached(), g = [];
    if (!(this._def.catchall instanceof Il && this._def.unknownKeys === "strip"))
      for (const z in u.data)
        m.includes(z) || g.push(z);
    const v = [];
    for (const z of m) {
      const x = f[z], y = u.data[z];
      v.push({
        key: { status: "valid", value: z },
        value: x._parse(new Xa(u, y, u.path, z)),
        alwaysSet: z in u.data
      });
    }
    if (this._def.catchall instanceof Il) {
      const z = this._def.unknownKeys;
      if (z === "passthrough")
        for (const x of g)
          v.push({
            key: { status: "valid", value: x },
            value: { status: "valid", value: u.data[x] }
          });
      else if (z === "strict")
        g.length > 0 && (le(u, {
          code: W.unrecognized_keys,
          keys: g
        }), o.dirty());
      else if (z !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const z = this._def.catchall;
      for (const x of g) {
        const y = u.data[x];
        v.push({
          key: { status: "valid", value: x },
          value: z._parse(
            new Xa(u, y, u.path, x)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: x in u.data
        });
      }
    }
    return u.common.async ? Promise.resolve().then(async () => {
      const z = [];
      for (const x of v) {
        const y = await x.key, M = await x.value;
        z.push({
          key: y,
          value: M,
          alwaysSet: x.alwaysSet
        });
      }
      return z;
    }).then((z) => Rt.mergeObjectSync(o, z)) : Rt.mergeObjectSync(o, v);
  }
  get shape() {
    return this._def.shape();
  }
  strict(i) {
    return he.errToObj, new ot({
      ...this._def,
      unknownKeys: "strict",
      ...i !== void 0 ? {
        errorMap: (c, o) => {
          var f, m;
          const u = ((m = (f = this._def).errorMap) == null ? void 0 : m.call(f, c, o).message) ?? o.defaultError;
          return c.code === "unrecognized_keys" ? {
            message: he.errToObj(i).message ?? u
          } : {
            message: u
          };
        }
      } : {}
    });
  }
  strip() {
    return new ot({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new ot({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(i) {
    return new ot({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...i
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(i) {
    return new ot({
      unknownKeys: i._def.unknownKeys,
      catchall: i._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...i._def.shape()
      }),
      typeName: xe.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(i, c) {
    return this.augment({ [i]: c });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(i) {
    return new ot({
      ...this._def,
      catchall: i
    });
  }
  pick(i) {
    const c = {};
    for (const o of He.objectKeys(i))
      i[o] && this.shape[o] && (c[o] = this.shape[o]);
    return new ot({
      ...this._def,
      shape: () => c
    });
  }
  omit(i) {
    const c = {};
    for (const o of He.objectKeys(this.shape))
      i[o] || (c[o] = this.shape[o]);
    return new ot({
      ...this._def,
      shape: () => c
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return xi(this);
  }
  partial(i) {
    const c = {};
    for (const o of He.objectKeys(this.shape)) {
      const u = this.shape[o];
      i && !i[o] ? c[o] = u : c[o] = u.optional();
    }
    return new ot({
      ...this._def,
      shape: () => c
    });
  }
  required(i) {
    const c = {};
    for (const o of He.objectKeys(this.shape))
      if (i && !i[o])
        c[o] = this.shape[o];
      else {
        let f = this.shape[o];
        for (; f instanceof hl; )
          f = f._def.innerType;
        c[o] = f;
      }
    return new ot({
      ...this._def,
      shape: () => c
    });
  }
  keyof() {
    return dg(He.objectKeys(this.shape));
  }
}
ot.create = (s, i) => new ot({
  shape: () => s,
  unknownKeys: "strip",
  catchall: Il.create(),
  typeName: xe.ZodObject,
  ...ke(i)
});
ot.strictCreate = (s, i) => new ot({
  shape: () => s,
  unknownKeys: "strict",
  catchall: Il.create(),
  typeName: xe.ZodObject,
  ...ke(i)
});
ot.lazycreate = (s, i) => new ot({
  shape: s,
  unknownKeys: "strip",
  catchall: Il.create(),
  typeName: xe.ZodObject,
  ...ke(i)
});
class _c extends De {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i), o = this._def.options;
    function u(f) {
      for (const g of f)
        if (g.result.status === "valid")
          return g.result;
      for (const g of f)
        if (g.result.status === "dirty")
          return c.common.issues.push(...g.ctx.common.issues), g.result;
      const m = f.map((g) => new ml(g.ctx.common.issues));
      return le(c, {
        code: W.invalid_union,
        unionErrors: m
      }), ye;
    }
    if (c.common.async)
      return Promise.all(o.map(async (f) => {
        const m = {
          ...c,
          common: {
            ...c.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await f._parseAsync({
            data: c.data,
            path: c.path,
            parent: m
          }),
          ctx: m
        };
      })).then(u);
    {
      let f;
      const m = [];
      for (const v of o) {
        const z = {
          ...c,
          common: {
            ...c.common,
            issues: []
          },
          parent: null
        }, x = v._parseSync({
          data: c.data,
          path: c.path,
          parent: z
        });
        if (x.status === "valid")
          return x;
        x.status === "dirty" && !f && (f = { result: x, ctx: z }), z.common.issues.length && m.push(z.common.issues);
      }
      if (f)
        return c.common.issues.push(...f.ctx.common.issues), f.result;
      const g = m.map((v) => new ml(v));
      return le(c, {
        code: W.invalid_union,
        unionErrors: g
      }), ye;
    }
  }
  get options() {
    return this._def.options;
  }
}
_c.create = (s, i) => new _c({
  options: s,
  typeName: xe.ZodUnion,
  ...ke(i)
});
const ul = (s) => s instanceof Md ? ul(s.schema) : s instanceof Sn ? ul(s.innerType()) : s instanceof Cc ? [s.value] : s instanceof wn ? s.options : s instanceof Od ? He.objectValues(s.enum) : s instanceof Ec ? ul(s._def.innerType) : s instanceof jd ? [void 0] : s instanceof Ed ? [null] : s instanceof hl ? [void 0, ...ul(s.unwrap())] : s instanceof kn ? [null, ...ul(s.unwrap())] : s instanceof fg || s instanceof Mc ? ul(s.unwrap()) : s instanceof Ac ? ul(s._def.innerType) : [];
class Vd extends De {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    if (c.parsedType !== se.object)
      return le(c, {
        code: W.invalid_type,
        expected: se.object,
        received: c.parsedType
      }), ye;
    const o = this.discriminator, u = c.data[o], f = this.optionsMap.get(u);
    return f ? c.common.async ? f._parseAsync({
      data: c.data,
      path: c.path,
      parent: c
    }) : f._parseSync({
      data: c.data,
      path: c.path,
      parent: c
    }) : (le(c, {
      code: W.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [o]
    }), ye);
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(i, c, o) {
    const u = /* @__PURE__ */ new Map();
    for (const f of c) {
      const m = ul(f.shape[i]);
      if (!m.length)
        throw new Error(`A discriminator value for key \`${i}\` could not be extracted from all schema options`);
      for (const g of m) {
        if (u.has(g))
          throw new Error(`Discriminator property ${String(i)} has duplicate value ${String(g)}`);
        u.set(g, f);
      }
    }
    return new Vd({
      typeName: xe.ZodDiscriminatedUnion,
      discriminator: i,
      options: c,
      optionsMap: u,
      ...ke(o)
    });
  }
}
function Ad(s, i) {
  const c = Zl(s), o = Zl(i);
  if (s === i)
    return { valid: !0, data: s };
  if (c === se.object && o === se.object) {
    const u = He.objectKeys(i), f = He.objectKeys(s).filter((g) => u.indexOf(g) !== -1), m = { ...s, ...i };
    for (const g of f) {
      const v = Ad(s[g], i[g]);
      if (!v.valid)
        return { valid: !1 };
      m[g] = v.data;
    }
    return { valid: !0, data: m };
  } else if (c === se.array && o === se.array) {
    if (s.length !== i.length)
      return { valid: !1 };
    const u = [];
    for (let f = 0; f < s.length; f++) {
      const m = s[f], g = i[f], v = Ad(m, g);
      if (!v.valid)
        return { valid: !1 };
      u.push(v.data);
    }
    return { valid: !0, data: u };
  } else return c === se.date && o === se.date && +s == +i ? { valid: !0, data: s } : { valid: !1 };
}
class Tc extends De {
  _parse(i) {
    const { status: c, ctx: o } = this._processInputParams(i), u = (f, m) => {
      if (T0(f) || T0(m))
        return ye;
      const g = Ad(f.value, m.value);
      return g.valid ? ((N0(f) || N0(m)) && c.dirty(), { status: c.value, value: g.data }) : (le(o, {
        code: W.invalid_intersection_types
      }), ye);
    };
    return o.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: o.data,
        path: o.path,
        parent: o
      }),
      this._def.right._parseAsync({
        data: o.data,
        path: o.path,
        parent: o
      })
    ]).then(([f, m]) => u(f, m)) : u(this._def.left._parseSync({
      data: o.data,
      path: o.path,
      parent: o
    }), this._def.right._parseSync({
      data: o.data,
      path: o.path,
      parent: o
    }));
  }
}
Tc.create = (s, i, c) => new Tc({
  left: s,
  right: i,
  typeName: xe.ZodIntersection,
  ...ke(c)
});
class zn extends De {
  _parse(i) {
    const { status: c, ctx: o } = this._processInputParams(i);
    if (o.parsedType !== se.array)
      return le(o, {
        code: W.invalid_type,
        expected: se.array,
        received: o.parsedType
      }), ye;
    if (o.data.length < this._def.items.length)
      return le(o, {
        code: W.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), ye;
    !this._def.rest && o.data.length > this._def.items.length && (le(o, {
      code: W.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), c.dirty());
    const f = [...o.data].map((m, g) => {
      const v = this._def.items[g] || this._def.rest;
      return v ? v._parse(new Xa(o, m, o.path, g)) : null;
    }).filter((m) => !!m);
    return o.common.async ? Promise.all(f).then((m) => Rt.mergeArray(c, m)) : Rt.mergeArray(c, f);
  }
  get items() {
    return this._def.items;
  }
  rest(i) {
    return new zn({
      ...this._def,
      rest: i
    });
  }
}
zn.create = (s, i) => {
  if (!Array.isArray(s))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new zn({
    items: s,
    typeName: xe.ZodTuple,
    rest: null,
    ...ke(i)
  });
};
class Nc extends De {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: c, ctx: o } = this._processInputParams(i);
    if (o.parsedType !== se.object)
      return le(o, {
        code: W.invalid_type,
        expected: se.object,
        received: o.parsedType
      }), ye;
    const u = [], f = this._def.keyType, m = this._def.valueType;
    for (const g in o.data)
      u.push({
        key: f._parse(new Xa(o, g, o.path, g)),
        value: m._parse(new Xa(o, o.data[g], o.path, g)),
        alwaysSet: g in o.data
      });
    return o.common.async ? Rt.mergeObjectAsync(c, u) : Rt.mergeObjectSync(c, u);
  }
  get element() {
    return this._def.valueType;
  }
  static create(i, c, o) {
    return c instanceof De ? new Nc({
      keyType: i,
      valueType: c,
      typeName: xe.ZodRecord,
      ...ke(o)
    }) : new Nc({
      keyType: pl.create(),
      valueType: i,
      typeName: xe.ZodRecord,
      ...ke(c)
    });
  }
}
class O0 extends De {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: c, ctx: o } = this._processInputParams(i);
    if (o.parsedType !== se.map)
      return le(o, {
        code: W.invalid_type,
        expected: se.map,
        received: o.parsedType
      }), ye;
    const u = this._def.keyType, f = this._def.valueType, m = [...o.data.entries()].map(([g, v], z) => ({
      key: u._parse(new Xa(o, g, o.path, [z, "key"])),
      value: f._parse(new Xa(o, v, o.path, [z, "value"]))
    }));
    if (o.common.async) {
      const g = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const v of m) {
          const z = await v.key, x = await v.value;
          if (z.status === "aborted" || x.status === "aborted")
            return ye;
          (z.status === "dirty" || x.status === "dirty") && c.dirty(), g.set(z.value, x.value);
        }
        return { status: c.value, value: g };
      });
    } else {
      const g = /* @__PURE__ */ new Map();
      for (const v of m) {
        const z = v.key, x = v.value;
        if (z.status === "aborted" || x.status === "aborted")
          return ye;
        (z.status === "dirty" || x.status === "dirty") && c.dirty(), g.set(z.value, x.value);
      }
      return { status: c.value, value: g };
    }
  }
}
O0.create = (s, i, c) => new O0({
  valueType: i,
  keyType: s,
  typeName: xe.ZodMap,
  ...ke(c)
});
class Rr extends De {
  _parse(i) {
    const { status: c, ctx: o } = this._processInputParams(i);
    if (o.parsedType !== se.set)
      return le(o, {
        code: W.invalid_type,
        expected: se.set,
        received: o.parsedType
      }), ye;
    const u = this._def;
    u.minSize !== null && o.data.size < u.minSize.value && (le(o, {
      code: W.too_small,
      minimum: u.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: u.minSize.message
    }), c.dirty()), u.maxSize !== null && o.data.size > u.maxSize.value && (le(o, {
      code: W.too_big,
      maximum: u.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: u.maxSize.message
    }), c.dirty());
    const f = this._def.valueType;
    function m(v) {
      const z = /* @__PURE__ */ new Set();
      for (const x of v) {
        if (x.status === "aborted")
          return ye;
        x.status === "dirty" && c.dirty(), z.add(x.value);
      }
      return { status: c.value, value: z };
    }
    const g = [...o.data.values()].map((v, z) => f._parse(new Xa(o, v, o.path, z)));
    return o.common.async ? Promise.all(g).then((v) => m(v)) : m(g);
  }
  min(i, c) {
    return new Rr({
      ...this._def,
      minSize: { value: i, message: he.toString(c) }
    });
  }
  max(i, c) {
    return new Rr({
      ...this._def,
      maxSize: { value: i, message: he.toString(c) }
    });
  }
  size(i, c) {
    return this.min(i, c).max(i, c);
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
Rr.create = (s, i) => new Rr({
  valueType: s,
  minSize: null,
  maxSize: null,
  typeName: xe.ZodSet,
  ...ke(i)
});
class Md extends De {
  get schema() {
    return this._def.getter();
  }
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    return this._def.getter()._parse({ data: c.data, path: c.path, parent: c });
  }
}
Md.create = (s, i) => new Md({
  getter: s,
  typeName: xe.ZodLazy,
  ...ke(i)
});
class Cc extends De {
  _parse(i) {
    if (i.data !== this._def.value) {
      const c = this._getOrReturnCtx(i);
      return le(c, {
        received: c.data,
        code: W.invalid_literal,
        expected: this._def.value
      }), ye;
    }
    return { status: "valid", value: i.data };
  }
  get value() {
    return this._def.value;
  }
}
Cc.create = (s, i) => new Cc({
  value: s,
  typeName: xe.ZodLiteral,
  ...ke(i)
});
function dg(s, i) {
  return new wn({
    values: s,
    typeName: xe.ZodEnum,
    ...ke(i)
  });
}
class wn extends De {
  _parse(i) {
    if (typeof i.data != "string") {
      const c = this._getOrReturnCtx(i), o = this._def.values;
      return le(c, {
        expected: He.joinValues(o),
        received: c.parsedType,
        code: W.invalid_type
      }), ye;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(i.data)) {
      const c = this._getOrReturnCtx(i), o = this._def.values;
      return le(c, {
        received: c.data,
        code: W.invalid_enum_value,
        options: o
      }), ye;
    }
    return va(i.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const i = {};
    for (const c of this._def.values)
      i[c] = c;
    return i;
  }
  get Values() {
    const i = {};
    for (const c of this._def.values)
      i[c] = c;
    return i;
  }
  get Enum() {
    const i = {};
    for (const c of this._def.values)
      i[c] = c;
    return i;
  }
  extract(i, c = this._def) {
    return wn.create(i, {
      ...this._def,
      ...c
    });
  }
  exclude(i, c = this._def) {
    return wn.create(this.options.filter((o) => !i.includes(o)), {
      ...this._def,
      ...c
    });
  }
}
wn.create = dg;
class Od extends De {
  _parse(i) {
    const c = He.getValidEnumValues(this._def.values), o = this._getOrReturnCtx(i);
    if (o.parsedType !== se.string && o.parsedType !== se.number) {
      const u = He.objectValues(c);
      return le(o, {
        expected: He.joinValues(u),
        received: o.parsedType,
        code: W.invalid_type
      }), ye;
    }
    if (this._cache || (this._cache = new Set(He.getValidEnumValues(this._def.values))), !this._cache.has(i.data)) {
      const u = He.objectValues(c);
      return le(o, {
        received: o.data,
        code: W.invalid_enum_value,
        options: u
      }), ye;
    }
    return va(i.data);
  }
  get enum() {
    return this._def.values;
  }
}
Od.create = (s, i) => new Od({
  values: s,
  typeName: xe.ZodNativeEnum,
  ...ke(i)
});
class jc extends De {
  unwrap() {
    return this._def.type;
  }
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    if (c.parsedType !== se.promise && c.common.async === !1)
      return le(c, {
        code: W.invalid_type,
        expected: se.promise,
        received: c.parsedType
      }), ye;
    const o = c.parsedType === se.promise ? c.data : Promise.resolve(c.data);
    return va(o.then((u) => this._def.type.parseAsync(u, {
      path: c.path,
      errorMap: c.common.contextualErrorMap
    })));
  }
}
jc.create = (s, i) => new jc({
  type: s,
  typeName: xe.ZodPromise,
  ...ke(i)
});
class Sn extends De {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === xe.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(i) {
    const { status: c, ctx: o } = this._processInputParams(i), u = this._def.effect || null, f = {
      addIssue: (m) => {
        le(o, m), m.fatal ? c.abort() : c.dirty();
      },
      get path() {
        return o.path;
      }
    };
    if (f.addIssue = f.addIssue.bind(f), u.type === "preprocess") {
      const m = u.transform(o.data, f);
      if (o.common.async)
        return Promise.resolve(m).then(async (g) => {
          if (c.value === "aborted")
            return ye;
          const v = await this._def.schema._parseAsync({
            data: g,
            path: o.path,
            parent: o
          });
          return v.status === "aborted" ? ye : v.status === "dirty" || c.value === "dirty" ? Er(v.value) : v;
        });
      {
        if (c.value === "aborted")
          return ye;
        const g = this._def.schema._parseSync({
          data: m,
          path: o.path,
          parent: o
        });
        return g.status === "aborted" ? ye : g.status === "dirty" || c.value === "dirty" ? Er(g.value) : g;
      }
    }
    if (u.type === "refinement") {
      const m = (g) => {
        const v = u.refinement(g, f);
        if (o.common.async)
          return Promise.resolve(v);
        if (v instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return g;
      };
      if (o.common.async === !1) {
        const g = this._def.schema._parseSync({
          data: o.data,
          path: o.path,
          parent: o
        });
        return g.status === "aborted" ? ye : (g.status === "dirty" && c.dirty(), m(g.value), { status: c.value, value: g.value });
      } else
        return this._def.schema._parseAsync({ data: o.data, path: o.path, parent: o }).then((g) => g.status === "aborted" ? ye : (g.status === "dirty" && c.dirty(), m(g.value).then(() => ({ status: c.value, value: g.value }))));
    }
    if (u.type === "transform")
      if (o.common.async === !1) {
        const m = this._def.schema._parseSync({
          data: o.data,
          path: o.path,
          parent: o
        });
        if (!zi(m))
          return ye;
        const g = u.transform(m.value, f);
        if (g instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: c.value, value: g };
      } else
        return this._def.schema._parseAsync({ data: o.data, path: o.path, parent: o }).then((m) => zi(m) ? Promise.resolve(u.transform(m.value, f)).then((g) => ({
          status: c.value,
          value: g
        })) : ye);
    He.assertNever(u);
  }
}
Sn.create = (s, i, c) => new Sn({
  schema: s,
  typeName: xe.ZodEffects,
  effect: i,
  ...ke(c)
});
Sn.createWithPreprocess = (s, i, c) => new Sn({
  schema: i,
  effect: { type: "preprocess", transform: s },
  typeName: xe.ZodEffects,
  ...ke(c)
});
class hl extends De {
  _parse(i) {
    return this._getType(i) === se.undefined ? va(void 0) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
hl.create = (s, i) => new hl({
  innerType: s,
  typeName: xe.ZodOptional,
  ...ke(i)
});
class kn extends De {
  _parse(i) {
    return this._getType(i) === se.null ? va(null) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
kn.create = (s, i) => new kn({
  innerType: s,
  typeName: xe.ZodNullable,
  ...ke(i)
});
class Ec extends De {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    let o = c.data;
    return c.parsedType === se.undefined && (o = this._def.defaultValue()), this._def.innerType._parse({
      data: o,
      path: c.path,
      parent: c
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Ec.create = (s, i) => new Ec({
  innerType: s,
  typeName: xe.ZodDefault,
  defaultValue: typeof i.default == "function" ? i.default : () => i.default,
  ...ke(i)
});
class Ac extends De {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i), o = {
      ...c,
      common: {
        ...c.common,
        issues: []
      }
    }, u = this._def.innerType._parse({
      data: o.data,
      path: o.path,
      parent: {
        ...o
      }
    });
    return Sc(u) ? u.then((f) => ({
      status: "valid",
      value: f.status === "valid" ? f.value : this._def.catchValue({
        get error() {
          return new ml(o.common.issues);
        },
        input: o.data
      })
    })) : {
      status: "valid",
      value: u.status === "valid" ? u.value : this._def.catchValue({
        get error() {
          return new ml(o.common.issues);
        },
        input: o.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Ac.create = (s, i) => new Ac({
  innerType: s,
  typeName: xe.ZodCatch,
  catchValue: typeof i.catch == "function" ? i.catch : () => i.catch,
  ...ke(i)
});
class R0 extends De {
  _parse(i) {
    if (this._getType(i) !== se.nan) {
      const o = this._getOrReturnCtx(i);
      return le(o, {
        code: W.invalid_type,
        expected: se.nan,
        received: o.parsedType
      }), ye;
    }
    return { status: "valid", value: i.data };
  }
}
R0.create = (s) => new R0({
  typeName: xe.ZodNaN,
  ...ke(s)
});
class fg extends De {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i), o = c.data;
    return this._def.type._parse({
      data: o,
      path: c.path,
      parent: c
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class Gd extends De {
  _parse(i) {
    const { status: c, ctx: o } = this._processInputParams(i);
    if (o.common.async)
      return (async () => {
        const f = await this._def.in._parseAsync({
          data: o.data,
          path: o.path,
          parent: o
        });
        return f.status === "aborted" ? ye : f.status === "dirty" ? (c.dirty(), Er(f.value)) : this._def.out._parseAsync({
          data: f.value,
          path: o.path,
          parent: o
        });
      })();
    {
      const u = this._def.in._parseSync({
        data: o.data,
        path: o.path,
        parent: o
      });
      return u.status === "aborted" ? ye : u.status === "dirty" ? (c.dirty(), {
        status: "dirty",
        value: u.value
      }) : this._def.out._parseSync({
        data: u.value,
        path: o.path,
        parent: o
      });
    }
  }
  static create(i, c) {
    return new Gd({
      in: i,
      out: c,
      typeName: xe.ZodPipeline
    });
  }
}
class Mc extends De {
  _parse(i) {
    const c = this._def.innerType._parse(i), o = (u) => (zi(u) && (u.value = Object.freeze(u.value)), u);
    return Sc(c) ? c.then((u) => o(u)) : o(c);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Mc.create = (s, i) => new Mc({
  innerType: s,
  typeName: xe.ZodReadonly,
  ...ke(i)
});
var xe;
(function(s) {
  s.ZodString = "ZodString", s.ZodNumber = "ZodNumber", s.ZodNaN = "ZodNaN", s.ZodBigInt = "ZodBigInt", s.ZodBoolean = "ZodBoolean", s.ZodDate = "ZodDate", s.ZodSymbol = "ZodSymbol", s.ZodUndefined = "ZodUndefined", s.ZodNull = "ZodNull", s.ZodAny = "ZodAny", s.ZodUnknown = "ZodUnknown", s.ZodNever = "ZodNever", s.ZodVoid = "ZodVoid", s.ZodArray = "ZodArray", s.ZodObject = "ZodObject", s.ZodUnion = "ZodUnion", s.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", s.ZodIntersection = "ZodIntersection", s.ZodTuple = "ZodTuple", s.ZodRecord = "ZodRecord", s.ZodMap = "ZodMap", s.ZodSet = "ZodSet", s.ZodFunction = "ZodFunction", s.ZodLazy = "ZodLazy", s.ZodLiteral = "ZodLiteral", s.ZodEnum = "ZodEnum", s.ZodEffects = "ZodEffects", s.ZodNativeEnum = "ZodNativeEnum", s.ZodOptional = "ZodOptional", s.ZodNullable = "ZodNullable", s.ZodDefault = "ZodDefault", s.ZodCatch = "ZodCatch", s.ZodPromise = "ZodPromise", s.ZodBranded = "ZodBranded", s.ZodPipeline = "ZodPipeline", s.ZodReadonly = "ZodReadonly";
})(xe || (xe = {}));
const Re = pl.create, ja = wi.create, _n = Cd.create;
Il.create;
const It = Qa.create, Ct = ot.create;
_c.create;
const pg = Vd.create;
Tc.create;
zn.create;
const Py = Nc.create, ma = Cc.create, Ql = wn.create;
jc.create;
hl.create;
kn.create;
const ga = 1, Dr = [
  "keypad-dial",
  "lights-grid",
  "conduit-circuit",
  "symbol-slots",
  "sequence-levers"
], Hc = ["easy", "medium", "hard", "master"], Lr = [
  // Fantasy & Dark Occult (12)
  "parchment",
  "brass-alchemy",
  "arcane-stone",
  "obsidian-vault",
  "tavern-wood",
  "specimen",
  "wanted",
  "blueprint",
  "bestiary",
  "tablet",
  "pamphlet",
  "ledger",
  // Sci-Fi & Cyberpunk (12)
  "cyber-crt",
  "rusted-boiler",
  "phone",
  "netlog",
  "holoboard",
  "memo",
  "laptop",
  "cctv",
  "datashard",
  "contract",
  "pass",
  "medical",
  // Universal & Analog (7)
  "evidence",
  "espionage-microfiche",
  "receipt",
  "newspaper",
  "polaroid",
  "postcard",
  "telegram"
], Rd = {
  "parchment-cipher": "parchment",
  crt: "cyber-crt",
  "netrunner-terminal": "cyber-crt",
  "weathered-metal": "rusted-boiler",
  "archival-dossier": "evidence"
}, Wy = new Set(Lr);
function Yl(s) {
  if (typeof s != "string")
    return "brass-alchemy";
  const i = s.trim();
  return Wy.has(i) ? i : Object.prototype.hasOwnProperty.call(Rd, i) ? Rd[i] : "brass-alchemy";
}
const e1 = [
  ...Lr,
  ...Object.keys(Rd)
], $d = Ql(ky);
Ql(Dr);
const t1 = Ql(Hc), hg = Ql(e1).transform((s) => Yl(s)), a1 = /^(#[0-9a-fA-F]{3,8}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(\s*,\s*(0|1|0?\.\d+))?\s*\)|hsla?\(\s*\d{1,3}\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%(\s*,\s*(0|1|0?\.\d+))?\s*\))$/, wr = Re().trim().regex(a1, "Must be a valid hex, rgb(), or hsl() CSS color"), l1 = Ct({
  primary: wr.optional(),
  accent: wr.optional(),
  surface: wr.optional(),
  text: wr.optional(),
  border: wr.optional()
}).strict().default({}), n1 = Re().trim().max(512).refine((s) => {
  if (s === "")
    return !0;
  if (/[\s"'()\\<>]/.test(s))
    return !1;
  const i = s.toLowerCase();
  return i.startsWith("javascript:") || i.startsWith("data:") || i.startsWith("vbscript:") ? !1 : i.startsWith("https://") || i.startsWith("http://") || /^[a-zA-Z0-9_./-]+$/.test(s);
}, "Background URL must be an https:// URL or safe relative asset path"), qr = Ct({
  schemaVersion: ma(ga).default(ga),
  id: Re().trim().min(1).max(120),
  title: Re().trim().min(1).max(140),
  description: Re().trim().max(500).default(""),
  difficulty: t1.default("medium"),
  tags: It(Re().trim().min(1).max(40)).max(20).default([]),
  themeId: hg.default("brass-alchemy"),
  customCssVars: l1.default({}),
  backgroundImageUrl: n1.optional().default(""),
  flavorText: Re().max(2e3).default(""),
  gmNotes: Re().max(2e3).default(""),
  hints: It(Re().trim().min(1).max(400)).max(10).default([]),
  maxAttempts: ja().int().min(0).max(99).default(0),
  /** When false (default), Player View hides symbol text labels whenever a glyphId is present */
  showSymbolLabels: _n().default(!1),
  onSolveText: Re().max(1e3).default("The mechanism clicks open with a resonant chime."),
  onFailText: Re().max(1e3).default("The mechanism locks tight with a warning hiss.")
}), i1 = Ct({
  label: Re().trim().min(1).max(24),
  glyphId: $d.optional()
}), r1 = Ct({
  id: Re().trim().min(1).max(40),
  label: Re().trim().max(40).default(""),
  faces: It(i1).min(2).max(16),
  initialIndex: ja().int().min(0).default(0),
  targetIndex: ja().int().min(0)
}), s1 = Ct({
  dials: It(r1).min(2).max(8),
  displayStyle: Ql(["wheels", "rings", "tumblers"]).default("wheels")
}), c1 = qr.extend({
  archetype: ma("keypad-dial"),
  config: s1
}), o1 = Ct({
  mode: Ql(["classic", "sequence"]).default("classic"),
  rows: ja().int().min(2).max(6).default(3),
  cols: ja().int().min(2).max(6).default(3),
  /** Classic mode: row-major booleans of initial lit state (length = rows * cols) */
  initialCells: It(_n()).default([]),
  /** Classic mode: whether goal is all lit (true) or all dark (false) */
  targetLit: _n().default(!0),
  /** Sequence mode: ordered cell indices (0..rows*cols-1) to replay */
  targetSequence: It(ja().int().min(0)).default([]),
  /** Optional move limit (0 = unlimited) */
  maxMoves: ja().int().min(0).max(99).default(0)
}), u1 = qr.extend({
  archetype: ma("lights-grid"),
  config: o1
}), d1 = Ql([
  "empty",
  "straight",
  "elbow",
  "tee",
  "cross",
  "source",
  "sink"
]), f1 = Ct({
  kind: d1,
  /** Rotation in 90-degree clockwise steps: 0, 1, 2, 3 */
  rotation: ja().int().min(0).max(3).default(0),
  /** Solution rotation used for GM overlay & solvability verification */
  solutionRotation: ja().int().min(0).max(3).default(0),
  locked: _n().default(!1)
}), p1 = Ct({
  rows: ja().int().min(3).max(7).default(4),
  cols: ja().int().min(3).max(7).default(4),
  /** Row-major grid of ConduitTile (length = rows * cols) */
  tiles: It(f1)
}), h1 = qr.extend({
  archetype: ma("conduit-circuit"),
  config: p1
}), m1 = Ct({
  id: Re().trim().min(1).max(40),
  label: Re().trim().min(1).max(40),
  glyphId: $d.optional(),
  clueTag: Re().trim().max(80).default("")
}), g1 = Ct({
  id: Re().trim().min(1).max(40),
  label: Re().trim().min(1).max(60),
  clue: Re().trim().max(240).default(""),
  expectedRelicId: Re().trim().min(1).max(40)
}), v1 = Ct({
  relics: It(m1).min(2).max(10),
  slots: It(g1).min(2).max(8),
  allowDuplicateRelics: _n().default(!1)
}), b1 = qr.extend({
  archetype: ma("symbol-slots"),
  config: v1
}), y1 = Ct({
  id: Re().trim().min(1).max(40),
  label: Re().trim().min(1).max(40),
  glyphId: $d.optional(),
  style: Ql(["lever", "button", "rune-plate"]).default("lever")
}), x1 = Ct({
  levers: It(y1).min(3).max(8),
  /** Ordered lever IDs that must be pulled/pressed */
  targetSequence: It(Re().trim().min(1).max(40)).min(2).max(8),
  /** Mastermind-style feedback after each full sequence attempt */
  showPartialFeedback: _n().default(!0),
  allowRepeatLevers: _n().default(!1)
}), z1 = qr.extend({
  archetype: ma("sequence-levers"),
  config: x1
}), Si = pg("archetype", [
  c1,
  u1,
  h1,
  b1,
  z1
]), w1 = Ct({
  format: ma("puzzle-forge"),
  schemaVersion: ma(ga),
  kind: ma("preset"),
  exportedAt: Re().optional(),
  preset: Si
}), S1 = Ct({
  format: ma("puzzle-forge"),
  schemaVersion: ma(ga),
  kind: ma("pack"),
  packName: Re().trim().max(120).optional(),
  exportedAt: Re().optional(),
  presets: It(Si).min(1)
}), k1 = pg("kind", [
  w1,
  S1
]), _1 = Ct({
  title: Re().trim().min(1).max(140).optional(),
  description: Re().trim().max(500).optional(),
  themeId: hg.optional(),
  flavorText: Re().max(2e3).optional(),
  gmNotes: Re().max(2e3).optional(),
  hints: It(Re().trim().min(1).max(400)).max(10).optional(),
  onSolveText: Re().max(1e3).optional(),
  onFailText: Re().max(1e3).optional(),
  /** Optional per-slot riddle clues when flavor-wrapping symbol-slots */
  slotClues: Py(Re(), Re().trim().max(240)).optional()
});
function mg(s) {
  const i = s.trim(), c = i.match(/^```(?:json|JSON)?\s*\r?\n([\s\S]*?)\r?\n```\s*$/);
  return c && c[1] ? c[1].trim() : i;
}
function yc(s) {
  return s.issues.map((i) => `${i.path.length > 0 ? i.path.join(".") : "root"}: ${i.message}`);
}
function qc(s) {
  let i = s;
  if (typeof s == "string") {
    const o = mg(s);
    if (!o)
      return { ok: !1, presets: [], errors: ["Input JSON is empty."] };
    try {
      i = JSON.parse(o);
    } catch (u) {
      return {
        ok: !1,
        presets: [],
        errors: [`Invalid JSON syntax: ${u instanceof Error ? u.message : String(u)}`]
      };
    }
  }
  if (i && typeof i == "object" && !Array.isArray(i) && i.format === "puzzle-forge") {
    const o = k1.safeParse(i);
    if (!o.success)
      return { ok: !1, presets: [], errors: yc(o.error) };
    const u = o.data;
    return {
      ok: !0,
      presets: u.kind === "preset" ? [u.preset] : u.presets,
      errors: []
    };
  }
  if (Array.isArray(i)) {
    const o = It(Si).min(1).safeParse(i);
    return o.success ? { ok: !0, presets: o.data, errors: [] } : { ok: !1, presets: [], errors: yc(o.error) };
  }
  const c = Si.safeParse(i);
  return c.success ? { ok: !0, presets: [c.data], errors: [] } : { ok: !1, presets: [], errors: yc(c.error) };
}
function gg(s) {
  const i = {
    format: "puzzle-forge",
    schemaVersion: ga,
    kind: "preset",
    exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
    preset: s
  };
  return JSON.stringify(i, null, 2);
}
function T1(s, i = "Puzzle Forge Pack") {
  const c = {
    format: "puzzle-forge",
    schemaVersion: ga,
    kind: "pack",
    packName: i,
    exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
    presets: s
  };
  return JSON.stringify(c, null, 2);
}
function vg(s, i) {
  let c = i;
  if (typeof i == "string") {
    const m = mg(i);
    try {
      c = JSON.parse(m);
    } catch (g) {
      return {
        ok: !1,
        errors: [`Invalid JSON syntax: ${g instanceof Error ? g.message : String(g)}`]
      };
    }
  }
  const o = _1.safeParse(c);
  if (!o.success)
    return { ok: !1, errors: yc(o.error) };
  const u = o.data, f = {
    ...s,
    ...u.title !== void 0 ? { title: u.title } : {},
    ...u.description !== void 0 ? { description: u.description } : {},
    ...u.themeId !== void 0 ? { themeId: u.themeId } : {},
    ...u.flavorText !== void 0 ? { flavorText: u.flavorText } : {},
    ...u.gmNotes !== void 0 ? { gmNotes: u.gmNotes } : {},
    ...u.hints !== void 0 ? { hints: u.hints } : {},
    ...u.onSolveText !== void 0 ? { onSolveText: u.onSolveText } : {},
    ...u.onFailText !== void 0 ? { onFailText: u.onFailText } : {}
  };
  return f.archetype === "symbol-slots" && u.slotClues && (f.config = {
    ...f.config,
    slots: f.config.slots.map((m) => {
      var g;
      return {
        ...m,
        clue: ((g = u.slotClues) == null ? void 0 : g[m.id]) ?? m.clue
      };
    })
  }), { ok: !0, preset: f, errors: [] };
}
const bg = [2, 3, 0, 1], xc = [
  [-1, 0],
  // North
  [0, 1],
  // East
  [1, 0],
  // South
  [0, -1]
  // West
], N1 = {
  empty: [],
  straight: [0, 2],
  // N-S
  elbow: [0, 1],
  // N-E
  tee: [0, 1, 2],
  // N-E-S
  cross: [0, 1, 2, 3],
  // N-E-S-W
  source: [0, 1, 2, 3],
  // radiates in all 4 directions
  sink: [0]
  // single input port pointing North at rotation 0
};
function D0(s, i) {
  const c = (i % 4 + 4) % 4;
  return N1[s].map((o) => (o + c) % 4);
}
function L0(s) {
  const i = [];
  for (let c = 0; c < 4; c++)
    s & 1 << c && i.push(c);
  if (i.length === 0)
    return { kind: "empty", rotation: 0 };
  if (i.length === 1)
    return { kind: "sink", rotation: i[0] };
  if (i.length === 4)
    return { kind: "cross", rotation: 0 };
  if (i.length === 2) {
    const [c, o] = i;
    if ((c + 2) % 4 === o)
      return { kind: "straight", rotation: c % 2 };
    for (let u = 0; u < 4; u++)
      if (c === u && o === (u + 1) % 4 || o === u && c === (u + 1) % 4)
        return { kind: "elbow", rotation: u };
  }
  for (let c = 0; c < 4; c++) {
    const o = (c + 3) % 4;
    if (!(s & 1 << o))
      return { kind: "tee", rotation: c };
  }
  return { kind: "cross", rotation: 0 };
}
function Ur(s, i) {
  var x, y;
  const { rows: c, cols: o, tiles: u } = s, f = (M) => {
    var O;
    return i && i[M] !== void 0 ? i[M] : ((O = u[M]) == null ? void 0 : O.rotation) ?? 0;
  }, m = /* @__PURE__ */ new Set(), g = [];
  for (let M = 0; M < u.length; M++)
    ((x = u[M]) == null ? void 0 : x.kind) === "source" && (m.add(M), g.push(M));
  for (; g.length > 0; ) {
    const M = g.shift(), O = u[M];
    if (!O)
      continue;
    const F = Math.floor(M / o), q = M % o, B = D0(O.kind, f(M));
    for (const j of B) {
      const [R, $] = xc[j], H = F + R, Q = q + $;
      if (H < 0 || H >= c || Q < 0 || Q >= o)
        continue;
      const Z = H * o + Q;
      if (m.has(Z))
        continue;
      const D = u[Z];
      if (!D || D.kind === "empty")
        continue;
      D0(D.kind, f(Z)).includes(bg[j]) && (m.add(Z), g.push(Z));
    }
  }
  let v = 0, z = 0;
  for (let M = 0; M < u.length; M++)
    ((y = u[M]) == null ? void 0 : y.kind) === "sink" && (v++, m.has(M) && z++);
  return {
    poweredIndices: m,
    totalSinks: v,
    poweredSinks: z,
    allSinksPowered: v > 0 && z === v
  };
}
function Zd(s) {
  const i = [], c = [];
  switch (s.archetype) {
    case "keypad-dial": {
      const { dials: o } = s.config;
      let u = !0;
      o.forEach((f, m) => {
        f.initialIndex >= f.faces.length && i.push(`Dial #${m + 1} (${f.id}) initialIndex is out of bounds.`), f.targetIndex >= f.faces.length && i.push(`Dial #${m + 1} (${f.id}) targetIndex is out of bounds.`), f.initialIndex !== f.targetIndex && (u = !1);
      }), u && c.push("All dials already start on the target combination.");
      break;
    }
    case "lights-grid": {
      const { mode: o, rows: u, cols: f, initialCells: m, targetSequence: g, targetLit: v } = s.config, z = u * f;
      if (o === "classic")
        m.length !== z ? i.push(`Classic lights-grid requires ${z} initialCells, got ${m.length}.`) : m.every((x) => x === v) && c.push("Lights grid already starts in the solved state.");
      else {
        g.length < 2 && i.push("Sequence lights-grid requires at least 2 steps in targetSequence.");
        for (const x of g)
          (x < 0 || x >= z) && i.push(`Sequence step index ${x} is out of bounds for ${u}x${f} grid.`);
      }
      break;
    }
    case "conduit-circuit": {
      const { rows: o, cols: u, tiles: f } = s.config, m = o * u;
      if (f.length !== m) {
        i.push(`Conduit grid requires ${m} tiles, got ${f.length}.`);
        break;
      }
      const g = f.filter((z) => z.kind === "source").length, v = f.filter((z) => z.kind === "sink").length;
      if (g < 1 && i.push("Conduit circuit must have at least one source tile."), v < 1 && i.push("Conduit circuit must have at least one output (sink) tile."), i.length === 0) {
        const z = f.map((M) => M.locked ? M.rotation : M.solutionRotation), x = Ur(s.config, z);
        x.allSinksPowered || i.push(`Solution rotations do not power all outputs (${x.poweredSinks}/${x.totalSinks} powered).`), Ur(s.config).allSinksPowered && c.push("Conduit circuit already starts with all outputs powered.");
      }
      break;
    }
    case "symbol-slots": {
      const { relics: o, slots: u, allowDuplicateRelics: f } = s.config, m = new Set(o.map((v) => v.id)), g = /* @__PURE__ */ new Set();
      for (const v of u)
        m.has(v.expectedRelicId) || i.push(`Slot "${v.label}" expects relic "${v.expectedRelicId}" which is not in relics.`), !f && g.has(v.expectedRelicId) && i.push(`Relic "${v.expectedRelicId}" is required by multiple slots while allowDuplicateRelics is false.`), g.add(v.expectedRelicId);
      break;
    }
    case "sequence-levers": {
      const { levers: o, targetSequence: u, allowRepeatLevers: f } = s.config, m = new Set(o.map((v) => v.id)), g = /* @__PURE__ */ new Set();
      for (const v of u)
        m.has(v) || i.push(`Target sequence references unknown lever "${v}".`), !f && g.has(v) && i.push(`Lever "${v}" repeats in targetSequence while allowRepeatLevers is false.`), g.add(v);
      break;
    }
  }
  return {
    solvable: i.length === 0,
    errors: i,
    warnings: c
  };
}
const C1 = {
  "keypad-dial": ["brass-alchemy", "obsidian-vault", "parchment"],
  "lights-grid": ["arcane-stone", "cyber-crt", "obsidian-vault"],
  "conduit-circuit": ["rusted-boiler", "cyber-crt", "brass-alchemy"],
  "symbol-slots": ["parchment", "arcane-stone", "brass-alchemy"],
  "sequence-levers": ["rusted-boiler", "obsidian-vault", "brass-alchemy"]
};
function ki(s, i) {
  const c = String(i).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 24);
  return `pf-${s}-${c || "seed"}`;
}
function _i(s, i, c) {
  if (c) {
    const o = Yl(c);
    if (Lr.includes(o))
      return o;
  }
  return i.pick(C1[s]);
}
function yg(s, i, c) {
  const o = s.shuffle(ha), u = [], f = c === "hard" || c === "master" ? 1 : 2;
  for (const m of o) {
    const g = s.shuffle(fl(m));
    if (u.push(...g), u.length >= i && u.length >= f * 6)
      break;
  }
  return s.shuffle(u).slice(0, i);
}
function Oc(s) {
  if (!s)
    return "an unmarked seal";
  const i = s.visualClue.split(" ");
  return i.slice(0, Math.min(6, i.length)).join(" ");
}
function j1(s, i, c, o) {
  const u = i === "easy" ? 3 : i === "medium" ? 4 : i === "hard" ? 5 : 6, f = i === "easy" ? 4 : i === "medium" ? 5 : 6, m = c.shuffle(ha), g = Array.from({ length: u }, (F, q) => {
    const B = i === "hard" || i === "master" ? m[0] : m[q % Math.min(2, m.length)], R = c.shuffle(fl(B)).slice(0, f).map((Q) => ({ label: Q.label, glyphId: Q.id })), $ = c.int(0, f - 1), H = ($ + c.int(1, f - 1)) % f;
    return {
      id: `dial-${q + 1}`,
      label: `Ring ${q + 1}`,
      faces: R,
      initialIndex: H,
      targetIndex: $
    };
  }), v = g.map((F) => {
    const q = F.faces[F.targetIndex];
    return q != null && q.glyphId ? ut(q.glyphId) : void 0;
  }), z = g.map((F, q) => {
    var B, j;
    return `${q + 1}: ${((B = F.faces[F.targetIndex]) == null ? void 0 : B.label) ?? ""} (${((j = v[q]) == null ? void 0 : j.visualClue) ?? ""})`;
  }).join(" | "), x = v[0], y = Math.floor(g.length / 2), M = v[y], O = v[g.length - 1];
  return {
    schemaVersion: ga,
    id: ki("keypad-dial", s),
    title: "Vault of Whispered Sigils",
    description: "Align each rotating sigil dial to the hidden combination and engage the latch.",
    archetype: "keypad-dial",
    difficulty: i,
    tags: ["procedural", "combination", "confusable"],
    themeId: _i("keypad-dial", c, o == null ? void 0 : o.themeId),
    customCssVars: {},
    backgroundImageUrl: "",
    showSymbolLabels: !1,
    flavorText: "Heavy tumblers groan behind an etched faceplate. Nearly identical geometric wards shift on each ring—study every dot, notch, and crossbar.",
    gmNotes: `Target combination — ${z}.`,
    hints: [
      `Watch the smallest details: the opening ring favors ${Oc(x)}...`,
      `Ring ${y + 1} settles on ${(M == null ? void 0 : M.visualClue) ?? "a shadowed ward"}.`,
      `Examine the final tumbler closely: it seeks ${(O == null ? void 0 : O.visualClue) ?? "the closing mark"}.`
    ],
    maxAttempts: i === "easy" ? 0 : i === "medium" ? 5 : 4,
    onSolveText: "The tumblers lock in unison and the vault door swings smoothly ajar.",
    onFailText: "A recessed iron bolt snaps shut, sealing the tumblers.",
    config: {
      dials: g,
      displayStyle: c.pick(["wheels", "rings", "tumblers"])
    }
  };
}
function Dd(s, i, c, o) {
  const u = [...s], f = Math.floor(o / c), m = o % c, g = [
    [f, m],
    [f - 1, m],
    [f + 1, m],
    [f, m - 1],
    [f, m + 1]
  ];
  for (const [v, z] of g)
    if (v >= 0 && v < i && z >= 0 && z < c) {
      const x = v * c + z;
      u[x] = !u[x];
    }
  return u;
}
function E1(s, i, c, o) {
  const u = (o == null ? void 0 : o.lightsMode) ?? (c.bool(0.65) ? "classic" : "sequence"), f = i === "easy" || i === "medium" ? 3 : i === "hard" ? 4 : 5, m = Math.max(2, Math.min(6, (o == null ? void 0 : o.gridSize) ?? f)), g = m * m;
  if (u === "sequence") {
    const q = i === "easy" ? 4 : i === "medium" ? 5 : i === "hard" ? 6 : 8, B = [];
    for (let H = 0; H < q; H++) {
      let Q = c.int(0, g - 1);
      H > 0 && Q === B[H - 1] && g > 1 && (Q = (Q + 1) % g), B.push(Q);
    }
    const j = B.map((H) => `R${Math.floor(H / m) + 1}C${H % m + 1}`).join(" → "), R = Math.floor(B[0] / m) + 1, $ = B[B.length - 1] % m + 1;
    return {
      schemaVersion: ga,
      id: ki("lights-grid", s),
      title: "Resonance Matrix",
      description: "Observe the harmonic pulse sequence across the grid and repeat it accurately.",
      archetype: "lights-grid",
      difficulty: i,
      tags: ["procedural", "memory", "sequence"],
      themeId: _i("lights-grid", c, o == null ? void 0 : o.themeId),
      customCssVars: {},
      backgroundImageUrl: "",
      showSymbolLabels: !1,
      flavorText: "A grid of runic pressure plates hums with latent energy. Watch the sequence of flashes and echo the cadence.",
      gmNotes: `Pattern replay sequence (${q} steps): ${j}.`,
      hints: [
        `Split the cadence mentally into pairs—there are ${q} pulses in total.`,
        `The opening pulse awakens somewhere along row ${R}.`,
        `The cadence ends on column ${$}; replay once more and track only the final two beats.`
      ],
      maxAttempts: i === "easy" ? 0 : 4,
      onSolveText: "Every rune tile flares in harmonic unison as the ward dissolves.",
      onFailText: "Static arcs across the plates and the chamber ward resets.",
      config: {
        mode: "sequence",
        rows: m,
        cols: m,
        initialCells: Array(g).fill(!1),
        targetLit: !0,
        targetSequence: B,
        maxMoves: 0
      }
    };
  }
  const v = i === "easy" ? 3 : i === "medium" ? 4 : i === "hard" ? 6 : 8;
  let z = Array(g).fill(!0);
  const x = c.shuffle(Array.from({ length: g }, (q, B) => B)).slice(0, Math.min(v, g));
  for (const q of x)
    z = Dd(z, m, m, q);
  z.every((q) => q) && (z = Dd(z, m, m, 0), x.push(0));
  const y = x.map((q) => `R${Math.floor(q / m) + 1}C${q % m + 1}`).join(", "), M = x[0], O = Math.floor(M / m) + 1, F = x.filter((q) => {
    const B = Math.floor(q / m), j = q % m;
    return (B === 0 || B === m - 1) && (j === 0 || j === m - 1);
  }).length;
  return {
    schemaVersion: ga,
    id: ki("lights-grid", s),
    title: "Sanctum Pressure Grid",
    description: "Illuminate every plate on the grid. Each press toggles itself and orthogonal neighbors.",
    archetype: "lights-grid",
    difficulty: i,
    tags: ["procedural", "lights-out", "grid"],
    themeId: _i("lights-grid", c, o == null ? void 0 : o.themeId),
    customCssVars: {},
    backgroundImageUrl: "",
    showSymbolLabels: !1,
    flavorText: "Inlaid stone tiles glow faintly underfoot. Depressing a tile shifts its luminance along with the four tiles bordering it.",
    gmNotes: `One guaranteed solution toggles (${x.length} presses): ${y}.`,
    hints: [
      "Order never matters here—pressing the same stone twice undoes its effect.",
      `At most ${x.length} distinct presses are needed; ${F} of them lie in the corners.`,
      `Clear the board row by row from top to bottom—one key plate sits on row ${O}.`
    ],
    maxAttempts: 0,
    onSolveText: "All plates ignite with steady radiance and the sealed archway parts.",
    onFailText: "The grid dims and refuses further input.",
    config: {
      mode: "classic",
      rows: m,
      cols: m,
      initialCells: z,
      targetLit: !0,
      targetSequence: [],
      maxMoves: 0
    }
  };
}
function A1(s, i, c, o) {
  const u = i === "easy" ? 3 : i === "medium" ? 4 : i === "hard" ? 5 : 6, f = Math.max(3, Math.min(7, (o == null ? void 0 : o.gridSize) ?? u)), m = f, g = f, v = m * g, z = Math.floor(m / 2), x = 0, y = z * g + x, M = Array(v).fill(0), O = Array(v).fill(!1), F = (K) => {
    O[K] = !0;
    const V = Math.floor(K / g), P = K % g, J = c.shuffle([0, 1, 2, 3]);
    for (const ue of J) {
      const [de, ne] = xc[ue], X = V + de, ce = P + ne;
      if (X < 0 || X >= m || ce < 0 || ce >= g)
        continue;
      const fe = X * g + ce;
      O[fe] || (M[K] = M[K] | 1 << ue, M[fe] = M[fe] | 1 << bg[ue], F(fe));
    }
  };
  F(y);
  const q = [];
  for (let K = 0; K < v; K++) {
    if (K === y)
      continue;
    const V = M[K];
    (V & 1) + (V >> 1 & 1) + (V >> 2 & 1) + (V >> 3 & 1) === 1 && q.push(K);
  }
  const B = Math.min(q.length, i === "easy" ? 1 : i === "medium" ? 2 : 3), j = new Set(c.shuffle(q).slice(0, Math.max(1, B))), R = /* @__PURE__ */ new Map(), $ = [y], H = /* @__PURE__ */ new Set([y]);
  for (; $.length > 0; ) {
    const K = $.shift(), V = Math.floor(K / g), P = K % g;
    for (let J = 0; J < 4; J++) {
      if (!(M[K] & 1 << J))
        continue;
      const [ue, de] = xc[J], ne = (V + ue) * g + (P + de);
      H.has(ne) || (H.add(ne), R.set(ne, K), $.push(ne));
    }
  }
  const Q = /* @__PURE__ */ new Set([y]);
  for (const K of j) {
    let V = K;
    for (; V !== void 0; )
      Q.add(V), V = R.get(V);
  }
  const Z = Array(v).fill(0);
  for (const K of Q) {
    const V = Math.floor(K / g), P = K % g;
    for (let J = 0; J < 4; J++) {
      if (!(M[K] & 1 << J))
        continue;
      const [ue, de] = xc[J], ne = (V + ue) * g + (P + de);
      Q.has(ne) && (Z[K] = Z[K] | 1 << J);
    }
  }
  const D = Array.from({ length: v }, (K, V) => {
    if (V === y)
      return { kind: "source", rotation: 0, solutionRotation: 0, locked: !0 };
    if (j.has(V)) {
      const { rotation: de } = L0(Z[V]);
      return { kind: "sink", rotation: de, solutionRotation: de, locked: !0 };
    }
    if (!Q.has(V)) {
      if (i !== "easy" && c.bool(0.45)) {
        const de = c.pick(["straight", "elbow", "tee"]), ne = c.int(0, 3);
        return { kind: de, rotation: ne, solutionRotation: ne, locked: !1 };
      }
      return { kind: "empty", rotation: 0, solutionRotation: 0, locked: !0 };
    }
    const { kind: P, rotation: J } = L0(Z[V]), ue = P === "cross" ? 0 : P === "straight" ? (J + c.int(0, 1)) % 2 : (J + c.int(1, 3)) % 4;
    return {
      kind: P,
      rotation: ue,
      solutionRotation: J,
      locked: !1
    };
  }), G = { rows: m, cols: g, tiles: D };
  if (Ur(G).allSinksPowered) {
    const K = D.findIndex((V) => !V.locked && (V.kind === "elbow" || V.kind === "tee" || V.kind === "straight"));
    K >= 0 && (D[K].rotation = (D[K].solutionRotation + 1) % 4);
  }
  return {
    schemaVersion: ga,
    id: ki("conduit-circuit", s),
    title: "Arcane Ley-Conduit",
    description: "Rotate the conduit segments to channel energy from the source to every output terminal.",
    archetype: "conduit-circuit",
    difficulty: i,
    tags: ["procedural", "pipes", "circuit"],
    themeId: _i("conduit-circuit", c, o == null ? void 0 : o.themeId),
    customCssVars: {},
    backgroundImageUrl: "",
    showSymbolLabels: !1,
    flavorText: "Fractured brass channels hiss with trapped pressure. Rotate the junctions to restore flow to every receiver.",
    gmNotes: `Source at R${z + 1}C${x + 1}; ${j.size} output terminal(s). Toggle GM View to inspect solution orientations.`,
    hints: [
      "A locked receiver can only accept flow from one side—trace backward from its single mouth.",
      "Edge conduits can never vent into the outer wall; orient border elbows inward first.",
      "Not every loose pipe belongs to the live circuit—ignore isolated dead-end decoys."
    ],
    maxAttempts: 0,
    onSolveText: "Power surges through every conduit and the bulkhead releases with a hiss of steam.",
    onFailText: "The circuit shorts out in a shower of sparks.",
    config: G
  };
}
function M1(s, i, c, o) {
  var q;
  const u = i === "easy" ? 3 : i === "medium" ? 4 : i === "hard" ? 5 : 6, f = i === "easy" ? 1 : i === "medium" ? 2 : 3, g = yg(c, u + f, i).map((B, j) => ({
    id: `relic-${j + 1}`,
    label: B.label,
    glyphId: B.id,
    clueTag: B.family
  })), v = c.shuffle(g).slice(0, u), z = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth"], x = v.map((B, j) => {
    const R = ut(B.glyphId);
    return {
      id: `slot-${j + 1}`,
      label: `${z[j] ?? `Slot ${j + 1}`} Pedestal`,
      clue: R ? `Carved for ${R.visualClue}.` : "A weathered inscription.",
      expectedRelicId: B.id
    };
  }), y = x.map((B, j) => {
    const R = g.find((H) => H.id === B.expectedRelicId), $ = R != null && R.glyphId ? ut(R.glyphId) : void 0;
    return `${j + 1}: ${(R == null ? void 0 : R.label) ?? ""} (${($ == null ? void 0 : $.visualClue) ?? ""})`;
  }).join(" | "), M = (q = v[0]) != null && q.glyphId ? ut(v[0].glyphId) : void 0, O = v[v.length - 1], F = O != null && O.glyphId ? ut(O.glyphId) : void 0;
  return {
    schemaVersion: ga,
    id: ki("symbol-slots", s),
    title: "Pedestals of the Silent Archive",
    description: "Place the matching abstract sigil relics onto each inscribed pedestal.",
    archetype: "symbol-slots",
    difficulty: i,
    tags: ["procedural", "riddle", "confusable"],
    themeId: _i("symbol-slots", c, o == null ? void 0 : o.themeId),
    customCssVars: {},
    backgroundImageUrl: "",
    showSymbolLabels: !1,
    flavorText: "Weathered alcoves line the altar wall. The stone tablets in the tray look maddeningly alike—read each inscription twice before committing.",
    gmNotes: `Correct placement — ${y}.`,
    hints: [
      `${f} tablet(s) in the tray are decoys—eliminate the ones that violate orientation or dot counts.`,
      `For the opening pedestal, pay close attention to ${Oc(M)}...`,
      `The final alcove rejects mirrored twins—verify ${Oc(F)}...`
    ],
    maxAttempts: i === "easy" ? 0 : 3,
    onSolveText: "The relics sink flush into the stone and a hidden compartment slides open.",
    onFailText: "The pedestals reject the arrangement with a hollow thud.",
    config: {
      relics: c.shuffle(g),
      slots: x,
      allowDuplicateRelics: !1
    }
  };
}
function O1(s, i, c, o) {
  var M;
  const u = i === "easy" ? 4 : i === "medium" ? 5 : i === "hard" ? 6 : 7, f = i === "easy" ? 3 : i === "medium" || i === "hard" ? 4 : 5, m = yg(c, u, i), g = c.pick(["lever", "button", "rune-plate"]), v = m.map((O, F) => ({
    id: `lever-${F + 1}`,
    label: O.label,
    glyphId: O.id,
    style: g
  })), z = c.shuffle(v).slice(0, f).map((O) => O.id), x = z.map((O) => {
    const F = v.find((q) => q.id === O);
    return F != null && F.glyphId ? ut(F.glyphId) : void 0;
  }), y = z.map((O, F) => {
    var q, B;
    return `${((q = v.find((j) => j.id === O)) == null ? void 0 : q.label) ?? O} (${((B = x[F]) == null ? void 0 : B.visualClue) ?? ""})`;
  }).join(" → ");
  return {
    schemaVersion: ga,
    id: ki("sequence-levers", s),
    title: "The Counterweight Switchboard",
    description: "Pull the sigil switches in the hidden sequence. Indicator lamps report partial matches.",
    archetype: "sequence-levers",
    difficulty: i,
    tags: ["procedural", "deduction", "confusable"],
    themeId: _i("sequence-levers", c, o == null ? void 0 : o.themeId),
    customCssVars: {},
    backgroundImageUrl: "",
    showSymbolLabels: !1,
    flavorText: "A row of iron throw-levers sits beneath a bank of glass indicator lamps. Only subtle etchings distinguish one handle from the next.",
    gmNotes: `Target lever order (${f} pulls): ${y}.`,
    hints: [
      "Green lamps mark a lever in its true slot; amber lamps mark a needed lever pulled out of order.",
      `The opening pull belongs to ${Oc(x[0])}...`,
      `The closing counterweight answers to ${((M = x[x.length - 1]) == null ? void 0 : M.visualClue) ?? "the final mark"}.`
    ],
    maxAttempts: i === "easy" ? 0 : i === "medium" ? 6 : 5,
    onSolveText: "Heavy chains rumble inside the walls as the counterweight lock disengages.",
    onFailText: "The levers spring violently upright and jam in place.",
    config: {
      levers: v,
      targetSequence: z,
      showPartialFeedback: !0,
      allowRepeatLevers: !1
    }
  };
}
function Ld(s, i, c = "medium", o) {
  const u = Ty(`${s}:${i}:${c}`);
  switch (s) {
    case "keypad-dial":
      return j1(i, c, u, o);
    case "lights-grid":
      return E1(i, c, u, o);
    case "conduit-circuit":
      return A1(i, c, u, o);
    case "symbol-slots":
      return M1(i, c, u, o);
    case "sequence-levers":
      return O1(i, c, u, o);
  }
}
function Nt(s) {
  let i;
  switch (s.archetype) {
    case "keypad-dial":
      i = {
        archetype: "keypad-dial",
        dialIndices: s.config.dials.map((c) => c.initialIndex % c.faces.length)
      };
      break;
    case "lights-grid":
      i = {
        archetype: "lights-grid",
        cells: s.config.mode === "classic" ? [...s.config.initialCells] : Array(s.config.rows * s.config.cols).fill(!1),
        enteredSequence: [],
        movesMade: 0
      };
      break;
    case "conduit-circuit":
      i = {
        archetype: "conduit-circuit",
        rotations: s.config.tiles.map((c) => (c.rotation % 4 + 4) % 4)
      };
      break;
    case "symbol-slots": {
      const c = {};
      for (const o of s.config.slots)
        c[o.id] = null;
      i = {
        archetype: "symbol-slots",
        placements: c
      };
      break;
    }
    case "sequence-levers":
      i = {
        archetype: "sequence-levers",
        currentSequence: [],
        history: []
      };
      break;
  }
  return {
    presetId: s.id,
    status: "active",
    attemptsUsed: 0,
    revealedHints: 0,
    locked: !1,
    lastFeedback: null,
    state: i
  };
}
function R1(s, i) {
  let c = 0;
  const o = [], u = [];
  for (let m = 0; m < i.length; m++)
    s[m] === i[m] ? c++ : (s[m] !== void 0 && o.push(s[m]), i[m] !== void 0 && u.push(i[m]));
  let f = 0;
  for (const m of o) {
    const g = u.indexOf(m);
    g !== -1 && (f++, u.splice(g, 1));
  }
  return { exactMatches: c, misplacedMatches: f };
}
function gc(s, i, c) {
  const o = i.attemptsUsed + 1;
  return s.maxAttempts > 0 && o >= s.maxAttempts ? {
    session: {
      ...i,
      attemptsUsed: o,
      status: "failed",
      lastFeedback: s.onFailText || c
    },
    transition: "failed"
  } : {
    session: {
      ...i,
      attemptsUsed: o,
      lastFeedback: c
    }
  };
}
function xg(s, i, c) {
  switch (c.type) {
    case "RESET":
      return { session: Nt(s) };
    case "SET_LOCKED":
      return { session: { ...i, locked: c.locked } };
    case "REVEAL_HINT": {
      const o = Math.min(s.hints.length, i.revealedHints + 1);
      return { session: { ...i, revealedHints: o } };
    }
    case "FORCE_SOLVE": {
      const o = D1(s), u = i.status === "solved";
      return {
        session: {
          ...i,
          status: "solved",
          locked: !1,
          lastFeedback: s.onSolveText,
          state: o
        },
        transition: u ? void 0 : "solved"
      };
    }
  }
  if (i.status !== "active" || i.locked)
    return { session: i };
  switch (s.archetype) {
    case "keypad-dial": {
      if (i.state.archetype !== "keypad-dial")
        return { session: i };
      if (c.type === "DIAL_STEP") {
        const o = s.config.dials[c.dialIndex];
        if (!o)
          return { session: i };
        const u = [...i.state.dialIndices], f = u[c.dialIndex] ?? 0, m = o.faces.length;
        return u[c.dialIndex] = (f + c.delta + m) % m, {
          session: {
            ...i,
            lastFeedback: null,
            state: { archetype: "keypad-dial", dialIndices: u }
          }
        };
      }
      if (c.type === "DIAL_SET") {
        const o = s.config.dials[c.dialIndex];
        if (!o || c.faceIndex < 0 || c.faceIndex >= o.faces.length)
          return { session: i };
        const u = [...i.state.dialIndices];
        return u[c.dialIndex] = c.faceIndex, {
          session: {
            ...i,
            lastFeedback: null,
            state: { archetype: "keypad-dial", dialIndices: u }
          }
        };
      }
      return c.type === "SUBMIT" ? s.config.dials.every((u, f) => i.state.archetype === "keypad-dial" && i.state.dialIndices[f] === u.targetIndex) ? {
        session: { ...i, status: "solved", lastFeedback: s.onSolveText },
        transition: "solved"
      } : gc(s, i, "The tumblers resist—combination incorrect.") : { session: i };
    }
    case "lights-grid": {
      if (i.state.archetype !== "lights-grid" || c.type !== "LIGHTS_CLICK")
        return { session: i };
      const { mode: o, rows: u, cols: f, targetLit: m, targetSequence: g, maxMoves: v } = s.config, z = u * f;
      if (c.cellIndex < 0 || c.cellIndex >= z)
        return { session: i };
      if (o === "classic") {
        const x = Dd(i.state.cells, u, f, c.cellIndex), y = i.state.movesMade + 1;
        return x.every((O) => O === m) ? {
          session: {
            ...i,
            status: "solved",
            lastFeedback: s.onSolveText,
            state: { ...i.state, cells: x, movesMade: y }
          },
          transition: "solved"
        } : v > 0 && y >= v ? {
          session: {
            ...i,
            status: "failed",
            lastFeedback: s.onFailText,
            state: { ...i.state, cells: x, movesMade: y }
          },
          transition: "failed"
        } : {
          session: {
            ...i,
            lastFeedback: null,
            state: { ...i.state, cells: x, movesMade: y }
          }
        };
      } else {
        const x = i.state.enteredSequence.length, y = g[x];
        if (c.cellIndex === y) {
          const M = [...i.state.enteredSequence, c.cellIndex], O = Array(z).fill(!1);
          return O[c.cellIndex] = !0, M.length >= g.length ? {
            session: {
              ...i,
              status: "solved",
              lastFeedback: s.onSolveText,
              state: {
                archetype: "lights-grid",
                cells: Array(z).fill(!0),
                enteredSequence: M,
                movesMade: i.state.movesMade + 1
              }
            },
            transition: "solved"
          } : {
            session: {
              ...i,
              lastFeedback: `Pulse ${M.length}/${g.length} matched.`,
              state: {
                archetype: "lights-grid",
                cells: O,
                enteredSequence: M,
                movesMade: i.state.movesMade + 1
              }
            }
          };
        } else {
          const M = {
            ...i,
            state: {
              archetype: "lights-grid",
              cells: Array(z).fill(!1),
              enteredSequence: [],
              movesMade: i.state.movesMade + 1
            }
          };
          return gc(s, M, "Wrong tile! Sequence reset—replay the pattern to try again.");
        }
      }
    }
    case "conduit-circuit": {
      if (i.state.archetype !== "conduit-circuit" || c.type !== "CONDUIT_ROTATE")
        return { session: i };
      const o = s.config.tiles[c.tileIndex];
      if (!o || o.locked || o.kind === "empty" || o.kind === "source" || o.kind === "sink")
        return { session: i };
      const u = [...i.state.rotations];
      return u[c.tileIndex] = ((u[c.tileIndex] ?? 0) + 1) % 4, Ur(s.config, u).allSinksPowered ? {
        session: {
          ...i,
          status: "solved",
          lastFeedback: s.onSolveText,
          state: { archetype: "conduit-circuit", rotations: u }
        },
        transition: "solved"
      } : {
        session: {
          ...i,
          lastFeedback: null,
          state: { archetype: "conduit-circuit", rotations: u }
        }
      };
    }
    case "symbol-slots": {
      if (i.state.archetype !== "symbol-slots")
        return { session: i };
      if (c.type === "SLOT_CLEAR_ALL") {
        const o = {};
        for (const u of s.config.slots)
          o[u.id] = null;
        return {
          session: {
            ...i,
            lastFeedback: null,
            state: { archetype: "symbol-slots", placements: o }
          }
        };
      }
      if (c.type === "SLOT_PLACE") {
        if (!s.config.slots.some((f) => f.id === c.slotId))
          return { session: i };
        const u = { ...i.state.placements };
        if (c.relicId && !s.config.allowDuplicateRelics)
          for (const f of Object.keys(u))
            u[f] === c.relicId && (u[f] = null);
        return u[c.slotId] = c.relicId, {
          session: {
            ...i,
            lastFeedback: null,
            state: { archetype: "symbol-slots", placements: u }
          }
        };
      }
      return c.type === "SUBMIT" ? s.config.slots.every((f) => i.state.archetype === "symbol-slots" && !!i.state.placements[f.id]) ? s.config.slots.every((f) => i.state.archetype === "symbol-slots" && i.state.placements[f.id] === f.expectedRelicId) ? {
        session: { ...i, status: "solved", lastFeedback: s.onSolveText },
        transition: "solved"
      } : gc(s, i, "The arrangement does not satisfy the inscriptions.") : {
        session: {
          ...i,
          lastFeedback: "Fill every pedestal before testing the seal."
        }
      } : { session: i };
    }
    case "sequence-levers": {
      if (i.state.archetype !== "sequence-levers")
        return { session: i };
      if (c.type === "LEVER_CLEAR")
        return {
          session: {
            ...i,
            lastFeedback: null,
            state: { ...i.state, currentSequence: [] }
          }
        };
      if (c.type === "LEVER_PULL") {
        const { levers: o, targetSequence: u, allowRepeatLevers: f, showPartialFeedback: m } = s.config;
        if (!o.some((F) => F.id === c.leverId))
          return { session: i };
        if (!f && i.state.currentSequence.includes(c.leverId))
          return { session: i };
        const g = [...i.state.currentSequence, c.leverId];
        if (g.length < u.length)
          return {
            session: {
              ...i,
              lastFeedback: null,
              state: { ...i.state, currentSequence: g }
            }
          };
        const { exactMatches: v, misplacedMatches: z } = R1(g, u), y = [{
          sequence: g,
          exactMatches: v,
          misplacedMatches: z
        }, ...i.state.history].slice(0, 8);
        if (v === u.length)
          return {
            session: {
              ...i,
              status: "solved",
              lastFeedback: s.onSolveText,
              state: {
                archetype: "sequence-levers",
                currentSequence: g,
                history: y
              }
            },
            transition: "solved"
          };
        const M = m ? `${v} exact position, ${z} right lever in wrong order.` : "Sequence incorrect—levers reset.", O = {
          ...i,
          state: {
            archetype: "sequence-levers",
            currentSequence: [],
            history: y
          }
        };
        return gc(s, O, M);
      }
      return { session: i };
    }
  }
}
function D1(s) {
  switch (s.archetype) {
    case "keypad-dial":
      return {
        archetype: "keypad-dial",
        dialIndices: s.config.dials.map((i) => i.targetIndex)
      };
    case "lights-grid":
      return {
        archetype: "lights-grid",
        cells: Array(s.config.rows * s.config.cols).fill(s.config.mode === "classic" ? s.config.targetLit : !0),
        enteredSequence: [...s.config.targetSequence],
        movesMade: 0
      };
    case "conduit-circuit":
      return {
        archetype: "conduit-circuit",
        rotations: s.config.tiles.map((i) => i.locked ? i.rotation : i.solutionRotation)
      };
    case "symbol-slots": {
      const i = {};
      for (const c of s.config.slots)
        i[c.id] = c.expectedRelicId;
      return { archetype: "symbol-slots", placements: i };
    }
    case "sequence-levers":
      return {
        archetype: "sequence-levers",
        currentSequence: [...s.config.targetSequence],
        history: []
      };
  }
}
const U0 = {
  "keypad-dial": `{
  "archetype": "keypad-dial",
  "config": {
    "displayStyle": "wheels" | "rings" | "tumblers",
    "dials": [
      {
        "id": "dial-1",
        "label": "Ring 1",
        "faces": [
          { "label": "Fork I", "glyphId": "fork-a" },
          { "label": "Fork II", "glyphId": "fork-b" }
        ],
        "initialIndex": 0,
        "targetIndex": 1
      }
    ]
  }
}`,
  "lights-grid": `{
  "archetype": "lights-grid",
  "config": {
    "mode": "classic" | "sequence",
    "rows": 3,
    "cols": 3,
    "initialCells": [true, false, true, false, true, false, true, false, true],
    "targetLit": true,
    "targetSequence": [],
    "maxMoves": 0
  }
}`,
  "conduit-circuit": `{
  "archetype": "conduit-circuit",
  "config": {
    "rows": 3,
    "cols": 3,
    "tiles": [
      // row-major length = rows * cols; kinds: "empty"|"straight"|"elbow"|"tee"|"cross"|"source"|"sink"
      // rotation & solutionRotation: 0|1|2|3 (90deg clockwise steps); source & sink must be locked: true
      { "kind": "source", "rotation": 0, "solutionRotation": 0, "locked": true }
    ]
  }
}`,
  "symbol-slots": `{
  "archetype": "symbol-slots",
  "config": {
    "allowDuplicateRelics": false,
    "relics": [
      { "id": "relic-1", "label": "Arc I", "glyphId": "crescent-a", "clueTag": "crescent" }
    ],
    "slots": [
      { "id": "slot-1", "label": "First Pedestal", "clue": "A cryptic visual riddle describing the glyph without naming it.", "expectedRelicId": "relic-1" }
    ]
  }
}`,
  "sequence-levers": `{
  "archetype": "sequence-levers",
  "config": {
    "showPartialFeedback": true,
    "allowRepeatLevers": false,
    "levers": [
      { "id": "lever-1", "label": "Spire I", "glyphId": "spire-a", "style": "lever" }
    ],
    "targetSequence": ["lever-1", "lever-2", "lever-3"]
  }
}`
};
function L1() {
  return Bd.map((s) => `- ${s.id} (${s.family}): ${s.visualClue}`).join(`
`);
}
function U1(s) {
  switch (s.archetype) {
    case "keypad-dial":
      return `Dials target combination: ${s.config.dials.map((i, c) => {
        const o = i.faces[i.targetIndex], u = o != null && o.glyphId ? ut(o.glyphId) : void 0;
        return `Dial ${c + 1} = ${u ? u.visualClue : (o == null ? void 0 : o.label) ?? ""}`;
      }).join("; ")}`;
    case "lights-grid":
      return s.config.mode === "classic" ? `${s.config.rows}x${s.config.cols} Classic Lights Out grid (goal: all ${s.config.targetLit ? "lit" : "dark"}).` : `${s.config.rows}x${s.config.cols} Pattern Replay grid (${s.config.targetSequence.length} pulses).`;
    case "conduit-circuit":
      return `${s.config.rows}x${s.config.cols} rotatable conduit circuit.`;
    case "symbol-slots":
      return `Symbol slots requiring: ${s.config.slots.map((i) => {
        const c = s.config.relics.find((u) => u.id === i.expectedRelicId), o = c != null && c.glyphId ? ut(c.glyphId) : void 0;
        return `${i.id} ("${i.label}") -> ${o ? o.visualClue : (c == null ? void 0 : c.label) ?? i.expectedRelicId}`;
      }).join("; ")}`;
    case "sequence-levers":
      return `Sequence levers target order: ${s.config.targetSequence.map((i) => {
        const c = s.config.levers.find((u) => u.id === i), o = c != null && c.glyphId ? ut(c.glyphId) : void 0;
        return o ? o.visualClue : (c == null ? void 0 : c.label) ?? i;
      }).join(" -> ")}`;
  }
}
const H0 = [
  "CRITICAL DESIGN RULES:",
  "- Output ONLY a single strictly valid JSON object (no prose, no markdown fences, no HTML, no JS).",
  "- Player View hides symbol text names by default (showSymbolLabels: false) for We Were Here-style co-op tension. Pick glyphs from the SAME 1-2 look-alike families so symbols look confusable.",
  "- Hints MUST be progressive, atmospheric, and genuinely challenging—NEVER state the literal answer or glyph ID directly!",
  "  * Hint 1: Subtle structural or visual trait clue.",
  "  * Hint 2: Narrows a specific visual detail (orientation, dot placement, crossbar, notch).",
  "  * Hint 3: Clear poetic visual description that still requires inspecting the glyphs closely."
].join(`
`);
function Id(s) {
  if (s.mode === "flavor-wrap" && s.currentPreset) {
    const u = s.currentPreset, f = u.archetype === "symbol-slots" ? `  "slotClues": { ${u.config.slots.map((m) => `"${m.id}": "Cryptic poetic riddle pointing to its glyph's visual traits"`).join(", ")} },` : "";
    return [
      "You are Puzzle Forge Storyteller, an expert TTRPG puzzle designer.",
      "The GM will give you a short creative order. Rewrite ONLY the narrative metadata of the existing guaranteed-solvable puzzle below to match their order.",
      "",
      `Current Archetype: ${u.archetype} (${u.difficulty})`,
      `Locked Mechanical Solution (write clues/hints consistent with this without altering mechanics): ${U1(u)}`,
      `Valid themeId values: ${Lr.join(", ")}`,
      "",
      H0,
      "",
      "Return ONLY JSON matching this NarrativePatch shape:",
      `{
  "title": "Evocative Puzzle Title",
  "description": "1-sentence GM summary",
  "themeId": "${u.themeId}",
  "flavorText": "Atmospheric player-facing read-aloud description.",
  "gmNotes": "Concise GM notes summarizing the solution.",
  "hints": ["Subtle hint", "Visual-trait hint", "Stronger cryptic visual clue"],
${f}
  "onSolveText": "Dramatic success message.",
  "onFailText": "Dramatic failure message."
}`
    ].join(`
`);
  }
  const i = s.archetype ?? "auto", c = s.difficulty ?? "medium", o = i === "auto" ? Dr.map((u) => `### If archetype = "${u}":
${U0[u]}`).join(`

`) : U0[i];
  return [
    "You are Puzzle Forge Architect, an expert TTRPG interactive puzzle designer.",
    "The GM will give you a short creative order. Design a complete, 100% solvable PuzzlePreset v1 JSON puzzle fulfilling their order.",
    i === "auto" ? `Choose the single best archetype from (${Dr.join(", ")}) that fits the GM's order.` : `Use archetype: "${i}".`,
    `Default difficulty (unless the GM specifies otherwise): "${c}".`,
    "",
    `Valid themeId values: ${Lr.join(", ")}`,
    "",
    "Built-in We Were Here-style confusable abstract glyphId catalog (use ONLY these IDs):",
    L1(),
    "",
    "Required top-level PuzzlePreset fields:",
    `{
  "schemaVersion": 1,
  "id": "unique-kebab-id",
  "title": "Evocative Title",
  "description": "Short 1-sentence GM summary",
  "difficulty": "${c}",
  "tags": ["dungeon", "confusable"],
  "themeId": "brass-alchemy",
  "customCssVars": {},
  "backgroundImageUrl": "",
  "showSymbolLabels": false,
  "flavorText": "Atmospheric player-facing read-aloud text.",
  "gmNotes": "Hidden GM solution notes.",
  "hints": ["Subtle hint 1", "Narrowing hint 2", "Cryptic visual hint 3"],
  "maxAttempts": 0,
  "onSolveText": "Dramatic solve text.",
  "onFailText": "Dramatic fail text.",
  "archetype": "...",
  "config": { ... }
}`,
    "",
    "Archetype config schemas:",
    o,
    "",
    H0,
    "- Ensure the puzzle is 100% solvable and does NOT start already solved.",
    "- All dial targetIndex/initialIndex must be in bounds; all relic/lever IDs must exist; conduit-circuit solutionRotations must power all sinks."
  ].join(`
`);
}
function H1(s, i) {
  return [
    "Your previous JSON response failed strict Puzzle Forge validation with these exact errors:",
    ...s.map((c) => `- ${c}`),
    "",
    "Fix ALL errors and return ONLY the corrected, valid JSON object with no commentary.",
    "",
    "Previous invalid output:",
    i.slice(0, 3e3)
  ].join(`
`);
}
function q1(s, i, c = "") {
  const o = Id({ mode: "create", archetype: s, difficulty: i });
  return c.trim() ? `${o}

GM Order: ${c.trim()}` : o;
}
function B1(s, i = "") {
  const c = Id({ mode: "flavor-wrap", currentPreset: s });
  return i.trim() ? `${c}

GM Order: ${i.trim()}` : c;
}
const zg = "puzzle-forge:sfx-muted";
let Sr = null;
function V1() {
  if (typeof window > "u")
    return null;
  const s = window.AudioContext || window.webkitAudioContext;
  return s ? (Sr || (Sr = new s()), Sr.state === "suspended" && Sr.resume(), Sr) : null;
}
function zc() {
  try {
    return typeof localStorage < "u" && localStorage.getItem(zg) === "1";
  } catch {
    return !1;
  }
}
function G1(s) {
  try {
    typeof localStorage < "u" && localStorage.setItem(zg, s ? "1" : "0");
  } catch {
  }
}
function $t(s, i, c, o, u, f = 0, m) {
  const g = s.currentTime + f, v = s.createOscillator(), z = s.createGain();
  v.type = o, v.frequency.setValueAtTime(i, g), m !== void 0 && v.frequency.exponentialRampToValueAtTime(Math.max(20, m), g + c), z.gain.setValueAtTime(1e-4, g), z.gain.exponentialRampToValueAtTime(u, g + 0.01), z.gain.exponentialRampToValueAtTime(1e-4, g + c), v.connect(z), z.connect(s.destination), v.start(g), v.stop(g + c + 0.02);
}
function la(s) {
  if (zc())
    return;
  const i = V1();
  if (i)
    try {
      switch (s) {
        case "dial":
          $t(i, 220, 0.06, "triangle", 0.14, 0, 140), $t(i, 520, 0.03, "sine", 0.06, 0.015);
          break;
        case "click":
          $t(i, 440, 0.055, "sine", 0.1, 0, 320);
          break;
        case "pipe":
          $t(i, 180, 0.09, "sawtooth", 0.08, 0, 110), $t(i, 310, 0.05, "triangle", 0.06, 0.03);
          break;
        case "place":
          $t(i, 160, 0.08, "triangle", 0.16, 0, 95);
          break;
        case "lever":
          $t(i, 130, 0.11, "square", 0.07, 0, 75), $t(i, 260, 0.06, "triangle", 0.08, 0.05, 190);
          break;
        case "solve":
          $t(i, 523.25, 0.22, "triangle", 0.14, 0), $t(i, 659.25, 0.24, "triangle", 0.14, 0.1), $t(i, 783.99, 0.32, "triangle", 0.15, 0.2), $t(i, 1046.5, 0.45, "sine", 0.12, 0.32);
          break;
        case "fail":
          $t(i, 180, 0.18, "sawtooth", 0.1, 0, 130), $t(i, 135, 0.26, "sawtooth", 0.11, 0.14, 85);
          break;
      }
    } catch {
    }
}
const Bc = [
  // === FANTASY & DARK OCCULT (12) ===
  {
    id: "parchment",
    name: "Parchment Scroll",
    category: "fantasy",
    description: "Aged vellum paper, crimson wax accents, and classic serif calligraphy.",
    defaults: {
      primary: "#8c2f39",
      accent: "#b45309",
      surface: "#f4ead5",
      text: "#2c2015",
      border: "#a68b67"
    }
  },
  {
    id: "brass-alchemy",
    name: "Brass Alchemy",
    category: "fantasy",
    description: "Warm dark obsidian inlaid with tarnished brass and alchemical amber.",
    defaults: {
      primary: "#d4a24c",
      accent: "#f59e0b",
      surface: "#1c1712",
      text: "#f5ead6",
      border: "#7c5a2b"
    }
  },
  {
    id: "arcane-stone",
    name: "Arcane Stone",
    category: "fantasy",
    description: "Deep slate monolith etched with violet and celestial azure runes.",
    defaults: {
      primary: "#8b5cf6",
      accent: "#38bdf8",
      surface: "#141521",
      text: "#e8e7f7",
      border: "#46436b"
    }
  },
  {
    id: "obsidian-vault",
    name: "Obsidian Vault",
    category: "fantasy",
    description: "Pitch obsidian lacquer trimmed with crimson seal and gilded amber.",
    defaults: {
      primary: "#e11d48",
      accent: "#fbbf24",
      surface: "#0d0c12",
      text: "#f3f1f5",
      border: "#4b2334"
    }
  },
  {
    id: "tavern-wood",
    name: "Tavern Wood",
    category: "fantasy",
    description: "Dark timber notice board with warm iron tacks and parchment trim.",
    defaults: {
      primary: "#b45309",
      accent: "#d97706",
      surface: "#2b1b12",
      text: "#f5e7d0",
      border: "#6b4423"
    }
  },
  {
    id: "specimen",
    name: "Anatomical Specimen",
    category: "fantasy",
    description: "Dark field dossier with amber specimen grid and alchemical markings.",
    defaults: {
      primary: "#d97706",
      accent: "#f59e0b",
      surface: "#1f1912",
      text: "#efe2c6",
      border: "#6b4f2b"
    }
  },
  {
    id: "wanted",
    name: "Wanted Poster",
    category: "fantasy",
    description: "Heavy woodcut bounty notice on sun-baked tavern parchment.",
    defaults: {
      primary: "#92400e",
      accent: "#b91c1c",
      surface: "#efe0be",
      text: "#291a0d",
      border: "#78552b"
    }
  },
  {
    id: "blueprint",
    name: "Alchemical Blueprint",
    category: "fantasy",
    description: "Prussian-blue cyanotype drafting sheet with crisp technical white lines.",
    defaults: {
      primary: "#38bdf8",
      accent: "#0284c7",
      surface: "#0f2942",
      text: "#e0f2fe",
      border: "#3b82b6"
    }
  },
  {
    id: "bestiary",
    name: "Monster Bestiary",
    category: "fantasy",
    description: "Field naturalist manuscript with sage-stained parchment and crimson notes.",
    defaults: {
      primary: "#991b1b",
      accent: "#4d7c0f",
      surface: "#ece4cc",
      text: "#262118",
      border: "#8c7d5c"
    }
  },
  {
    id: "tablet",
    name: "Carved Stone Tablet",
    category: "fantasy",
    description: "Weathered limestone stele with chiseled ochre and mossy crevices.",
    defaults: {
      primary: "#a8a29e",
      accent: "#d97706",
      surface: "#292524",
      text: "#e7e5e4",
      border: "#57534e"
    }
  },
  {
    id: "pamphlet",
    name: "Broadsheet Pamphlet",
    category: "fantasy",
    description: "Cheap woodblock street tract printed in soot ink and vermilion.",
    defaults: {
      primary: "#b91c1c",
      accent: "#a16207",
      surface: "#f2ead7",
      text: "#1f1b16",
      border: "#78716c"
    }
  },
  {
    id: "ledger",
    name: "Merchant Ledger",
    category: "fantasy",
    description: "Ruled accounting folio with emerald ink columns and crimson tallies.",
    defaults: {
      primary: "#047857",
      accent: "#b91c1c",
      surface: "#f3efe2",
      text: "#1f2924",
      border: "#8b9b8e"
    }
  },
  // === SCI-FI & CYBERPUNK (12) ===
  {
    id: "cyber-crt",
    name: "Cyber CRT Terminal",
    category: "scifi",
    description: "Phosphor green-and-cyan CRT terminal with crisp monospace readout.",
    defaults: {
      primary: "#22c55e",
      accent: "#06b6d4",
      surface: "#09110d",
      text: "#d1fae5",
      border: "#1f6f46"
    }
  },
  {
    id: "rusted-boiler",
    name: "Rusted Boiler / Metal",
    category: "scifi",
    description: "Weathered industrial bulkhead steel with oxidized rust and hazard amber.",
    defaults: {
      primary: "#c25934",
      accent: "#fb923c",
      surface: "#1a1413",
      text: "#efe2dc",
      border: "#6b3b2c"
    }
  },
  {
    id: "phone",
    name: "Mobile Comms / Phone",
    category: "scifi",
    description: "Sleek dark-glass mobile interface with electric blue message highlights.",
    defaults: {
      primary: "#3b82f6",
      accent: "#60a5fa",
      surface: "#0f172a",
      text: "#f1f5f9",
      border: "#334155"
    }
  },
  {
    id: "netlog",
    name: "Net Breach Log",
    category: "scifi",
    description: "High-contrast crimson intrusion console for system alerts and logs.",
    defaults: {
      primary: "#f43f5e",
      accent: "#fb7185",
      surface: "#12090d",
      text: "#ffe4e6",
      border: "#881337"
    }
  },
  {
    id: "holoboard",
    name: "Holo Display",
    category: "scifi",
    description: "Translucent cyan-violet holographic projection frame.",
    defaults: {
      primary: "#06b6d4",
      accent: "#a855f7",
      surface: "#071521",
      text: "#e0f2fe",
      border: "#0e7490"
    }
  },
  {
    id: "memo",
    name: "Corporate Memo",
    category: "scifi",
    description: "Sterile corporate internal dispatch in cool slate and cobalt.",
    defaults: {
      primary: "#2563eb",
      accent: "#475569",
      surface: "#f8fafc",
      text: "#0f172a",
      border: "#cbd5e1"
    }
  },
  {
    id: "laptop",
    name: "Workstation OS",
    category: "scifi",
    description: "Modern dark desktop window with indigo window chrome.",
    defaults: {
      primary: "#6366f1",
      accent: "#818cf8",
      surface: "#11131a",
      text: "#e2e8f0",
      border: "#31374a"
    }
  },
  {
    id: "cctv",
    name: "CCTV Feed",
    category: "scifi",
    description: "Low-light monochrome surveillance feed with recording-red telemetry.",
    defaults: {
      primary: "#ef4444",
      accent: "#a3e635",
      surface: "#0b0e0c",
      text: "#d4d4d8",
      border: "#3f3f46"
    }
  },
  {
    id: "datashard",
    name: "Encrypted Datashard",
    category: "scifi",
    description: "Cyberpunk yellow-on-carbon neural shard readout.",
    defaults: {
      primary: "#eab308",
      accent: "#06b6d4",
      surface: "#121210",
      text: "#fef9c3",
      border: "#713f12"
    }
  },
  {
    id: "contract",
    name: "Fixer Contract",
    category: "scifi",
    description: "High-stakes black-market job dossier in neon magenta and charcoal.",
    defaults: {
      primary: "#ec4899",
      accent: "#f59e0b",
      surface: "#141118",
      text: "#f5f3ff",
      border: "#6b21a8"
    }
  },
  {
    id: "pass",
    name: "Security Pass",
    category: "scifi",
    description: "Laminated clearance badge in crisp teal and white.",
    defaults: {
      primary: "#0d9488",
      accent: "#f59e0b",
      surface: "#f0fdfa",
      text: "#134e4a",
      border: "#5eead4"
    }
  },
  {
    id: "medical",
    name: "Med-Bay Biometric",
    category: "scifi",
    description: "Clinical diagnostic monitor in sterile ice-white and vitals teal.",
    defaults: {
      primary: "#0284c7",
      accent: "#10b981",
      surface: "#f0f9ff",
      text: "#0c4a6e",
      border: "#7dd3fc"
    }
  },
  // === UNIVERSAL & ANALOG (7) ===
  {
    id: "evidence",
    name: "Archival Evidence Dossier",
    category: "universal",
    description: "Manila casefile folder with crimson classification stamp and typewriter ink.",
    defaults: {
      primary: "#991b1b",
      accent: "#b45309",
      surface: "#f1e5cb",
      text: "#231b12",
      border: "#9c835e"
    }
  },
  {
    id: "espionage-microfiche",
    name: "Espionage Microfiche",
    category: "universal",
    description: "Cold-war negative film reader in steel-blue slate and crisp silver ink.",
    defaults: {
      primary: "#cbd5e1",
      accent: "#94a3b8",
      surface: "#161b22",
      text: "#e2e8f0",
      border: "#475569"
    }
  },
  {
    id: "receipt",
    name: "Thermal Receipt",
    category: "universal",
    description: "Faded thermal paper slip with dot-matrix monospace ink.",
    defaults: {
      primary: "#374151",
      accent: "#6b7280",
      surface: "#f9fafb",
      text: "#111827",
      border: "#d1d5db"
    }
  },
  {
    id: "newspaper",
    name: "Broadsheet Newspaper",
    category: "universal",
    description: "Newsprint grey-cream broadsheet with bold editorial masthead ink.",
    defaults: {
      primary: "#18181b",
      accent: "#71717a",
      surface: "#eae6dc",
      text: "#18181b",
      border: "#a19b8e"
    }
  },
  {
    id: "polaroid",
    name: "Instant Polaroid",
    category: "universal",
    description: "Glossy off-white instant photo border with darkroom charcoal notes.",
    defaults: {
      primary: "#27272a",
      accent: "#d97706",
      surface: "#fafaf9",
      text: "#1c1917",
      border: "#d6d3d1"
    }
  },
  {
    id: "postcard",
    name: "Vintage Postcard",
    category: "universal",
    description: "Warm cream travel postcard with airmail crimson and postage navy.",
    defaults: {
      primary: "#be123c",
      accent: "#1d4ed8",
      surface: "#fdf6e7",
      text: "#292524",
      border: "#c7b299"
    }
  },
  {
    id: "telegram",
    name: "Telegraph Dispatch",
    category: "universal",
    description: "Ochre-tinted Western wire slip with bold stamped telegraph ink.",
    defaults: {
      primary: "#92400e",
      accent: "#b45309",
      surface: "#f5e6c4",
      text: "#291f14",
      border: "#a18150"
    }
  }
], Yd = new Map(Bc.map((s) => [s.id, s])), wg = Yd.get("brass-alchemy") ?? Bc[0];
function $1(s) {
  var i, c, o, u, f, m;
  try {
    const v = (o = (c = (i = globalThis.game) == null ? void 0 : i.modules) == null ? void 0 : c.get) == null ? void 0 : o.call(c, "tabletop-artifacts-lib");
    if (v && v.active === !1)
      return null;
    const z = (m = (f = (u = v == null ? void 0 : v.api) == null ? void 0 : u.themes) == null ? void 0 : f.get) == null ? void 0 : m.call(f, s);
    if (!(z != null && z.tokens))
      return null;
    const x = Yd.get(s) ?? wg, y = z.category === "fantasy" || z.category === "scifi" || z.category === "universal" ? z.category : x.category;
    return {
      id: Yl(z.id ?? s),
      name: z.name ?? x.name,
      description: z.description ?? x.description,
      category: y,
      defaults: {
        primary: z.tokens.primary ?? x.defaults.primary,
        accent: z.tokens.accent ?? x.defaults.accent,
        surface: z.tokens.surface ?? x.defaults.surface,
        text: z.tokens.text ?? x.defaults.text,
        border: z.tokens.border ?? x.defaults.border
      }
    };
  } catch {
    return null;
  }
}
function Qd(s) {
  const i = Yl(s);
  return $1(i) ?? Yd.get(i) ?? wg;
}
function Ca(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Z1(s) {
  const i = Qd(s.themeId), c = s.customCssVars.primary ?? i.defaults.primary, o = s.customCssVars.accent ?? i.defaults.accent, u = s.customCssVars.surface ?? i.defaults.surface, f = s.customCssVars.text ?? i.defaults.text, m = s.customCssVars.border ?? i.defaults.border;
  let g = "";
  switch (s.archetype) {
    case "keypad-dial": {
      g = `
        <div class="section-label">Target Alignment Sequence</div>
        <div class="row">${s.config.dials.map((y, M) => {
        const O = y.faces[y.targetIndex], F = O != null && O.glyphId ? Ya(O.glyphId, "handout-glyph") : "";
        return `
            <div class="card">
              <div class="card-num">${Ca(y.label || `Ring ${M + 1}`)}</div>
              <div class="glyph-box">${F || `<span>${Ca((O == null ? void 0 : O.label) ?? "?")}</span>`}</div>
            </div>
          `;
      }).join("")}</div>
      `;
      break;
    }
    case "symbol-slots": {
      g = `
        <div class="section-label">Pedestal Key & Inscriptions</div>
        <div class="row">${s.config.slots.map((y, M) => {
        const O = s.config.relics.find((q) => q.id === y.expectedRelicId), F = O != null && O.glyphId ? Ya(O.glyphId, "handout-glyph") : "";
        return `
            <div class="card">
              <div class="card-num">${Ca(y.label || `Pedestal ${M + 1}`)}</div>
              <div class="glyph-box">${F || `<span>${Ca((O == null ? void 0 : O.label) ?? "?")}</span>`}</div>
              ${y.clue ? `<div class="clue-text">“${Ca(y.clue)}”</div>` : ""}
            </div>
          `;
      }).join("")}</div>
      `;
      break;
    }
    case "sequence-levers": {
      g = `
        <div class="section-label">Required Pull Order</div>
        <div class="row">${s.config.targetSequence.map((y, M) => {
        const O = s.config.levers.find((q) => q.id === y), F = O != null && O.glyphId ? Ya(O.glyphId, "handout-glyph") : "";
        return `
            <div class="card">
              <div class="card-num">Pull #${M + 1}</div>
              <div class="glyph-box">${F || `<span>${Ca((O == null ? void 0 : O.label) ?? y)}</span>`}</div>
            </div>
          `;
      }).join("")}</div>
      `;
      break;
    }
    case "lights-grid": {
      const { rows: x, cols: y, mode: M, targetSequence: O, initialCells: F } = s.config, q = Array.from({ length: x * y }, (B, j) => {
        if (M === "sequence") {
          const R = O.map(($, H) => $ === j ? H + 1 : null).filter(($) => $ !== null);
          return `<div class="grid-cell ${R.length > 0 ? "lit" : ""}">${R.join(", ")}</div>`;
        }
        return `<div class="grid-cell ${F[j] ? "lit" : ""}"></div>`;
      }).join("");
      g = `
        <div class="section-label">${M === "sequence" ? "Pulse Order Map" : "Initial Grid Diagram"} (${x}×${y})</div>
        <div class="mini-grid" style="grid-template-columns: repeat(${y}, 52px);">${q}</div>
      `;
      break;
    }
    case "conduit-circuit": {
      const { rows: x, cols: y, tiles: M } = s.config, O = M.map((F) => {
        const q = (F.solutionRotation % 4 + 4) % 4 * 90;
        let B = "";
        return F.kind === "straight" ? B = '<line x1="32" y1="0" x2="32" y2="64" class="pipe"/>' : F.kind === "elbow" ? B = '<path d="M32 0 L32 32 L64 32" class="pipe"/>' : F.kind === "tee" ? B = '<path d="M32 0 L32 64 M32 32 L64 32" class="pipe"/>' : F.kind === "cross" ? B = '<path d="M32 0 L32 64 M0 32 L64 32" class="pipe"/>' : F.kind === "source" ? B = '<path d="M32 0 L32 64 M0 32 L64 32" class="pipe"/><circle cx="32" cy="32" r="12" fill="currentColor"/>' : F.kind === "sink" && (B = '<line x1="32" y1="0" x2="32" y2="32" class="pipe"/><rect x="20" y="20" width="24" height="24" rx="4" fill="currentColor"/>'), `<div class="grid-cell"><svg viewBox="0 0 64 64" style="width:46px;height:46px;transform:rotate(${q}deg)">${B}</svg></div>`;
      }).join("");
      g = `
        <div class="section-label">Solved Conduit Schematic (${x}×${y})</div>
        <div class="mini-grid" style="grid-template-columns: repeat(${y}, 52px);">${O}</div>
      `;
      break;
    }
  }
  const v = s.hints.length > 0 ? `
        <div class="section-label">Progressive Clues</div>
        <ol class="hints">
          ${s.hints.map((x) => `<li>${Ca(x)}</li>`).join("")}
        </ol>
      ` : "", z = s.archetype === "keypad-dial" ? s.config.dials.map((x, y) => {
    var O;
    const M = (O = x.faces[x.targetIndex]) != null && O.glyphId ? ut(x.faces[x.targetIndex].glyphId) : void 0;
    return M ? `<li><strong>Ring ${y + 1}:</strong> ${Ca(M.visualClue)}</li>` : "";
  }).filter(Boolean).join("") : "";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${Ca(s.title)} — Clue Handout</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 28px;
      background: ${u};
      color: ${f};
      font-family: Georgia, 'Times New Roman', serif;
      display: flex;
      justify-content: center;
    }
    .sheet {
      width: 100%;
      max-width: 760px;
      border: 2px solid ${m};
      border-radius: 12px;
      padding: 28px;
      background: ${u};
      box-shadow: 0 12px 32px rgba(0,0,0,0.35);
    }
    .eyebrow {
      font-family: system-ui, sans-serif;
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: ${o};
      margin-bottom: 6px;
    }
    h1 {
      margin: 0 0 10px;
      color: ${c};
      font-size: 28px;
    }
    .flavor {
      font-style: italic;
      line-height: 1.55;
      opacity: 0.88;
      border-left: 3px solid ${c};
      padding: 8px 14px;
      margin: 0 0 22px;
    }
    .section-label {
      font-family: system-ui, sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: ${o};
      margin: 18px 0 10px;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      justify-content: center;
    }
    .card {
      min-width: 120px;
      max-width: 180px;
      flex: 1 1 130px;
      border: 1.5px solid ${m};
      border-radius: 10px;
      padding: 12px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .card-num {
      font-family: system-ui, sans-serif;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      opacity: 0.75;
    }
    .glyph-box {
      width: 68px;
      height: 68px;
      border: 2px solid ${c};
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${c};
    }
    .handout-glyph { width: 46px; height: 46px; }
    .clue-text { font-size: 12px; line-height: 1.4; opacity: 0.85; }
    .mini-grid {
      display: grid;
      gap: 6px;
      justify-content: center;
    }
    .grid-cell {
      width: 52px;
      height: 52px;
      border: 1.5px solid ${m};
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: system-ui, sans-serif;
      font-weight: 700;
      color: ${c};
    }
    .grid-cell.lit {
      background: ${c};
      color: #111;
    }
    .pipe {
      stroke: ${c};
      stroke-width: 10;
      stroke-linecap: round;
      fill: none;
    }
    .hints {
      margin: 0;
      padding-left: 20px;
      line-height: 1.6;
      font-size: 14px;
    }
    @media print {
      body { padding: 0; background: #fff; }
      .sheet { box-shadow: none; }
    }
  </style>
</head>
<body>
  <article class="sheet">
    <div class="eyebrow">Puzzle Forge · Split-Party Clue Handout</div>
    <h1>${Ca(s.title)}</h1>
    ${s.flavorText ? `<p class="flavor">${Ca(s.flavorText)}</p>` : ""}
    ${g}
    ${z ? `<div class="section-label">Visual Trait Notes</div><ul class="hints">${z}</ul>` : ""}
    ${v}
  </article>
</body>
</html>`;
}
function et(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function I1(s, i, c) {
  const o = c ? "pf-conduit-pipe pf-conduit-pipe--powered" : "pf-conduit-pipe", u = (i % 4 + 4) % 4 * 90;
  let f = "";
  switch (s.kind) {
    case "empty":
      return "";
    case "straight":
      f = `<line x1="32" y1="0" x2="32" y2="64" class="${o}"/>`;
      break;
    case "elbow":
      f = `<path d="M32 0 L32 32 L64 32" class="${o}" stroke-linejoin="round"/>`;
      break;
    case "tee":
      f = `<path d="M32 0 L32 64 M32 32 L64 32" class="${o}"/>`;
      break;
    case "cross":
      f = `<path d="M32 0 L32 64 M0 32 L64 32" class="${o}"/>`;
      break;
    case "source":
      f = `
        <path d="M32 0 L32 64 M0 32 L64 32" class="${o}"/>
        <circle cx="32" cy="32" r="14" fill="var(--pf-accent)" stroke="var(--pf-surface)" stroke-width="3"/>
        <circle cx="32" cy="32" r="5" fill="#fff"/>
      `;
      break;
    case "sink":
      f = `
        <line x1="32" y1="0" x2="32" y2="32" class="${o}"/>
        <rect x="20" y="20" width="24" height="24" rx="5" fill="${c ? "var(--pf-success)" : "var(--pf-surface-elevated)"}" stroke="${c ? "#fff" : "var(--pf-border)"}" stroke-width="2.5"/>
        <circle cx="32" cy="32" r="4" fill="${c ? "#fff" : "var(--pf-muted)"}"/>
      `;
      break;
  }
  return `<svg class="pf-conduit-svg" viewBox="0 0 64 64" style="transform: rotate(${u}deg)" aria-hidden="true">${f}</svg>`;
}
function Sg(s, i) {
  let c = i.preset, o = i.session, u = i.viewMode ?? "player";
  const f = i.onAction;
  let m = null, g = null, v = [];
  const z = () => {
    for (const R of v)
      window.clearTimeout(R);
    v = [], g = null;
  }, x = () => {
    if (c.archetype !== "lights-grid" || c.config.mode !== "sequence")
      return;
    z(), c.config.targetSequence.forEach(($, H) => {
      const Q = window.setTimeout(() => {
        g = $, O();
      }, H * 620), Z = window.setTimeout(() => {
        g = null, O();
      }, H * 620 + 420);
      v.push(Q, Z);
    });
  }, y = (R) => {
    const $ = Yl(c.themeId);
    R.dataset.theme = $, R.dataset.artifactTheme = $;
    const H = c.customCssVars ?? {}, Q = [
      ["--pf-primary", H.primary],
      ["--pf-accent", H.accent],
      ["--pf-surface", H.surface],
      ["--pf-text", H.text],
      ["--pf-border", H.border]
    ];
    for (const [Z, D] of Q)
      D ? R.style.setProperty(Z, D) : R.style.removeProperty(Z);
  }, M = () => {
    const R = o.status !== "active" || o.locked, $ = R ? "disabled" : "", H = u === "gm" || !!c.showSymbolLabels;
    switch (c.archetype) {
      case "keypad-dial": {
        const Q = o.state.archetype === "keypad-dial" ? o.state.dialIndices : [];
        return `
          <div class="pf-dials-row">${c.config.dials.map((D, G) => {
          const K = Q[G] ?? 0, V = D.faces[K] ?? D.faces[0], P = D.faces[D.targetIndex], J = !!V.glyphId, ue = V.glyphId ? Ya(V.glyphId, H ? "pf-glyph-svg" : "pf-glyph-svg pf-glyph-svg--lg") : "", de = H || !J ? `<span class="pf-dial-face-text">${et(V.label)}</span>` : "", ne = u === "gm" && P ? `<div class="pf-dial-gm-target">${P.glyphId ? Ya(P.glyphId, "pf-glyph-mini") : ""}<span>${et(P.label)}</span></div>` : "";
          return `
              <div class="pf-dial">
                <div class="pf-dial-label">${et(D.label || `Dial ${G + 1}`)}</div>
                <button type="button" class="pf-dial-step" data-action="dial-step" data-dial="${G}" data-delta="-1" aria-label="Previous face" ${$}>▲</button>
                <div class="pf-dial-window">
                  ${ue}
                  ${de}
                </div>
                <button type="button" class="pf-dial-step" data-action="dial-step" data-dial="${G}" data-delta="1" aria-label="Next face" ${$}>▼</button>
                ${ne}
              </div>
            `;
        }).join("")}</div>
          <div class="pf-actions">
            <button type="button" class="pf-btn pf-btn--primary" data-action="submit" ${$}>Test Combination</button>
          </div>
        `;
      }
      case "lights-grid": {
        const { mode: Q, rows: Z, cols: D, targetSequence: G } = c.config, K = o.state.archetype === "lights-grid" ? o.state.cells : [], V = o.state.archetype === "lights-grid" ? o.state.enteredSequence : [], P = Array.from({ length: Z * D }, (ue, de) => {
          const ce = [
            "pf-light-cell",
            !!K[de] ? "pf-light-cell--lit" : "",
            g === de ? "pf-light-cell--flash" : ""
          ].filter(Boolean).join(" "), fe = u === "gm" && Q === "sequence" ? G.map((Ee, ee) => Ee === de ? ee + 1 : null).filter((Ee) => Ee !== null).join(",") : "";
          return `<button type="button" class="${ce}" data-action="lights-click" data-cell="${de}" ${$}>${et(fe)}</button>`;
        }).join(""), J = Q === "sequence" ? `
              <div class="pf-actions">
                <button type="button" class="pf-btn" data-action="replay-sequence" ${R ? "disabled" : ""}>▶ Replay Pattern (${V.length}/${G.length})</button>
              </div>
            ` : "";
        return `
          <div class="pf-lights-grid" style="grid-template-columns: repeat(${D}, 60px)">
            ${P}
          </div>
          ${J}
        `;
      }
      case "conduit-circuit": {
        const { cols: Q, tiles: Z } = c.config, D = o.state.archetype === "conduit-circuit" ? o.state.rotations : Z.map((V) => V.rotation), G = Ur(c.config, D), K = Z.map((V, P) => {
          const J = D[P] ?? V.rotation, ue = G.poweredIndices.has(P), de = V.locked || V.kind === "empty" || V.kind === "source" || V.kind === "sink", ne = [
            "pf-conduit-tile",
            de ? "pf-conduit-tile--locked" : ""
          ].filter(Boolean).join(" "), X = u === "gm" && !de && V.kind !== "cross" && J !== V.solutionRotation ? `<span class="pf-conduit-gm-hint">${V.solutionRotation * 90}°</span>` : "";
          return `
              <button type="button" class="${ne}" data-action="conduit-rotate" data-tile="${P}" ${R || de ? "disabled" : ""}>
                ${I1(V, J, ue)}
                ${X}
              </button>
            `;
        }).join("");
        return `
          <div class="pf-conduit-grid" style="grid-template-columns: repeat(${Q}, 64px)">
            ${K}
          </div>
          <div class="pf-badge">Outputs Powered: ${G.poweredSinks} / ${G.totalSinks}</div>
        `;
      }
      case "symbol-slots": {
        const Q = c.config, Z = o.state.archetype === "symbol-slots" ? o.state.placements : {}, D = new Set(Object.values(Z).filter(Boolean)), G = Q.slots.map((V) => {
          const P = Z[V.id] ?? null, J = P ? Q.relics.find((ce) => ce.id === P) : void 0, ue = Q.relics.find((ce) => ce.id === V.expectedRelicId), de = [
            "pf-slot-card",
            J ? "pf-slot-card--filled" : "",
            m ? "pf-slot-card--target" : ""
          ].filter(Boolean).join(" "), ne = J ? `<div class="pf-relic-chip ${J.glyphId && !H ? "pf-relic-chip--icon-only" : ""}">${J.glyphId ? Ya(J.glyphId, H ? "pf-glyph-svg" : "pf-glyph-svg pf-glyph-svg--lg") : ""}${H || !J.glyphId ? `<span>${et(J.label)}</span>` : ""}</div>` : `<span class="pf-slot-clue">${m ? "Click to place selected sigil" : "Drop or click to place sigil"}</span>`, X = u === "gm" && ue ? `<div class="pf-dial-gm-target">${ue.glyphId ? Ya(ue.glyphId, "pf-glyph-mini") : ""}<span>${et(ue.label)}</span></div>` : "";
          return `
              <div class="${de}" data-slot-id="${et(V.id)}" role="button" tabindex="0">
                <div class="pf-slot-title">${et(V.label)}</div>
                ${V.clue ? `<div class="pf-slot-clue">“${et(V.clue)}”</div>` : ""}
                ${ne}
                ${X}
              </div>
            `;
        }).join(""), K = Q.relics.map((V) => {
          const P = m === V.id, J = !Q.allowDuplicateRelics && D.has(V.id), ue = !!V.glyphId && !H;
          return `
              <button type="button" class="${[
            "pf-relic-chip",
            ue ? "pf-relic-chip--icon-only" : "",
            P ? "pf-relic-chip--selected" : "",
            J ? "pf-relic-chip--used" : ""
          ].filter(Boolean).join(" ")}" draggable="${!R}" data-relic-id="${et(V.id)}" aria-label="${H ? et(V.label) : "Sigil relic"}" ${$}>
                ${V.glyphId ? Ya(V.glyphId, ue ? "pf-glyph-svg pf-glyph-svg--lg" : "pf-glyph-svg") : ""}
                ${H || !V.glyphId ? `<span>${et(V.label)}</span>` : ""}
              </button>
            `;
        }).join("");
        return `
          <div class="pf-slots-board">
            <div class="pf-slots-row">${G}</div>
            <div class="pf-relic-tray">${K}</div>
            <div class="pf-actions">
              <button type="button" class="pf-btn" data-action="slot-clear" ${$}>Clear Pedestals</button>
              <button type="button" class="pf-btn pf-btn--primary" data-action="submit" ${$}>Test Seal</button>
            </div>
          </div>
        `;
      }
      case "sequence-levers": {
        const Q = c.config, Z = o.state.archetype === "sequence-levers" ? o.state.currentSequence : [], D = o.state.archetype === "sequence-levers" ? o.state.history : [], G = Q.targetSequence.length, K = Q.levers.map((P) => {
          const J = Z.indexOf(P.id), ue = J !== -1, de = u === "gm" ? Q.targetSequence.indexOf(P.id) : -1;
          return `
              <button type="button" class="${["pf-lever-btn", ue ? "pf-lever-btn--pulled" : ""].filter(Boolean).join(" ")}" data-action="lever-pull" data-lever="${et(P.id)}" aria-label="${H ? et(P.label) : "Sigil lever"}" ${$ || !Q.allowRepeatLevers && ue ? "disabled" : ""}>
                <div class="pf-lever-track"><div class="pf-lever-knob"></div></div>
                ${P.glyphId ? Ya(P.glyphId, H ? "pf-glyph-svg" : "pf-glyph-svg pf-glyph-svg--lg") : ""}
                ${H || !P.glyphId ? `<span class="pf-dial-face-text">${et(P.label)}</span>` : ""}
                ${ue ? `<span class="pf-badge">#${J + 1}</span>` : ""}
                ${de !== -1 ? `<span class="pf-dial-gm-target">Order: #${de + 1}</span>` : ""}
              </button>
            `;
        }).join(""), V = D.map((P) => {
          const J = P.sequence.map((de) => {
            const ne = Q.levers.find((X) => X.id === de);
            return ne != null && ne.glyphId ? `<span class="pf-history-token">${Ya(ne.glyphId, "pf-glyph-mini")}${H ? `<span>${et(ne.label)}</span>` : ""}</span>` : `<span class="pf-history-token">${et((ne == null ? void 0 : ne.label) ?? de)}</span>`;
          }).join('<span class="pf-history-sep">→</span>'), ue = Q.showPartialFeedback ? (() => {
            const de = Math.max(0, G - P.exactMatches - P.misplacedMatches);
            return `<span class="pf-led-group" title="${P.exactMatches} exact, ${P.misplacedMatches} misplaced">
                    ${'<span class="pf-led pf-led--exact"></span>'.repeat(P.exactMatches)}
                    ${'<span class="pf-led pf-led--misplaced"></span>'.repeat(P.misplacedMatches)}
                    ${'<span class="pf-led pf-led--miss"></span>'.repeat(de)}
                  </span>`;
          })() : "";
          return `<div class="pf-lever-history-row"><div class="pf-history-seq">${J}</div>${ue}</div>`;
        }).join("");
        return `
          <div class="pf-badge">Sequence Progress: ${Z.length} / ${G}</div>
          <div class="pf-levers-row">${K}</div>
          <div class="pf-actions">
            <button type="button" class="pf-btn" data-action="lever-clear" ${$ || Z.length === 0 ? "disabled" : ""}>Reset Current Pulls</button>
          </div>
          ${V ? `<div class="pf-lever-history">${V}</div>` : ""}
        `;
      }
    }
  }, O = () => {
    const R = o.status === "solved" ? '<span class="pf-badge pf-badge--solved">Solved</span>' : o.status === "failed" ? '<span class="pf-badge pf-badge--failed">Failed</span>' : o.locked ? '<span class="pf-badge pf-badge--locked">Locked</span>' : '<span class="pf-badge">Active</span>', $ = c.maxAttempts > 0 ? `<span class="pf-badge">Attempts: ${o.attemptsUsed}/${c.maxAttempts}</span>` : "", H = zc(), Q = `<button type="button" class="pf-sfx-btn" data-action="toggle-sfx" title="${H ? "Unmute Sound Effects" : "Mute Sound Effects"}" aria-label="${H ? "Unmute Sound Effects" : "Mute Sound Effects"}">${H ? "🔇" : "🔊"}</button>`, Z = c.backgroundImageUrl ? `<div class="pf-bg-layer" style="background-image: url('${et(c.backgroundImageUrl)}')"></div>` : "", D = c.flavorText ? `<p class="pf-flavor">${et(c.flavorText)}</p>` : "", G = o.status === "solved" ? "pf-feedback pf-feedback--solved" : o.status === "failed" ? "pf-feedback pf-feedback--failed" : "pf-feedback", K = o.lastFeedback ? `<div class="${G}">${et(o.lastFeedback)}</div>` : "", V = c.hints.slice(0, o.revealedHints), P = V.length > 0 ? `<div class="pf-hints">${V.map((de, ne) => `<div class="pf-hint-item"><strong>Hint ${ne + 1}:</strong> ${et(de)}</div>`).join("")}</div>` : "", J = u === "gm" ? `
          <div class="pf-gm-panel">
            <span class="pf-gm-label">GM View · Hidden Notes & Controls</span>
            ${c.gmNotes ? `<div>${et(c.gmNotes)}</div>` : ""}
            <div class="pf-actions" style="justify-content: flex-start; margin-top: 4px;">
              <button type="button" class="pf-btn" data-action="gm-hint" ${o.revealedHints >= c.hints.length ? "disabled" : ""}>Reveal Hint (${o.revealedHints}/${c.hints.length})</button>
              <button type="button" class="pf-btn" data-action="gm-lock">${o.locked ? "Unlock Input" : "Lock Input"}</button>
              <button type="button" class="pf-btn" data-action="gm-reset">Reset</button>
              <button type="button" class="pf-btn pf-btn--primary" data-action="gm-solve" ${o.status === "solved" ? "disabled" : ""}>Force Solve</button>
            </div>
          </div>
        ` : "";
    s.innerHTML = `
      <div class="pf-root">
        ${Z}
        <div class="pf-pattern-layer"></div>
        <div class="pf-header">
          <h2 class="pf-title">${et(c.title)}</h2>
          <div class="pf-badges">
            ${R}
            ${$}
            ${Q}
          </div>
        </div>
        ${D}
        <div class="pf-stage">
          ${M()}
        </div>
        ${K}
        ${P}
        ${J}
      </div>
    `;
    const ue = s.querySelector(".pf-root");
    ue && y(ue);
  }, F = (R) => {
    const $ = R.target;
    if (!$)
      return;
    const H = $.closest("[data-action]");
    if (H) {
      const D = H.dataset.action;
      if (D === "toggle-sfx") {
        G1(!zc()), zc() || la("click"), O();
        return;
      }
      if (D === "dial-step") {
        const G = Number(H.dataset.dial), K = Number(H.dataset.delta);
        la("dial"), f({ type: "DIAL_STEP", dialIndex: G, delta: K });
        return;
      }
      if (D === "submit") {
        la("click"), f({ type: "SUBMIT" });
        return;
      }
      if (D === "lights-click") {
        la("click"), f({ type: "LIGHTS_CLICK", cellIndex: Number(H.dataset.cell) });
        return;
      }
      if (D === "replay-sequence") {
        x();
        return;
      }
      if (D === "conduit-rotate") {
        la("pipe"), f({ type: "CONDUIT_ROTATE", tileIndex: Number(H.dataset.tile) });
        return;
      }
      if (D === "slot-clear") {
        m = null, la("click"), f({ type: "SLOT_CLEAR_ALL" });
        return;
      }
      if (D === "lever-pull" && H.dataset.lever) {
        la("lever"), f({ type: "LEVER_PULL", leverId: H.dataset.lever });
        return;
      }
      if (D === "lever-clear") {
        la("click"), f({ type: "LEVER_CLEAR" });
        return;
      }
      if (D === "gm-hint") {
        f({ type: "REVEAL_HINT" });
        return;
      }
      if (D === "gm-lock") {
        f({ type: "SET_LOCKED", locked: !o.locked });
        return;
      }
      if (D === "gm-reset") {
        m = null, f({ type: "RESET" });
        return;
      }
      if (D === "gm-solve") {
        f({ type: "FORCE_SOLVE" });
        return;
      }
    }
    const Q = $.closest("[data-relic-id]");
    if (Q && Q.dataset.relicId) {
      const D = Q.dataset.relicId;
      m = m === D ? null : D, O();
      return;
    }
    const Z = $.closest("[data-slot-id]");
    if (Z && Z.dataset.slotId) {
      const D = Z.dataset.slotId;
      if (m) {
        const G = m;
        m = null, la("place"), f({ type: "SLOT_PLACE", slotId: D, relicId: G });
      } else
        la("click"), f({ type: "SLOT_PLACE", slotId: D, relicId: null });
    }
  }, q = (R) => {
    var H;
    const $ = (H = R.target) == null ? void 0 : H.closest("[data-relic-id]");
    !$ || !$.dataset.relicId || !R.dataTransfer || (R.dataTransfer.setData("text/plain", $.dataset.relicId), R.dataTransfer.effectAllowed = "move");
  }, B = (R) => {
    var H;
    (H = R.target) != null && H.closest("[data-slot-id]") && (R.preventDefault(), R.dataTransfer && (R.dataTransfer.dropEffect = "move"));
  }, j = (R) => {
    var Q;
    const $ = (Q = R.target) == null ? void 0 : Q.closest("[data-slot-id]");
    if (!$ || !$.dataset.slotId || !R.dataTransfer)
      return;
    R.preventDefault();
    const H = R.dataTransfer.getData("text/plain");
    H && (m = null, la("place"), f({ type: "SLOT_PLACE", slotId: $.dataset.slotId, relicId: H }));
  };
  return s.addEventListener("click", F), s.addEventListener("dragstart", q), s.addEventListener("dragover", B), s.addEventListener("drop", j), O(), {
    update(R) {
      const $ = R.preset.id !== c.id || R.preset.archetype !== c.archetype, H = o.status;
      c = R.preset, o = R.session, R.viewMode && (u = R.viewMode), $ ? (m = null, z()) : H === "active" && o.status === "solved" ? la("solve") : H === "active" && o.status === "failed" && la("fail"), O();
    },
    destroy() {
      z(), s.removeEventListener("click", F), s.removeEventListener("dragstart", q), s.removeEventListener("dragover", B), s.removeEventListener("drop", j), s.innerHTML = "";
    }
  };
}
const Zt = "puzzle-forge", Xd = "puzzles", Ud = "migratedLegacyJournals", Y1 = "preset", Q1 = "foundryMeta";
function X1() {
  game.settings.register(Zt, Xd, {
    name: "World Puzzles",
    hint: "Stored Puzzle Forge presets and runtime metadata for this world.",
    scope: "world",
    config: !1,
    type: Array,
    default: []
  }), game.settings.register(Zt, Ud, {
    name: "Migrated Legacy Journal Puzzles",
    hint: "Tracks whether legacy JournalEntry-backed puzzles were copied to world settings.",
    scope: "world",
    config: !1,
    type: Boolean,
    default: !1
  });
}
function Br() {
  let s;
  try {
    s = game.settings.get(Zt, Xd);
  } catch {
    return [];
  }
  if (!Array.isArray(s)) return [];
  const i = [];
  for (const c of s) {
    if (!c || typeof c != "object") continue;
    const o = c, u = Si.safeParse(o.preset);
    if (!u.success) continue;
    const f = typeof o.id == "string" && o.id.trim() ? o.id : u.data.id, m = typeof o.updatedAt == "number" && Number.isFinite(o.updatedAt) ? o.updatedAt : Date.now(), g = o.meta && typeof o.meta == "object" ? o.meta : {};
    i.push({ id: f, updatedAt: m, preset: u.data, meta: g });
  }
  return i;
}
async function Kd(s) {
  await game.settings.set(Zt, Xd, s);
}
function Ar() {
  return Br().sort((s, i) => i.updatedAt - s.updatedAt);
}
function Vc(s) {
  return Br().find((c) => c.id === s || c.preset.id === s) ?? null;
}
async function Mr(s) {
  var m;
  const i = Br(), c = ((m = s.id) == null ? void 0 : m.trim()) || s.preset.id, o = i.findIndex((g) => g.id === c), u = o >= 0 ? i[o] : void 0, f = {
    id: c,
    updatedAt: Date.now(),
    preset: s.preset,
    meta: s.meta ?? (u == null ? void 0 : u.meta) ?? {}
  };
  return o >= 0 ? i[o] = f : i.unshift(f), await Kd(i), f;
}
async function Rc(s, i) {
  const c = Vc(s);
  return c ? Mr({
    id: c.id,
    preset: c.preset,
    meta: i
  }) : null;
}
async function K1(s) {
  const i = Br(), c = i.filter((o) => o.id !== s && o.preset.id !== s);
  return c.length === i.length ? !1 : (await Kd(c), !0);
}
async function J1(s) {
  const i = qc(s);
  if (!i.ok)
    return { ok: !1, created: [], errors: i.errors };
  const c = [];
  for (const o of i.presets) {
    const u = await Mr({ id: o.id, preset: o });
    c.push(u);
  }
  return { ok: !0, created: c, errors: [] };
}
function F1(s) {
  const i = s.getFlag(Zt, Y1);
  if (!i) return null;
  const c = Si.safeParse(i);
  if (!c.success) return null;
  const o = s.getFlag(Zt, Q1) ?? {};
  return {
    id: s.id,
    updatedAt: Date.now(),
    preset: c.data,
    meta: o
  };
}
async function P1() {
  var m;
  if (!((m = game.user) != null && m.isGM)) return 0;
  let s = !1;
  try {
    s = !!game.settings.get(Zt, Ud);
  } catch {
    return 0;
  }
  if (s) return 0;
  const i = Br(), c = new Set(i.map((g) => g.id)), o = new Set(i.map((g) => g.preset.id));
  let u = 0;
  const f = [...i];
  for (const g of game.journal) {
    const v = F1(g);
    v && (c.has(v.id) || o.has(v.preset.id) || (f.push(v), c.add(v.id), o.add(v.preset.id), u += 1));
  }
  return u > 0 && (await Kd(f), ui.notifications.info(
    `Puzzle Forge migrated ${u} legacy puzzle(s) from Journal Entries into World Settings.`
  )), await game.settings.set(Zt, Ud, !0), u;
}
const Jd = "tabletop-artifacts-lib", pt = Zt;
let na = null, vd = [], q0 = Promise.resolve();
function dl(s) {
  return s.puzzleId ?? s.journalId ?? null;
}
function ba() {
  const s = game.modules.get(Jd);
  return !(s != null && s.active) || !s.api ? null : s.api;
}
function W1(s) {
  na = s;
}
function B0(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function kr() {
  if (!game.user.isGM) return !1;
  const s = game.users.activeGM;
  return s ? s.id === game.user.id : !0;
}
function _r(s) {
  var i;
  return s.senderUserId ? !!((i = game.users.get(s.senderUserId)) != null && i.isGM) : !1;
}
async function ex(s, i, c, o, u) {
  const f = s === "solved", m = f ? "Puzzle Solved" : "Puzzle Failed", g = f ? i.onSolveText : i.onFailText, v = f ? "#22c55e" : "#ef4444", z = B0(i.title ?? ""), x = B0(g ?? "");
  if (await ChatMessage.create({
    content: `
      <div class="pf-chat-card" style="border-left: 4px solid ${v}; padding: 8px 10px;">
        <div style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.06em; color: ${v}; font-weight: 700;">${m}</div>
        <div style="font-weight: 700; margin: 2px 0 4px;">${z}</div>
        <div>${x}</div>
      </div>
    `
  }), Hooks.callAll(f ? "puzzleForge.solved" : "puzzleForge.failed", {
    puzzleId: o,
    journalId: o,
    preset: i,
    session: c
  }), u)
    try {
      const y = await fromUuid(u);
      y && typeof y.execute == "function" && await y.execute({
        puzzle: i,
        session: c,
        puzzleId: o,
        journalId: o,
        status: s
      });
    } catch (y) {
      console.error(`[${Zt}] Failed to execute linked macro ${u}`, y);
    }
}
async function tx(s) {
  var z;
  const i = ba();
  if (!i) return;
  const c = Vc(s.puzzleId);
  if (!c) return;
  const { preset: o, meta: u } = c, f = s.mode === "shared" ? u.sharedSession ?? Nt(o) : ((z = u.individualSessions) == null ? void 0 : z[s.sessionOwnerId]) ?? Nt(o), m = xg(o, f, s.action), g = s.mode === "shared" ? { ...u, sharedSession: m.session } : {
    ...u,
    individualSessions: {
      ...u.individualSessions ?? {},
      [s.sessionOwnerId]: m.session
    }
  };
  await Rc(c.id, g);
  const v = {
    puzzleId: c.id,
    journalId: c.id,
    mode: s.mode,
    sessionOwnerId: s.sessionOwnerId,
    preset: o,
    session: m.session
  };
  if (i.socket.emit(pt, "stateUpdate", v, { includeSelf: !0 }), m.transition) {
    const x = m.transition === "solved" ? u.onSolveMacroUuid : u.onFailMacroUuid;
    await ex(
      m.transition,
      o,
      m.session,
      c.id,
      x
    );
  }
}
function Tr(s) {
  const i = q0.catch(() => {
  }).then(() => tx(s));
  return q0 = i, i;
}
function ax() {
  const s = ba();
  if (!s)
    return console.error(
      `[${Zt}] Required library "${Jd}" is missing or not initialized.`
    ), !1;
  for (const i of vd)
    i();
  return vd = [], vd.push(
    s.socket.registerHandler(pt, "launch", (i) => {
      if (!i || typeof i != "object") return;
      const c = i, o = dl(c);
      o && (na == null || na.onLaunch({ ...c, puzzleId: o }));
    }),
    s.socket.registerHandler(pt, "stateUpdate", (i) => {
      if (!i || typeof i != "object") return;
      const c = i, o = dl(c);
      o && (na == null || na.onSync({ ...c, puzzleId: o }));
    }),
    s.socket.registerHandler(pt, "action", (i) => {
      if (!kr() || !i || typeof i != "object") return;
      const c = i, o = dl(c);
      o && Tr({
        puzzleId: o,
        mode: c.mode,
        sessionOwnerId: c.sessionOwnerId,
        action: c.action
      });
    }),
    s.socket.registerHandler(pt, "revealHint", (i, c) => {
      if (!kr() || !_r(c) || !i || typeof i != "object") return;
      const o = i, u = dl(o);
      u && Tr({
        puzzleId: u,
        mode: o.mode,
        sessionOwnerId: o.sessionOwnerId,
        action: { type: "REVEAL_HINT" }
      });
    }),
    s.socket.registerHandler(pt, "reset", (i, c) => {
      if (!kr() || !_r(c) || !i || typeof i != "object") return;
      const o = i, u = dl(o);
      u && Tr({
        puzzleId: u,
        mode: o.mode,
        sessionOwnerId: o.sessionOwnerId,
        action: { type: "RESET" }
      });
    }),
    s.socket.registerHandler(pt, "forceSolve", (i, c) => {
      if (!kr() || !_r(c) || !i || typeof i != "object") return;
      const o = i, u = dl(o);
      u && Tr({
        puzzleId: u,
        mode: o.mode,
        sessionOwnerId: o.sessionOwnerId,
        action: { type: "FORCE_SOLVE" }
      });
    }),
    s.socket.registerHandler(pt, "lockToggle", (i, c) => {
      if (!kr() || !_r(c) || !i || typeof i != "object") return;
      const o = i, u = dl(o);
      u && Tr({
        puzzleId: u,
        mode: o.mode,
        sessionOwnerId: o.sessionOwnerId,
        action: { type: "SET_LOCKED", locked: !!o.locked }
      });
    }),
    s.socket.registerHandler(pt, "closePuzzle", (i, c) => {
      if (!_r(c)) return;
      const o = i && typeof i == "object" ? i : {};
      na == null || na.onClose(o);
    })
  ), !0;
}
async function lx(s) {
  const i = ba();
  if (!i) {
    ui.notifications.error("Tabletop Artifacts Lib is required to sync puzzle actions.");
    return;
  }
  const c = {
    puzzleId: s.puzzleId,
    journalId: s.puzzleId,
    mode: s.mode,
    sessionOwnerId: s.sessionOwnerId,
    actorUserId: game.user.id
  };
  switch (s.action.type) {
    case "REVEAL_HINT":
      i.socket.emit(pt, "revealHint", c, { includeSelf: !0 });
      return;
    case "RESET":
      i.socket.emit(pt, "reset", c, { includeSelf: !0 });
      return;
    case "FORCE_SOLVE":
      i.socket.emit(pt, "forceSolve", c, { includeSelf: !0 });
      return;
    case "SET_LOCKED": {
      const o = {
        ...c,
        locked: s.action.locked
      };
      i.socket.emit(pt, "lockToggle", o, { includeSelf: !0 });
      return;
    }
    default: {
      const o = {
        ...c,
        action: s.action
      };
      i.socket.emit(pt, "action", o, { includeSelf: !0 });
    }
  }
}
function V0(s) {
  if (!game.user.isGM) return;
  const i = ba();
  if (!i) return;
  const c = Vc(s);
  if (!c) return;
  const { preset: o, meta: u } = c, f = u.sharedSession ?? Nt(o), m = {
    puzzleId: c.id,
    journalId: c.id,
    mode: "shared",
    sessionOwnerId: "shared",
    preset: o,
    session: f
  };
  if (i.socket.emit(pt, "stateUpdate", m, { includeSelf: !0 }), u.individualSessions)
    for (const [g, v] of Object.entries(u.individualSessions)) {
      const z = {
        puzzleId: c.id,
        journalId: c.id,
        mode: "individual",
        sessionOwnerId: g,
        preset: o,
        session: v
      };
      i.socket.emit(pt, "stateUpdate", z, { includeSelf: !0 });
    }
}
async function kg(s) {
  if (!game.user.isGM) {
    ui.notifications.warn("Only the GM can launch Puzzle Forge popouts.");
    return;
  }
  const i = ba();
  if (!i) {
    ui.notifications.error("Tabletop Artifacts Lib is required to launch Puzzle Forge popouts.");
    return;
  }
  const c = dl(s);
  if (!c) {
    ui.notifications.error("No puzzle ID provided.");
    return;
  }
  const o = Vc(c);
  if (!o) {
    ui.notifications.error("Puzzle not found in World Settings.");
    return;
  }
  const { preset: u, meta: f } = o;
  if (s.mode === "shared") {
    const g = f.sharedSession ?? Nt(u);
    f.sharedSession || await Rc(o.id, { ...f, sharedSession: g });
    const v = {
      puzzleId: o.id,
      journalId: o.id,
      mode: "shared",
      targetUserIds: s.targetUserIds,
      preset: u,
      session: g,
      sessionOwnerId: "shared"
    };
    i.socket.emit(pt, "launch", v, {
      includeSelf: !0,
      targetUserIds: s.targetUserIds
    });
    return;
  }
  const m = { ...f.individualSessions ?? {} };
  for (const g of s.targetUserIds)
    m[g] || (m[g] = Nt(u));
  await Rc(o.id, { ...f, individualSessions: m });
  for (const g of s.targetUserIds) {
    const v = {
      puzzleId: o.id,
      journalId: o.id,
      mode: "individual",
      targetUserIds: [g],
      preset: u,
      session: m[g],
      sessionOwnerId: g
    };
    i.socket.emit(pt, "launch", v, {
      includeSelf: !0,
      targetUserIds: [g]
    });
  }
}
function nx(s) {
  if (!game.user.isGM) {
    ui.notifications.warn("Only the GM can close Puzzle Forge popouts.");
    return;
  }
  const i = s ? { puzzleId: s, journalId: s } : {}, c = ba();
  if (!c) {
    na == null || na.onClose(i);
    return;
  }
  c.socket.emit(pt, "closePuzzle", i, { includeSelf: !0 });
}
const Hr = /* @__PURE__ */ new Map();
let vc = null;
function Fd(s, i) {
  return `${s}:${i}`;
}
function ix(s) {
  class i extends s {
    constructor(u) {
      const f = u.puzzleId || u.journalId || u.preset.id;
      super({
        id: `puzzle-forge-popout-${f}-${u.sessionOwnerId}`,
        window: {
          title: `${u.preset.title}${u.mode === "individual" ? " (Individual)" : ""}`
        }
      });
      Na(this, "puzzleId");
      Na(this, "mode");
      Na(this, "sessionOwnerId");
      Na(this, "preset");
      Na(this, "session");
      Na(this, "renderer", null);
      this.puzzleId = f, this.mode = u.mode, this.sessionOwnerId = u.sessionOwnerId, this.preset = u.preset, this.session = u.session;
    }
    async _renderHTML() {
      const u = document.createElement("div");
      u.className = "pf-foundry-mount";
      const f = `${this.preset.title}${this.mode === "individual" ? " (Individual)" : ""}`, { frame: m } = this.buildChromelessFrame({
        title: f,
        showTitle: !0,
        body: u,
        onClose: () => {
          this.close();
        }
      });
      return m;
    }
    _replaceHTML(u, f) {
      f.replaceChildren(u);
    }
    _onRender() {
      var m, g, v;
      this.applyTheme(this.element, this.preset.themeId, this.preset.customCssVars), this.setChromeless(this.element, !0);
      const u = (m = this.element) == null ? void 0 : m.querySelector(".artifact-chromeless-header");
      this.attachChromelessInteractions(this.element, u, {
        enableEsc: !0,
        onClose: () => {
          this.close();
        }
      });
      const f = (g = this.element) == null ? void 0 : g.querySelector(".pf-foundry-mount");
      f && ((v = this.renderer) == null || v.destroy(), this.renderer = Sg(f, {
        preset: this.preset,
        session: this.session,
        viewMode: game.user.isGM ? "gm" : "player",
        onAction: (z) => {
          lx({
            puzzleId: this.puzzleId,
            mode: this.mode,
            sessionOwnerId: this.sessionOwnerId,
            action: z
          });
        }
      }));
    }
    getPuzzleId() {
      return this.puzzleId;
    }
    syncState(u, f) {
      var m;
      this.preset = u, this.session = f, this.applyTheme(this.element, u.themeId, u.customCssVars), (m = this.renderer) == null || m.update({
        preset: u,
        session: f,
        viewMode: game.user.isGM ? "gm" : "player"
      });
    }
    _onClose(u) {
      var f;
      (f = this.renderer) == null || f.destroy(), this.renderer = null, Hr.delete(Fd(this.puzzleId, this.sessionOwnerId)), super._onClose(u);
    }
  }
  return Na(i, "DEFAULT_OPTIONS", {
    id: "puzzle-forge-popout",
    classes: ["artifact-popout-shell", "puzzle-forge-window"],
    tag: "div",
    window: {
      title: "Puzzle Forge",
      icon: "fa-solid fa-puzzle-piece",
      resizable: !0
    },
    position: {
      width: 640,
      height: "auto"
    }
  }), i;
}
function _g() {
  if (vc) return vc;
  const s = ba();
  return s != null && s.ArtifactPopoutShell ? (vc = ix(s.ArtifactPopoutShell), vc) : null;
}
function rx(s) {
  const i = s.puzzleId || s.journalId || s.preset.id, c = Fd(i, s.sessionOwnerId), o = Hr.get(c);
  if (o)
    return o.syncState(s.preset, s.session), o.render({ force: !0 }), o;
  const u = _g();
  if (!u)
    return ui.notifications.error(
      "Tabletop Artifacts Lib must be enabled to open Puzzle Forge popouts."
    ), null;
  const f = new u({ ...s, puzzleId: i });
  return Hr.set(c, f), f.render({ force: !0 }), f;
}
function sx(s, i, c, o) {
  const u = Hr.get(Fd(s, i));
  u && u.syncState(c, o);
}
function cx(s) {
  const i = Array.from(Hr.values());
  for (const c of i)
    (!s || c.getPuzzleId() === s) && c.close();
}
function ox(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var bd = { exports: {} }, ze = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var G0;
function ux() {
  if (G0) return ze;
  G0 = 1;
  var s = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), m = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), z = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), M = Symbol.for("react.view_transition"), O = Symbol.iterator;
  function F(S) {
    return S === null || typeof S != "object" ? null : (S = O && S[O] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var q = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, B = Object.assign, j = {};
  function R(S, Y, ae) {
    this.props = S, this.context = Y, this.refs = j, this.updater = ae || q;
  }
  R.prototype.isReactComponent = {}, R.prototype.setState = function(S, Y) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, Y, "setState");
  }, R.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function $() {
  }
  $.prototype = R.prototype;
  function H(S, Y, ae) {
    this.props = S, this.context = Y, this.refs = j, this.updater = ae || q;
  }
  var Q = H.prototype = new $();
  Q.constructor = H, B(Q, R.prototype), Q.isPureReactComponent = !0;
  var Z = Array.isArray;
  function D() {
  }
  var G = { H: null, A: null, T: null, S: null }, K = Object.prototype.hasOwnProperty;
  function V(S, Y, ae) {
    var pe = ae.ref;
    return {
      $$typeof: s,
      type: S,
      key: Y,
      ref: pe !== void 0 ? pe : null,
      props: ae
    };
  }
  function P(S, Y) {
    return V(S.type, Y, S.props);
  }
  function J(S) {
    return typeof S == "object" && S !== null && S.$$typeof === s;
  }
  function ue(S) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(ae) {
      return Y[ae];
    });
  }
  var de = /\/+/g;
  function ne(S, Y) {
    return typeof S == "object" && S !== null && S.key != null ? ue("" + S.key) : Y.toString(36);
  }
  function X(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(D, D) : (S.status = "pending", S.then(
          function(Y) {
            S.status === "pending" && (S.status = "fulfilled", S.value = Y);
          },
          function(Y) {
            S.status === "pending" && (S.status = "rejected", S.reason = Y);
          }
        )), S.status) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function ce(S, Y, ae, pe, Ae) {
    var Te = typeof S;
    (Te === "undefined" || Te === "boolean") && (S = null);
    var Ne = !1;
    if (S === null) Ne = !0;
    else
      switch (Te) {
        case "bigint":
        case "string":
        case "number":
          Ne = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case s:
            case i:
              Ne = !0;
              break;
            case x:
              return Ne = S._init, ce(
                Ne(S._payload),
                Y,
                ae,
                pe,
                Ae
              );
          }
      }
    if (Ne)
      return Ae = Ae(S), Ne = pe === "" ? "." + ne(S, 0) : pe, Z(Ae) ? (ae = "", Ne != null && (ae = Ne.replace(de, "$&/") + "/"), ce(Ae, Y, ae, "", function(ya) {
        return ya;
      })) : Ae != null && (J(Ae) && (Ae = P(
        Ae,
        ae + (Ae.key == null || S && S.key === Ae.key ? "" : ("" + Ae.key).replace(
          de,
          "$&/"
        ) + "/") + Ne
      )), Y.push(Ae)), 1;
    Ne = 0;
    var re = pe === "" ? "." : pe + ":";
    if (Z(S))
      for (var be = 0; be < S.length; be++)
        pe = S[be], Te = re + ne(pe, be), Ne += ce(
          pe,
          Y,
          ae,
          Te,
          Ae
        );
    else if (be = F(S), typeof be == "function")
      for (S = be.call(S), be = 0; !(pe = S.next()).done; )
        pe = pe.value, Te = re + ne(pe, be++), Ne += ce(
          pe,
          Y,
          ae,
          Te,
          Ae
        );
    else if (Te === "object") {
      if (typeof S.then == "function")
        return ce(
          X(S),
          Y,
          ae,
          pe,
          Ae
        );
      throw Y = String(S), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ne;
  }
  function fe(S, Y, ae) {
    if (S == null) return S;
    var pe = [], Ae = 0;
    return ce(S, pe, "", "", function(Te) {
      return Y.call(ae, Te, Ae++);
    }), pe;
  }
  function Ee(S) {
    if (S._status === -1) {
      var Y = S._result, ae = Y();
      ae.then(
        function(pe) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = pe, ae.status === void 0 && (ae.status = "fulfilled", ae.value = pe));
        },
        function(pe) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = pe, ae.status === void 0 && (ae.status = "rejected", ae.reason = pe));
        }
      ), S._status === -1 && (S._status = 0, S._result = ae);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var ee = typeof reportError == "function" ? reportError : function(S) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
        error: S
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", S);
      return;
    }
    console.error(S);
  };
  function Pe(S) {
    var Y = G.T, ae = {};
    ae.types = Y !== null ? Y.types : null, G.T = ae;
    try {
      var pe = S(), Ae = G.S;
      Ae !== null && Ae(ae, pe), typeof pe == "object" && pe !== null && typeof pe.then == "function" && pe.then(D, ee);
    } catch (Te) {
      ee(Te);
    } finally {
      Y !== null && ae.types !== null && (Y.types = ae.types), G.T = Y;
    }
  }
  function Dt(S) {
    var Y = G.T;
    if (Y !== null) {
      var ae = Y.types;
      ae === null ? Y.types = [S] : ae.indexOf(S) === -1 && ae.push(S);
    } else Pe(Dt.bind(null, S));
  }
  var jt = {
    map: fe,
    forEach: function(S, Y, ae) {
      fe(
        S,
        function() {
          Y.apply(this, arguments);
        },
        ae
      );
    },
    count: function(S) {
      var Y = 0;
      return fe(S, function() {
        Y++;
      }), Y;
    },
    toArray: function(S) {
      return fe(S, function(Y) {
        return Y;
      }) || [];
    },
    only: function(S) {
      if (!J(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return ze.Activity = y, ze.Children = jt, ze.Component = R, ze.Fragment = c, ze.Profiler = u, ze.PureComponent = H, ze.StrictMode = o, ze.Suspense = v, ze.ViewTransition = M, ze.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, ze.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return G.H.useMemoCache(S);
    }
  }, ze.addTransitionType = Dt, ze.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, ze.cacheSignal = function() {
    return null;
  }, ze.cloneElement = function(S, Y, ae) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var pe = B({}, S.props), Ae = S.key;
    if (Y != null)
      for (Te in Y.key !== void 0 && (Ae = "" + Y.key), Y)
        !K.call(Y, Te) || Te === "key" || Te === "__self" || Te === "__source" || Te === "ref" && Y.ref === void 0 || (pe[Te] = Y[Te]);
    var Te = arguments.length - 2;
    if (Te === 1) pe.children = ae;
    else if (1 < Te) {
      for (var Ne = Array(Te), re = 0; re < Te; re++)
        Ne[re] = arguments[re + 2];
      pe.children = Ne;
    }
    return V(S.type, Ae, pe);
  }, ze.createContext = function(S) {
    return S = {
      $$typeof: m,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: f,
      _context: S
    }, S;
  }, ze.createElement = function(S, Y, ae) {
    var pe, Ae = {}, Te = null;
    if (Y != null)
      for (pe in Y.key !== void 0 && (Te = "" + Y.key), Y)
        K.call(Y, pe) && pe !== "key" && pe !== "__self" && pe !== "__source" && (Ae[pe] = Y[pe]);
    var Ne = arguments.length - 2;
    if (Ne === 1) Ae.children = ae;
    else if (1 < Ne) {
      for (var re = Array(Ne), be = 0; be < Ne; be++)
        re[be] = arguments[be + 2];
      Ae.children = re;
    }
    if (S && S.defaultProps)
      for (pe in Ne = S.defaultProps, Ne)
        Ae[pe] === void 0 && (Ae[pe] = Ne[pe]);
    return V(S, Te, Ae);
  }, ze.createRef = function() {
    return { current: null };
  }, ze.forwardRef = function(S) {
    return { $$typeof: g, render: S };
  }, ze.isValidElement = J, ze.lazy = function(S) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: S },
      _init: Ee
    };
  }, ze.memo = function(S, Y) {
    return {
      $$typeof: z,
      type: S,
      compare: Y === void 0 ? null : Y
    };
  }, ze.startTransition = Pe, ze.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, ze.use = function(S) {
    return G.H.use(S);
  }, ze.useActionState = function(S, Y, ae) {
    return G.H.useActionState(S, Y, ae);
  }, ze.useCallback = function(S, Y) {
    return G.H.useCallback(S, Y);
  }, ze.useContext = function(S) {
    return G.H.useContext(S);
  }, ze.useDebugValue = function() {
  }, ze.useDeferredValue = function(S, Y) {
    return G.H.useDeferredValue(S, Y);
  }, ze.useEffect = function(S, Y) {
    return G.H.useEffect(S, Y);
  }, ze.useEffectEvent = function(S) {
    return G.H.useEffectEvent(S);
  }, ze.useId = function() {
    return G.H.useId();
  }, ze.useImperativeHandle = function(S, Y, ae) {
    return G.H.useImperativeHandle(S, Y, ae);
  }, ze.useInsertionEffect = function(S, Y) {
    return G.H.useInsertionEffect(S, Y);
  }, ze.useLayoutEffect = function(S, Y) {
    return G.H.useLayoutEffect(S, Y);
  }, ze.useMemo = function(S, Y) {
    return G.H.useMemo(S, Y);
  }, ze.useOptimistic = function(S, Y) {
    return G.H.useOptimistic(S, Y);
  }, ze.useReducer = function(S, Y, ae) {
    return G.H.useReducer(S, Y, ae);
  }, ze.useRef = function(S) {
    return G.H.useRef(S);
  }, ze.useState = function(S) {
    return G.H.useState(S);
  }, ze.useSyncExternalStore = function(S, Y, ae) {
    return G.H.useSyncExternalStore(
      S,
      Y,
      ae
    );
  }, ze.useTransition = function() {
    return G.H.useTransition();
  }, ze.version = "19.3.1", ze;
}
var $0;
function Pd() {
  return $0 || ($0 = 1, bd.exports = ux()), bd.exports;
}
var I = Pd();
const dx = /* @__PURE__ */ ox(I);
var yd = { exports: {} }, Nr = {}, xd = { exports: {} }, zd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Z0;
function fx() {
  return Z0 || (Z0 = 1, (function(s) {
    function i(X, ce) {
      var fe = X.length;
      X.push(ce);
      e: for (; 0 < fe; ) {
        var Ee = fe - 1 >>> 1, ee = X[Ee];
        if (0 < u(ee, ce))
          X[Ee] = ce, X[fe] = ee, fe = Ee;
        else break e;
      }
    }
    function c(X) {
      return X.length === 0 ? null : X[0];
    }
    function o(X) {
      if (X.length === 0) return null;
      var ce = X[0], fe = X.pop();
      if (fe !== ce) {
        X[0] = fe;
        e: for (var Ee = 0, ee = X.length, Pe = ee >>> 1; Ee < Pe; ) {
          var Dt = 2 * (Ee + 1) - 1, jt = X[Dt], S = Dt + 1, Y = X[S];
          if (0 > u(jt, fe))
            S < ee && 0 > u(Y, jt) ? (X[Ee] = Y, X[S] = fe, Ee = S) : (X[Ee] = jt, X[Dt] = fe, Ee = Dt);
          else if (S < ee && 0 > u(Y, fe))
            X[Ee] = Y, X[S] = fe, Ee = S;
          else break e;
        }
      }
      return ce;
    }
    function u(X, ce) {
      var fe = X.sortIndex - ce.sortIndex;
      return fe !== 0 ? fe : X.id - ce.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      s.unstable_now = function() {
        return f.now();
      };
    } else {
      var m = Date, g = m.now();
      s.unstable_now = function() {
        return m.now() - g;
      };
    }
    var v = [], z = [], x = 1, y = null, M = 3, O = !1, F = !1, q = !1, B = !1, j = typeof setTimeout == "function" ? setTimeout : null, R = typeof clearTimeout == "function" ? clearTimeout : null, $ = typeof setImmediate < "u" ? setImmediate : null;
    function H(X) {
      for (var ce = c(z); ce !== null; ) {
        if (ce.callback === null) o(z);
        else if (ce.startTime <= X)
          o(z), ce.sortIndex = ce.expirationTime, i(v, ce);
        else break;
        ce = c(z);
      }
    }
    function Q(X) {
      if (q = !1, H(X), !F)
        if (c(v) !== null)
          F = !0, Z || (Z = !0, J());
        else {
          var ce = c(z);
          ce !== null && ne(Q, ce.startTime - X);
        }
    }
    var Z = !1, D = -1, G = 5, K = -1;
    function V() {
      return B ? !0 : !(s.unstable_now() - K < G);
    }
    function P() {
      if (B = !1, Z) {
        var X = s.unstable_now();
        K = X;
        var ce = !0;
        try {
          e: {
            F = !1, q && (q = !1, R(D), D = -1), O = !0;
            var fe = M;
            try {
              t: {
                for (H(X), y = c(v); y !== null && !(y.expirationTime > X && V()); ) {
                  var Ee = y.callback;
                  if (typeof Ee == "function") {
                    y.callback = null, M = y.priorityLevel;
                    var ee = Ee(
                      y.expirationTime <= X
                    );
                    if (X = s.unstable_now(), typeof ee == "function") {
                      y.callback = ee, H(X), ce = !0;
                      break t;
                    }
                    y === c(v) && o(v), H(X);
                  } else o(v);
                  y = c(v);
                }
                if (y !== null) ce = !0;
                else {
                  var Pe = c(z);
                  Pe !== null && ne(
                    Q,
                    Pe.startTime - X
                  ), ce = !1;
                }
              }
              break e;
            } finally {
              y = null, M = fe, O = !1;
            }
            ce = void 0;
          }
        } finally {
          ce ? J() : Z = !1;
        }
      }
    }
    var J;
    if (typeof $ == "function")
      J = function() {
        $(P);
      };
    else if (typeof MessageChannel < "u") {
      var ue = new MessageChannel(), de = ue.port2;
      ue.port1.onmessage = P, J = function() {
        de.postMessage(null);
      };
    } else
      J = function() {
        j(P, 0);
      };
    function ne(X, ce) {
      D = j(function() {
        X(s.unstable_now());
      }, ce);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, s.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < X ? Math.floor(1e3 / X) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, s.unstable_next = function(X) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var ce = 3;
          break;
        default:
          ce = M;
      }
      var fe = M;
      M = ce;
      try {
        return X();
      } finally {
        M = fe;
      }
    }, s.unstable_requestPaint = function() {
      B = !0;
    }, s.unstable_runWithPriority = function(X, ce) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var fe = M;
      M = X;
      try {
        return ce();
      } finally {
        M = fe;
      }
    }, s.unstable_scheduleCallback = function(X, ce, fe) {
      var Ee = s.unstable_now();
      switch (typeof fe == "object" && fe !== null ? (fe = fe.delay, fe = typeof fe == "number" && 0 < fe ? Ee + fe : Ee) : fe = Ee, X) {
        case 1:
          var ee = -1;
          break;
        case 2:
          ee = 250;
          break;
        case 5:
          ee = 1073741823;
          break;
        case 4:
          ee = 1e4;
          break;
        default:
          ee = 5e3;
      }
      return ee = fe + ee, X = {
        id: x++,
        callback: ce,
        priorityLevel: X,
        startTime: fe,
        expirationTime: ee,
        sortIndex: -1
      }, fe > Ee ? (X.sortIndex = fe, i(z, X), c(v) === null && X === c(z) && (q ? (R(D), D = -1) : q = !0, ne(Q, fe - Ee))) : (X.sortIndex = ee, i(v, X), F || O || (F = !0, Z || (Z = !0, J()))), X;
    }, s.unstable_shouldYield = V, s.unstable_wrapCallback = function(X) {
      var ce = M;
      return function() {
        var fe = M;
        M = ce;
        try {
          return X.apply(this, arguments);
        } finally {
          M = fe;
        }
      };
    };
  })(zd)), zd;
}
var I0;
function px() {
  return I0 || (I0 = 1, xd.exports = fx()), xd.exports;
}
var wd = { exports: {} }, kt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Y0;
function hx() {
  if (Y0) return kt;
  Y0 = 1;
  var s = Pd();
  function i(x) {
    var y = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var M = 2; M < arguments.length; M++)
        y += "&args[]=" + encodeURIComponent(arguments[M]);
    }
    return "Minified React error #" + x + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var o = {
    d: {
      f: c,
      r: function() {
        throw Error(i(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, u = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), m = Symbol.for("react.optimistic_key");
  function g(x, y, M) {
    var O = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: O == null ? null : O === m ? m : "" + O,
      children: x,
      containerInfo: y,
      implementation: M
    };
  }
  var v = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function z(x, y) {
    if (x === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, kt.browser = function(x) {
    return { $$typeof: f, _reason: x };
  }, kt.createPortal = function(x, y) {
    var M = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return g(x, y, null, M);
  }, kt.flushSync = function(x) {
    var y = v.T, M = o.p;
    try {
      if (v.T = null, o.p = 2, x) return x();
    } finally {
      v.T = y, o.p = M, o.d.f();
    }
  }, kt.preconnect = function(x, y) {
    typeof x == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, o.d.C(x, y));
  }, kt.prefetchDNS = function(x) {
    typeof x == "string" && o.d.D(x);
  }, kt.preinit = function(x, y) {
    if (typeof x == "string" && y && typeof y.as == "string") {
      var M = y.as, O = z(M, y.crossOrigin), F = typeof y.integrity == "string" ? y.integrity : void 0, q = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      M === "style" ? o.d.S(
        x,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: O,
          integrity: F,
          fetchPriority: q
        }
      ) : M === "script" && o.d.X(x, {
        crossOrigin: O,
        integrity: F,
        fetchPriority: q,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, kt.preinitModule = function(x, y) {
    if (typeof x == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var M = z(
            y.as,
            y.crossOrigin
          );
          o.d.M(x, {
            crossOrigin: M,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && o.d.M(x);
  }, kt.preload = function(x, y) {
    if (typeof x == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var M = y.as, O = z(M, y.crossOrigin);
      o.d.L(x, M, {
        crossOrigin: O,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      });
    }
  }, kt.preloadModule = function(x, y) {
    if (typeof x == "string")
      if (y) {
        var M = z(y.as, y.crossOrigin);
        o.d.m(x, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: M,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else o.d.m(x);
  }, kt.requestFormReset = function(x) {
    o.d.r(x);
  }, kt.unstable_batchedUpdates = function(x, y) {
    return x(y);
  }, kt.useFormState = function(x, y, M) {
    return v.H.useFormState(x, y, M);
  }, kt.useFormStatus = function() {
    return v.H.useHostTransitionStatus();
  }, kt.version = "19.3.1", kt;
}
var Q0;
function mx() {
  if (Q0) return wd.exports;
  Q0 = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), wd.exports = hx(), wd.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var X0;
function gx() {
  if (X0) return Nr;
  X0 = 1;
  var s = px(), i = Pd(), c = mx();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, a = t; a && !a.alternate; )
      t = a, (t.flags & 4098) !== 0 && (e = t.return), a = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (f(e) !== e)
      throw Error(o(188));
  }
  function z(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var n = a.return;
      if (n === null) break;
      var r = n.alternate;
      if (r === null) {
        if (l = n.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === r.child) {
        for (r = n.child; r; ) {
          if (r === a) return v(n), e;
          if (r === l) return v(n), t;
          r = r.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== l.return) a = n, l = r;
      else {
        for (var d = !1, h = n.child; h; ) {
          if (h === a) {
            d = !0, a = n, l = r;
            break;
          }
          if (h === l) {
            d = !0, l = n, a = r;
            break;
          }
          h = h.sibling;
        }
        if (!d) {
          for (h = r.child; h; ) {
            if (h === a) {
              d = !0, a = r, l = n;
              break;
            }
            if (h === l) {
              d = !0, l = r, a = n;
              break;
            }
            h = h.sibling;
          }
          if (!d) throw Error(o(189));
        }
      }
      if (a.alternate !== l) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? e : t;
  }
  function x(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = x(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function y(e, t, a, l, n, r) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, l, n, r) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        t,
        a,
        l,
        n,
        r
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function M(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function O(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function F(e) {
    var t = [null, null], a = M(e);
    return a === null || q(
      t,
      e,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function q(e, t, a, l) {
    for (; a !== null; ) {
      if (a === t) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && q(
        e,
        t,
        a.child,
        l
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function B(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var j = null, R = null;
  function $(e, t, a) {
    return e === a ? !0 : e === t ? (j = e, !0) : !1;
  }
  function H(e, t, a) {
    return e === a ? (R = e, !1) : e === t ? (R !== null && (j = e), !0) : !1;
  }
  function Q(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Z(e, t, a) {
    for (var l = 0, n = e; n; n = a(n)) l++;
    n = 0;
    for (var r = t; r; r = a(r)) n++;
    for (; 0 < l - n; ) e = a(e), l--;
    for (; 0 < n - l; ) t = a(t), n--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = a(e), t = a(t);
    }
    return null;
  }
  var D = Object.assign, G = Symbol.for("react.element"), K = Symbol.for("react.transitional.element"), V = Symbol.for("react.portal"), P = Symbol.for("react.fragment"), J = Symbol.for("react.strict_mode"), ue = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), ne = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), ce = Symbol.for("react.suspense"), fe = Symbol.for("react.suspense_list"), Ee = Symbol.for("react.memo"), ee = Symbol.for("react.lazy"), Pe = Symbol.for("react.activity"), Dt = Symbol.for("react.legacy_hidden"), jt = Symbol.for("react.memo_cache_sentinel"), S = Symbol.for("react.view_transition"), Y = Symbol.for("react.recoverable"), ae = Symbol.iterator;
  function pe(e) {
    return e === null || typeof e != "object" ? null : (e = ae && e[ae] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ae = Symbol.for("react.client.reference");
  function Te(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ae ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case P:
        return "Fragment";
      case ue:
        return "Profiler";
      case J:
        return "StrictMode";
      case ce:
        return "Suspense";
      case fe:
        return "SuspenseList";
      case Pe:
        return "Activity";
      case S:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case V:
          return "Portal";
        case ne:
          return e.displayName || "Context";
        case de:
          return (e._context.displayName || "Context") + ".Consumer";
        case X:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Ee:
          return t = e.displayName || null, t !== null ? t : Te(e.type) || "Memo";
        case ee:
          t = e._payload, e = e._init;
          try {
            return Te(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ne = Array.isArray, re = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, be = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ya = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, xa = [], Ea = -1;
  function Lt(e) {
    return { current: e };
  }
  function nt(e) {
    0 > Ea || (e.current = xa[Ea], xa[Ea] = null, Ea--);
  }
  function Ye(e, t) {
    Ea++, xa[Ea] = e.current, e.current = t;
  }
  var _t = Lt(null), Xl = Lt(null), Aa = Lt(null), Tn = Lt(null);
  function Nn(e, t) {
    switch (Ye(Aa, t), Ye(Xl, e), Ye(_t, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Rm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Rm(t), e = Dm(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    nt(_t), Ye(_t, e);
  }
  function gl() {
    nt(_t), nt(Xl), nt(Aa);
  }
  function Ti(e) {
    var t = e.memoizedState;
    t !== null && (vi._currentValue = t.memoizedState, Ye(Tn, e)), t = _t.current;
    var a = Dm(t, e.type);
    t !== a && (Ye(Xl, e), Ye(_t, a));
  }
  function Cn(e) {
    Xl.current === e && (nt(_t), nt(Xl)), Tn.current === e && (nt(Tn), vi._currentValue = ya);
  }
  var Ni, Vr;
  function Ma(e) {
    if (Ni === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Ni = t && t[1] || "", Vr = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ni + e + Vr;
  }
  var Ci = !1;
  function jn(e, t) {
    if (!e || Ci) return "";
    Ci = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var U = function() {
                throw Error();
              };
              if (Object.defineProperty(U.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(U, []);
                } catch (te) {
                  var k = te;
                }
                Reflect.construct(e, [], U);
              } else {
                try {
                  U.call();
                } catch (te) {
                  k = te;
                }
                U = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), U = !0, new e();
                } finally {
                  U && (C !== void 0 ? Object.defineProperty(e.prototype, "props", C) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (te) {
                k = te;
              }
              (U = e()) && typeof U.catch == "function" && U.catch(function() {
              });
            }
          } catch (te) {
            if (te && k && typeof te.stack == "string")
              return [te.stack, k.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var r = l.DetermineComponentFrameRoot(), d = r[0], h = r[1];
      if (d && h) {
        var b = d.split(`
`), T = h.split(`
`);
        for (n = l = 0; l < b.length && !b[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < T.length && !T[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === b.length || n === T.length)
          for (l = b.length - 1, n = T.length - 1; 1 <= l && 0 <= n && b[l] !== T[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (b[l] !== T[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || b[l] !== T[n]) {
                  var E = `
` + b[l].replace(" at new ", " at ");
                  return e.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", e.displayName)), E;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      Ci = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? Ma(a) : "";
  }
  function Gr(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ma(e.type);
      case 16:
        return Ma("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ma("Suspense Fallback") : Ma("Suspense");
      case 19:
        return Ma("SuspenseList");
      case 0:
      case 15:
        return jn(e.type, !1);
      case 11:
        return jn(e.type.render, !1);
      case 1:
        return jn(e.type, !0);
      case 31:
        return Ma("Activity");
      case 30:
        return Ma("ViewTransition");
      default:
        return "";
    }
  }
  function A(e) {
    try {
      var t = "", a = null;
      do
        t += Gr(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var ge = Object.prototype.hasOwnProperty, Ue = s.unstable_scheduleCallback, dt = s.unstable_cancelCallback, Kl = s.unstable_shouldYield, Oa = s.unstable_requestPaint, Yt = s.unstable_now, jg = s.unstable_getCurrentPriorityLevel, af = s.unstable_ImmediatePriority, lf = s.unstable_UserBlockingPriority, $r = s.unstable_NormalPriority, Eg = s.unstable_LowPriority, nf = s.unstable_IdlePriority, Ag = s.log, Mg = s.unstable_setDisableYieldValue, ji = null, Qt = null;
  function vl(e) {
    if (typeof Ag == "function" && Mg(e), Qt && typeof Qt.setStrictMode == "function")
      try {
        Qt.setStrictMode(ji, e);
      } catch {
      }
  }
  var Xt = Math.clz32 ? Math.clz32 : Dg, Og = Math.log, Rg = Math.LN2;
  function Dg(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Og(e) / Rg | 0) | 0;
  }
  var Zr = 256, Ir = 262144, Yr = 4194304;
  function Jl(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Qr(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var n = 0, r = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var h = l & 134217727;
    return h !== 0 ? (l = h & ~r, l !== 0 ? n = Jl(l) : (d &= h, d !== 0 ? n = Jl(d) : a || (a = h & ~e, a !== 0 && (n = Jl(a))))) : (h = l & ~r, h !== 0 ? n = Jl(h) : d !== 0 ? n = Jl(d) : a || (a = l & ~e, a !== 0 && (n = Jl(a)))), n === 0 ? 0 : t !== 0 && t !== n && (t & r) === 0 && (r = n & -n, a = t & -t, r >= a || r === 32 && (a & 4194048) !== 0) ? t : n;
  }
  function Ei(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function rf(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var l = 31 - Xt(a), n = 1 << l;
        t |= e[l], a &= ~n;
      }
    return t;
  }
  function Lg(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function sf() {
    var e = Yr;
    return Yr <<= 1, (Yr & 62914560) === 0 && (Yr = 4194304), e;
  }
  function Gc(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ai(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ug(e, t, a, l, n, r) {
    var d = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var h = e.entanglements, b = e.expirationTimes, T = e.hiddenUpdates;
    for (a = d & ~a; 0 < a; ) {
      var E = 31 - Xt(a), U = 1 << E;
      h[E] = 0, b[E] = -1;
      var k = T[E];
      if (k !== null)
        for (T[E] = null, E = 0; E < k.length; E++) {
          var C = k[E];
          C !== null && (C.lane &= -536870913);
        }
      a &= ~U;
    }
    l !== 0 && cf(e, l, 0), r !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= r & ~(d & ~t));
  }
  function cf(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Xt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function of(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - Xt(a), n = 1 << l;
      n & t | e[l] & t && (e[l] |= t), a &= ~n;
    }
  }
  function uf(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : $c(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function $c(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Zc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function df() {
    var e = be.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : b0(e.type));
  }
  function ff(e, t) {
    var a = be.p;
    try {
      return be.p = e, t();
    } finally {
      be.p = a;
    }
  }
  var Ka = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Ka, Ut = "__reactProps$" + Ka, En = "__reactContainer$" + Ka, pf = "__reactEvents$" + Ka, Hg = "__reactListeners$" + Ka, qg = "__reactHandles$" + Ka, hf = "__reactResources$" + Ka, Mi = "__reactMarker$" + Ka, Xr = "__reactLoad$" + Ka;
  function Kr(e) {
    delete e[bt], delete e[Ut], delete e[Hg], delete e[qg];
  }
  function Fl(e) {
    var t;
    if (t = e[bt]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[En] || a[bt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Pm(e); e !== null; ) {
            if (a = e[bt]) return a;
            e = Pm(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function An(e) {
    if (e = e[bt] || e[En]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Oi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Mn(e) {
    var t = e[hf];
    return t || (t = e[hf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ht(e) {
    e[Mi] = !0;
  }
  function mf(e) {
    e[Xr] = void 0;
  }
  var gf = /* @__PURE__ */ new Set(), vf = {};
  function Pl(e, t) {
    On(e, t), On(e + "Capture", t);
  }
  function On(e, t) {
    for (vf[e] = t, e = 0; e < t.length; e++)
      gf.add(t[e]);
  }
  var Bg = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), bf = {}, yf = {};
  function Vg(e) {
    return ge.call(yf, e) ? !0 : ge.call(bf, e) ? !1 : Bg.test(e) ? yf[e] = !0 : (bf[e] = !0, !1);
  }
  var qe = !1;
  function xf() {
    var e = qe;
    return qe = !1, e;
  }
  function Jr(e, t, a) {
    if (Vg(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, a);
      }
  }
  function Fr(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, a);
    }
  }
  function Ja(e, t, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, l);
    }
  }
  function Kt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function zf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Gg(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, r = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(d) {
          a = "" + d, r.call(this, d);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(d) {
          a = "" + d;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Ic(e) {
    if (!e._valueTracker) {
      var t = zf(e) ? "checked" : "value";
      e._valueTracker = Gg(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function wf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = zf(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  var $g = /[\n"\\]/g;
  function ia(e) {
    return e.replace(
      $g,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Yc(e, t, a, l, n, r, d, h) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Kt(t)) : e.value !== "" + Kt(t) && (e.value = "" + Kt(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? d === "number" && e.value == t ? Qc(e, Kt(e.value)) : Qc(e, Kt(t)) : a != null ? Qc(e, Kt(a)) : l != null && e.removeAttribute("value"), n == null && r != null && (e.defaultChecked = !!r), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Kt(h) : e.removeAttribute("name");
  }
  function Sf(e, t, a, l, n, r, d, h) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (e.type = r), t != null || a != null) {
      if (!(r !== "submit" && r !== "reset" || t != null)) {
        Ic(e);
        return;
      }
      a = a != null ? "" + Kt(a) : "", t = t != null ? "" + Kt(t) : a, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = h ? e.checked : !!l, e.defaultChecked = !!l, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), Ic(e);
  }
  function Qc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Rn(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < a.length; n++)
        t["$" + a[n]] = !0;
      for (a = 0; a < e.length; a++)
        n = t.hasOwnProperty("$" + e[a].value), e[a].selected !== n && (e[a].selected = n), n && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Kt(a), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === a) {
          e[n].selected = !0, l && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function kf(e, t, a) {
    if (t != null && (t = "" + Kt(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Kt(a) : "";
  }
  function _f(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(o(92));
        if (Ne(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = Kt(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), Ic(e);
  }
  function Dn(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Zg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Tf(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Zg.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Nf(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", qe = !0);
      for (var n in t)
        l = t[n], t.hasOwnProperty(n) && a[n] !== l && (Tf(e, n, l), qe = !0);
    } else
      for (var r in t)
        t.hasOwnProperty(r) && Tf(e, r, t[r]);
  }
  function Xc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ig = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Yg = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Pr(e) {
    return Yg.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Ra() {
  }
  var Kc = null;
  function Jc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ln = null, Un = null;
  function Cf(e) {
    var t = An(e);
    if (t && (e = t.stateNode)) {
      var a = e[Ut] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Yc(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + ia(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var n = l[Ut] || null;
                if (!n) throw Error(o(90));
                Yc(
                  l,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              l = a[t], l.form === e.form && wf(l);
          }
          break e;
        case "textarea":
          kf(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Rn(e, !!a.multiple, t, !1);
      }
    }
  }
  var Fc = !1;
  function jf(e, t, a) {
    if (Fc) return e(t, a);
    Fc = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Fc = !1, (Ln !== null || Un !== null) && (Ps(), Ln && (t = Ln, e = Un, Un = Ln = null, Cf(t), e)))
        for (t = 0; t < e.length; t++) Cf(e[t]);
    }
  }
  function Ri(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[Ut] || null;
    if (l === null) return null;
    a = l[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        o(231, t, typeof a)
      );
    return a;
  }
  var Fa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Pc = !1;
  if (Fa)
    try {
      var Di = {};
      Object.defineProperty(Di, "passive", {
        get: function() {
          Pc = !0;
        }
      }), window.addEventListener("test", Di, Di), window.removeEventListener("test", Di, Di);
    } catch {
      Pc = !1;
    }
  var bl = null, Wc = null, Wr = null;
  function Ef() {
    if (Wr) return Wr;
    var e, t = Wc, a = t.length, l, n = "value" in bl ? bl.value : bl.textContent, r = n.length;
    for (e = 0; e < a && t[e] === n[e]; e++) ;
    var d = a - e;
    for (l = 1; l <= d && t[a - l] === n[r - l]; l++) ;
    return Wr = n.slice(e, 1 < l ? 1 - l : void 0);
  }
  function es(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ts() {
    return !0;
  }
  function Af() {
    return !1;
  }
  function Et(e) {
    function t(a, l, n, r, d) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = r, this.target = d, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(r) : r[h]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? ts : Af, this.isPropagationStopped = Af, this;
    }
    return D(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = ts);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = ts);
      },
      persist: function() {
      },
      isPersistent: ts
    }), t;
  }
  var yl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, as = Et(yl), Li = D({}, yl, { view: 0, detail: 0 }), Qg = Et(Li), eo, to, Ui, ls = D({}, Li, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: lo,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ui && (Ui && e.type === "mousemove" ? (eo = e.screenX - Ui.screenX, to = e.screenY - Ui.screenY) : to = eo = 0, Ui = e), eo);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : to;
    }
  }), Mf = Et(ls), Xg = D({}, ls, { dataTransfer: 0 }), Kg = Et(Xg), Jg = D({}, Li, { relatedTarget: 0 }), ao = Et(Jg), Fg = D({}, yl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Pg = Et(Fg), Wg = D({}, yl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), ev = Et(Wg), tv = D({}, yl, { data: 0 }), Of = Et(tv), av = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, lv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, nv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function iv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = nv[e]) ? !!t[e] : !1;
  }
  function lo() {
    return iv;
  }
  var rv = D({}, Li, {
    key: function(e) {
      if (e.key) {
        var t = av[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = es(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? lv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: lo,
    charCode: function(e) {
      return e.type === "keypress" ? es(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? es(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), sv = Et(rv), cv = D({}, ls, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Rf = Et(cv), ov = D({}, yl, { submitter: 0 }), uv = Et(ov), dv = D({}, Li, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: lo
  }), fv = Et(dv), pv = D({}, yl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), hv = Et(pv), mv = D({}, ls, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), gv = Et(mv), vv = D({}, yl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), bv = Et(vv), yv = [9, 13, 27, 32], no = Fa && "CompositionEvent" in window, Hi = null;
  Fa && "documentMode" in document && (Hi = document.documentMode);
  var xv = Fa && "TextEvent" in window && !Hi, Df = Fa && (!no || Hi && 8 < Hi && 11 >= Hi), Lf = " ", Uf = !1;
  function Hf(e, t) {
    switch (e) {
      case "keyup":
        return yv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function qf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Hn = !1;
  function zv(e, t) {
    switch (e) {
      case "compositionend":
        return qf(t);
      case "keypress":
        return t.which !== 32 ? null : (Uf = !0, Lf);
      case "textInput":
        return e = t.data, e === Lf && Uf ? null : e;
      default:
        return null;
    }
  }
  function wv(e, t) {
    if (Hn)
      return e === "compositionend" || !no && Hf(e, t) ? (e = Ef(), Wr = Wc = bl = null, Hn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Df && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Sv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Bf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Sv[e.type] : t === "textarea";
  }
  function Vf(e, t, a, l) {
    Ln ? Un ? Un.push(l) : Un = [l] : Ln = l, t = nc(t, "onChange"), 0 < t.length && (a = new as(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var qi = null, Bi = null;
  function kv(e) {
    Cm(e, 0);
  }
  function ns(e) {
    var t = Oi(e);
    if (wf(t)) return e;
  }
  function Gf(e, t) {
    if (e === "change") return t;
  }
  var $f = !1;
  if (Fa) {
    var io;
    if (Fa) {
      var ro = "oninput" in document;
      if (!ro) {
        var Zf = document.createElement("div");
        Zf.setAttribute("oninput", "return;"), ro = typeof Zf.oninput == "function";
      }
      io = ro;
    } else io = !1;
    $f = io && (!document.documentMode || 9 < document.documentMode);
  }
  function If() {
    qi && (qi.detachEvent("onpropertychange", Yf), Bi = qi = null);
  }
  function Yf(e) {
    if (e.propertyName === "value" && ns(Bi)) {
      var t = [];
      Vf(
        t,
        Bi,
        e,
        Jc(e)
      ), jf(kv, t);
    }
  }
  function _v(e, t, a) {
    e === "focusin" ? (If(), qi = t, Bi = a, qi.attachEvent("onpropertychange", Yf)) : e === "focusout" && If();
  }
  function Tv(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ns(Bi);
  }
  function Nv(e, t) {
    if (e === "click") return ns(t);
  }
  function Cv(e, t) {
    if (e === "input" || e === "change")
      return ns(t);
  }
  function jv(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Jt = typeof Object.is == "function" ? Object.is : jv;
  function Vi(e, t) {
    if (Jt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!ge.call(t, n) || !Jt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function so(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Qf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Xf(e, t) {
    var a = Qf(e);
    e = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = e + a.textContent.length, e <= t && l >= t)
          return { node: a, offset: t - e };
        e = l;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Qf(a);
    }
  }
  function Kf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Kf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Jf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = so(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = so(e.document);
    }
    return t;
  }
  function co(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Ev = Fa && "documentMode" in document && 11 >= document.documentMode, qn = null, oo = null, Gi = null, uo = !1;
  function Ff(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    uo || qn == null || qn !== so(l) || (l = qn, "selectionStart" in l && co(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Gi && Vi(Gi, l) || (Gi = l, l = nc(oo, "onSelect"), 0 < l.length && (t = new as(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = qn)));
  }
  function Wl(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Bn = {
    animationend: Wl("Animation", "AnimationEnd"),
    animationiteration: Wl("Animation", "AnimationIteration"),
    animationstart: Wl("Animation", "AnimationStart"),
    transitionrun: Wl("Transition", "TransitionRun"),
    transitionstart: Wl("Transition", "TransitionStart"),
    transitioncancel: Wl("Transition", "TransitionCancel"),
    transitionend: Wl("Transition", "TransitionEnd")
  }, fo = {}, Pf = {};
  Fa && (Pf = document.createElement("div").style, "AnimationEvent" in window || (delete Bn.animationend.animation, delete Bn.animationiteration.animation, delete Bn.animationstart.animation), "TransitionEvent" in window || delete Bn.transitionend.transition);
  function en(e) {
    if (fo[e]) return fo[e];
    if (!Bn[e]) return e;
    var t = Bn[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Pf)
        return fo[e] = t[a];
    return e;
  }
  var Wf = en("animationend"), ep = en("animationiteration"), tp = en("animationstart"), Av = en("transitionrun"), Mv = en("transitionstart"), Ov = en("transitioncancel"), ap = en("transitionend"), lp = /* @__PURE__ */ new Map(), po = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  po.push("scrollEnd");
  function za(e, t) {
    lp.set(e, t), Pl(t, [e]);
  }
  var Rv = 0;
  function Pa(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = _a.identifierPrefix;
    var a = Rv++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function np(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, a = ri;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = e[a[l]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function Wa(e, t) {
    return e = np(e), t = np(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var is = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, ra = [], Vn = 0, ho = 0;
  function rs() {
    for (var e = Vn, t = ho = Vn = 0; t < e; ) {
      var a = ra[t];
      ra[t++] = null;
      var l = ra[t];
      ra[t++] = null;
      var n = ra[t];
      ra[t++] = null;
      var r = ra[t];
      if (ra[t++] = null, l !== null && n !== null) {
        var d = l.pending;
        d === null ? n.next = n : (n.next = d.next, d.next = n), l.pending = n;
      }
      r !== 0 && ip(a, n, r);
    }
  }
  function ss(e, t, a, l) {
    ra[Vn++] = e, ra[Vn++] = t, ra[Vn++] = a, ra[Vn++] = l, ho |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function mo(e, t, a, l) {
    return ss(e, t, a, l), cs(e);
  }
  function tn(e, t) {
    return ss(e, null, null, t), cs(e);
  }
  function ip(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, r = e.return; r !== null; )
      r.childLanes |= a, l = r.alternate, l !== null && (l.childLanes |= a), r.tag === 22 && (e = r.stateNode, e === null || e._visibility & 1 || (n = !0)), e = r, r = r.return;
    return e.tag === 3 ? (r = e.stateNode, n && t !== null && (n = 31 - Xt(a), e = r.hiddenUpdates, l = e[n], l === null ? e[n] = [t] : l.push(t), t.lane = a | 536870912), r) : null;
  }
  function cs(e) {
    if (50 < ur)
      throw ur = 0, Fs = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Gn = {};
  function Dv(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ht(e, t, a, l) {
    return new Dv(e, t, a, l);
  }
  function go(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function el(e, t) {
    var a = e.alternate;
    return a === null ? (a = Ht(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function rp(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function os(e, t, a, l, n, r) {
    var d = 0;
    if (l = e, typeof l == "function") go(l) && (d = 1);
    else if (typeof l == "string")
      d = oy(
        e,
        a,
        _t.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case Pe:
          return e = Ht(31, a, t, n), e.elementType = Pe, e.lanes = r, e;
        case P:
          return an(a.children, n, r, t);
        case J:
          d = 8, n |= 24;
          break;
        case ue:
          return e = Ht(12, a, t, n | 2), e.elementType = ue, e.lanes = r, e;
        case ce:
          return e = Ht(13, a, t, n), e.elementType = ce, e.lanes = r, e;
        case fe:
          return e = Ht(19, a, t, n), e.elementType = fe, e.lanes = r, e;
        case Dt:
        case S:
          return e = n | 32, e = Ht(30, a, t, e), e.elementType = S, e.lanes = r, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case ne:
                d = 10;
                break e;
              case de:
                d = 9;
                break e;
              case X:
                d = 11;
                break e;
              case Ee:
                d = 14;
                break e;
              case ee:
                d = 16, l = null;
                break e;
            }
          d = 29, a = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Ht(d, a, t, n), t.elementType = e, t.type = l, t.lanes = r, t;
  }
  function an(e, t, a, l) {
    return e = Ht(7, e, l, t), e.lanes = a, e;
  }
  function vo(e, t, a) {
    return e = Ht(6, e, null, t), e.lanes = a, e;
  }
  function sp(e) {
    var t = Ht(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function bo(e, t, a) {
    return t = Ht(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var cp = /* @__PURE__ */ new WeakMap();
  function sa(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = cp.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: A(t)
      }, cp.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: A(t)
    };
  }
  var $n = [], Zn = 0, us = null, $i = 0, ca = [], oa = 0, xl = null, Da = 1, La = "";
  function tl(e, t) {
    $n[Zn++] = $i, $n[Zn++] = us, us = e, $i = t;
  }
  function op(e, t, a) {
    ca[oa++] = Da, ca[oa++] = La, ca[oa++] = xl, xl = e;
    var l = Da;
    e = La;
    var n = 32 - Xt(l) - 1;
    l &= ~(1 << n), a += 1;
    var r = 32 - Xt(t) + n;
    if (30 < r) {
      var d = n - n % 5;
      r = (l & (1 << d) - 1).toString(32), l >>= d, n -= d, Da = 1 << 32 - Xt(t) + n | a << n | l, La = r + e;
    } else
      Da = 1 << r | a << n | l, La = e;
  }
  function ds(e) {
    e.return !== null && (tl(e, 1), op(e, 1, 0));
  }
  function yo(e) {
    for (; e === us; )
      us = $n[--Zn], $n[Zn] = null, $i = $n[--Zn], $n[Zn] = null;
    for (; e === xl; )
      xl = ca[--oa], ca[oa] = null, La = ca[--oa], ca[oa] = null, Da = ca[--oa], ca[oa] = null;
  }
  function up(e, t) {
    ca[oa++] = Da, ca[oa++] = La, ca[oa++] = xl, Da = t.id, La = t.overflow, xl = e;
  }
  var mt = null, Ke = null, _e = !1, zl = null, ua = !1, xo = Error(o(519));
  function wl(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Zi(sa(t, e)), xo;
  }
  function dp(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[bt] = e, t[Ut] = l, a) {
      case "dialog":
        je("cancel", t), je("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        je("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < fr.length; a++)
          je(fr[a], t);
        break;
      case "source":
        je("error", t);
        break;
      case "img":
      case "image":
      case "link":
        je("error", t), je("load", t);
        break;
      case "details":
        je("toggle", t);
        break;
      case "input":
        je("invalid", t), Sf(
          t,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        je("invalid", t);
        break;
      case "textarea":
        je("invalid", t), _f(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || Mm(t.textContent, a) ? (l.popover != null && (je("beforetoggle", t), je("toggle", t)), l.onScroll != null && je("scroll", t), l.onScrollEnd != null && je("scrollend", t), l.onClick != null && (t.onclick = Ra), t = !0) : t = !1, t || wl(e, !0);
  }
  function fs(e) {
    for (mt = e.return; mt; )
      switch (mt.tag) {
        case 5:
        case 31:
        case 13:
          ua = !1;
          return;
        case 27:
        case 3:
          ua = !0;
          return;
        default:
          mt = mt.return;
      }
  }
  function In(e) {
    if (e !== mt) return !1;
    if (!_e) return fs(e), _e = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Ju(e.type, e.memoizedProps)), a = !a), a && Ke && wl(e), fs(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ke = Fm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ke = Fm(e);
    } else
      t === 27 ? (t = Ke, Hl(e.type) ? (e = id, id = null, Ke = e) : Ke = t) : Ke = mt ? fa(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ln() {
    Ke = mt = null, _e = !1;
  }
  function zo() {
    var e = zl;
    return e !== null && (Vt === null ? Vt = e : Vt.push.apply(
      Vt,
      e
    ), zl = null), e;
  }
  function Zi(e) {
    zl === null ? zl = [e] : zl.push(e);
  }
  var wo = Lt(null), nn = null, al = null;
  function Sl(e, t, a) {
    Ye(wo, t._currentValue), t._currentValue = a;
  }
  function ll(e) {
    e._currentValue = wo.current, nt(wo);
  }
  function ps(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function So(e, t, a, l) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var r = n.dependencies;
      if (r !== null) {
        var d = n.child;
        r = r.firstContext;
        e: for (; r !== null; ) {
          var h = r;
          r = n;
          for (var b = 0; b < t.length; b++)
            if (h.context === t[b]) {
              r.lanes |= a, h = r.alternate, h !== null && (h.lanes |= a), ps(
                r.return,
                a,
                e
              ), l || (d = null);
              break e;
            }
          r = h.next;
        }
      } else if (n.tag === 18) {
        if (d = n.return, d === null) throw Error(o(341));
        d.lanes |= a, r = d.alternate, r !== null && (r.lanes |= a), ps(d, a, e), d = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= a, d = n.alternate, d !== null && (d.lanes |= a), ps(
          n.return,
          a,
          e
        ), d = n.child, d = d !== null ? d.sibling : null) : d = n.child;
      if (d !== null) d.return = n;
      else
        for (d = n; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (n = d.sibling, n !== null) {
            n.return = d.return, d = n;
            break;
          }
          d = d.return;
        }
      n = d;
    }
  }
  function rn(e, t, a, l) {
    e = null;
    for (var n = t, r = !1; n !== null; ) {
      if (!r) {
        if ((n.flags & 524288) !== 0) r = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var d = n.alternate;
        if (d === null) throw Error(o(387));
        if (d = d.memoizedProps, d !== null) {
          var h = n.type;
          Jt(n.pendingProps.value, d.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (n === Tn.current) {
        if (d = n.alternate, d === null) throw Error(o(387));
        d.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(vi) : e = [vi]);
      }
      n = n.return;
    }
    return e !== null && So(
      t,
      e,
      a,
      l
    ), t.flags |= 262144, e !== null;
  }
  function hs(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Jt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function sn(e) {
    nn = e, al = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return fp(nn, e);
  }
  function ms(e, t) {
    return nn === null && sn(e), fp(e, t);
  }
  function fp(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, al === null) {
      if (e === null) throw Error(o(308));
      al = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else al = al.next = t;
    return a;
  }
  var Lv = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, Uv = s.unstable_scheduleCallback, Hv = s.unstable_NormalPriority, it = {
    $$typeof: ne,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ko() {
    return {
      controller: new Lv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ii(e) {
    e.refCount--, e.refCount === 0 && Uv(Hv, function() {
      e.controller.abort();
    });
  }
  function pp(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Yi = null;
  function qv(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Qi = null, _o = 0, cn = 0, Yn = null;
  function Bv(e, t) {
    if (Qi === null) {
      var a = Qi = [];
      _o = 0, cn = Vu(), Yn = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return _o++, t.then(hp, hp), t;
  }
  function hp() {
    if (--_o === 0 && (Yi = null, Qi !== null)) {
      Yn !== null && (Yn.status = "fulfilled");
      var e = Qi;
      Qi = null, cn = 0, Yn = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Vv(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        a.push(n);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var n = 0; n < a.length; n++) (0, a[n])(t);
      },
      function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++)
          (0, a[n])(void 0);
      }
    ), l;
  }
  var mp = re.S;
  re.S = function(e, t) {
    if (sm = Yt(), typeof t == "object" && t !== null && typeof t.then == "function" && Bv(e, t), Yi !== null)
      for (var a = di; a !== null; )
        pp(a, Yi), a = a.next;
    if (a = e.types, a !== null) {
      for (var l = di; l !== null; )
        pp(l, a), l = l.next;
      if (cn !== 0) {
        l = Yi, l === null && (l = Yi = []);
        for (var n = 0; n < a.length; n++) {
          var r = a[n];
          l.indexOf(r) === -1 && l.push(r);
        }
      }
    }
    mp !== null && mp(e, t);
  };
  var on = Lt(null);
  function To() {
    var e = on.current;
    return e !== null ? e : Xe.pooledCache;
  }
  function gs(e, t) {
    t === null ? Ye(on, on.current) : Ye(on, t.pool);
  }
  function gp() {
    var e = To();
    return e === null ? null : { parent: it._currentValue, pool: e };
  }
  var Qn = Error(o(460)), No = Error(o(474)), vs = Error(o(542)), bs = { then: function() {
  } };
  function vp(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function bp(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Ra, Ra), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, xp(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Ra, Ra);
        else {
          if (e = Xe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, xp(e), e;
        }
        throw dn = t, Qn;
    }
  }
  function un(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (dn = a, Qn) : a;
    }
  }
  var dn = null;
  function yp() {
    if (dn === null) throw Error(o(459));
    var e = dn;
    return dn = null, e;
  }
  function xp(e) {
    if (e === Qn || e === vs)
      throw Error(o(483));
  }
  var Xn = null, Xi = 0;
  function ys(e) {
    var t = Xi;
    return Xi += 1, Xn === null && (Xn = []), bp(Xn, e, t);
  }
  function kl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function xs(e, t) {
    throw t.$$typeof === G ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function zp(e) {
    function t(_, w) {
      if (e) {
        var N = _.deletions;
        N === null ? (_.deletions = [w], _.flags |= 16) : N.push(w);
      }
    }
    function a(_, w) {
      if (!e) return null;
      for (; w !== null; )
        t(_, w), w = w.sibling;
      return null;
    }
    function l(_) {
      for (var w = /* @__PURE__ */ new Map(); _ !== null; )
        _.key === null ? w.set(_.index, _) : w.set(_.key, _), _ = _.sibling;
      return w;
    }
    function n(_, w) {
      return _ = el(_, w), _.index = 0, _.sibling = null, _;
    }
    function r(_, w, N) {
      return _.index = N, e ? (N = _.alternate, N !== null ? (N = N.index, N < w ? (_.flags |= 2, w) : N) : (_.flags |= 134217730, w)) : (_.flags |= 1048576, w);
    }
    function d(_) {
      return e && _.alternate === null && (_.flags |= 134217730), _;
    }
    function h(_, w, N, L) {
      return w === null || w.tag !== 6 ? (w = vo(N, _.mode, L), w.return = _, w) : (w = n(w, N), w.return = _, w);
    }
    function b(_, w, N, L) {
      var ie = N.type;
      return ie === P ? (_ = E(
        _,
        w,
        N.props.children,
        L,
        N.key
      ), kl(_, N), _) : w !== null && (w.elementType === ie || typeof ie == "object" && ie !== null && ie.$$typeof === ee && un(ie) === w.type) ? (w = n(w, N.props), kl(w, N), w.return = _, w) : (w = os(
        N.type,
        N.key,
        N.props,
        null,
        _.mode,
        L
      ), kl(w, N), w.return = _, w);
    }
    function T(_, w, N, L) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== N.containerInfo || w.stateNode.implementation !== N.implementation ? (w = bo(N, _.mode, L), w.return = _, w) : (w = n(w, N.children || []), w.return = _, w);
    }
    function E(_, w, N, L, ie) {
      return w === null || w.tag !== 7 ? (w = an(
        N,
        _.mode,
        L,
        ie
      ), w.return = _, w) : (w = n(w, N), w.return = _, w);
    }
    function U(_, w, N) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = vo(
          "" + w,
          _.mode,
          N
        ), w.return = _, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case K:
            return N = os(
              w.type,
              w.key,
              w.props,
              null,
              _.mode,
              N
            ), kl(N, w), N.return = _, N;
          case V:
            return w = bo(
              w,
              _.mode,
              N
            ), w.return = _, w;
          case ee:
            return w = un(w), U(_, w, N);
        }
        if (Ne(w) || pe(w))
          return w = an(
            w,
            _.mode,
            N,
            null
          ), w.return = _, w;
        if (typeof w.then == "function")
          return U(_, ys(w), N);
        if (w.$$typeof === ne)
          return U(
            _,
            ms(_, w),
            N
          );
        xs(_, w);
      }
      return null;
    }
    function k(_, w, N, L) {
      var ie = w !== null ? w.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return ie !== null ? null : h(_, w, "" + N, L);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case K:
            return N.key === ie ? b(_, w, N, L) : null;
          case V:
            return N.key === ie ? T(_, w, N, L) : null;
          case ee:
            return N = un(N), k(_, w, N, L);
        }
        if (Ne(N) || pe(N))
          return ie !== null ? null : E(_, w, N, L, null);
        if (typeof N.then == "function")
          return k(
            _,
            w,
            ys(N),
            L
          );
        if (N.$$typeof === ne)
          return k(
            _,
            w,
            ms(_, N),
            L
          );
        xs(_, N);
      }
      return null;
    }
    function C(_, w, N, L, ie) {
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return _ = _.get(N) || null, h(w, _, "" + L, ie);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case K:
            return _ = _.get(
              L.key === null ? N : L.key
            ) || null, b(w, _, L, ie);
          case V:
            return _ = _.get(
              L.key === null ? N : L.key
            ) || null, T(w, _, L, ie);
          case ee:
            return L = un(L), C(
              _,
              w,
              N,
              L,
              ie
            );
        }
        if (Ne(L) || pe(L))
          return _ = _.get(N) || null, E(w, _, L, ie, null);
        if (typeof L.then == "function")
          return C(
            _,
            w,
            N,
            ys(L),
            ie
          );
        if (L.$$typeof === ne)
          return C(
            _,
            w,
            N,
            ms(w, L),
            ie
          );
        xs(w, L);
      }
      return null;
    }
    function te(_, w, N, L) {
      for (var ie = null, Oe = null, me = w, ve = w = 0, ct = null; me !== null && ve < N.length; ve++) {
        me.index > ve ? (ct = me, me = null) : ct = me.sibling;
        var Le = k(
          _,
          me,
          N[ve],
          L
        );
        if (Le === null) {
          me === null && (me = ct);
          break;
        }
        e && me && Le.alternate === null && t(_, me), w = r(Le, w, ve), Oe === null ? ie = Le : Oe.sibling = Le, Oe = Le, me = ct;
      }
      if (ve === N.length)
        return a(_, me), _e && tl(_, ve), ie;
      if (me === null) {
        for (; ve < N.length; ve++)
          me = U(_, N[ve], L), me !== null && (w = r(
            me,
            w,
            ve
          ), Oe === null ? ie = me : Oe.sibling = me, Oe = me);
        return _e && tl(_, ve), ie;
      }
      for (me = l(me); ve < N.length; ve++)
        ct = C(
          me,
          _,
          ve,
          N[ve],
          L
        ), ct !== null && (e && (Le = ct.alternate, Le !== null && me.delete(Le.key === null ? ve : Le.key)), w = r(
          ct,
          w,
          ve
        ), Oe === null ? ie = ct : Oe.sibling = ct, Oe = ct);
      return e && me.forEach(function($l) {
        return t(_, $l);
      }), _e && tl(_, ve), ie;
    }
    function oe(_, w, N, L) {
      if (N == null) throw Error(o(151));
      for (var ie = null, Oe = null, me = w, ve = w = 0, ct = null, Le = N.next(); me !== null && !Le.done; ve++, Le = N.next()) {
        me.index > ve ? (ct = me, me = null) : ct = me.sibling;
        var $l = k(_, me, Le.value, L);
        if ($l === null) {
          me === null && (me = ct);
          break;
        }
        e && me && $l.alternate === null && t(_, me), w = r($l, w, ve), Oe === null ? ie = $l : Oe.sibling = $l, Oe = $l, me = ct;
      }
      if (Le.done)
        return a(_, me), _e && tl(_, ve), ie;
      if (me === null) {
        for (; !Le.done; ve++, Le = N.next())
          Le = U(_, Le.value, L), Le !== null && (w = r(Le, w, ve), Oe === null ? ie = Le : Oe.sibling = Le, Oe = Le);
        return _e && tl(_, ve), ie;
      }
      for (me = l(me); !Le.done; ve++, Le = N.next())
        Le = C(me, _, ve, Le.value, L), Le !== null && (e && (ct = Le.alternate, ct !== null && me.delete(
          ct.key === null ? ve : ct.key
        )), w = r(Le, w, ve), Oe === null ? ie = Le : Oe.sibling = Le, Oe = Le);
      return e && me.forEach(function(zy) {
        return t(_, zy);
      }), _e && tl(_, ve), ie;
    }
    function Se(_, w, N, L) {
      if (typeof N == "object" && N !== null && N.type === P && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case K:
            e: {
              for (var ie = N.key; w !== null; ) {
                if (w.key === ie) {
                  if (ie = N.type, ie === P) {
                    if (w.tag === 7) {
                      a(
                        _,
                        w.sibling
                      ), L = n(
                        w,
                        N.props.children
                      ), kl(L, N), L.return = _, _ = L;
                      break e;
                    }
                  } else if (w.elementType === ie || typeof ie == "object" && ie !== null && ie.$$typeof === ee && un(ie) === w.type) {
                    a(
                      _,
                      w.sibling
                    ), L = n(w, N.props), kl(L, N), L.return = _, _ = L;
                    break e;
                  }
                  a(_, w);
                  break;
                } else t(_, w);
                w = w.sibling;
              }
              N.type === P ? (L = an(
                N.props.children,
                _.mode,
                L,
                N.key
              ), kl(L, N), L.return = _, _ = L) : (L = os(
                N.type,
                N.key,
                N.props,
                null,
                _.mode,
                L
              ), kl(L, N), L.return = _, _ = L);
            }
            return d(_);
          case V:
            e: {
              for (ie = N.key; w !== null; ) {
                if (w.key === ie)
                  if (w.tag === 4 && w.stateNode.containerInfo === N.containerInfo && w.stateNode.implementation === N.implementation) {
                    a(
                      _,
                      w.sibling
                    ), L = n(w, N.children || []), L.return = _, _ = L;
                    break e;
                  } else {
                    a(_, w);
                    break;
                  }
                else t(_, w);
                w = w.sibling;
              }
              L = bo(N, _.mode, L), L.return = _, _ = L;
            }
            return d(_);
          case ee:
            return N = un(N), Se(
              _,
              w,
              N,
              L
            );
        }
        if (Ne(N))
          return te(
            _,
            w,
            N,
            L
          );
        if (pe(N)) {
          if (ie = pe(N), typeof ie != "function") throw Error(o(150));
          return N = ie.call(N), oe(
            _,
            w,
            N,
            L
          );
        }
        if (typeof N.then == "function")
          return Se(
            _,
            w,
            ys(N),
            L
          );
        if (N.$$typeof === ne)
          return Se(
            _,
            w,
            ms(_, N),
            L
          );
        xs(_, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, w !== null && w.tag === 6 ? (a(_, w.sibling), L = n(w, N), L.return = _, _ = L) : (a(_, w), L = vo(N, _.mode, L), L.return = _, _ = L), d(_)) : a(_, w);
    }
    return function(_, w, N, L) {
      try {
        Xi = 0;
        var ie = Se(
          _,
          w,
          N,
          L
        );
        return Xn = null, ie;
      } catch (me) {
        if (me === Qn || me === vs) throw me;
        var Oe = Ht(29, me, null, _.mode);
        return Oe.lanes = L, Oe.return = _, Oe;
      } finally {
      }
    };
  }
  var fn = zp(!0), wp = zp(!1), _l = !1;
  function Co(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function jo(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Tl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Nl(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Be & 2) !== 0) {
      var n = l.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), l.pending = t, t = cs(e), ip(e, null, a), t;
    }
    return ss(e, l, t, a), cs(e);
  }
  function Ki(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, of(e, a);
    }
  }
  function Eo(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, r = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var d = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          r === null ? n = r = d : r = r.next = d, a = a.next;
        } while (a !== null);
        r === null ? n = r = t : r = r.next = t;
      } else n = r = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: r,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Ao = !1;
  function Ji() {
    if (Ao) {
      var e = Yn;
      if (e !== null) throw e;
    }
  }
  function Fi(e, t, a, l) {
    Ao = !1;
    var n = e.updateQueue;
    _l = !1;
    var r = n.firstBaseUpdate, d = n.lastBaseUpdate, h = n.shared.pending;
    if (h !== null) {
      n.shared.pending = null;
      var b = h, T = b.next;
      b.next = null, d === null ? r = T : d.next = T, d = b;
      var E = e.alternate;
      E !== null && (E = E.updateQueue, h = E.lastBaseUpdate, h !== d && (h === null ? E.firstBaseUpdate = T : h.next = T, E.lastBaseUpdate = b));
    }
    if (r !== null) {
      var U = n.baseState;
      d = 0, E = T = b = null, h = r;
      do {
        var k = h.lane & -536870913, C = k !== h.lane;
        if (C ? (Me & k) === k : (l & k) === k) {
          k !== 0 && k === cn && (Ao = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var te = e, oe = h;
            k = t;
            var Se = a;
            switch (oe.tag) {
              case 1:
                if (te = oe.payload, typeof te == "function") {
                  U = te.call(Se, U, k);
                  break e;
                }
                U = te;
                break e;
              case 3:
                te.flags = te.flags & -65537 | 128;
              case 0:
                if (te = oe.payload, k = typeof te == "function" ? te.call(Se, U, k) : te, k == null) break e;
                U = D({}, U, k);
                break e;
              case 2:
                _l = !0;
            }
          }
          k = h.callback, k !== null && (e.flags |= 64, C && (e.flags |= 8192), C = n.callbacks, C === null ? n.callbacks = [k] : C.push(k));
        } else
          C = {
            lane: k,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, E === null ? (T = E = C, b = U) : E = E.next = C, d |= k;
        if (h = h.next, h === null) {
          if (h = n.shared.pending, h === null)
            break;
          C = h, h = C.next, C.next = null, n.lastBaseUpdate = C, n.shared.pending = null;
        }
      } while (!0);
      E === null && (b = U), n.baseState = b, n.firstBaseUpdate = T, n.lastBaseUpdate = E, r === null && (n.shared.lanes = 0), Rl |= d, e.lanes = d, e.memoizedState = U;
    }
  }
  function Sp(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function kp(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Sp(a[e], t);
  }
  var Cl = Lt(null), zs = Lt(0);
  function _p(e, t) {
    e = cl, Ye(zs, e), Ye(Cl, t), cl = e | t.baseLanes;
  }
  function Mo() {
    Ye(zs, cl), Ye(Cl, Cl.current);
  }
  function Oo() {
    cl = zs.current, nt(Cl), nt(zs);
  }
  var xt = Lt(null), Tt = null;
  function jl(e) {
    var t = e.alternate;
    Ye(zt, zt.current & 1), Ye(xt, e), Tt === null && (t === null || Cl.current !== null || t.memoizedState !== null) && (Tt = e);
  }
  function Ro(e) {
    Ye(zt, zt.current), Ye(xt, e), Tt === null && (Tt = e);
  }
  function Tp(e) {
    e.tag === 22 ? (Ye(zt, zt.current), Ye(xt, e), Tt === null && (Tt = e)) : El();
  }
  function El() {
    Ye(zt, zt.current), Ye(xt, xt.current);
  }
  function Ft(e) {
    nt(xt), Tt === e && (Tt = null), nt(zt);
  }
  var zt = Lt(0);
  function Pi(e, t) {
    Ye(xt, xt.current), Ye(zt, t);
  }
  function Do(e) {
    nt(zt), nt(xt), Tt === e && (Tt = null);
  }
  function ws(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || ld(a) || nd(a)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var nl = 0, we = null, Qe = null, rt = null, Ss = !1, Kn = !1, pn = !1, ks = 0, Wi = 0, Jn = null, Gv = 0;
  function tt() {
    throw Error(o(321));
  }
  function Lo(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Jt(e[a], t[a])) return !1;
    return !0;
  }
  function Uo(e, t, a, l, n, r) {
    return nl = r, we = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, re.H = e === null || e.memoizedState === null ? oh : uh, pn = !1, r = a(l, n), pn = !1, Kn && (r = Cp(
      t,
      a,
      l,
      n
    )), Np(e), r;
  }
  function Np(e) {
    re.H = As;
    var t = Qe !== null && Qe.next !== null;
    if (nl = 0, rt = Qe = we = null, Ss = !1, Wi = 0, Jn = null, t) throw Error(o(300));
    e === null || st || (e = e.dependencies, e !== null && hs(e) && (st = !0));
  }
  function Cp(e, t, a, l) {
    we = e;
    var n = 0;
    do {
      if (Kn && (Jn = null), Wi = 0, Kn = !1, 25 <= n) throw Error(o(301));
      if (n += 1, rt = Qe = null, e.updateQueue != null) {
        var r = e.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      re.H = Jv, r = t(a, l);
    } while (Kn);
    return r;
  }
  function $v() {
    var e = re.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? er(t) : t, e = e.useState()[0], (Qe !== null ? Qe.memoizedState : null) !== e && (we.flags |= 1024), t;
  }
  function Ho() {
    var e = ks !== 0;
    return ks = 0, e;
  }
  function qo(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Bo(e) {
    if (Ss) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ss = !1;
    }
    nl = 0, rt = Qe = we = null, Kn = !1, Wi = ks = 0, Jn = null;
  }
  function At() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return rt === null ? we.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function lt() {
    if (Qe === null) {
      var e = we.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Qe.next;
    var t = rt === null ? we.memoizedState : rt.next;
    if (t !== null)
      rt = t, Qe = e;
    else {
      if (e === null)
        throw we.alternate === null ? Error(o(467)) : Error(o(310));
      Qe = e, e = {
        memoizedState: Qe.memoizedState,
        baseState: Qe.baseState,
        baseQueue: Qe.baseQueue,
        queue: Qe.queue,
        next: null
      }, rt === null ? we.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function _s() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function er(e) {
    var t = Wi;
    return Wi += 1, Jn === null && (Jn = []), e = bp(Jn, e, t), t = we, (rt === null ? t.memoizedState : rt.next) === null && (t = t.alternate, re.H = t === null || t.memoizedState === null ? oh : uh), e;
  }
  function Ts(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return er(e);
      if (e.$$typeof === Y) return;
      if (e.$$typeof === ne) return yt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Vo(e) {
    var t = null, a = we.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = we.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = _s(), we.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = jt;
    return t.index++, a;
  }
  function il(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ns(e) {
    var t = lt();
    return Go(t, Qe, e);
  }
  function Go(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = a;
    var n = e.baseQueue, r = l.pending;
    if (r !== null) {
      if (n !== null) {
        var d = n.next;
        n.next = r.next, r.next = d;
      }
      t.baseQueue = n = r, l.pending = null;
    }
    if (r = e.baseState, n === null) e.memoizedState = r;
    else {
      t = n.next;
      var h = d = null, b = null, T = t, E = !1;
      do {
        var U = T.lane & -536870913;
        if (U !== T.lane ? (Me & U) === U : (nl & U) === U) {
          var k = T.revertLane;
          if (k === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }), U === cn && (E = !0);
          else if ((nl & k) === k) {
            T = T.next, k === cn && (E = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: T.revertLane,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }, b === null ? (h = b = U, d = r) : b = b.next = U, we.lanes |= k, Rl |= k;
          U = T.action, pn && a(r, U), r = T.hasEagerState ? T.eagerState : a(r, U);
        } else
          k = {
            lane: U,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, b === null ? (h = b = k, d = r) : b = b.next = k, we.lanes |= U, Rl |= U;
        T = T.next;
      } while (T !== null && T !== t);
      if (b === null ? d = r : b.next = h, !Jt(r, e.memoizedState) && (st = !0, E && (a = Yn, a !== null)))
        throw a;
      e.memoizedState = r, e.baseState = d, e.baseQueue = b, l.lastRenderedState = r;
    }
    return n === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function $o(e) {
    var t = lt(), a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, n = a.pending, r = t.memoizedState;
    if (n !== null) {
      a.pending = null;
      var d = n = n.next;
      do
        r = e(r, d.action), d = d.next;
      while (d !== n);
      Jt(r, t.memoizedState) || (st = !0), t.memoizedState = r, t.baseQueue === null && (t.baseState = r), a.lastRenderedState = r;
    }
    return [r, l];
  }
  function jp(e, t, a) {
    var l = we, n = lt(), r = _e;
    if (r) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = t();
    var d = !Jt(
      (Qe || n).memoizedState,
      a
    );
    if (d && (n.memoizedState = a, st = !0), n = n.queue, Yo(Mp.bind(null, l, n, e), [
      e
    ]), e = n.getSnapshot !== t || d || rt !== null && (rt.memoizedState.tag & 1) !== 0, Fn(
      e ? 9 : 8,
      { destroy: void 0 },
      Ap.bind(null, l, n, a, t),
      null
    ), e) {
      if (l.flags |= 2048, Xe === null) throw Error(o(349));
      r || (nl & 127) !== 0 || Ep(l, t, a);
    }
    return a;
  }
  function Ep(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = we.updateQueue, t === null ? (t = _s(), we.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Ap(e, t, a, l) {
    t.value = a, t.getSnapshot = l, Op(t) && Rp(e);
  }
  function Mp(e, t, a) {
    return a(function() {
      Op(t) && Rp(e);
    });
  }
  function Op(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Jt(e, a);
    } catch {
      return !0;
    }
  }
  function Rp(e) {
    var t = tn(e, 2);
    t !== null && Gt(t, e, 2);
  }
  function Zo(e) {
    var t = At();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), pn) {
        vl(!0);
        try {
          a();
        } finally {
          vl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: il,
      lastRenderedState: e
    }, t;
  }
  function Dp(e, t, a, l) {
    return e.baseState = a, Go(
      e,
      Qe,
      typeof l == "function" ? l : il
    );
  }
  function Zv(e, t, a, l, n) {
    if (Es(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var r = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          r.listeners.push(d);
        }
      };
      re.T !== null ? a(!0) : r.isTransition = !1, l(r), a = t.pending, a === null ? (r.next = t.pending = r, Lp(t, r)) : (r.next = a.next, t.pending = a.next = r);
    }
  }
  function Lp(e, t) {
    var a = t.action, l = t.payload, n = e.state;
    if (t.isTransition) {
      var r = re.T, d = {};
      d.types = r !== null ? r.types : null, re.T = d;
      try {
        var h = a(n, l), b = re.S;
        b !== null && b(d, h), Up(e, t, h);
      } catch (T) {
        Io(e, t, T);
      } finally {
        r !== null && d.types !== null && (r.types = d.types), re.T = r;
      }
    } else
      try {
        r = a(n, l), Up(e, t, r);
      } catch (T) {
        Io(e, t, T);
      }
  }
  function Up(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Hp(e, t, l);
      },
      function(l) {
        return Io(e, t, l);
      }
    ) : Hp(e, t, a);
  }
  function Hp(e, t, a) {
    t.status = "fulfilled", t.value = a, qp(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, Lp(e, a)));
  }
  function Io(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, qp(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function qp(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Bp(e, t) {
    return t;
  }
  function Vp(e, t) {
    if (_e) {
      var a = Xe.formState;
      if (a !== null) {
        e: {
          var l = we;
          if (_e) {
            if (Ke) {
              t: {
                for (var n = Ke, r = ua; n.nodeType !== 8; ) {
                  if (!r) {
                    n = null;
                    break t;
                  }
                  if (n = fa(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                r = n.data, n = r === "F!" || r === "F" ? n : null;
              }
              if (n) {
                Ke = fa(
                  n.nextSibling
                ), l = n.data === "F!";
                break e;
              }
            }
            wl(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = At(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bp,
      lastRenderedState: t
    }, a.queue = l, a = rh.bind(
      null,
      we,
      l
    ), l.dispatch = a, l = Zo(!1), r = Fo.bind(
      null,
      we,
      !1,
      l.queue
    ), l = At(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = n, a = Zv.bind(
      null,
      we,
      n,
      r,
      a
    ), n.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function Gp(e) {
    var t = lt();
    return $p(t, Qe, e);
  }
  function $p(e, t, a) {
    if (t = Go(
      e,
      t,
      Bp
    )[0], e = Ns(il)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = er(t);
      } catch (d) {
        throw d === Qn ? vs : d;
      }
    else l = t;
    t = lt();
    var n = t.queue, r = n.dispatch;
    return a !== t.memoizedState && (we.flags |= 2048, Fn(
      9,
      { destroy: void 0 },
      Iv.bind(null, n, a),
      null
    )), [l, r, e];
  }
  function Iv(e, t) {
    e.action = t;
  }
  function Zp(e) {
    var t = lt(), a = Qe;
    if (a !== null)
      return $p(t, a, e);
    lt(), t = t.memoizedState, a = lt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Fn(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = we.updateQueue, t === null && (t = _s(), we.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function Ip() {
    return lt().memoizedState;
  }
  function Cs(e, t, a, l) {
    var n = At();
    we.flags |= e, n.memoizedState = Fn(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function js(e, t, a, l) {
    var n = lt();
    l = l === void 0 ? null : l;
    var r = n.memoizedState.inst;
    Qe !== null && l !== null && Lo(l, Qe.memoizedState.deps) ? n.memoizedState = Fn(t, r, a, l) : (we.flags |= e, n.memoizedState = Fn(
      1 | t,
      r,
      a,
      l
    ));
  }
  function Yp(e, t) {
    Cs(8390656, 8, e, t);
  }
  function Yo(e, t) {
    js(2048, 8, e, t);
  }
  function Yv(e) {
    we.flags |= 4;
    var t = we.updateQueue;
    if (t === null)
      t = _s(), we.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function Qp(e) {
    var t = lt().memoizedState;
    return Yv({ ref: t, nextImpl: e }), function() {
      if ((Be & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Xp(e, t) {
    return js(4, 2, e, t);
  }
  function Kp(e, t) {
    return js(4, 4, e, t);
  }
  function Jp(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Fp(e, t, a) {
    a = a != null ? a.concat([e]) : null, js(4, 4, Jp.bind(null, t, e), a);
  }
  function Qo() {
  }
  function Pp(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && Lo(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Wp(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && Lo(t, l[1]))
      return l[0];
    if (l = e(), pn) {
      vl(!0);
      try {
        e();
      } finally {
        vl(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function Xo(e, t, a) {
    return a === void 0 || (nl & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = om(), we.lanes |= e, Rl |= e, a);
  }
  function eh(e, t, a, l) {
    return Jt(a, t) ? a : Cl.current !== null ? (e = Xo(e, a, l), Jt(e, t) || (st = !0), e) : (nl & 106) === 0 || (nl & 1073741824) !== 0 && (Me & 261930) === 0 ? (st = !0, e.memoizedState = a) : (e = om(), we.lanes |= e, Rl |= e, t);
  }
  function th(e, t, a, l, n) {
    var r = be.p;
    be.p = r !== 0 && 8 > r ? r : 8;
    var d = re.T, h = {};
    h.types = d !== null ? d.types : null, re.T = h, Fo(e, !1, t, a);
    try {
      var b = n(), T = re.S;
      if (T !== null && T(h, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var E = Vv(
          b,
          l
        );
        tr(
          e,
          t,
          E,
          ta(e)
        );
      } else
        tr(
          e,
          t,
          l,
          ta(e)
        );
    } catch (U) {
      tr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: U },
        ta()
      );
    } finally {
      be.p = r, d !== null && h.types !== null && (d.types = h.types), re.T = d;
    }
  }
  function Qv() {
  }
  function Ko(e, t, a, l) {
    if (e.tag !== 5) throw Error(o(476));
    var n = ah(e).queue;
    th(
      e,
      n,
      t,
      ya,
      a === null ? Qv : function() {
        return lh(e), a(l);
      }
    );
  }
  function ah(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ya,
      baseState: ya,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: il,
        lastRenderedState: ya
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: il,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function lh(e) {
    var t = ah(e);
    t.next === null && (t = e.alternate.memoizedState), tr(
      e,
      t.next.queue,
      {},
      ta()
    );
  }
  function Jo() {
    return yt(vi);
  }
  function nh() {
    return lt().memoizedState;
  }
  function ih() {
    return lt().memoizedState;
  }
  function Xv(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = ta();
          e = Tl(a);
          var l = Nl(t, e, a);
          l !== null && (Gt(l, t, a), Ki(l, t, a)), t = { cache: ko() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Kv(e, t, a) {
    var l = ta();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Es(e) ? sh(t, a) : (a = mo(e, t, a, l), a !== null && (Gt(a, e, l), ch(a, t, l)));
  }
  function rh(e, t, a) {
    var l = ta();
    tr(e, t, a, l);
  }
  function tr(e, t, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Es(e)) sh(t, n);
    else {
      var r = e.alternate;
      if (e.lanes === 0 && (r === null || r.lanes === 0) && (r = t.lastRenderedReducer, r !== null))
        try {
          var d = t.lastRenderedState, h = r(d, a);
          if (n.hasEagerState = !0, n.eagerState = h, Jt(h, d))
            return ss(e, t, n, 0), Xe === null && rs(), !1;
        } catch {
        } finally {
        }
      if (a = mo(e, t, n, l), a !== null)
        return Gt(a, e, l), ch(a, t, l), !0;
    }
    return !1;
  }
  function Fo(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: Vu(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Es(e)) {
      if (t) throw Error(o(479));
    } else
      t = mo(
        e,
        a,
        l,
        2
      ), t !== null && Gt(t, e, 2);
  }
  function Es(e) {
    var t = e.alternate;
    return e === we || t !== null && t === we;
  }
  function sh(e, t) {
    Kn = Ss = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function ch(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, of(e, a);
    }
  }
  var As = {
    readContext: yt,
    use: Ts,
    useCallback: tt,
    useContext: tt,
    useEffect: tt,
    useImperativeHandle: tt,
    useLayoutEffect: tt,
    useInsertionEffect: tt,
    useMemo: tt,
    useReducer: tt,
    useRef: tt,
    useState: tt,
    useDebugValue: tt,
    useDeferredValue: tt,
    useTransition: tt,
    useSyncExternalStore: tt,
    useId: tt,
    useHostTransitionStatus: tt,
    useFormState: tt,
    useActionState: tt,
    useOptimistic: tt,
    useMemoCache: tt,
    useCacheRefresh: tt,
    useEffectEvent: tt
  }, oh = {
    readContext: yt,
    use: Ts,
    useCallback: function(e, t) {
      return At().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: Yp,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Cs(
        4194308,
        4,
        Jp.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Cs(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Cs(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = At();
      t = t === void 0 ? null : t;
      var l = e();
      if (pn) {
        vl(!0);
        try {
          e();
        } finally {
          vl(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = At();
      if (a !== void 0) {
        var n = a(t);
        if (pn) {
          vl(!0);
          try {
            a(t);
          } finally {
            vl(!1);
          }
        }
      } else n = t;
      return l.memoizedState = l.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, l.queue = e, e = e.dispatch = Kv.bind(
        null,
        we,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = At();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Zo(e);
      var t = e.queue, a = rh.bind(null, we, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Qo,
    useDeferredValue: function(e, t) {
      var a = At();
      return Xo(a, e, t);
    },
    useTransition: function() {
      var e = Zo(!1);
      return e = th.bind(
        null,
        we,
        e.queue,
        !0,
        !1
      ), At().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = we, n = At();
      if (_e) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = t(), Xe === null)
          throw Error(o(349));
        (Me & 127) !== 0 || Ep(l, t, a);
      }
      n.memoizedState = a;
      var r = { value: a, getSnapshot: t };
      return n.queue = r, Yp(Mp.bind(null, l, r, e), [
        e
      ]), l.flags |= 2048, Fn(
        9,
        { destroy: void 0 },
        Ap.bind(
          null,
          l,
          r,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = At(), t = Xe.identifierPrefix;
      if (_e) {
        var a = La, l = Da;
        a = (l & ~(1 << 32 - Xt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = ks++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Gv++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Jo,
    useFormState: Vp,
    useActionState: Vp,
    useOptimistic: function(e) {
      var t = At();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Fo.bind(
        null,
        we,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Vo,
    useCacheRefresh: function() {
      return At().memoizedState = Xv.bind(
        null,
        we
      );
    },
    useEffectEvent: function(e) {
      var t = At(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Be & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, uh = {
    readContext: yt,
    use: Ts,
    useCallback: Pp,
    useContext: yt,
    useEffect: Yo,
    useImperativeHandle: Fp,
    useInsertionEffect: Xp,
    useLayoutEffect: Kp,
    useMemo: Wp,
    useReducer: Ns,
    useRef: Ip,
    useState: function() {
      return Ns(il);
    },
    useDebugValue: Qo,
    useDeferredValue: function(e, t) {
      var a = lt();
      return eh(
        a,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ns(il)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : er(e),
        t
      ];
    },
    useSyncExternalStore: jp,
    useId: nh,
    useHostTransitionStatus: Jo,
    useFormState: Gp,
    useActionState: Gp,
    useOptimistic: function(e, t) {
      var a = lt();
      return Dp(a, Qe, e, t);
    },
    useMemoCache: Vo,
    useCacheRefresh: ih,
    useEffectEvent: Qp
  }, Jv = {
    readContext: yt,
    use: Ts,
    useCallback: Pp,
    useContext: yt,
    useEffect: Yo,
    useImperativeHandle: Fp,
    useInsertionEffect: Xp,
    useLayoutEffect: Kp,
    useMemo: Wp,
    useReducer: $o,
    useRef: Ip,
    useState: function() {
      return $o(il);
    },
    useDebugValue: Qo,
    useDeferredValue: function(e, t) {
      var a = lt();
      return Qe === null ? Xo(a, e, t) : eh(
        a,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = $o(il)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : er(e),
        t
      ];
    },
    useSyncExternalStore: jp,
    useId: nh,
    useHostTransitionStatus: Jo,
    useFormState: Zp,
    useActionState: Zp,
    useOptimistic: function(e, t) {
      var a = lt();
      return Qe !== null ? Dp(a, Qe, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Vo,
    useCacheRefresh: ih,
    useEffectEvent: Qp
  };
  function Po(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : D({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Wo = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = ta(), n = Tl(l);
      n.payload = t, a != null && (n.callback = a), t = Nl(e, n, l), t !== null && (Gt(t, e, l), Ki(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = ta(), n = Tl(l);
      n.tag = 1, n.payload = t, a != null && (n.callback = a), t = Nl(e, n, l), t !== null && (Gt(t, e, l), Ki(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = ta(), l = Tl(a);
      l.tag = 2, t != null && (l.callback = t), t = Nl(e, l, a), t !== null && (Gt(t, e, a), Ki(t, e, a));
    }
  };
  function dh(e, t, a, l, n, r, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, r, d) : t.prototype && t.prototype.isPureReactComponent ? !Vi(a, l) || !Vi(n, r) : !0;
  }
  function fh(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && Wo.enqueueReplaceState(t, t.state, null);
  }
  function hn(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = D({}, a));
      for (var n in e)
        a[n] === void 0 && (a[n] = e[n]);
    }
    return a;
  }
  function ph(e) {
    is(e);
  }
  function hh(e) {
    console.error(e);
  }
  function mh(e) {
    is(e);
  }
  function Ms(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function gh(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function eu(e, t, a) {
    return a = Tl(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Ms(e, t);
    }, a;
  }
  function vh(e) {
    return e = Tl(e), e.tag = 3, e;
  }
  function bh(e, t, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var r = l.value;
      e.payload = function() {
        return n(r);
      }, e.callback = function() {
        gh(t, a, l);
      };
    }
    var d = a.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      gh(t, a, l), typeof n != "function" && (Dl === null ? Dl = /* @__PURE__ */ new Set([this]) : Dl.add(this));
      var h = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Fv(e, t, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && rn(
        t,
        a,
        n,
        !0
      ), a = xt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return Tt === null ? Ws() : a.alternate === null && at === 0 && (at = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === bs ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Hu(e, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === bs ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Hu(e, l, n)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return Hu(e, l, n), Ws(), !1;
    }
    if (_e)
      return t = xt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, l !== xo && (e = Error(o(422), { cause: l }), Zi(sa(e, a)))) : (l !== xo && (t = Error(o(423), {
        cause: l
      }), Zi(
        sa(t, a)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, l = sa(l, a), n = eu(
        e.stateNode,
        l,
        n
      ), Eo(e, n), at !== 4 && (at = 2)), !1;
    var r = Error(o(520), { cause: l });
    if (r = sa(r, a), or === null ? or = [r] : or.push(r), at !== 4 && (at = 2), t === null) return !0;
    l = sa(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = n & -n, a.lanes |= e, e = eu(a.stateNode, l, e), Eo(a, e), !1;
        case 1:
          if (t = a.type, r = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (Dl === null || !Dl.has(r))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = vh(n), bh(
              n,
              e,
              a,
              l
            ), Eo(a, n), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var tu = Error(o(461)), st = !1;
  function ft(e, t, a, l) {
    t.child = e === null ? wp(t, null, a, l) : fn(
      t,
      e.child,
      a,
      l
    );
  }
  function yh(e, t, a, l, n) {
    a = a.render;
    var r = t.ref;
    if ("ref" in l) {
      var d = {};
      for (var h in l)
        h !== "ref" && (d[h] = l[h]);
    } else d = l;
    return sn(t), l = Uo(
      e,
      t,
      a,
      d,
      r,
      n
    ), h = Ho(), e !== null && !st ? (qo(e, t, n), rl(e, t, n)) : (_e && h && ds(t), t.flags |= 1, ft(e, t, l, n), t.child);
  }
  function xh(e, t, a, l, n) {
    if (e === null) {
      var r = a.type;
      return typeof r == "function" && !go(r) && r.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = r, zh(
        e,
        t,
        r,
        l,
        n
      )) : (e = os(
        a.type,
        null,
        l,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (r = e.child, !ou(e, n)) {
      var d = r.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Vi, a(d, l) && e.ref === t.ref)
        return rl(e, t, n);
    }
    return t.flags |= 1, e = el(r, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function zh(e, t, a, l, n) {
    if (e !== null) {
      var r = e.memoizedProps;
      if (Vi(r, l) && e.ref === t.ref)
        if (st = !1, t.pendingProps = l = r, ou(e, n))
          (e.flags & 131072) !== 0 && (st = !0);
        else
          return t.lanes = e.lanes, rl(e, t, n);
    }
    return au(
      e,
      t,
      a,
      l,
      n
    );
  }
  function wh(e, t, a, l) {
    var n = l.children, r = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (r = r !== null ? r.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~r;
        } else l = 0, t.child = null;
        return Sh(
          e,
          t,
          r,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && gs(
          t,
          r !== null ? r.cachePool : null
        ), r !== null ? _p(t, r) : Mo(), Tp(t);
      else
        return l = t.lanes = 536870912, Sh(
          e,
          t,
          r !== null ? r.baseLanes | a : a,
          a,
          l
        );
    } else
      r !== null ? (gs(t, r.cachePool), _p(t, r), El(), t.memoizedState = null) : (e !== null && gs(t, null), Mo(), El());
    return ft(e, t, n, a), t.child;
  }
  function ar(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Sh(e, t, a, l, n) {
    var r = To();
    return r = r === null ? null : { parent: it._currentValue, pool: r }, t.memoizedState = {
      baseLanes: a,
      cachePool: r
    }, e !== null && gs(t, null), Mo(), Tp(t), e !== null && rn(e, t, l, !0), t.childLanes = n, null;
  }
  function Os(e, t) {
    return t = Rs(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function kh(e, t, a) {
    return fn(t, e.child, null, a), e = Os(t, t.pendingProps), e.flags |= 2, Ft(t), t.memoizedState = null, e;
  }
  function Pv(e, t, a) {
    var l = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (l.mode === "hidden")
          return e = Os(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ar(null, e);
        if (Ro(t), (e = Ke) ? (e = Jm(
          e,
          ua
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: xl !== null ? { id: Da, overflow: La } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = sp(e), a.return = t, t.child = a, mt = t, Ke = null)) : e = null, e === null) throw wl(t);
        return t.lanes = 536870912, null;
      }
      return Os(t, l);
    }
    var r = e.memoizedState;
    if (r !== null) {
      var d = r.dehydrated;
      if (Ro(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = kh(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (st || rn(e, t, a, !1), n = (a & e.childLanes) !== 0, st || n) {
        if (Cl.current === null) {
          if (l = Xe, l !== null && (d = uf(l, a), d !== 0 && d !== r.retryLane))
            throw r.retryLane = d, tn(e, d), Gt(l, e, d), tu;
          Ws();
        }
        t = kh(
          e,
          t,
          a
        );
      } else
        e = r.treeContext, Ke = fa(d.nextSibling), mt = t, _e = !0, zl = null, ua = !1, e !== null && up(t, e), t = Os(t, l), t.flags |= 134221824;
      return t;
    }
    return e = el(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Pn(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function au(e, t, a, l, n) {
    return sn(t), a = Uo(
      e,
      t,
      a,
      l,
      void 0,
      n
    ), l = Ho(), e !== null && !st ? (qo(e, t, n), rl(e, t, n)) : (_e && l && ds(t), t.flags |= 1, ft(e, t, a, n), t.child);
  }
  function _h(e, t, a, l, n, r) {
    return sn(t), t.updateQueue = null, a = Cp(
      t,
      l,
      a,
      n
    ), Np(e), l = Ho(), e !== null && !st ? (qo(e, t, r), rl(e, t, r)) : (_e && l && ds(t), t.flags |= 1, ft(e, t, a, r), t.child);
  }
  function Th(e, t, a, l, n) {
    if (sn(t), t.stateNode === null) {
      var r = Gn, d = a.contextType;
      typeof d == "object" && d !== null && (r = yt(d)), r = new a(l, r), t.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = Wo, t.stateNode = r, r._reactInternals = t, r = t.stateNode, r.props = l, r.state = t.memoizedState, r.refs = {}, Co(t), d = a.contextType, r.context = typeof d == "object" && d !== null ? yt(d) : Gn, r.state = t.memoizedState, d = a.getDerivedStateFromProps, typeof d == "function" && (Po(
        t,
        a,
        d,
        l
      ), r.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (d = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), d !== r.state && Wo.enqueueReplaceState(r, r.state, null), Fi(t, l, r, n), Ji(), r.state = t.memoizedState), typeof r.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      r = t.stateNode;
      var h = t.memoizedProps, b = hn(a, h);
      r.props = b;
      var T = r.context, E = a.contextType;
      d = Gn, typeof E == "object" && E !== null && (d = yt(E));
      var U = a.getDerivedStateFromProps;
      E = typeof U == "function" || typeof r.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, E || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (h || T !== d) && fh(
        t,
        r,
        l,
        d
      ), _l = !1;
      var k = t.memoizedState;
      r.state = k, Fi(t, l, r, n), Ji(), T = t.memoizedState, h || k !== T || _l ? (typeof U == "function" && (Po(
        t,
        a,
        U,
        l
      ), T = t.memoizedState), (b = _l || dh(
        t,
        a,
        b,
        l,
        k,
        T,
        d
      )) ? (E || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = T), r.props = l, r.state = T, r.context = d, l = b) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      r = t.stateNode, jo(e, t), d = t.memoizedProps, E = hn(a, d), r.props = E, U = t.pendingProps, k = r.context, T = a.contextType, b = Gn, typeof T == "object" && T !== null && (b = yt(T)), h = a.getDerivedStateFromProps, (T = typeof h == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (d !== U || k !== b) && fh(
        t,
        r,
        l,
        b
      ), _l = !1, k = t.memoizedState, r.state = k, Fi(t, l, r, n), Ji();
      var C = t.memoizedState;
      d !== U || k !== C || _l || e !== null && e.dependencies !== null && hs(e.dependencies) ? (typeof h == "function" && (Po(
        t,
        a,
        h,
        l
      ), C = t.memoizedState), (E = _l || dh(
        t,
        a,
        E,
        l,
        k,
        C,
        b
      ) || e !== null && e.dependencies !== null && hs(e.dependencies)) ? (T || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(l, C, b), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        l,
        C,
        b
      )), typeof r.componentDidUpdate == "function" && (t.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || d === e.memoizedProps && k === e.memoizedState || (t.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && k === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = C), r.props = l, r.state = C, r.context = b, l = E) : (typeof r.componentDidUpdate != "function" || d === e.memoizedProps && k === e.memoizedState || (t.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && k === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return r = l, Pn(e, t), l = (t.flags & 128) !== 0, r || l ? (r = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : r.render(), t.flags |= 1, e !== null && l ? (t.child = fn(
      t,
      e.child,
      null,
      n
    ), t.child = fn(
      t,
      null,
      a,
      n
    )) : ft(e, t, a, n), t.memoizedState = r.state, e = t.child) : e = rl(
      e,
      t,
      n
    ), e;
  }
  function Nh(e, t, a, l) {
    return ln(), t.flags |= 256, ft(e, t, a, l), t.child;
  }
  var lu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function nu(e) {
    return { baseLanes: e, cachePool: gp() };
  }
  function iu(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= ea), e;
  }
  function Ch(e, t, a) {
    var l = t.pendingProps, n = !1, r = (t.flags & 128) !== 0, d;
    if ((d = r) || (d = e !== null && e.memoizedState === null ? !1 : (zt.current & 2) !== 0), d && (n = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (n ? jl(t) : El(), (e = Ke) ? (e = Jm(
          e,
          ua
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: xl !== null ? { id: Da, overflow: La } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = sp(e), a.return = t, t.child = a, mt = t, Ke = null)) : e = null, e === null) throw wl(t);
        return nd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return r = l.children, l = l.fallback, n ? (El(), n = t.mode, r = Rs(
        { mode: "hidden", children: r },
        n
      ), l = an(
        l,
        n,
        a,
        null
      ), r.return = t, l.return = t, r.sibling = l, t.child = r, l = t.child, l.memoizedState = nu(a), l.childLanes = iu(
        e,
        d,
        a
      ), t.memoizedState = lu, ar(null, l)) : (jl(t), ru(t, r));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var b = h.dehydrated;
      if (b !== null)
        return Wv(
          e,
          t,
          r,
          d,
          l,
          b,
          h,
          a
        );
    }
    return n ? (El(), n = l.fallback, r = t.mode, h = e.child, b = h.sibling, l = el(h, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = h.subtreeFlags & 1206910976, b !== null ? n = el(b, n) : (n = an(
      n,
      r,
      a,
      null
    ), n.flags |= 2), n.return = t, l.return = t, l.sibling = n, t.child = l, ar(null, l), l = t.child, n = e.child.memoizedState, n === null ? n = nu(a) : (r = n.cachePool, r !== null ? (h = it._currentValue, r = r.parent !== h ? { parent: h, pool: h } : r) : r = gp(), n = {
      baseLanes: n.baseLanes | a,
      cachePool: r
    }), l.memoizedState = n, l.childLanes = iu(
      e,
      d,
      a
    ), t.memoizedState = lu, ar(e.child, l)) : (jl(t), a = e.child, e = a.sibling, a = el(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (d = t.deletions, d === null ? (t.deletions = [e], t.flags |= 16) : d.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function ru(e, t) {
    return t = Rs(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Rs(e, t) {
    return e = Ht(22, e, null, t), e.lanes = 0, e;
  }
  function Ds(e, t, a) {
    return fn(t, e.child, null, a), e = ru(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Wv(e, t, a, l, n, r, d, h) {
    if (a)
      return t.flags & 256 ? (jl(t), t.flags &= -257, Ds(
        e,
        t,
        h
      )) : t.memoizedState !== null ? (El(), t.child = e.child, t.flags |= 128, null) : (El(), r = n.fallback, d = t.mode, n = Rs(
        { mode: "visible", children: n.children },
        d
      ), r = an(
        r,
        d,
        h,
        null
      ), r.flags |= 2, n.return = t, r.return = t, n.sibling = r, t.child = n, fn(t, e.child, null, h), n = t.child, n.memoizedState = nu(h), n.childLanes = iu(
        e,
        l,
        h
      ), t.memoizedState = lu, ar(null, n));
    if (jl(t), nd(r)) {
      if (l = r.nextSibling && r.nextSibling.dataset, l) var b = l.dgst;
      return l = b, l !== "" && (n = Error(o(419)), n.stack = "", n.digest = l, Zi({ value: n, source: null, stack: null })), Ds(
        e,
        t,
        h
      );
    }
    if (st || rn(e, t, h, !1), l = (h & e.childLanes) !== 0, st || l) {
      if (Cl.current !== null)
        return Ds(
          e,
          t,
          h
        );
      if (l = Xe, l !== null && (n = uf(
        l,
        h
      ), n !== 0 && n !== d.retryLane))
        throw d.retryLane = n, tn(e, n), Gt(l, e, n), tu;
      return ld(r) || Ws(), Ds(
        e,
        t,
        h
      );
    }
    return ld(r) ? (t.flags |= 192, t.child = e.child, null) : (e = d.treeContext, Ke = fa(r.nextSibling), mt = t, _e = !0, zl = null, ua = !1, e !== null && up(t, e), t = ru(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function jh(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), ps(e.return, t, a);
  }
  function Eh(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && ws(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Ls(e, t, a, l, n, r) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: r
    } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = l, d.tail = a, d.tailMode = n, d.treeForkCount = r);
  }
  function su(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function cu(e, t, a) {
    var l = t.pendingProps, n = l.revealOrder, r = l.tail;
    l = l.children;
    var d = zt.current;
    if (t.flags & 128)
      return Pi(t, d), null;
    var h = (d & 2) !== 0;
    if (h ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, Pi(t, d), n === "backwards" && e !== null ? (su(e), ft(e, t, l, a), su(e)) : ft(e, t, l, a), l = _e ? $i : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && jh(e, a, t);
        else if (e.tag === 19)
          jh(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "backwards":
        a = Eh(t.child), a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null, su(t)), Ls(
          t,
          !0,
          n,
          null,
          r,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && ws(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = a, a = n, n = e;
        }
        Ls(
          t,
          !0,
          a,
          null,
          r,
          l
        );
        break;
      case "together":
        Ls(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        a = Eh(t.child), a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null), Ls(
          t,
          !1,
          n,
          a,
          r,
          l
        );
    }
    return t.child;
  }
  function Ah(e, t, a) {
    var l = t.pendingProps;
    return Sl(t, t.type, l.value), ft(e, t, l.children, a), t.child;
  }
  function rl(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Rl |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (rn(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, a = el(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = el(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function ou(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && hs(e)));
  }
  function eb(e, t, a) {
    switch (t.tag) {
      case 3:
        Nn(t, t.stateNode.containerInfo), Sl(t, it, e.memoizedState.cache), ln();
        break;
      case 27:
      case 5:
        Ti(t);
        break;
      case 4:
        Nn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Sl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Ro(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return jl(t), t.flags |= 128, null;
          l = rn(
            e,
            t,
            a,
            !1
          );
          var n = t.child.childLanes;
          return l || (a & n) !== 0 ? Ch(e, t, a) : (jl(t), e = rl(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        jl(t);
        break;
      case 19:
        if (t.flags & 128)
          return cu(
            e,
            t,
            a
          );
        if (n = (e.flags & 128) !== 0, l = (a & t.childLanes) !== 0, l || (rn(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), n) {
          if (l)
            return cu(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Pi(t, zt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, wh(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Sl(t, it, e.memoizedState.cache);
    }
    return rl(e, t, a);
  }
  function Mh(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        st = !0;
      else {
        if (!ou(e, a) && (t.flags & 128) === 0)
          return st = !1, eb(
            e,
            t,
            a
          );
        st = (e.flags & 131072) !== 0;
      }
    else
      st = !1, _e && (t.flags & 1048576) !== 0 && op(t, $i, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = un(t.elementType), t.type = e, typeof e == "function")
            go(e) ? (l = hn(e, l), t.tag = 1, t = Th(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = au(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === X) {
                t.tag = 11, t = yh(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (n === Ee) {
                t.tag = 14, t = xh(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (n === ne) {
                t.tag = 10, t.type = e, t = Ah(
                  null,
                  t,
                  a
                );
                break e;
              }
            }
            throw t = Te(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return au(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, n = hn(
          l,
          t.pendingProps
        ), Th(
          e,
          t,
          l,
          n,
          a
        );
      case 3:
        e: {
          if (Nn(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          l = t.pendingProps;
          var r = t.memoizedState;
          n = r.element, jo(e, t), Fi(t, l, null, a);
          var d = t.memoizedState;
          if (l = d.cache, Sl(t, it, l), l !== r.cache && So(
            t,
            [it],
            a,
            !0
          ), Ji(), l = d.element, r.isDehydrated)
            if (r = {
              element: l,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = r, t.memoizedState = r, t.flags & 256) {
              t = Nh(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== n) {
              n = sa(
                Error(o(424)),
                t
              ), Zi(n), t = Nh(
                e,
                t,
                l,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Ke = fa(e.firstChild), mt = t, _e = !0, zl = null, ua = !0, a = wp(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (ln(), l === n) {
              t = rl(
                e,
                t,
                a
              );
              break e;
            }
            ft(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Pn(e, t), e === null ? (a = l0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : _e || (t.stateNode = Lm(
          t.type,
          t.pendingProps,
          Aa.current,
          t
        )) : t.memoizedState = l0(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ti(t), e === null && _e && (l = t.stateNode = Wm(
          t.type,
          t.pendingProps,
          Aa.current
        ), mt = t, ua = !0, n = Ke, Hl(t.type) ? (id = n, Ke = fa(l.firstChild)) : Ke = n), ft(
          e,
          t,
          t.pendingProps.children,
          a
        ), Pn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((n = l = Ke) && (l = Xb(
          l,
          t.type,
          t.pendingProps,
          ua
        ), l !== null ? (t.stateNode = l, mt = t, Ke = fa(l.firstChild), ua = !1, n = !0) : n = !1), n || wl(t)), Ti(t), n = t.type, r = t.pendingProps, d = e !== null ? e.memoizedProps : null, l = r.children, Ju(n, r) ? l = null : d !== null && Ju(n, d) && (t.flags |= 32), t.memoizedState !== null && (n = Uo(
          e,
          t,
          $v,
          null,
          null,
          a
        ), vi._currentValue = n), Pn(e, t), ft(e, t, l, a), t.child;
      case 6:
        return e === null && _e && ((e = a = Ke) && (a = Kb(
          a,
          t.pendingProps,
          ua
        ), a !== null ? (t.stateNode = a, mt = t, Ke = null, e = !0) : e = !1), e || wl(t)), null;
      case 13:
        return Ch(e, t, a);
      case 4:
        return Nn(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = fn(
          t,
          null,
          l,
          a
        ) : ft(e, t, l, a), t.child;
      case 11:
        return yh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return l = t.pendingProps, Pn(e, t), ft(e, t, l, a), t.child;
      case 8:
        return ft(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return ft(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return Ah(e, t, a);
      case 9:
        return n = t.type._context, l = t.pendingProps.children, sn(t), n = yt(n), l = l(n), t.flags |= 1, ft(e, t, l, a), t.child;
      case 14:
        return xh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return zh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return cu(e, t, a);
      case 31:
        return Pv(e, t, a);
      case 22:
        return wh(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return sn(t), l = yt(it), e === null ? (n = To(), n === null && (n = Xe, r = ko(), n.pooledCache = r, r.refCount++, r !== null && (n.pooledCacheLanes |= a), n = r), t.memoizedState = { parent: l, cache: n }, Co(t), Sl(t, it, n)) : ((e.lanes & a) !== 0 && (jo(e, t), Fi(t, null, null, a), Ji()), n = e.memoizedState, r = t.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Sl(t, it, l)) : (l = r.cache, Sl(t, it, l), l !== n.cache && So(
          t,
          [it],
          a,
          !0
        ))), ft(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && ds(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : Pn(e, t), ft(e, t, l.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function sl(e) {
    e.flags |= 4;
  }
  function uu(e, t, a, l, n) {
    var r;
    if ((r = (e.mode & 32) !== 0) && (r = a === null ? s0(t, l) : s0(t, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), r) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (pm()) e.flags |= 8192;
        else
          throw dn = bs, No;
    } else e.flags &= -16777217;
  }
  function Oh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !c0(t))
      if (pm()) e.flags |= 8192;
      else
        throw dn = bs, No;
  }
  function Us(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? sf() : 536870912, e.lanes |= t, li |= t);
  }
  function lr(e, t) {
    if (!_e)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = e.tail, l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (t = e.tail, a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
      }
  }
  function Je(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 1206910976, l |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function tb(e, t, a) {
    var l = t.pendingProps;
    switch (yo(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Je(t), null;
      case 1:
        return Je(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ll(it), gl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (In(t) ? sl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, zo())), Je(t), null;
      case 26:
        var n = t.type, r = t.memoizedState;
        return e === null ? (sl(t), r !== null ? (Je(t), Oh(t, r)) : (Je(t), uu(
          t,
          n,
          null,
          l,
          a
        ))) : r ? r !== e.memoizedState ? (sl(t), Je(t), Oh(t, r)) : (Je(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && sl(t), Je(t), uu(
          t,
          n,
          e,
          l,
          a
        )), null;
      case 27:
        if (Cn(t), a = Aa.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && sl(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Je(t), t.subtreeFlags &= -33554433, null;
          }
          e = _t.current, In(t) ? dp(t) : (e = Wm(n, l, a), t.stateNode = e, sl(t));
        }
        return Je(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Cn(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && sl(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Je(t), t.subtreeFlags &= -33554433, null;
          }
          if (r = _t.current, In(t))
            dp(t);
          else {
            var d = hr(
              Aa.current
            );
            switch (r) {
              case 1:
                r = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                r = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    r = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    r = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    r = d.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(
                      r.firstChild
                    );
                    break;
                  case "select":
                    r = typeof l.is == "string" ? d.createElement("select", {
                      is: l.is
                    }) : d.createElement("select"), l.multiple ? r.multiple = !0 : l.size && (r.size = l.size);
                    break;
                  default:
                    r = typeof l.is == "string" ? d.createElement(n, { is: l.is }) : d.createElement(n);
                }
            }
            r[bt] = t, r[Ut] = l;
            e: for (d = t.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                r.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === t) break e;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === t)
                  break e;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            t.stateNode = r;
            e: switch (St(r, n, l), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && sl(t);
          }
        }
        return Je(t), t.subtreeFlags &= -33554433, uu(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && sl(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = Aa.current, In(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, n = mt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            e[bt] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || Mm(e.nodeValue, a)), e || wl(t, !0);
          } else
            e = hr(e).createTextNode(
              l
            ), e[bt] = t, t.stateNode = e;
        }
        return Je(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = In(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[bt] = t;
            } else
              ln(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), e = !1;
          } else
            a = zo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Je(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = In(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[bt] = t;
            } else
              ln(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), n = !1;
          } else
            n = zo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
        }
        return Ft(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), r = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (r = l.memoizedState.cachePool.pool), r !== n && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), Us(t, t.updateQueue), Je(t), null);
      case 4:
        return gl(), e === null && Iu(t.stateNode.containerInfo), t.flags |= 67108864, Je(t), null;
      case 10:
        return ll(t.type), Je(t), null;
      case 19:
        if (Do(t), l = t.memoizedState, l === null) return Je(t), null;
        if (n = (t.flags & 128) !== 0, r = l.rendering, r === null)
          if (n) lr(l, !1);
          else {
            if (at !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (r = ws(e), r !== null) {
                  for (t.flags |= 128, lr(l, !1), e = r.updateQueue, t.updateQueue = e, Us(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    rp(a, e), a = a.sibling;
                  return Pi(
                    t,
                    zt.current & 1 | 2
                  ), _e && tl(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Yt() > Ks && (t.flags |= 128, n = !0, lr(l, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = ws(r), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Us(t, e), lr(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !r.alternate && !_e)
                return Je(t), null;
            } else
              2 * Yt() - l.renderingStartTime > Ks && a !== 536870912 && (t.flags |= 128, n = !0, lr(l, !1), t.lanes = 4194304);
          l.isBackwards ? (r.sibling = t.child, t.child = r) : (e = l.last, e !== null ? e.sibling = r : t.child = r, l.last = r);
        }
        if (l.tail !== null) {
          e = l.tail;
          e: {
            for (a = e; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break e;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Yt(), e.sibling = null, r = zt.current, r = n ? r & 1 | 2 : r & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || _e ? Pi(t, r) : (a = r, Ye(xt, t), Ye(zt, a), Tt === null && (Tt = t)), _e && tl(t, l.treeForkCount), e;
        }
        return Je(t), null;
      case 22:
      case 23:
        return Ft(t), Oo(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Je(t), a = t.updateQueue, a !== null && Us(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && nt(on), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ll(it), Je(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Je(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function ab(e, t) {
    switch (yo(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ll(it), gl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Cn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ft(t), t.alternate === null)
            throw Error(o(340));
          ln();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ft(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          ln();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Do(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return gl(), null;
      case 10:
        return ll(t.type), null;
      case 22:
      case 23:
        return Ft(t), Oo(), e !== null && nt(on), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ll(it), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Rh(e, t) {
    switch (yo(t), t.tag) {
      case 3:
        ll(it), gl();
        break;
      case 26:
      case 27:
      case 5:
        Cn(t);
        break;
      case 4:
        gl();
        break;
      case 31:
        t.memoizedState !== null && Ft(t);
        break;
      case 13:
        Ft(t);
        break;
      case 19:
        Do(t);
        break;
      case 10:
        ll(t.type);
        break;
      case 22:
      case 23:
        Ft(t), Oo(), e !== null && nt(on);
        break;
      case 24:
        ll(it);
    }
  }
  function nr(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var r = a.create, d = a.inst;
            l = r(), d.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (h) {
      Ze(t, t.return, h);
    }
  }
  function Al(e, t, a) {
    try {
      var l = t.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var r = n.next;
        l = r;
        do {
          if ((l.tag & e) === e) {
            var d = l.inst, h = d.destroy;
            if (h !== void 0) {
              d.destroy = void 0, n = t;
              var b = a, T = h;
              try {
                T();
              } catch (E) {
                Ze(
                  n,
                  b,
                  E
                );
              }
            }
          }
          l = l.next;
        } while (l !== r);
      }
    } catch (E) {
      Ze(t, t.return, E);
    }
  }
  function Dh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        kp(t, a);
      } catch (l) {
        Ze(e, e.return, l);
      }
    }
  }
  function Lh(e, t, a) {
    a.props = hn(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Ze(e, t, l);
    }
  }
  function Ua(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, r = Pa(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== r) && (n.ref = $m(r)), l = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var d = new aa(e);
              y(
                e.child,
                !1,
                Yb,
                d,
                void 0,
                void 0
              ), e.stateNode = d;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
      }
    } catch (h) {
      Ze(e, t, h);
    }
  }
  function wt(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          Ze(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          Ze(e, t, n);
        }
      else a.current = null;
  }
  function Hs(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        Km(
          e.stateNode,
          t[a]
        );
  }
  function Uh(e) {
    for (var t = e.return; t !== null && (fu(t) && Km(e.stateNode, t.stateNode), !du(t)); )
      t = t.return;
  }
  function ir(e) {
    for (var t = e.return; t !== null && (fu(t) && Qb(e.stateNode, t.stateNode), !du(t)); )
      t = t.return;
  }
  function du(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function fu(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function pu(e) {
    var t = e.type, a = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (n) {
      Ze(e, e.return, n);
    }
  }
  function hu(e, t, a) {
    try {
      var l = e.stateNode;
      Cb(l, e.type, a, t), l[Ut] = t;
    } catch (n) {
      Ze(e, e.return, n);
    }
  }
  function Hh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Hl(e.type) || e.tag === 4;
  }
  function mu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Hl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gu(e, t, a, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(n, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(n), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Ra)), Hs(e, l), qe = !0;
    else if (n !== 4 && (n === 27 && (Hs(e, l), l = null, Hl(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (gu(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        gu(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function qs(e, t, a, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? a.insertBefore(n, t) : a.appendChild(n), Hs(e, l), qe = !0;
    else if (n !== 4 && (n === 27 && (Hs(e, l), l = null, Hl(e.type) && (a = e.stateNode)), e = e.child, e !== null))
      for (qs(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        qs(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function qh(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      St(t, l, a), t[bt] = e, t[Ut] = a;
    } catch (r) {
      Ze(e, e.return, r);
    }
  }
  var Bs = !1, Pt = null;
  function Bh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Bs = !0);
  }
  var Ha = null;
  function Vh() {
    var e = Ha;
    return Ha = null, e;
  }
  var qt = 0;
  function Wn(e, t, a, l, n) {
    return qt = 0, Gh(
      e.child,
      t,
      a,
      l,
      n
    );
  }
  function Gh(e, t, a, l, n) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var d = e.stateNode;
        if (l !== null) {
          var h = Wu(d);
          l.push(h), h.view && (r = !0);
        } else
          r || Wu(d).view && (r = !0);
        Bs = !0, Vm(
          d,
          qt === 0 ? t : t + "_" + qt,
          a
        ), qt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Gh(
        e.child,
        t,
        a,
        l,
        n
      ) && (r = !0));
      e = e.sibling;
    }
    return r;
  }
  function qa(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Gm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || qa(
        e.child,
        t
      )), e = e.sibling;
  }
  function Vs(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Vs(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var a = t.name;
          t = Wa(t.default, t.share), t !== "none" && (Wn(
            e,
            a,
            t,
            null,
            !1
          ) || qa(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function vu(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, l = e.memoizedProps, n = Pa(l, a), r = Wa(
        l.default,
        a.paired ? l.share : l.enter
      );
      r !== "none" ? Wn(e, n, r, null, !1) ? (Vs(e), a.paired || t || si(e, l.onEnter)) : qa(e.child, !1) : Vs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        vu(e, t), e = e.sibling;
    else Vs(e);
  }
  function bu(e) {
    if (Pt !== null && Pt.size !== 0) {
      var t = Pt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var n = t.get(l);
                if (n !== void 0) {
                  var r = Wa(
                    a.default,
                    a.share
                  );
                  if (r !== "none" && (Wn(
                    e,
                    l,
                    r,
                    null,
                    !1
                  ) ? (r = e.stateNode, n.paired = r, r.paired = n, si(e, a.onShare)) : qa(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            bu(e);
          }
          e = e.sibling;
        }
    }
  }
  function yu(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = Pa(t, e.stateNode), l = Pt !== null ? Pt.get(a) : void 0, n = Wa(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Wn(e, a, n, null, !1) ? l !== void 0 ? (n = e.stateNode, l.paired = n, n.paired = l, Pt.delete(a), si(e, t.onShare)) : si(e, t.onExit) : qa(e.child, !1)), Pt !== null && bu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        yu(e), e = e.sibling;
    else
      Pt !== null && bu(e);
  }
  function $h(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = Pa(t, e.stateNode);
        t = Wa(t.default, t.update), e.flags &= -5, t !== "none" && Wn(
          e,
          a,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && $h(e);
      e = e.sibling;
    }
  }
  function xu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, qa(e.child, !1));
          }
          xu(e);
        }
        e = e.sibling;
      }
  }
  function Gs(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, qa(e.child, !1), xu(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Gs(e), e = e.sibling;
    else xu(e);
  }
  function Zh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? qa(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Zh(e), e = e.sibling;
  }
  function zu(e, t, a, l, n, r, d) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var b = t.stateNode;
        if (r !== null && qt < r.length) {
          var T = r[qt], E = Wu(b);
          (T.view || E.view) && (h = !0);
          var U;
          if (U = (e.flags & 4) === 0)
            if (E.clip) U = !0;
            else {
              U = T.rect;
              var k = E.rect;
              U = U.y !== k.y || U.x !== k.x || U.height !== k.height || U.width !== k.width;
            }
          U && (e.flags |= 4), E.abs ? E = !T.abs : (T = T.rect, E = E.rect, E = T.height !== E.height || T.width !== E.width), E && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Vm(
          b,
          qt === 0 ? a : a + "_" + qt,
          n
        ), h && (e.flags & 4) !== 0 || (Ha === null && (Ha = []), Ha.push(
          b,
          qt === 0 ? l : l + "_" + qt,
          t.memoizedProps
        )), qt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && d ? e.flags |= t.flags & 32 : zu(
        e,
        t.child,
        a,
        l,
        n,
        r,
        d
      ) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function Ih(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, l = e.stateNode, n = Pa(a, l), r = Wa(a.default, a.update), d;
        d = e.memoizedState, e.memoizedState = null, l = e;
        var h = e.child;
        qt = 0, n = zu(
          l,
          h,
          n,
          n,
          r,
          d,
          !1
        ), (e.flags & 4) !== 0 && n && si(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Ih(e);
      e = e.sibling;
    }
  }
  var gt = !1, Ve = !1, Ba = !1, wu = !1, Yh = typeof WeakSet == "function" ? WeakSet : Set, vt = null, Va = !1, rr = !1, $s = !1, Su = !1;
  function lb(e, t, a) {
    if (e = e.containerInfo, Xu = bi, e = Jf(e), co(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var r = n.anchorOffset, d = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, d.nodeType;
            } catch {
              l = null;
              break e;
            }
            var h = 0, b = -1, T = -1, E = 0, U = 0, k = e, C = null;
            t: for (; ; ) {
              for (var te; k !== l || r !== 0 && k.nodeType !== 3 || (b = h + r), k !== d || n !== 0 && k.nodeType !== 3 || (T = h + n), k.nodeType === 3 && (h += k.nodeValue.length), (te = k.firstChild) !== null; )
                C = k, k = te;
              for (; ; ) {
                if (k === e) break t;
                if (C === l && ++E === r && (b = h), C === d && ++U === n && (T = h), (te = k.nextSibling) !== null) break;
                k = C, C = k.parentNode;
              }
              k = te;
            }
            l = b === -1 || T === -1 ? null : { start: b, end: T };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Ku = { focusedElem: e, selectionRange: l }, bi = !1, a = (a & 335544064) === a, vt = t, t = a ? 9270 : 1024; vt !== null; ) {
      if (e = vt, a && (l = e.deletions, l !== null))
        for (r = 0; r < l.length; r++)
          a && yu(l[r]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && Bh(e), Zs(a);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && yu(l), Zs(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && Bh(e), Zs(a);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, vt = l) : (a && $h(e), Zs(a));
      }
    }
    Pt = null;
  }
  function Zs(e) {
    for (; vt !== null; ) {
      var t = vt, a = e, l = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && l !== null) {
            a = void 0, n = l.memoizedProps, l = l.memoizedState;
            var r = t.stateNode;
            try {
              var d = hn(
                t.type,
                n
              );
              a = r.getSnapshotBeforeUpdate(
                d,
                l
              ), r.__reactInternalSnapshotBeforeUpdate = a;
            } catch (h) {
              Ze(t, t.return, h);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
              ad(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ad(l);
                  break;
                default:
                  l.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a && l !== null && (a = Pa(
            l.memoizedProps,
            l.stateNode
          ), n = t.memoizedProps, n = Wa(n.default, n.update), n !== "none" && Wn(
            l,
            a,
            n,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, vt = l;
        break;
      }
      vt = t.return;
    }
  }
  function Qh(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Ga(e, a), l & 4 && nr(5, a);
        break;
      case 1:
        if (Ga(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (d) {
              Ze(a, a.return, d);
            }
          else {
            var n = hn(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (d) {
              Ze(
                a,
                a.return,
                d
              );
            }
          }
        l & 64 && Dh(a), l & 512 && Ua(a, a.return);
        break;
      case 3:
        if (Ga(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            kp(e, t);
          } catch (d) {
            Ze(a, a.return, d);
          }
        }
        break;
      case 27:
        t === null && l & 4 && qh(a);
      case 26:
      case 5:
        Ga(e, a), t === null && l & 4 && pu(a), l & 512 && Ua(a, a.return);
        break;
      case 12:
        Ga(e, a);
        break;
      case 31:
        Ga(e, a), l & 4 && Fh(e, a);
        break;
      case 13:
        Ga(e, a), l & 4 && Ph(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = mb.bind(
          null,
          a
        ), Jb(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || gt, !l) {
          var r = t !== null && t.memoizedState !== null || Ve;
          t = gt, n = Ve, gt = l, (Ve = r) && !n ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), ka(
            e,
            a,
            l
          )) : Ga(e, a), gt = t, Ve = n;
        }
        break;
      case 30:
        Ga(e, a), l & 512 && Ua(a, a.return);
        break;
      case 7:
        l & 512 && Ua(a, a.return);
      default:
        Ga(e, a);
    }
  }
  function ku(e, t) {
    for (e = e.child; e !== null; )
      Xh(e, t), e = e.sibling;
  }
  function Xh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var n = e.stateNode, r = e.memoizedProps.style, d = r != null && r.hasOwnProperty("display") ? r.display : null;
            n.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
          }
        } catch (b) {
          Ze(e, e.return, b);
        }
        _u(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, qe = !0;
        } catch (b) {
          Ze(e, e.return, b);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? Bm(h, !0) : Bm(e.stateNode, !1);
        } catch (b) {
          Ze(e, e.return, b);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && ku(e, t);
        break;
      default:
        ku(e, t);
    }
  }
  function _u(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, l = t;
          switch (a.tag) {
            case 4:
              Xh(a, l);
              break e;
            case 22:
              a.memoizedState === null && _u(a, l);
              break e;
            default:
              _u(a, l);
          }
        }
        e = e.sibling;
      }
  }
  function Kh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Kh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Kr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Fe = null, Bt = !1;
  function wa(e, t, a) {
    for (a = a.child; a !== null; )
      Jh(e, t, a), a = a.sibling;
  }
  function Jh(e, t, a) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function")
      try {
        Qt.onCommitFiberUnmount(ji, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Ve || wt(a, t), wa(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !Ve && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Ve || wt(a, t), ir(a);
        var l = Fe, n = Bt;
        Hl(a.type) && (Fe = a.stateNode, Bt = !1), wa(
          e,
          t,
          a
        ), e0(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Fe = l, Bt = n;
        break;
      case 5:
        Ve || wt(a, t), ir(a);
      case 6:
        if (a.tag === 6 && ir(a), l = Fe, n = Bt, Fe = null, wa(
          e,
          t,
          a
        ), Fe = l, Bt = n, Fe !== null)
          if (Bt)
            try {
              (Fe.nodeType === 9 ? Fe.body : Fe.nodeName === "HTML" ? Fe.ownerDocument.body : Fe).removeChild(a.stateNode), qe = !0;
            } catch (r) {
              Ze(
                a,
                t,
                r
              );
            }
          else
            try {
              Fe.removeChild(a.stateNode), qe = !0;
            } catch (r) {
              Ze(
                a,
                t,
                r
              );
            }
        break;
      case 18:
        Fe !== null && (Bt ? (e = Fe, qm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), yi(e)) : qm(Fe, a.stateNode));
        break;
      case 4:
        l = Fe, n = Bt, Fe = a.stateNode.containerInfo, Bt = !0, wa(
          e,
          t,
          a
        ), Fe = l, Bt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Al(2, a, t), Ve || Al(4, a, t), wa(
          e,
          t,
          a
        );
        break;
      case 1:
        Ve || (wt(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Lh(
          a,
          t,
          l
        )), wa(
          e,
          t,
          a
        );
        break;
      case 21:
        wa(
          e,
          t,
          a
        );
        break;
      case 22:
        Ve = (l = Ve) || a.memoizedState !== null, wa(
          e,
          t,
          a
        ), Ve = l;
        break;
      case 30:
        wt(a, t), wa(
          e,
          t,
          a
        );
        break;
      case 7:
        Ve || wt(a, t), wa(
          e,
          t,
          a
        );
        break;
      default:
        wa(
          e,
          t,
          a
        );
    }
  }
  function Fh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        yi(e);
      } catch (a) {
        Ze(t, t.return, a);
      }
    }
  }
  function Ph(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        yi(e);
      } catch (a) {
        Ze(t, t.return, a);
      }
  }
  function nb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Yh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Yh()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Is(e, t) {
    var a = nb(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = gb.bind(null, e, l);
        l.then(n, n);
      }
    });
  }
  function Mt(e, t, a) {
    var l = t.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var r = l[n], d = e, h = t, b = h;
        e: for (; b !== null; ) {
          switch (b.tag) {
            case 27:
              if (Hl(b.type)) {
                Fe = b.stateNode, Bt = !1;
                break e;
              }
              break;
            case 5:
              Fe = b.stateNode, Bt = !1;
              break e;
            case 3:
            case 4:
              Fe = b.stateNode.containerInfo, Bt = !0;
              break e;
          }
          b = b.return;
        }
        if (Fe === null) throw Error(o(160));
        Jh(d, h, r), Fe = null, Bt = !1, d = r.alternate, d !== null && (d.return = null), r.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Wh(t, e, a), t = t.sibling;
  }
  var Sa = null;
  function Wh(e, t, a) {
    var l = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var r = 0; r < l.length; r++) {
            var d = l[r];
            d.ref.impl = d.nextImpl;
          }
        Mt(t, e, a), Ot(e), n & 4 && (Al(3, e, e.return), nr(3, e), Al(5, e, e.return));
        break;
      case 1:
        Mt(t, e, a), Ot(e), n & 512 && (Ve || l === null || wt(l, l.return)), n & 64 && gt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (r = Sa, Mt(t, e, a), Ot(e), n & 512 && (Ve || l === null || wt(l, l.return)), n & 4)
          if (n = l !== null ? l.memoizedState : null, a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null)
                if (gt)
                  e.stateNode = Lm(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, a = e.memoizedProps, n = r.ownerDocument || r;
                    t: switch (t) {
                      case "title":
                        l = n.getElementsByTagName("title")[0], (!l || l[Mi] || l[bt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = n.createElement(t), n.head.insertBefore(
                          l,
                          n.querySelector("head > title")
                        )), St(l, t, a), l[bt] = e, ht(l), t = l;
                        break e;
                      case "link":
                        if (r = r0(
                          "link",
                          "href",
                          n
                        ).get(t + (a.href || ""))) {
                          for (d = 0; d < r.length; d++)
                            if (l = r[d], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              r.splice(d, 1);
                              break t;
                            }
                        }
                        l = n.createElement(t), St(l, t, a), n.head.appendChild(l);
                        break;
                      case "meta":
                        if (r = r0(
                          "meta",
                          "content",
                          n
                        ).get(t + (a.content || ""))) {
                          for (d = 0; d < r.length; d++)
                            if (l = r[d], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              r.splice(d, 1);
                              break t;
                            }
                        }
                        l = n.createElement(t), St(l, t, a), n.head.appendChild(l);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    l[bt] = e, ht(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                gt || od(r, e.type, e.stateNode);
            else
              e.stateNode = i0(
                r,
                a,
                e.memoizedProps
              );
          else
            n !== a ? (n === null ? (t = l.stateNode, t === null || Ve || t.parentNode.removeChild(t)) : n.count--, a === null ? gt || od(r, e.type, e.stateNode) : i0(r, a, e.memoizedProps)) : a === null && e.stateNode !== null && hu(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Mt(t, e, a), Ot(e), n & 512 && (Ve || l === null || wt(l, l.return)), l !== null && n & 4 && hu(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (r = Ba, Ba = !1, Mt(t, e, a), Ba = r, Ot(e), n & 512 && (Ve || l === null || wt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Dn(t, ""), qe = !0;
          } catch (E) {
            Ze(e, e.return, E);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, hu(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), n & 1024 && (wu = !0);
        break;
      case 6:
        if (Mt(t, e, a), Ot(e), n & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, qe = !0;
          } catch (E) {
            Ze(e, e.return, E);
          }
        }
        break;
      case 3:
        if (qe = !1, rc = null, r = Sa, Sa = mr(t.containerInfo), Mt(t, e, a), Sa = r, Ot(e), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            yi(t.containerInfo);
          } catch (E) {
            Ze(e, e.return, E);
          }
        wu && (wu = !1, em(e)), qe = !1;
        break;
      case 4:
        n = Ba, Ba = gt, l = xf(), r = Sa, Sa = mr(
          e.stateNode.containerInfo
        ), Mt(t, e, a), Ot(e), Sa = r, qe && rr && ($s = !0), qe = l, Ba = n;
        break;
      case 12:
        Mt(t, e, a), Ot(e);
        break;
      case 31:
        Mt(t, e, a), Ot(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Is(e, t)));
        break;
      case 13:
        Mt(t, e, a), Ot(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Xs = Yt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Is(e, t)));
        break;
      case 22:
        r = e.memoizedState !== null, d = l !== null && l.memoizedState !== null;
        var h = gt, b = Ve, T = Ba;
        gt = h || r, Ba = T || r, Ve = b || d, Mt(t, e, a), Ve = b, Ba = T, gt = h, Ot(e), n & 8192 && (t = e.stateNode, t._visibility = r ? t._visibility & -2 : t._visibility | 1, !r || l === null || d || gt || Ve || (t = d || Ve, a = gt, l = Ve, gt = r || gt, Ve = t, Ml(e, 2), gt = a, Ve = l), !r && Ba || ku(e, r)), n & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, Is(e, a))));
        break;
      case 19:
        Mt(t, e, a), Ot(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Is(e, t)));
        break;
      case 30:
        n & 512 && (Ve || l === null || wt(l, l.return)), n = xf(), r = rr, d = (a & 335544064) === a, h = e.memoizedProps, rr = d && Wa(
          h.default,
          h.update
        ) !== "none", Mt(t, e, a), Ot(e), d && l !== null && qe && (e.flags |= 4), rr = r, qe = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Ve || l === null || wt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Mt(t, e, a), Ot(e);
    }
  }
  function Ot(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (Hh(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var n = e.return; n !== null; ) {
          if (fu(n)) {
            var r = n.stateNode;
            l === null ? l = [r] : l.push(r);
          }
          if (du(n)) break;
          n = n.return;
        }
        var d = l;
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var h = a.stateNode, b = mu(e);
            qs(
              e,
              b,
              h,
              d
            );
            break;
          case 5:
            var T = a.stateNode;
            a.flags & 32 && (Dn(T, ""), a.flags &= -33);
            var E = mu(e);
            qs(
              e,
              E,
              T,
              d
            );
            break;
          case 3:
          case 4:
            var U = a.stateNode.containerInfo, k = mu(e);
            gu(
              e,
              k,
              U,
              d
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (C) {
        Ze(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function em(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        em(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, bi = !0, t.reset(), bi = !1), e = e.sibling;
      }
  }
  function ei(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        tm(t, e), t = t.sibling;
    else Ih(t);
  }
  function tm(e, t) {
    var a = e.alternate;
    if (a === null) vu(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Su = Va = !1, Vh(), ei(t, e), !Va && !$s) {
            if (e = Ha, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                a = e[l];
                var n = e[l + 1];
                Gm(a, e[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Su = !0;
          }
          Ha = null;
          break;
        case 5:
          ei(t, e);
          break;
        case 4:
          l = Va, Va = !1, ei(t, e), Va && ($s = !0), Va = l;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? vu(e, !1) : ei(t, e));
          break;
        case 30:
          l = Va, n = Vh(), Va = !1, ei(t, e), Va && (e.flags |= 4);
          var r = e.memoizedProps, d = e.stateNode;
          t = Pa(r, d), d = Pa(a.memoizedProps, d);
          var h = Wa(r.default, r.update);
          h === "none" ? t = !1 : (r = a.memoizedState, a.memoizedState = null, a = e.child, qt = 0, t = zu(
            e,
            a,
            t,
            d,
            h,
            r,
            !0
          ), qt !== (r === null ? 0 : r.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (si(
            e,
            e.memoizedProps.onUpdate
          ), Ha = n) : n !== null && (n.push.apply(n, Ha), Ha = n), Va = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          ei(t, e);
      }
  }
  function Ga(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Qh(e, t.alternate, t), t = t.sibling;
  }
  function Ml(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, l = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Al(4, a, a.return), Ml(
            a,
            l
          );
          break;
        case 1:
          wt(a, a.return);
          var n = a.stateNode;
          typeof n.componentWillUnmount == "function" && Lh(
            a,
            a.return,
            n
          ), Ml(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && e0(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          wt(a, a.return), a.tag !== 5 && a.tag !== 27 || ir(a), Ml(
            a,
            l
          );
          break;
        case 6:
          ir(a);
          break;
        case 26:
          wt(a, a.return), n = a.stateNode, a.memoizedState !== null || n === null || Ve || n.parentNode.removeChild(n), Ml(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && Ml(
            a,
            l
          );
          break;
        case 30:
          wt(a, a.return), Ml(
            a,
            l
          );
          break;
        case 7:
          wt(a, a.return);
        default:
          Ml(
            a,
            l
          );
      }
      e = e.sibling;
    }
  }
  function ka(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var l = t.alternate, n = e, r = t, d = r.flags, h = (a & 1) !== 0;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          ka(
            n,
            r,
            a
          ), nr(4, r);
          break;
        case 1:
          if (ka(
            n,
            r,
            a
          ), l = r, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (E) {
              Ze(l, l.return, E);
            }
          if (l = r, n = l.updateQueue, n !== null) {
            var b = l.stateNode;
            try {
              var T = n.shared.hiddenCallbacks;
              if (T !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < T.length; n++)
                  Sp(T[n], b);
            } catch (E) {
              Ze(l, l.return, E);
            }
          }
          h && d & 64 && Dh(r), Ua(r, r.return);
          break;
        case 27:
          (a & 2) !== 0 && qh(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || Uh(r), ka(
            n,
            r,
            a
          ), h && l === null && d & 4 && pu(r), Ua(r, r.return);
          break;
        case 6:
          Uh(r);
          break;
        case 26:
          b = r.stateNode, r.memoizedState !== null || b === null || gt || od(
            mr(b.ownerDocument),
            r.type,
            b
          ), ka(
            n,
            r,
            a
          ), h && l === null && d & 4 && pu(r), Ua(r, r.return);
          break;
        case 12:
          ka(
            n,
            r,
            a
          );
          break;
        case 31:
          ka(
            n,
            r,
            a
          ), h && d & 4 && Fh(n, r);
          break;
        case 13:
          ka(
            n,
            r,
            a
          ), h && d & 4 && Ph(n, r);
          break;
        case 22:
          r.memoizedState === null && ka(
            n,
            r,
            a
          ), Ua(r, r.return);
          break;
        case 30:
          ka(
            n,
            r,
            a
          ), Ua(r, r.return);
          break;
        case 7:
          Ua(r, r.return);
        default:
          ka(
            n,
            r,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Tu(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Ii(a));
  }
  function Nu(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ii(e));
  }
  function da(e, t, a, l) {
    var n = (a & 335544064) === a;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        am(
          e,
          t,
          a,
          l
        ), t = t.sibling;
    else n && Zh(t);
  }
  function am(e, t, a, l) {
    var n = (a & 335544064) === a;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Gs(t);
    var r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        da(
          e,
          t,
          a,
          l
        ), r & 2048 && nr(9, t);
        break;
      case 1:
        da(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        da(
          e,
          t,
          a,
          l
        ), n && Su && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), r & 2048 && (r = null, t.alternate !== null && (r = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== r && (t.refCount++, r != null && Ii(r)));
        break;
      case 12:
        if (r & 2048) {
          da(
            e,
            t,
            a,
            l
          ), r = t.stateNode;
          try {
            var d = t.memoizedProps, h = d.id, b = d.onPostCommit;
            typeof b == "function" && b(
              h,
              t.alternate === null ? "mount" : "update",
              r.passiveEffectDuration,
              -0
            );
          } catch (T) {
            Ze(t, t.return, T);
          }
        } else
          da(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        da(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        da(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        d = t.stateNode, h = t.alternate, t.memoizedState !== null ? (n && h !== null && h.memoizedState === null && Gs(h), d._visibility & 2 ? da(
          e,
          t,
          a,
          l
        ) : sr(
          e,
          t
        )) : (n && h !== null && h.memoizedState !== null && Gs(t), d._visibility & 2 ? da(
          e,
          t,
          a,
          l
        ) : (d._visibility |= 2, ti(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), r & 2048 && Tu(h, t);
        break;
      case 24:
        da(
          e,
          t,
          a,
          l
        ), r & 2048 && Nu(t.alternate, t);
        break;
      case 30:
        n && (r = t.alternate, r !== null && (qa(r.child, !0), qa(t.child, !0))), da(
          e,
          t,
          a,
          l
        );
        break;
      default:
        da(
          e,
          t,
          a,
          l
        );
    }
  }
  function ti(e, t, a, l, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var r = e, d = t, h = a, b = l, T = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          ti(
            r,
            d,
            h,
            b,
            n
          ), nr(8, d);
          break;
        case 23:
          break;
        case 22:
          var E = d.stateNode;
          d.memoizedState !== null ? E._visibility & 2 ? ti(
            r,
            d,
            h,
            b,
            n
          ) : sr(
            r,
            d
          ) : (E._visibility |= 2, ti(
            r,
            d,
            h,
            b,
            n
          )), n && T & 2048 && Tu(
            d.alternate,
            d
          );
          break;
        case 24:
          ti(
            r,
            d,
            h,
            b,
            n
          ), n && T & 2048 && Nu(d.alternate, d);
          break;
        default:
          ti(
            r,
            d,
            h,
            b,
            n
          );
      }
      t = t.sibling;
    }
  }
  function sr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, n = l.flags;
        switch (l.tag) {
          case 22:
            sr(a, l), n & 2048 && Tu(
              l.alternate,
              l
            );
            break;
          case 24:
            sr(a, l), n & 2048 && Nu(l.alternate, l);
            break;
          default:
            sr(a, l);
        }
        t = t.sibling;
      }
  }
  var mn = 8192;
  function gn(e, t, a) {
    if (e.subtreeFlags & mn)
      for (e = e.child; e !== null; )
        lm(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function lm(e, t, a) {
    switch (e.tag) {
      case 26:
        gn(
          e,
          t,
          a
        ), e.flags & mn && (e.memoizedState !== null ? uy(
          a,
          Sa,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && u0(a, e)));
        break;
      case 5:
        gn(
          e,
          t,
          a
        ), e.flags & mn && (e = e.stateNode, (t & 335544128) === t && u0(a, e));
        break;
      case 3:
      case 4:
        var l = Sa;
        Sa = mr(e.stateNode.containerInfo), gn(
          e,
          t,
          a
        ), Sa = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = mn, mn = 16777216, gn(
          e,
          t,
          a
        ), mn = l) : gn(
          e,
          t,
          a
        ));
        break;
      case 30:
        if ((e.flags & mn) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Pt === null && (Pt = /* @__PURE__ */ new Map()), Pt.set(l, n);
        }
        gn(
          e,
          t,
          a
        );
        break;
      default:
        gn(
          e,
          t,
          a
        );
    }
  }
  function nm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function cr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          vt = l, rm(
            l,
            e
          );
        }
      nm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        im(e), e = e.sibling;
  }
  function im(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        cr(e), e.flags & 2048 && Al(9, e, e.return);
        break;
      case 3:
        cr(e);
        break;
      case 12:
        cr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ys(e)) : cr(e);
        break;
      default:
        cr(e);
    }
  }
  function Ys(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          vt = l, rm(
            l,
            e
          );
        }
      nm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Al(8, t, t.return), Ys(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Ys(t));
          break;
        default:
          Ys(t);
      }
      e = e.sibling;
    }
  }
  function rm(e, t) {
    for (; vt !== null; ) {
      var a = vt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Al(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Ii(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, vt = l;
      else
        e: for (a = e; vt !== null; ) {
          l = vt;
          var n = l.sibling, r = l.return;
          if (Kh(l), l === a) {
            vt = null;
            break e;
          }
          if (n !== null) {
            n.return = r, vt = n;
            break e;
          }
          vt = r;
        }
    }
  }
  var ib = {
    getCacheForType: function(e) {
      var t = yt(it), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return yt(it).controller.signal;
    }
  }, rb = typeof WeakMap == "function" ? WeakMap : Map, Be = 0, Xe = null, Ce = null, Me = 0, $e = 0, Wt = null, Ol = !1, ai = !1, Cu = !1, cl = 0, at = 0, Rl = 0, vn = 0, Qs = 0, ea = 0, li = 0, or = null, Vt = null, ju = !1, Xs = 0, sm = 0, Ks = 1 / 0, Js = null, Dl = null, We = 0, _a = null, bn = null, $a = 0, Eu = 0, Au = null, cm = null, ni = null, ii = null, ri = null, ur = 0, Fs = null;
  function ta() {
    return (Be & 2) !== 0 && Me !== 0 ? Me & -Me : re.T !== null ? Vu() : df();
  }
  function om() {
    if (ea === 0)
      if ((Me & 536870912) === 0 || _e) {
        var e = Ir;
        Ir <<= 1, (Ir & 3932160) === 0 && (Ir = 262144), ea = e;
      } else ea = 536870912;
    return e = xt.current, e !== null && (e.flags |= 32), ea;
  }
  function si(e, t) {
    if (t != null) {
      var a = e.stateNode, l = a.ref;
      l === null && (l = a.ref = $m(
        Pa(e.memoizedProps, a)
      )), ii === null && (ii = []), ii.push(t.bind(null, l));
    }
  }
  function Gt(e, t, a) {
    (e === Xe && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null) && (ci(e, 0), Ll(
      e,
      Me,
      ea,
      !1
    )), Ai(e, a), ((Be & 2) === 0 || e !== Xe) && (e === Xe && ((Be & 2) === 0 && (vn |= a), at === 4 && Ll(
      e,
      Me,
      ea,
      !1
    )), Za(e));
  }
  function um(e, t, a) {
    if ((Be & 6) !== 0) throw Error(o(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ei(e, t), n = l ? ob(e, t) : Ou(e, t, !0), r = l;
    do {
      if (n === 0) {
        ai && !l && Ll(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, r && !sb(a)) {
          n = Ou(e, t, !1), r = !1;
          continue;
        }
        if (n === 2) {
          if (r = t, e.errorRecoveryDisabledLanes & r)
            var d = 0;
          else
            d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            t = d;
            e: {
              var h = e;
              n = or;
              var b = h.current.memoizedState.isDehydrated;
              if (b && (ci(h, d).flags |= 256), d = Ou(
                h,
                d,
                !1
              ), d !== 2 && d !== 6) {
                if (Cu && !b) {
                  h.errorRecoveryDisabledLanes |= r, vn |= r, n = 4;
                  break e;
                }
                r = Vt, Vt = n, r !== null && (Vt === null ? Vt = r : Vt.push.apply(
                  Vt,
                  r
                ));
              }
              n = d;
            }
            if (r = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          ci(e, 0), Ll(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, r = n, r) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ll(
                l,
                t,
                ea,
                !Ol
              );
              break e;
            case 2:
              Vt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = Xs + 300 - Yt(), 10 < n)) {
            if (Ll(
              l,
              t,
              ea,
              !Ol
            ), Qr(l, 0, !0) !== 0) break e;
            $a = t, l.timeoutHandle = Pu(
              dm.bind(
                null,
                l,
                a,
                Vt,
                Js,
                ju,
                t,
                ea,
                vn,
                li,
                Ol,
                r,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          dm(
            l,
            a,
            Vt,
            Js,
            ju,
            t,
            ea,
            vn,
            li,
            Ol,
            r,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Za(e);
  }
  function dm(e, t, a, l, n, r, d, h, b, T, E, U, k, C) {
    e.timeoutHandle = -1;
    var te = t.subtreeFlags, oe = (r & 335544064) === r;
    if (U = null, (oe || te & 8192 || (te & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ra
    }, Pt = null, lm(
      t,
      r,
      U
    ), oe && (te = U, oe = e.containerInfo, oe = (oe.nodeType === 9 ? oe : oe.ownerDocument).__reactViewTransition, oe != null && (te.count++, te.waitingForViewTransition = !0, te = br.bind(te), oe.finished.then(te, te))), te = (r & 62914560) === r ? Xs - Yt() : (r & 4194048) === r ? sm - Yt() : 0, te = dy(
      U,
      te
    ), te !== null)) {
      $a = r, e.cancelPendingCommit = te(
        ym.bind(
          null,
          e,
          t,
          r,
          a,
          l,
          n,
          d,
          h,
          b,
          T,
          E,
          U,
          null,
          k,
          C
        )
      ), Ll(e, r, d, !T);
      return;
    }
    ym(
      e,
      t,
      r,
      a,
      l,
      n,
      d,
      h,
      b,
      T,
      E,
      U
    );
  }
  function sb(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], r = n.getSnapshot;
          n = n.value;
          try {
            if (!Jt(r(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ll(e, t, a, l) {
    t = rf(e, t), t &= ~Qs, t &= ~vn, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var r = 31 - Xt(n), d = 1 << r;
      l[r] = -1, n &= ~d;
    }
    a !== 0 && cf(e, a, t);
  }
  function Ps() {
    return (Be & 6) === 0 ? (dr(0), !1) : !0;
  }
  function Mu() {
    if (Ce !== null) {
      if ($e === 0)
        var e = Ce.return;
      else
        e = Ce, al = nn = null, Bo(e), Xn = null, Xi = 0, e = Ce;
      for (; e !== null; )
        Rh(e.alternate, e), e = e.return;
      Ce = null;
    }
  }
  function ci(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, Ab(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), $a = 0, Mu(), Xe = e, Ce = a = el(e.current, null), Me = t, $e = 0, Wt = null, Ol = !1, ai = Ei(e, t), Cu = !1, li = ea = Qs = vn = Rl = at = 0, Vt = or = null, ju = !1, cl = rf(e, t), rs(), a;
  }
  function fm(e, t) {
    we = null, re.H = As, t === Qn || t === vs ? (t = yp(), $e = 3) : t === No ? (t = yp(), $e = 4) : $e = t === tu ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Wt = t, Ce === null && (at = 1, Ms(
      e,
      sa(t, e.current)
    ));
  }
  function pm() {
    var e = xt.current;
    return e === null ? !0 : (Me & 4194048) === Me ? Tt === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === Tt : !1;
  }
  function hm() {
    var e = re.H;
    return re.H = As, e === null ? As : e;
  }
  function mm() {
    var e = re.A;
    return re.A = ib, e;
  }
  function Ws() {
    at = 4, Ol || (Me & 4194048) !== Me && xt.current !== null || (ai = !0), (Rl & 134217727) === 0 && (vn & 134217727) === 0 || Xe === null || Ll(
      Xe,
      Me,
      ea,
      !1
    );
  }
  function Ou(e, t, a) {
    var l = Be;
    Be |= 2;
    var n = hm(), r = mm();
    (Xe !== e || Me !== t) && (Js = null, ci(e, t)), t = !1;
    var d = at;
    e: do
      try {
        if ($e !== 0 && Ce !== null) {
          var h = Ce, b = Wt;
          switch ($e) {
            case 8:
              Mu(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              xt.current === null && (t = !0);
              var T = $e;
              if ($e = 0, Wt = null, oi(e, h, b, T), a && ai) {
                d = 0;
                break e;
              }
              break;
            default:
              T = $e, $e = 0, Wt = null, oi(e, h, b, T);
          }
        }
        cb(), d = at;
        break;
      } catch (E) {
        fm(e, E);
      }
    while (!0);
    return t && e.shellSuspendCounter++, al = nn = null, Be = l, re.H = n, re.A = r, Ce === null && (Xe = null, Me = 0, rs()), d;
  }
  function cb() {
    for (; Ce !== null; ) gm(Ce);
  }
  function ob(e, t) {
    var a = Be;
    Be |= 2;
    var l = hm(), n = mm();
    Xe !== e || Me !== t ? (Js = null, Ks = Yt() + 500, ci(e, t)) : ai = Ei(
      e,
      t
    );
    e: do
      try {
        if ($e !== 0 && Ce !== null) {
          t = Ce;
          var r = Wt;
          t: switch ($e) {
            case 1:
              $e = 0, Wt = null, oi(e, t, r, 1);
              break;
            case 2:
            case 9:
              if (vp(r)) {
                $e = 0, Wt = null, vm(t);
                break;
              }
              t = function() {
                $e !== 2 && $e !== 9 || Xe !== e || ($e = 7), Za(e);
              }, r.then(t, t);
              break e;
            case 3:
              $e = 7;
              break e;
            case 4:
              $e = 5;
              break e;
            case 7:
              vp(r) ? ($e = 0, Wt = null, vm(t)) : ($e = 0, Wt = null, oi(e, t, r, 7));
              break;
            case 5:
              var d = null;
              switch (Ce.tag) {
                case 26:
                  d = Ce.memoizedState;
                case 5:
                case 27:
                  var h = Ce;
                  if (d ? c0(d) : h.stateNode.complete) {
                    $e = 0, Wt = null;
                    var b = h.sibling;
                    if (b !== null) Ce = b;
                    else {
                      var T = h.return;
                      T !== null ? (Ce = T, ec(T)) : Ce = null;
                    }
                    break t;
                  }
              }
              $e = 0, Wt = null, oi(e, t, r, 5);
              break;
            case 6:
              $e = 0, Wt = null, oi(e, t, r, 6);
              break;
            case 8:
              Mu(), at = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        ub();
        break;
      } catch (E) {
        fm(e, E);
      }
    while (!0);
    return al = nn = null, re.H = l, re.A = n, Be = a, Ce !== null ? 0 : (Xe = null, Me = 0, rs(), at);
  }
  function ub() {
    for (; Ce !== null && !Kl(); )
      gm(Ce);
  }
  function gm(e) {
    var t = Mh(e.alternate, e, cl);
    e.memoizedProps = e.pendingProps, t === null ? ec(e) : Ce = t;
  }
  function vm(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = _h(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Me
        );
        break;
      case 11:
        t = _h(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Me
        );
        break;
      case 5:
        Bo(t);
        var l = t;
        l === mt && (_e ? (fs(l), l.tag === 5 && l.stateNode != null && (Ke = l.stateNode)) : (fs(l), _e = !0));
      default:
        Rh(a, t), t = Ce = rp(t, cl), t = Mh(a, t, cl);
    }
    e.memoizedProps = e.pendingProps, t === null ? ec(e) : Ce = t;
  }
  function oi(e, t, a, l) {
    al = nn = null, Bo(t), Xn = null, Xi = 0;
    var n = t.return;
    try {
      if (Fv(
        e,
        n,
        t,
        a,
        Me
      )) {
        at = 1, Ms(
          e,
          sa(a, e.current)
        ), Ce = null;
        return;
      }
    } catch (r) {
      if (n !== null) throw Ce = n, r;
      at = 1, Ms(
        e,
        sa(a, e.current)
      ), Ce = null;
      return;
    }
    t.flags & 32768 ? (_e || l === 1 ? e = !0 : ai || (Me & 536870912) !== 0 ? e = !1 : (Ol = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = xt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), bm(t, e)) : ec(t);
  }
  function ec(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        bm(
          t,
          Ol
        );
        return;
      }
      e = t.return;
      var a = tb(
        t.alternate,
        t,
        cl
      );
      if (a !== null) {
        Ce = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ce = t;
        return;
      }
      Ce = t = e;
    } while (t !== null);
    at === 0 && (at = 5);
  }
  function bm(e, t) {
    do {
      var a = ab(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ce = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ce = e;
        return;
      }
      Ce = e = a;
    } while (e !== null);
    at = 6, Ce = null;
  }
  function ym(e, t, a, l, n, r, d, h, b, T, E, U) {
    e.cancelPendingCommit = null;
    do
      tc();
    while (We !== 0);
    if ((Be & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      e === Xe && (Ce = Xe = null, Me = 0), bn = t, _a = e, $a = a, Au = n, cm = l, db(
        e,
        t,
        a,
        d,
        h,
        b,
        U
      );
    }
  }
  function db(e, t, a, l, n, r, d) {
    var h = t.lanes | t.childLanes;
    if (Eu = h, h |= ho, Ug(
      e,
      a,
      h,
      l,
      n,
      r
    ), ii = null, (a & 335544064) === a ? (ri = qv(e), l = 10262) : (ri = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vb($r, function() {
      return Uu(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Bs = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = re.T, re.T = null, n = be.p, be.p = 2, r = Be, Be |= 4;
      try {
        lb(e, t, a);
      } finally {
        Be = r, be.p = n, re.T = l;
      }
    }
    We = 1, Bs ? ni = Ub(
      d,
      e.containerInfo,
      ri,
      Ru,
      Du,
      pb,
      Lu,
      Uu,
      fb
    ) : (Ru(), Du(), Lu());
  }
  function fb(e) {
    if (We !== 0) {
      var t = _a.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function pb() {
    We === 3 && (We = 0, tm(bn, _a), We = 4);
  }
  function Ru() {
    if (We === 1) {
      We = 0;
      var e = _a, t = bn, a = $a, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = re.T, re.T = null;
        var n = be.p;
        be.p = 2;
        var r = Be;
        Be |= 4;
        try {
          rr = $s = !1, Wh(t, e, a), a = Ku;
          var d = Jf(e.containerInfo), h = a.focusedElem, b = a.selectionRange;
          if (d !== h && h && h.ownerDocument && Kf(
            h.ownerDocument.documentElement,
            h
          )) {
            if (b !== null && co(h)) {
              var T = b.start, E = b.end;
              if (E === void 0 && (E = T), "selectionStart" in h)
                h.selectionStart = T, h.selectionEnd = Math.min(
                  E,
                  h.value.length
                );
              else {
                var U = h.ownerDocument || document, k = U && U.defaultView || window;
                if (k.getSelection) {
                  var C = k.getSelection(), te = h.textContent.length, oe = Math.min(b.start, te), Se = b.end === void 0 ? oe : Math.min(b.end, te);
                  !C.extend && oe > Se && (d = Se, Se = oe, oe = d);
                  var _ = Xf(
                    h,
                    oe
                  ), w = Xf(
                    h,
                    Se
                  );
                  if (_ && w && (C.rangeCount !== 1 || C.anchorNode !== _.node || C.anchorOffset !== _.offset || C.focusNode !== w.node || C.focusOffset !== w.offset)) {
                    var N = U.createRange();
                    N.setStart(_.node, _.offset), C.removeAllRanges(), oe > Se ? (C.addRange(N), C.extend(w.node, w.offset)) : (N.setEnd(w.node, w.offset), C.addRange(N));
                  }
                }
              }
            }
            for (U = [], C = h; C = C.parentNode; )
              C.nodeType === 1 && U.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < U.length; h++) {
              var L = U[h];
              L.element.scrollLeft = L.left, L.element.scrollTop = L.top;
            }
          }
          bi = !!Xu, Ku = Xu = null;
        } finally {
          Be = r, be.p = n, re.T = l;
        }
      }
      e.current = t, We = 2;
    }
  }
  function Du() {
    if (We === 2) {
      We = 0;
      var e = _a, t = bn, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = re.T, re.T = null;
        var l = be.p;
        be.p = 2;
        var n = Be;
        Be |= 4;
        try {
          Qh(e, t.alternate, t);
        } finally {
          Be = n, be.p = l, re.T = a;
        }
      }
      We = 3;
    }
  }
  function Lu() {
    if (We === 4 || We === 3) {
      We = 0;
      var e = ni;
      ni = null, Oa();
      var t = _a, a = bn, l = $a, n = cm, r = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & r) !== 0 || (a.flags & r) !== 0 ? We = 5 : (We = 0, bn = _a = null, xm(t, t.pendingLanes)), r = t.pendingLanes, r === 0 && (Dl = null), Zc(l), a = a.stateNode, Qt && typeof Qt.onCommitFiberRoot == "function")
        try {
          Qt.onCommitFiberRoot(
            ji,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        a = re.T, r = be.p, be.p = 2, re.T = null;
        try {
          for (var d = t.onRecoverableError, h = 0; h < n.length; h++) {
            var b = n[h];
            d(b.value, {
              componentStack: b.stack
            });
          }
        } finally {
          re.T = a, be.p = r;
        }
      }
      if (n = ii, d = ri, ri = null, n !== null && (ii = null, d === null && (d = []), e !== null))
        for (b = 0; b < n.length; b++)
          a = (0, n[b])(
            d
          ), a !== void 0 && e.finished.finally(a);
      ($a & 3) !== 0 && tc(), Za(t), r = t.pendingLanes, (l & 261930) !== 0 && (r & 42) !== 0 ? t === Fs ? ur++ : (ur = 0, Fs = t) : (ur = 0, Fs = null), dr(0);
    }
  }
  function xm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ii(t)));
  }
  function tc() {
    return ni !== null && (ni.skipTransition(), ni = null), Ru(), Du(), Lu(), Uu();
  }
  function Uu() {
    if (We !== 5) return !1;
    var e = _a, t = Eu;
    Eu = 0;
    var a = Zc($a), l = re.T, n = be.p;
    try {
      be.p = 32 > a ? 32 : a, re.T = null, a = Au, Au = null;
      var r = _a, d = $a;
      if (We = 0, bn = _a = null, $a = 0, (Be & 6) !== 0) throw Error(o(331));
      var h = Be;
      if (Be |= 4, im(r.current), am(
        r,
        r.current,
        d,
        a
      ), Be = h, dr(0, !1), Qt && typeof Qt.onPostCommitFiberRoot == "function")
        try {
          Qt.onPostCommitFiberRoot(ji, r);
        } catch {
        }
      return !0;
    } finally {
      be.p = n, re.T = l, xm(e, t);
    }
  }
  function zm(e, t, a) {
    t = sa(a, t), t = eu(e.stateNode, t, 2), e = Nl(e, t, 2), e !== null && (Ai(e, 2), Za(e));
  }
  function Ze(e, t, a) {
    if (e.tag === 3)
      zm(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          zm(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Dl === null || !Dl.has(l))) {
            e = sa(a, e), a = vh(2), l = Nl(t, a, 2), l !== null && (bh(
              a,
              l,
              t,
              e
            ), Ai(l, 2), Za(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Hu(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new rb();
      var n = /* @__PURE__ */ new Set();
      l.set(t, n);
    } else
      n = l.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(t, n));
    n.has(a) || (Cu = !0, n.add(a), e = hb.bind(null, e, t, a), t.then(e, e));
  }
  function hb(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Xe === e && (Me & a) === a && ((at === 4 || at === 3 && (Me & 62914560) === Me && 300 > Yt() - Xs) && (Be & 2) === 0 ? ci(e, 0) : Qs |= a, li === Me && (li = 0)), Za(e);
  }
  function wm(e, t) {
    t === 0 && (t = sf()), e = tn(e, t), e !== null && (Ai(e, t), Za(e));
  }
  function mb(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), wm(e, a);
  }
  function gb(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, n = e.memoizedState;
        n !== null && (a = n.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    l !== null && l.delete(t), wm(e, a);
  }
  function vb(e, t) {
    return Ue(e, t);
  }
  var di = null, fi = null, qu = !1, ac = !1, Bu = !1, Ul = 0;
  function Za(e) {
    e !== fi && e.next === null && (fi === null ? di = fi = e : fi = fi.next = e), ac = !0, qu || (qu = !0, yb());
  }
  function dr(e, t) {
    if (!Bu && ac) {
      Bu = !0;
      do
        for (var a = !1, l = di; l !== null; ) {
          if (e !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var r = 0;
            else {
              var d = l.suspendedLanes, h = l.pingedLanes;
              r = (1 << 31 - Xt(42 | e) + 1) - 1, r &= n & ~(d & ~h), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (a = !0, Tm(l, r));
          } else
            r = Me, r = Qr(
              l,
              l === Xe ? r : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (r & 3) === 0 || Ei(l, r) || (a = !0, Tm(l, r));
          l = l.next;
        }
      while (a);
      Bu = !1;
    }
  }
  function bb() {
    Sm();
  }
  function Sm() {
    ac = qu = !1;
    var e = 0;
    Ul !== 0 && Eb() && (e = Ul);
    for (var t = Yt(), a = null, l = di; l !== null; ) {
      var n = l.next, r = km(l, t);
      r === 0 ? (l.next = null, a === null ? di = n : a.next = n, n === null && (fi = a)) : (a = l, (e !== 0 || (r & 3) !== 0) && (ac = !0)), l = n;
    }
    We !== 0 && We !== 5 || dr(e), Ul !== 0 && (Ul = 0);
  }
  function km(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, r = e.pendingLanes & -62914561; 0 < r; ) {
      var d = 31 - Xt(r), h = 1 << d, b = n[d];
      b === -1 ? ((h & a) === 0 || (h & l) !== 0) && (n[d] = Lg(h, t)) : b <= t && (e.expiredLanes |= h), r &= ~h;
    }
    if (t = Xe, a = Me, a = Qr(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && dt(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Ei(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && dt(l), Zc(a)) {
        case 2:
        case 8:
          a = lf;
          break;
        case 32:
          a = $r;
          break;
        case 268435456:
          a = nf;
          break;
        default:
          a = $r;
      }
      return l = _m.bind(null, e), a = Ue(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && dt(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function _m(e, t) {
    if (We !== 0 && We !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (tc() && e.callbackNode !== a)
      return null;
    var l = Me;
    return l = Qr(
      e,
      e === Xe ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (um(e, l, t), km(e, Yt()), e.callbackNode != null && e.callbackNode === a ? _m.bind(null, e) : null);
  }
  function Tm(e, t) {
    if (tc()) return null;
    um(e, t, !0);
  }
  function yb() {
    Mb(function() {
      (Be & 6) !== 0 ? Ue(
        af,
        bb
      ) : Sm();
    });
  }
  function Vu() {
    if (Ul === 0) {
      var e = cn;
      e === 0 && (e = Zr, Zr <<= 1, (Zr & 261888) === 0 && (Zr = 256)), Ul = e;
    }
    return Ul;
  }
  function Nm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Pr(e);
  }
  function xb(e, t, a, l, n) {
    if (t === "submit" && a && a.stateNode === n) {
      var r = Nm(
        (n[Ut] || null).action
      ), d = l.submitter;
      d && (t = (t = d[Ut] || null) ? Nm(t.formAction) : d.getAttribute("formAction"), t !== null && (r = t, d = null));
      var h = new as(
        "action",
        "action",
        null,
        l,
        n
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Ul !== 0) {
                  var b = new FormData(n, d);
                  Ko(
                    a,
                    {
                      pending: !0,
                      data: b,
                      method: n.method,
                      action: r
                    },
                    null,
                    b
                  );
                }
              } else
                typeof r == "function" && (h.preventDefault(), b = new FormData(n, d), Ko(
                  a,
                  {
                    pending: !0,
                    data: b,
                    method: n.method,
                    action: r
                  },
                  r,
                  b
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Gu = 0; Gu < po.length; Gu++) {
    var $u = po[Gu], zb = $u.toLowerCase(), wb = $u[0].toUpperCase() + $u.slice(1);
    za(
      zb,
      "on" + wb
    );
  }
  za(Wf, "onAnimationEnd"), za(ep, "onAnimationIteration"), za(tp, "onAnimationStart"), za("dblclick", "onDoubleClick"), za("focusin", "onFocus"), za("focusout", "onBlur"), za(Av, "onTransitionRun"), za(Mv, "onTransitionStart"), za(Ov, "onTransitionCancel"), za(ap, "onTransitionEnd"), On("onMouseEnter", ["mouseout", "mouseover"]), On("onMouseLeave", ["mouseout", "mouseover"]), On("onPointerEnter", ["pointerout", "pointerover"]), On("onPointerLeave", ["pointerout", "pointerover"]), Pl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Pl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Pl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Pl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Pl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Pl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var fr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Sb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fr)
  );
  function Cm(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], n = l.event;
      l = l.listeners;
      e: {
        var r = void 0;
        if (t)
          for (var d = l.length - 1; 0 <= d; d--) {
            var h = l[d], b = h.instance, T = h.currentTarget;
            if (h = h.listener, b !== r && n.isPropagationStopped())
              break e;
            r = h, n.currentTarget = T;
            try {
              r(n);
            } catch (E) {
              is(E);
            }
            n.currentTarget = null, r = b;
          }
        else
          for (d = 0; d < l.length; d++) {
            if (h = l[d], b = h.instance, T = h.currentTarget, h = h.listener, b !== r && n.isPropagationStopped())
              break e;
            r = h, n.currentTarget = T;
            try {
              r(n);
            } catch (E) {
              is(E);
            }
            n.currentTarget = null, r = b;
          }
      }
    }
  }
  function je(e, t) {
    var a = t[pf];
    a === void 0 && (a = t[pf] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (jm(t, e, 2, !1), a.add(l));
  }
  function Zu(e, t, a) {
    var l = 0;
    t && (l |= 4), jm(
      a,
      e,
      l,
      t
    );
  }
  var lc = "_reactListening" + Math.random().toString(36).slice(2);
  function Iu(e) {
    if (!e[lc]) {
      e[lc] = !0, gf.forEach(function(a) {
        a !== "selectionchange" && (Sb.has(a) || Zu(a, !1, e), Zu(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[lc] || (t[lc] = !0, Zu("selectionchange", !1, t));
    }
  }
  function jm(e, t, a, l) {
    switch (b0(t)) {
      case 2:
        var n = my;
        break;
      case 8:
        n = gy;
        break;
      default:
        n = dd;
    }
    a = n.bind(
      null,
      t,
      a,
      e
    ), n = void 0, !Pc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), l ? n !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, a, !0) : n !== void 0 ? e.addEventListener(t, a, {
      passive: n
    }) : e.addEventListener(t, a, !1);
  }
  function Yu(e, t, a, l, n) {
    var r = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var d = l.tag;
        if (d === 3 || d === 4) {
          var h = l.stateNode.containerInfo;
          if (h === n) break;
          if (d === 4)
            for (d = l.return; d !== null; ) {
              var b = d.tag;
              if ((b === 3 || b === 4) && d.stateNode.containerInfo === n)
                return;
              d = d.return;
            }
          for (; h !== null; ) {
            if (d = Fl(h), d === null) return;
            if (b = d.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              l = r = d;
              continue e;
            }
            h = h.parentNode;
          }
        }
        l = l.return;
      }
    jf(function() {
      var T = r, E = Jc(a), U = [];
      e: {
        var k = lp.get(e);
        if (k !== void 0) {
          var C = as, te = e;
          switch (e) {
            case "keypress":
              if (es(a) === 0) break e;
            case "keydown":
            case "keyup":
              C = sv;
              break;
            case "focusin":
              te = "focus", C = ao;
              break;
            case "focusout":
              te = "blur", C = ao;
              break;
            case "beforeblur":
            case "afterblur":
              C = ao;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = Mf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = Kg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = fv;
              break;
            case Wf:
            case ep:
            case tp:
              C = Pg;
              break;
            case ap:
              C = hv;
              break;
            case "scroll":
            case "scrollend":
              C = Qg;
              break;
            case "wheel":
              C = gv;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = ev;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = Rf;
              break;
            case "submit":
              C = uv;
              break;
            case "toggle":
            case "beforetoggle":
              C = bv;
          }
          var oe = (t & 4) !== 0, Se = !oe && (e === "scroll" || e === "scrollend"), _ = oe ? k !== null ? k + "Capture" : null : k;
          oe = [];
          for (var w = T, N; w !== null; ) {
            var L = w;
            if (N = L.stateNode, L = L.tag, L !== 5 && L !== 26 && L !== 27 || N === null || _ === null || (L = Ri(w, _), L != null && oe.push(
              pr(w, L, N)
            )), Se) break;
            w = w.return;
          }
          0 < oe.length && (k = new C(
            k,
            te,
            null,
            a,
            E
          ), U.push({ event: k, listeners: oe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (C = e === "mouseover" || e === "pointerover", k = e === "mouseout" || e === "pointerout", C && a !== Kc && (te = a.relatedTarget || a.fromElement) && (Fl(te) || te[En]))
            break e;
          (k || C) && (te = E.window === E ? E : (C = E.ownerDocument) ? C.defaultView || C.parentWindow : window, k ? (C = a.relatedTarget || a.toElement, k = T, C = C ? Fl(C) : null, C !== null && (Se = f(C), oe = C.tag, C !== Se || oe !== 5 && oe !== 27 && oe !== 6) && (C = null)) : (k = null, C = T), k !== C && (oe = Mf, L = "onMouseLeave", _ = "onMouseEnter", w = "mouse", (e === "pointerout" || e === "pointerover") && (oe = Rf, L = "onPointerLeave", _ = "onPointerEnter", w = "pointer"), Se = k == null ? te : Oi(k), N = C == null ? te : Oi(C), te = new oe(
            L,
            w + "leave",
            k,
            a,
            E
          ), te.target = Se, te.relatedTarget = N, L = null, Fl(E) === T && (oe = new oe(
            _,
            w + "enter",
            C,
            a,
            E
          ), oe.target = N, oe.relatedTarget = Se, L = oe), Se = L, oe = k && C ? Z(
            k,
            C,
            kb
          ) : null, k !== null && Em(
            U,
            te,
            k,
            oe,
            !1
          ), C !== null && Se !== null && Em(
            U,
            Se,
            C,
            oe,
            !0
          )));
        }
        e: {
          if (k = T ? Oi(T) : window, C = k.nodeName && k.nodeName.toLowerCase(), C === "select" || C === "input" && k.type === "file")
            var ie = Gf;
          else if (Bf(k))
            if ($f)
              ie = Cv;
            else {
              ie = Tv;
              var Oe = _v;
            }
          else
            C = k.nodeName, !C || C.toLowerCase() !== "input" || k.type !== "checkbox" && k.type !== "radio" ? T && Xc(T.elementType) && (ie = Gf) : ie = Nv;
          if (ie && (ie = ie(e, T))) {
            Vf(
              U,
              ie,
              a,
              E
            );
            break e;
          }
          Oe && Oe(e, k, T);
        }
        switch (Oe = T ? Oi(T) : window, e) {
          case "focusin":
            (Bf(Oe) || Oe.contentEditable === "true") && (qn = Oe, oo = T, Gi = null);
            break;
          case "focusout":
            Gi = oo = qn = null;
            break;
          case "mousedown":
            uo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            uo = !1, Ff(U, a, E);
            break;
          case "selectionchange":
            if (Ev) break;
          case "keydown":
          case "keyup":
            Ff(U, a, E);
        }
        var me;
        if (no)
          e: {
            switch (e) {
              case "compositionstart":
                var ve = "onCompositionStart";
                break e;
              case "compositionend":
                ve = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ve = "onCompositionUpdate";
                break e;
            }
            ve = void 0;
          }
        else
          Hn ? Hf(e, a) && (ve = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (ve = "onCompositionStart");
        ve && (Df && a.locale !== "ko" && (Hn || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && Hn && (me = Ef()) : (bl = E, Wc = "value" in bl ? bl.value : bl.textContent, Hn = !0)), Oe = nc(T, ve), 0 < Oe.length && (ve = new Of(
          ve,
          e,
          null,
          a,
          E
        ), U.push({ event: ve, listeners: Oe }), me ? ve.data = me : (me = qf(a), me !== null && (ve.data = me)))), (me = xv ? zv(e, a) : wv(e, a)) && (ve = nc(T, "onBeforeInput"), 0 < ve.length && (Oe = new Of(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          E
        ), U.push({
          event: Oe,
          listeners: ve
        }), Oe.data = me)), xb(
          U,
          e,
          T,
          a,
          E
        );
      }
      Cm(U, t);
    });
  }
  function pr(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function nc(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var n = e, r = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || r === null || (n = Ri(e, a), n != null && l.unshift(
        pr(e, n, r)
      ), n = Ri(e, t), n != null && l.push(
        pr(e, n, r)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function kb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Em(e, t, a, l, n) {
    for (var r = t._reactName, d = []; a !== null && a !== l; ) {
      var h = a, b = h.alternate, T = h.stateNode;
      if (h = h.tag, b !== null && b === l) break;
      h !== 5 && h !== 26 && h !== 27 || T === null || (b = T, n ? (T = Ri(a, r), T != null && d.unshift(
        pr(a, T, b)
      )) : n || (T = Ri(a, r), T != null && d.push(
        pr(a, T, b)
      ))), a = a.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var _b = /\r\n?/g, Tb = /\u0000|\uFFFD/g;
  function Am(e) {
    return (typeof e == "string" ? e : "" + e).replace(_b, `
`).replace(Tb, "");
  }
  function Mm(e, t) {
    return t = Am(t), Am(e) === t;
  }
  function Ie(e, t, a, l, n, r) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Dn(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Dn(e, "" + l);
        else return;
        break;
      case "className":
        Fr(e, "class", l);
        break;
      case "tabIndex":
        Fr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Fr(e, a, l);
        break;
      case "style":
        Nf(e, l, r);
        return;
      case "data":
        if (t !== "object") {
          Fr(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Pr(l), e.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof r == "function" && (a === "formAction" ? (t !== "input" && Ie(e, t, "name", n.name, n, null), Ie(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ie(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ie(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ie(e, t, "encType", n.encType, n, null), Ie(e, t, "method", n.method, n, null), Ie(e, t, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Pr(l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Ra);
        return;
      case "onScroll":
        l != null && je("scroll", e);
        return;
      case "onScrollEnd":
        l != null && je("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(o(60));
            (r != null ? r.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = Pr(l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(a) : e.setAttribute(a, l);
        break;
      case "popover":
        je("beforetoggle", e), je("toggle", e), Jr(e, "popover", l);
        break;
      case "xlinkActuate":
        Ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Ja(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Ja(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Ja(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Jr(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Ig.get(a) || a, Jr(e, a, l);
        else return;
    }
    qe = !0;
  }
  function Qu(e, t, a, l, n, r) {
    switch (a) {
      case "style":
        Nf(e, l, r);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(o(60));
            (r != null ? r.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Dn(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Dn(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && je("scroll", e);
        return;
      case "onScrollEnd":
        l != null && je("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Ra);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!vf.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), r = a.slice(2, n ? a.length - 7 : void 0), t = e[Ut] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(r, t, n), typeof l == "function")) {
              typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(r, l, n);
              break e;
            }
            qe = !0, a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Jr(e, a, l);
          }
        return;
    }
    qe = !0;
  }
  function St(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        je("error", e), je("load", e);
        var l = !1, n = !1, r;
        for (r in a)
          if (a.hasOwnProperty(r)) {
            var d = a[r];
            if (d != null)
              switch (r) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Ie(e, t, r, d, a, null);
              }
          }
        n && Ie(e, t, "srcSet", a.srcSet, a, null), l && Ie(e, t, "src", a.src, a, null);
        return;
      case "input":
        je("invalid", e);
        var h = r = d = n = null, b = null, T = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var E = a[l];
            if (E != null)
              switch (l) {
                case "name":
                  n = E;
                  break;
                case "type":
                  d = E;
                  break;
                case "checked":
                  b = E;
                  break;
                case "defaultChecked":
                  T = E;
                  break;
                case "value":
                  r = E;
                  break;
                case "defaultValue":
                  h = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Ie(e, t, l, E, a, null);
              }
          }
        Sf(
          e,
          r,
          h,
          b,
          T,
          d,
          n,
          !1
        );
        return;
      case "select":
        je("invalid", e), l = d = r = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (h = a[n], h != null))
            switch (n) {
              case "value":
                r = h;
                break;
              case "defaultValue":
                d = h;
                break;
              case "multiple":
                l = h;
              default:
                Ie(e, t, n, h, a, null);
            }
        t = r, a = d, e.multiple = !!l, t != null ? Rn(e, !!l, t, !1) : a != null && Rn(e, !!l, a, !0);
        return;
      case "textarea":
        je("invalid", e), r = n = l = null;
        for (d in a)
          if (a.hasOwnProperty(d) && (h = a[d], h != null))
            switch (d) {
              case "value":
                l = h;
                break;
              case "defaultValue":
                n = h;
                break;
              case "children":
                r = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(o(91));
                break;
              default:
                Ie(e, t, d, h, a, null);
            }
        _f(e, l, n, r);
        return;
      case "option":
        for (b in a)
          if (a.hasOwnProperty(b) && (l = a[b], l != null))
            switch (b) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ie(e, t, b, l, a, null);
            }
        return;
      case "dialog":
        je("beforetoggle", e), je("toggle", e), je("cancel", e), je("close", e);
        break;
      case "iframe":
      case "object":
        je("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < fr.length; l++)
          je(fr[l], e);
        break;
      case "image":
        je("error", e), je("load", e);
        break;
      case "details":
        je("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        je("error", e), je("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (T in a)
          if (a.hasOwnProperty(T) && (l = a[T], l != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Ie(e, t, T, l, a, null);
            }
        return;
      default:
        if (Xc(t)) {
          for (E in a)
            a.hasOwnProperty(E) && (l = a[E], l !== void 0 && Qu(
              e,
              t,
              E,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (h in a)
      a.hasOwnProperty(h) && (l = a[h], l != null && Ie(e, t, h, l, a, null));
  }
  var Nb = {};
  function Cb(e, t, a, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, r = null, d = null, h = null, b = null, T = null, E = null;
        for (C in a) {
          var U = a[C];
          if (a.hasOwnProperty(C) && U != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = U;
              default:
                l.hasOwnProperty(C) || Ie(e, t, C, null, l, U);
            }
        }
        for (var k in l) {
          var C = l[k];
          if (U = a[k], l.hasOwnProperty(k) && (C != null || U != null))
            switch (k) {
              case "type":
                C !== U && (qe = !0), r = C;
                break;
              case "name":
                C !== U && (qe = !0), n = C;
                break;
              case "checked":
                C !== U && (qe = !0), T = C;
                break;
              case "defaultChecked":
                C !== U && (qe = !0), E = C;
                break;
              case "value":
                C !== U && (qe = !0), d = C;
                break;
              case "defaultValue":
                C !== U && (qe = !0), h = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(o(137, t));
                break;
              default:
                C !== U && Ie(
                  e,
                  t,
                  k,
                  C,
                  l,
                  U
                );
            }
        }
        Yc(
          e,
          d,
          h,
          b,
          T,
          E,
          r,
          n
        );
        return;
      case "select":
        C = d = h = k = null;
        for (r in a)
          if (b = a[r], a.hasOwnProperty(r) && b != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                C = b;
              default:
                l.hasOwnProperty(r) || Ie(
                  e,
                  t,
                  r,
                  null,
                  l,
                  b
                );
            }
        for (n in l)
          if (r = l[n], b = a[n], l.hasOwnProperty(n) && (r != null || b != null))
            switch (n) {
              case "value":
                r !== b && (qe = !0), k = r;
                break;
              case "defaultValue":
                r !== b && (qe = !0), h = r;
                break;
              case "multiple":
                r !== b && (qe = !0), d = r;
              default:
                r !== b && Ie(
                  e,
                  t,
                  n,
                  r,
                  l,
                  b
                );
            }
        t = h, a = d, l = C, k != null ? Rn(e, !!a, k, !1) : !!l != !!a && (t != null ? Rn(e, !!a, t, !0) : Rn(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        C = k = null;
        for (h in a)
          if (n = a[h], a.hasOwnProperty(h) && n != null && !l.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ie(e, t, h, null, l, n);
            }
        for (d in l)
          if (n = l[d], r = a[d], l.hasOwnProperty(d) && (n != null || r != null))
            switch (d) {
              case "value":
                n !== r && (qe = !0), k = n;
                break;
              case "defaultValue":
                n !== r && (qe = !0), C = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== r && Ie(e, t, d, n, l, r);
            }
        kf(e, k, C);
        return;
      case "option":
        for (var te in a)
          if (k = a[te], a.hasOwnProperty(te) && k != null && !l.hasOwnProperty(te))
            switch (te) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ie(
                  e,
                  t,
                  te,
                  null,
                  l,
                  k
                );
            }
        for (b in l)
          if (k = l[b], C = a[b], l.hasOwnProperty(b) && k !== C && (k != null || C != null))
            switch (b) {
              case "selected":
                k !== C && (qe = !0), e.selected = k && typeof k != "function" && typeof k != "symbol";
                break;
              default:
                Ie(
                  e,
                  t,
                  b,
                  k,
                  l,
                  C
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var oe in a)
          k = a[oe], a.hasOwnProperty(oe) && k != null && !l.hasOwnProperty(oe) && Ie(e, t, oe, null, l, k);
        for (T in l)
          if (k = l[T], C = a[T], l.hasOwnProperty(T) && k !== C && (k != null || C != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (k != null)
                  throw Error(o(137, t));
                break;
              default:
                Ie(
                  e,
                  t,
                  T,
                  k,
                  l,
                  C
                );
            }
        return;
      default:
        if (Xc(t)) {
          for (var Se in a)
            k = a[Se], a.hasOwnProperty(Se) && k !== void 0 && !l.hasOwnProperty(Se) && Qu(
              e,
              t,
              Se,
              void 0,
              l,
              k
            );
          for (E in l)
            k = l[E], C = a[E], !l.hasOwnProperty(E) || k === C || k === void 0 && C === void 0 || Qu(
              e,
              t,
              E,
              k,
              l,
              C
            );
          return;
        }
    }
    for (var _ in a)
      k = a[_], a.hasOwnProperty(_) && k != null && !l.hasOwnProperty(_) && Ie(e, t, _, null, l, k);
    for (U in l)
      k = l[U], C = a[U], !l.hasOwnProperty(U) || k === C || k == null && C == null || Ie(e, t, U, k, l, C);
  }
  function Om(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function jb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], r = n.transferSize, d = n.initiatorType, h = n.duration;
        if (r && h && Om(d)) {
          for (d = 0, h = n.responseEnd, l += 1; l < a.length; l++) {
            var b = a[l], T = b.startTime;
            if (T > h) break;
            var E = b.transferSize, U = b.initiatorType;
            E && Om(U) && (b = b.responseEnd, d += E * (b < h ? 1 : (h - T) / (b - T)));
          }
          if (--l, t += 8 * (r + d) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Xu = null, Ku = null;
  function hr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Rm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Dm(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Lm(e, t, a, l) {
    return a = hr(
      a
    ).createElement(e), a[bt] = l, a[Ut] = t, St(a, e, t), ht(a), a;
  }
  function Ju(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Fu = null;
  function Eb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Fu ? !1 : (Fu = e, !0) : (Fu = null, !1);
  }
  var Pu = typeof setTimeout == "function" ? setTimeout : void 0, Ab = typeof clearTimeout == "function" ? clearTimeout : void 0, Um = typeof Promise == "function" ? Promise : void 0, Hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Pu, Mb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Um < "u" ? function(e) {
    return Um.resolve(null).then(e).catch(Ob);
  } : Pu;
  function Ob(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Hl(e) {
    return e === "head";
  }
  function qm(e, t) {
    var a = t, l = 0;
    do {
      var n = a.nextSibling;
      if (e.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(n), yi(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          rd(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, rd(a);
          for (var r = a.firstChild; r; ) {
            var d = r.nextSibling, h = r.nodeName;
            r[Mi] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && r.rel.toLowerCase() === "stylesheet" || a.removeChild(r), r = d;
          }
        } else
          a === "body" && rd(e.ownerDocument.body);
      a = n;
    } while (a);
    yi(t);
  }
  function Bm(e, t) {
    var a = e;
    e = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = l;
    } while (a);
  }
  function Vm(e, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, a != null && (e.style.viewTransitionClass = a), a = getComputedStyle(e), a.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var n = l = 0; n < t.length; n++) {
          var r = t[n];
          0 < r.width && 0 < r.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + a.paddingTop, e.marginBottom = "-" + a.paddingBottom);
    }
  }
  function Gm(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Rb(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function Wu(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return Rb(t, a, e);
  }
  function Db(e) {
    return e.documentElement.clientHeight;
  }
  function Lb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Ub(e, t, a, l, n, r, d, h, b) {
    var T = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var E = T.startViewTransition({
        update: function() {
          var k = T.defaultView, C = k.navigation && k.navigation.transition, te = T.fonts.status;
          l();
          var oe = [];
          if (te === "loaded" && (Db(T), T.fonts.status === "loading" && oe.push(T.fonts.ready)), te = oe.length, e !== null)
            for (var Se = e.suspenseyImages, _ = 0, w = 0; w < Se.length; w++) {
              var N = Se[w];
              if (!N.complete) {
                var L = N.getBoundingClientRect();
                if (0 < L.bottom && 0 < L.right && L.top < k.innerHeight && L.left < k.innerWidth) {
                  if (_ += o0(N), _ > sc) {
                    oe.length = te;
                    break;
                  }
                  N = new Promise(
                    Lb.bind(N)
                  ), oe.push(N);
                }
              }
            }
          if (0 < oe.length)
            return k = Promise.race([
              Promise.all(oe),
              new Promise(function(ie) {
                return setTimeout(ie, 500);
              })
            ]).then(n, n), (C ? Promise.allSettled([C.finished, k]) : k).then(r, r);
          if (n(), C)
            return C.finished.then(
              r,
              r
            );
          r();
        },
        types: a
      });
      T.__reactViewTransition = E;
      var U = [];
      return E.ready.then(
        function() {
          for (var k = T.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < k.length; C++) {
            var te = k[C], oe = te.effect, Se = oe.pseudoElement;
            if (Se != null && Se.startsWith("::view-transition")) {
              U.push(te), te = oe.getKeyframes();
              for (var _ = Se = void 0, w = !0, N = 0; N < te.length; N++) {
                var L = te[N], ie = L.width;
                if (Se === void 0) Se = ie;
                else if (Se !== ie) {
                  w = !1;
                  break;
                }
                if (ie = L.height, _ === void 0) _ = ie;
                else if (_ !== ie) {
                  w = !1;
                  break;
                }
                delete L.width, delete L.height, L.transform === "none" && delete L.transform;
              }
              w && Se !== void 0 && _ !== void 0 && (oe.setKeyframes(te), w = getComputedStyle(
                oe.target,
                oe.pseudoElement
              ), w.width !== Se || w.height !== _) && (w = te[0], w.width = Se, w.height = _, w = te[te.length - 1], w.width = Se, w.height = _, oe.setKeyframes(te));
            }
          }
          d();
        },
        function(k) {
          T.__reactViewTransition === E && (T.__reactViewTransition = null);
          try {
            if (typeof k == "object" && k !== null)
              switch (k.name) {
                case "InvalidStateError":
                  (k.message === "View transition was skipped because document visibility state is hidden." || k.message === "Skipping view transition because document visibility state has become hidden." || k.message === "Skipping view transition because viewport size changed." || k.message === "Transition was aborted because of invalid state") && (k = null);
              }
            k !== null && b(k);
          } finally {
            l(), n(), d();
          }
        }
      ), E.finished.finally(function() {
        for (var k = 0; k < U.length; k++)
          U[k].cancel();
        T.__reactViewTransition === E && (T.__reactViewTransition = null), h();
      }), E;
    } catch {
      return l(), n(), d(), null;
    }
  }
  function yn(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  yn.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, yn.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), l = [], n = 0; n < a.length; n++) {
      var r = a[n].effect;
      r !== null && r.target === e && r.pseudoElement === t && l.push(a[n]);
    }
    return l;
  }, yn.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function $m(e) {
    return {
      name: e,
      group: new yn("group", e),
      imagePair: new yn("image-pair", e),
      old: new yn("old", e),
      new: new yn("new", e)
    };
  }
  function aa(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  aa.prototype.addEventListener = function(e, t, a) {
    var l = null, n = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var r = this._eventListeners;
      if (Im(r, e, t, a) === -1) {
        var d = this, h = t;
        a != null && typeof a != "boolean" && a.once === !0 && (h = function(b) {
          d.removeEventListener(
            e,
            t,
            a
          ), typeof t == "function" ? t.call(this, b) : t.handleEvent(b);
        }), l !== null && (n = d.removeEventListener.bind(
          d,
          e,
          t,
          a
        ), l.addEventListener("abort", n, { once: !0 }), n = l.removeEventListener.bind(l, "abort", n)), l = pi(a), r.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: h,
          cleanup: n
        }), y(
          this._fragmentFiber.child,
          !1,
          Hb,
          e,
          h,
          l
        );
      }
      this._eventListeners = r;
    }
  };
  function Hb(e, t, a, l) {
    return B(e).addEventListener(
      t,
      a,
      l
    ), !1;
  }
  aa.prototype.removeEventListener = function(e, t, a) {
    var l = this._eventListeners;
    if (l !== null && (t = Im(
      l,
      e,
      t,
      a
    ), t !== -1)) {
      var n = l[t];
      a = n.attachedListener;
      var r = n.cleanup;
      n = pi(n.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        qb,
        e,
        a,
        n
      ), l.splice(t, 1), r !== null && r();
    }
  };
  function qb(e, t, a, l) {
    return B(e).removeEventListener(
      t,
      a,
      l
    ), !1;
  }
  function pi(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Zm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Im(e, t, a, l) {
    if (e.length === 0) return -1;
    l = Zm(l);
    for (var n = 0; n < e.length; n++) {
      var r = e[n];
      if (r.type === t && r.listener === a && Zm(r.optionsOrUseCapture) === l)
        return n;
    }
    return -1;
  }
  aa.prototype.dispatchEvent = function(e) {
    var t = M(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = B(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var n = 0; n < a.length; n++) {
          var r = a[n];
          l.addEventListener(
            r.type,
            r.attachedListener,
            pi(r.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), a)
        for (n = 0; n < a.length; n++)
          r = a[n], l.removeEventListener(
            r.type,
            r.attachedListener,
            pi(r.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, aa.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      Ym,
      e,
      void 0,
      void 0
    );
  };
  function Ym(e, t) {
    return e.tag === 6 ? !1 : (e = B(e), Fb(e, t));
  }
  aa.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      ed,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !Ym(t[a], e); a--) ;
  };
  function ed(e, t) {
    return t.push(e), !1;
  }
  aa.prototype.blur = function() {
    var e = M(
      this._fragmentFiber
    );
    e !== null && (e = B(e), e = hr(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      Bb,
      e,
      void 0,
      void 0
    ));
  };
  function Bb(e, t) {
    return e.tag === 6 ? !1 : (e = B(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  aa.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Vb,
      e,
      void 0,
      void 0
    );
  };
  function Vb(e, t) {
    return e.tag === 6 || (e = B(e), t.observe(e)), !1;
  }
  aa.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Gb,
        e,
        void 0,
        void 0
      );
      for (var a = t = 0; a < Ta.length; a++) {
        var l = Ta[a];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : Ta[t++] = l;
      }
      Ta.length = t;
    }
  };
  function Gb(e, t) {
    return e.tag === 6 || (e = B(e), t.unobserve(e)), !1;
  }
  var Ta = [], td = !1;
  function $b(e, t, a) {
    Ta.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), td || (td = !0, Pb(function() {
      td = !1;
      var l = Ta;
      Ta = [];
      for (var n = 0; n < l.length; n++) {
        var r = l[n];
        r.observer.unobserve(r.instance);
      }
    }));
  }
  aa.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      Zb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Zb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else
      e = B(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  aa.prototype.getRootNode = function(e) {
    var t = M(
      this._fragmentFiber
    );
    return t === null ? this : B(t).getRootNode(e);
  }, aa.prototype.compareDocumentPosition = function(e) {
    var t = M(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    y(
      this._fragmentFiber.child,
      !1,
      ed,
      a,
      void 0,
      void 0
    );
    var l = B(t);
    if (a.length === 0) {
      if (a = l, O(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (a = t);
      }
      t = this._fragmentFiber;
      var n = l = a.compareDocumentPosition(e);
      return a === e ? n = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = F(t)[1], a === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = B(a).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = B(a[0]), n = B(a[a.length - 1]);
    var r = O(this._fragmentFiber) ? t.parentElement : l;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = r.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var d = t.compareDocumentPosition(e), h = n.compareDocumentPosition(e), b = d & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = l && r && d & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || r && n === e || b || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !r && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : d, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ib(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ib(e, t, a, l, n) {
    var r = Fl(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!r)
        e: {
          for (; r !== null; ) {
            if (r.tag === 7 && (r === t || r.alternate === t)) {
              a = !0;
              break e;
            }
            r = r.return;
          }
          a = !1;
        }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (r === null)
        return r = n.ownerDocument, n === r || n === r.documentElement || n === r.body;
      e: {
        for (r = t, t = M(t); r !== null; ) {
          if (!(r.tag !== 5 && r.tag !== 3 && r.tag !== 27 || r !== t && r.alternate !== t)) {
            r = !0;
            break e;
          }
          r = r.return;
        }
        r = !1;
      }
      return r;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!r) && !(t = r === a) && (t = Z(
      a,
      r,
      Q
    ), t === null ? t = !1 : (y(
      t,
      !0,
      $,
      r,
      a
    ), r = j, j = null, t = r !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!r) && !(t = r === l) && (t = Z(
      l,
      r,
      Q
    ), t === null ? t = !1 : (y(
      t,
      !0,
      H,
      r,
      l
    ), r = j, R = j = null, t = r !== null)), t) : !1;
  }
  function Qm(e, t) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  aa.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(o(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      ed,
      t,
      void 0,
      void 0
    );
    var a = e !== !1;
    if (t.length === 0) {
      var l = F(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || M(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = B(l), Qm(e, a);
        return;
      }
      if (l = B(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = a ? t.length - 1 : 0; l !== (a ? -1 : t.length); ) {
      var n = t[l];
      n.tag === 6 ? (n = B(n), Qm(n, a)) : B(n).scrollIntoView(e), l += a ? -1 : 1;
    }
  };
  function Yb(e, t) {
    return e = B(e), Xm(e, t), !1;
  }
  function Xm(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Km(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        e.addEventListener(
          n.type,
          n.attachedListener,
          pi(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(r) {
      for (var d = 0, h = 0; h < Ta.length; h++) {
        var b = Ta[h];
        (b.fragmentInstance !== t || b.observer !== r || b.instance !== e) && (Ta[d++] = b);
      }
      Ta.length = d, r.observe(e);
    }), Xm(e, t));
  }
  function Qb(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          pi(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(r) {
      typeof r.rootMargin == "string" ? $b(
        t,
        r,
        e
      ) : r.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function ad(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ad(a), Kr(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function Xb(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var n = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Mi])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (r = e.getAttribute("rel"), r === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (r !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (r = e.getAttribute("src"), (r !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && r && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var r = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === r)
          return e;
      } else return e;
      if (e = fa(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Kb(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = fa(e.nextSibling), e === null)) return null;
    return e;
  }
  function Jm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = fa(e.nextSibling), e === null)) return null;
    return e;
  }
  function ld(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function nd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Jb(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function fa(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var id = null;
  function Fm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return fa(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Pm(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Fb(e, t) {
    function a() {
      l = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var l = !1;
    try {
      e.ownerDocument.addEventListener("focus", a, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function Pb(e) {
    Hm(function() {
      Hm(function(t) {
        return e(t);
      });
    });
  }
  function Wm(e, t, a) {
    switch (t = hr(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function e0(e, t, a) {
    for (var l in a) {
      var n = a[l];
      a.hasOwnProperty(l) && n != null && Ie(e, t, l, null, Nb, n);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Ra && (e.onclick = null), Kr(e);
  }
  function rd(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Kr(e);
  }
  var pa = /* @__PURE__ */ new Map(), t0 = /* @__PURE__ */ new Set();
  function mr(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var ol = be.d;
  be.d = {
    f: Wb,
    r: ey,
    D: ty,
    C: ay,
    L: ly,
    m: ny,
    X: ry,
    S: iy,
    M: sy
  };
  function Wb() {
    var e = ol.f(), t = Ps();
    return e || t;
  }
  function ey(e) {
    var t = An(e);
    t !== null && t.tag === 5 && t.type === "form" ? lh(t) : ol.r(e);
  }
  var hi = typeof document > "u" ? null : document;
  function a0(e, t, a) {
    var l = hi;
    if (l && typeof t == "string" && t) {
      var n = ia(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), t0.has(n) || (t0.add(n), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(n) === null && (t = l.createElement("link"), St(t, "link", e), ht(t), l.head.appendChild(t)));
    }
  }
  function ty(e) {
    ol.D(e), a0("dns-prefetch", e, null);
  }
  function ay(e, t) {
    ol.C(e, t), a0("preconnect", e, t);
  }
  function ly(e, t, a) {
    ol.L(e, t, a);
    var l = hi;
    if (l && e && t) {
      var n = 'link[rel="preload"][as="' + ia(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + ia(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + ia(
        a.imageSizes
      ) + '"]')) : n += '[href="' + ia(e) + '"]';
      var r = n;
      switch (t) {
        case "style":
          r = mi(e);
          break;
        case "script":
          r = gi(e);
      }
      if (!(pa.has(r) || (e = D(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), pa.set(r, e), l.querySelector(n) !== null || t === "style" && l.querySelector(gr(r)) || t === "script" && l.querySelector(vr(r))))) {
        var d = l.createElement("link");
        St(d, "link", e), t === "style" && (d[Xr] = !0, d.onload = d.onerror = function() {
          mf(d);
        }), ht(d), l.head.appendChild(d);
      }
    }
  }
  function ny(e, t) {
    ol.m(e, t);
    var a = hi;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + ia(l) + '"][href="' + ia(e) + '"]', r = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = gi(e);
      }
      if (!pa.has(r) && (e = D({ rel: "modulepreload", href: e }, t), pa.set(r, e), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(vr(r)))
              return;
        }
        l = a.createElement("link"), St(l, "link", e), ht(l), a.head.appendChild(l);
      }
    }
  }
  function iy(e, t, a) {
    ol.S(e, t, a);
    var l = hi;
    if (l && e) {
      var n = Mn(l).hoistableStyles, r = mi(e);
      t = t || "default";
      var d = n.get(r);
      if (!d) {
        var h = { loading: 0, preload: null };
        if (d = l.querySelector(
          gr(r)
        ))
          h.loading = 5;
        else {
          e = D(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = pa.get(r)) && sd(e, a);
          var b = d = l.createElement("link");
          ht(b), St(b, "link", e), b._p = new Promise(function(T, E) {
            b.onload = T, b.onerror = E;
          }), b.addEventListener("load", function() {
            h.loading |= 1;
          }), b.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, ic(d, t, l);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: h
        }, n.set(r, d);
      }
    }
  }
  function ry(e, t) {
    ol.X(e, t);
    var a = hi;
    if (a && e) {
      var l = Mn(a).hoistableScripts, n = gi(e), r = l.get(n);
      r || (r = a.querySelector(vr(n)), r || (e = D({ src: e, async: !0 }, t), (t = pa.get(n)) && cd(e, t), r = a.createElement("script"), ht(r), St(r, "link", e), a.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, l.set(n, r));
    }
  }
  function sy(e, t) {
    ol.M(e, t);
    var a = hi;
    if (a && e) {
      var l = Mn(a).hoistableScripts, n = gi(e), r = l.get(n);
      r || (r = a.querySelector(vr(n)), r || (e = D({ src: e, async: !0, type: "module" }, t), (t = pa.get(n)) && cd(e, t), r = a.createElement("script"), ht(r), St(r, "link", e), a.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, l.set(n, r));
    }
  }
  function l0(e, t, a, l) {
    var n = (n = Aa.current) ? mr(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = mi(a.href), t = Mn(
          n
        ).hoistableStyles, l = t.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = mi(a.href);
          var r = Mn(
            n
          ).hoistableStyles, d = r.get(e);
          if (d || (n = n.ownerDocument || n, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(e, d), (r = n.querySelector(
            gr(e)
          )) ? r._p || (d.instance = r, d.state.loading = 5) : (r = pa.get(e), r || (r = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, pa.set(e, r)), cy(
            n,
            e,
            r,
            d.state
          ))), t && l === null)
            throw Error(o(528, ""));
          return d;
        }
        if (t && l !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = gi(a), t = Mn(
          n
        ).hoistableScripts, l = t.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function mi(e) {
    return 'href="' + ia(e) + '"';
  }
  function gr(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function n0(e) {
    return D({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function cy(e, t, a, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Xr] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Xr] = !0, t.onload = t.onerror = mf.bind(null, t), St(t, "link", a), ht(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function gi(e) {
    return '[src="' + ia(e) + '"]';
  }
  function vr(e) {
    return "script[async]" + e;
  }
  function i0(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + ia(a.href) + '"]'
          );
          if (l)
            return t.instance = l, ht(l), l;
          var n = D({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), ht(l), St(l, "style", n), ic(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          n = mi(a.href);
          var r = e.querySelector(
            gr(n)
          );
          if (r)
            return t.state.loading |= 4, t.instance = r, ht(r), r;
          l = n0(a), (n = pa.get(n)) && sd(l, n), r = (e.ownerDocument || e).createElement("link"), ht(r);
          var d = r;
          return d._p = new Promise(function(h, b) {
            d.onload = h, d.onerror = b;
          }), St(r, "link", l), t.state.loading |= 4, ic(r, a.precedence, e), t.instance = r;
        case "script":
          return r = gi(a.src), (n = e.querySelector(
            vr(r)
          )) ? (t.instance = n, ht(n), n) : (l = a, (n = pa.get(r)) && (l = D({}, a), cd(l, n)), e = e.ownerDocument || e, n = e.createElement("script"), ht(n), St(n, "link", l), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, ic(l, a.precedence, e));
    return t.instance;
  }
  function ic(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, r = n, d = 0; d < l.length; d++) {
      var h = l[d];
      if (h.dataset.precedence === t) r = h;
      else if (r !== n) break;
    }
    r ? r.parentNode.insertBefore(e, r.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function sd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function cd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var rc = null;
  function r0(e, t, a) {
    if (rc === null) {
      var l = /* @__PURE__ */ new Map(), n = rc = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = rc, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), n = 0; n < a.length; n++) {
      var r = a[n];
      if (!(r[Mi] || r[bt] || e === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = r.getAttribute(t) || "";
        d = e + d;
        var h = l.get(d);
        h ? h.push(r) : l.set(d, [r]);
      }
    }
    return l;
  }
  function od(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function oy(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function s0(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function c0(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function o0(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function u0(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += o0(t), e.suspenseyImages.push(t)), e = fy.bind(e), t.decode().then(e, e));
  }
  function uy(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = mi(l.href), r = t.querySelector(
          gr(n)
        );
        if (r) {
          t = r._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = br.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = r, ht(r);
          return;
        }
        r = t.ownerDocument || t, l = n0(l), (n = pa.get(n)) && sd(l, n), r = r.createElement("link"), ht(r);
        var d = r;
        d._p = new Promise(function(h, b) {
          d.onload = h, d.onerror = b;
        }), St(r, "link", l), a.instance = r;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = br.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var sc = 0;
  function dy(e, t) {
    return e.stylesheets && e.count === 0 && oc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && oc(e, e.stylesheets), e.unsuspend) {
          var r = e.unsuspend;
          e.unsuspend = null, r();
        }
      }, 6e4 + t);
      0 < e.imgBytes && sc === 0 && (sc = 62500 * jb());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && oc(e, e.stylesheets), e.unsuspend)) {
            var r = e.unsuspend;
            e.unsuspend = null, r();
          }
        },
        (e.imgBytes > sc ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function d0(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) oc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function br() {
    this.count--, d0(this);
  }
  function fy() {
    this.imgCount--, d0(this);
  }
  var cc = null;
  function oc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, cc = /* @__PURE__ */ new Map(), t.forEach(py, e), cc = null, br.call(e));
  }
  function py(e, t) {
    if (!(t.state.loading & 4)) {
      var a = cc.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), cc.set(e, a);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < n.length; r++) {
          var d = n[r];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (a.set(d.dataset.precedence, d), l = d);
        }
        l && a.set(null, l);
      }
      n = t.instance, d = n.getAttribute("data-precedence"), r = a.get(d) || l, r === l && a.set(null, n), a.set(d, n), this.count++, l = br.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), r ? r.parentNode.insertBefore(n, r.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var vi = {
    $$typeof: ne,
    Provider: null,
    Consumer: null,
    _currentValue: ya,
    _currentValue2: ya,
    _threadCount: 0
  };
  function hy(e, t, a, l, n, r, d, h, b) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Gc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gc(0), this.hiddenUpdates = Gc(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = r, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function f0(e, t, a, l, n, r, d, h, b, T, E, U) {
    return e = new hy(
      e,
      t,
      a,
      d,
      b,
      T,
      E,
      U,
      h
    ), t = 1, r === !0 && (t |= 24), r = Ht(3, null, null, t), e.current = r, r.stateNode = e, t = ko(), t.refCount++, e.pooledCache = t, t.refCount++, r.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Co(r), e;
  }
  function p0(e) {
    return e ? (e = Gn, e) : Gn;
  }
  function h0(e, t, a, l, n, r) {
    n = p0(n), l.context === null ? l.context = n : l.pendingContext = n, l = Tl(t), l.payload = { element: a }, r = r === void 0 ? null : r, r !== null && (l.callback = r), a = Nl(e, l, t), a !== null && (Gt(a, e, t), Ki(a, e, t));
  }
  function m0(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function ud(e, t) {
    m0(e, t), (e = e.alternate) && m0(e, t);
  }
  function g0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = tn(e, 67108864);
      t !== null && Gt(t, e, 67108864), ud(e, 67108864);
    }
  }
  function v0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ta();
      t = $c(t);
      var a = tn(e, t);
      a !== null && Gt(a, e, t), ud(e, t);
    }
  }
  var bi = !0;
  function my(e, t, a, l) {
    var n = re.T;
    re.T = null;
    var r = be.p;
    try {
      be.p = 2, dd(e, t, a, l);
    } finally {
      be.p = r, re.T = n;
    }
  }
  function gy(e, t, a, l) {
    var n = re.T;
    re.T = null;
    var r = be.p;
    try {
      be.p = 8, dd(e, t, a, l);
    } finally {
      be.p = r, re.T = n;
    }
  }
  function dd(e, t, a, l) {
    if (bi) {
      var n = fd(l);
      if (n === null)
        Yu(
          e,
          t,
          l,
          uc,
          a
        ), y0(e, l);
      else if (by(
        n,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (y0(e, l), t & 4 && -1 < vy.indexOf(e)) {
        for (; n !== null; ) {
          var r = An(n);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var d = Jl(r.pendingLanes);
                  if (d !== 0) {
                    var h = r;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; d; ) {
                      var b = 1 << 31 - Xt(d);
                      h.entanglements[1] |= b, d &= ~b;
                    }
                    Za(r), (Be & 6) === 0 && (Ks = Yt() + 500, dr(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = tn(r, 2), h !== null && Gt(h, r, 2), Ps(), ud(r, 2);
            }
          if (r = fd(l), r === null && Yu(
            e,
            t,
            l,
            uc,
            a
          ), r === n) break;
          n = r;
        }
        n !== null && l.stopPropagation();
      } else
        Yu(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function fd(e) {
    return e = Jc(e), pd(e);
  }
  var uc = null;
  function pd(e) {
    if (uc = null, e = Fl(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return uc = e, null;
  }
  function b0(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (jg()) {
          case af:
            return 2;
          case lf:
            return 8;
          case $r:
          case Eg:
            return 32;
          case nf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var hd = !1, ql = null, Bl = null, Vl = null, yr = /* @__PURE__ */ new Map(), xr = /* @__PURE__ */ new Map(), Gl = [], vy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function y0(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ql = null;
        break;
      case "dragenter":
      case "dragleave":
        Bl = null;
        break;
      case "mouseover":
      case "mouseout":
        Vl = null;
        break;
      case "pointerover":
      case "pointerout":
        yr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xr.delete(t.pointerId);
    }
  }
  function zr(e, t, a, l, n, r) {
    return e === null || e.nativeEvent !== r ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: r,
      targetContainers: [n]
    }, t !== null && (t = An(t), t !== null && g0(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function by(e, t, a, l, n) {
    switch (t) {
      case "focusin":
        return ql = zr(
          ql,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return Bl = zr(
          Bl,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return Vl = zr(
          Vl,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "pointerover":
        var r = n.pointerId;
        return yr.set(
          r,
          zr(
            yr.get(r) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return r = n.pointerId, xr.set(
          r,
          zr(
            xr.get(r) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
    }
    return !1;
  }
  function x0(e) {
    var t = Fl(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, ff(e.priority, function() {
              v0(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = g(a), t !== null) {
            e.blockedOn = t, ff(e.priority, function() {
              v0(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function dc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = fd(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        Kc = l, a.target.dispatchEvent(l), Kc = null;
      } else
        return t = An(a), t !== null && g0(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function z0(e, t, a) {
    dc(e) && a.delete(t);
  }
  function yy() {
    hd = !1, ql !== null && dc(ql) && (ql = null), Bl !== null && dc(Bl) && (Bl = null), Vl !== null && dc(Vl) && (Vl = null), yr.forEach(z0), xr.forEach(z0);
  }
  function fc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, hd || (hd = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      yy
    )));
  }
  var pc = null;
  function w0(e) {
    pc !== e && (pc = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        pc === e && (pc = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], n = e[t + 2];
          if (typeof l != "function") {
            if (pd(l || a) === null)
              continue;
            break;
          }
          var r = An(a);
          r !== null && (e.splice(t, 3), t -= 3, Ko(
            r,
            {
              pending: !0,
              data: n,
              method: a.method,
              action: l
            },
            l,
            n
          ));
        }
      }
    ));
  }
  function yi(e) {
    function t(b) {
      return fc(b, e);
    }
    ql !== null && fc(ql, e), Bl !== null && fc(Bl, e), Vl !== null && fc(Vl, e), yr.forEach(t), xr.forEach(t);
    for (var a = 0; a < Gl.length; a++) {
      var l = Gl[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Gl.length && (a = Gl[0], a.blockedOn === null); )
      x0(a), a.blockedOn === null && Gl.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], r = a[l + 1], d = n[Ut] || null;
        if (typeof r == "function")
          d || w0(a);
        else if (d) {
          var h = null;
          if (r && r.hasAttribute("formAction")) {
            if (n = r, d = r[Ut] || null)
              h = d.formAction;
            else if (pd(n) !== null) continue;
          } else h = d.action;
          typeof h == "function" ? a[l + 1] = h : (a.splice(l, 3), l -= 3), w0(a);
        }
      }
  }
  function S0() {
    function e(r) {
      r.canIntercept && r.info === "react-transition" && r.intercept({
        handler: function() {
          return new Promise(function(d) {
            return n = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var r = navigation.currentEntry;
        r && r.url != null && navigation.navigate(r.url, {
          state: r.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function md(e) {
    this._internalRoot = e;
  }
  hc.prototype.render = md.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var a = t.current, l = ta();
    h0(a, l, e, t, null, null);
  }, hc.prototype.unmount = md.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      h0(e.current, 2, null, e, null, null), Ps(), t[En] = null;
    }
  };
  function hc(e) {
    this._internalRoot = e;
  }
  hc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = df();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Gl.length && t !== 0 && t < Gl[a].priority; a++) ;
      Gl.splice(a, 0, e), a === 0 && x0(e);
    }
  };
  var k0 = i.version;
  if (k0 !== "19.3.1")
    throw Error(
      o(
        527,
        k0,
        "19.3.1"
      )
    );
  be.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = z(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var xy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: re,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var mc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!mc.isDisabled && mc.supportsFiber)
      try {
        ji = mc.inject(
          xy
        ), Qt = mc;
      } catch {
      }
  }
  return Nr.createRoot = function(e, t) {
    if (!u(e)) throw Error(o(299));
    var a = !1, l = "", n = ph, r = hh, d = mh;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (r = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = f0(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      n,
      r,
      d,
      S0
    ), e[En] = t.current, Iu(e), new md(t);
  }, Nr.hydrateRoot = function(e, t, a) {
    if (!u(e)) throw Error(o(299));
    var l = !1, n = "", r = ph, d = hh, h = mh, b = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (r = a.onUncaughtError), a.onCaughtError !== void 0 && (d = a.onCaughtError), a.onRecoverableError !== void 0 && (h = a.onRecoverableError), a.formState !== void 0 && (b = a.formState)), t = f0(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      n,
      b,
      r,
      d,
      h,
      S0
    ), t.context = p0(null), a = t.current, l = ta(), l = $c(l), n = Tl(l), n.callback = null, Nl(a, n, l), a = l, t.current.lanes = a, Ai(t, a), Za(t), e[En] = t.current, Iu(e), new hc(t);
  }, Nr.version = "19.3.1", Nr;
}
var K0;
function vx() {
  if (K0) return yd.exports;
  K0 = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), yd.exports = gx(), yd.exports;
}
var bx = vx();
const yx = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-red-200:oklch(88.5% .062 18.334);--color-red-300:oklch(80.8% .114 19.571);--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-red-800:oklch(44.4% .177 26.899);--color-red-950:oklch(25.8% .092 26.042);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-600:oklch(66.6% .179 58.318);--color-emerald-300:oklch(84.5% .143 164.978);--color-emerald-400:oklch(76.5% .177 163.223);--color-emerald-500:oklch(69.6% .17 162.48);--color-emerald-600:oklch(59.6% .145 163.225);--color-zinc-100:oklch(96.7% .001 286.375);--color-zinc-200:oklch(92% .004 286.32);--color-zinc-300:oklch(87.1% .006 286.286);--color-zinc-400:oklch(70.5% .015 286.067);--color-zinc-500:oklch(55.2% .016 285.938);--color-zinc-600:oklch(44.2% .017 285.786);--color-zinc-700:oklch(37% .013 285.805);--color-zinc-800:oklch(27.4% .006 286.033);--color-zinc-900:oklch(21% .006 285.885);--color-zinc-950:oklch(14.1% .005 285.823);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-md:28rem;--container-2xl:42rem;--container-3xl:48rem;--container-6xl:72rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-wider:.05em;--leading-relaxed:1.625;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-0{top:0;right:0;bottom:0;left:0}.-top-1\\.5{top:calc(var(--spacing) * -1.5)}.top-0\\.5{top:calc(var(--spacing) * .5)}.-right-1\\.5{right:calc(var(--spacing) * -1.5)}.right-0\\.5{right:calc(var(--spacing) * .5)}.-bottom-1\\.5{bottom:calc(var(--spacing) * -1.5)}.-left-1\\.5{left:calc(var(--spacing) * -1.5)}.z-40{z-index:40}.z-50{z-index:50}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.mx-auto{margin-inline:auto}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mr-1{margin-right:var(--spacing)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.inline-grid{display:inline-grid}.h-2\\.5{height:calc(var(--spacing) * 2.5)}.h-3{height:calc(var(--spacing) * 3)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-10{height:calc(var(--spacing) * 10)}.h-11{height:calc(var(--spacing) * 11)}.h-12{height:calc(var(--spacing) * 12)}.h-20{height:calc(var(--spacing) * 20)}.h-full{height:100%}.max-h-\\[85vh\\]{max-height:85vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-0{min-height:0}.min-h-12{min-height:calc(var(--spacing) * 12)}.w-2\\.5{width:calc(var(--spacing) * 2.5)}.w-3{width:calc(var(--spacing) * 3)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-4{width:calc(var(--spacing) * 4)}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-8{width:calc(var(--spacing) * 8)}.w-9{width:calc(var(--spacing) * 9)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-12{width:calc(var(--spacing) * 12)}.w-20{width:calc(var(--spacing) * 20)}.w-36{width:calc(var(--spacing) * 36)}.w-full{width:100%}.max-w-2xl{max-width:var(--container-2xl)}.max-w-3xl{max-width:var(--container-3xl)}.max-w-6xl{max-width:var(--container-6xl)}.max-w-\\[200px\\]{max-width:200px}.max-w-md{max-width:var(--container-md)}.min-w-0{min-width:0}.flex-1{flex:1}.shrink-0{flex-shrink:0}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-pointer{cursor:pointer}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-6>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 6) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 6) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-8>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 8) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 8) * calc(1 - var(--tw-space-y-reverse)))}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-lg{border-top-left-radius:var(--radius-lg);border-top-right-radius:var(--radius-lg)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-amber-400{border-color:var(--color-amber-400)}.border-amber-500{border-color:var(--color-amber-500)}.border-amber-500\\/40{border-color:#f99c0066}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/40{border-color:color-mix(in oklab,var(--color-amber-500) 40%,transparent)}}.border-amber-500\\/50{border-color:#f99c0080}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/50{border-color:color-mix(in oklab,var(--color-amber-500) 50%,transparent)}}.border-amber-600\\/40{border-color:#dd740066}@supports (color:color-mix(in lab,red,red)){.border-amber-600\\/40{border-color:color-mix(in oklab,var(--color-amber-600) 40%,transparent)}}.border-emerald-400{border-color:var(--color-emerald-400)}.border-emerald-500\\/40{border-color:#00bb7f66}@supports (color:color-mix(in lab,red,red)){.border-emerald-500\\/40{border-color:color-mix(in oklab,var(--color-emerald-500) 40%,transparent)}}.border-emerald-600\\/50{border-color:#00976780}@supports (color:color-mix(in lab,red,red)){.border-emerald-600\\/50{border-color:color-mix(in oklab,var(--color-emerald-600) 50%,transparent)}}.border-red-600\\/60{border-color:#e4001499}@supports (color:color-mix(in lab,red,red)){.border-red-600\\/60{border-color:color-mix(in oklab,var(--color-red-600) 60%,transparent)}}.border-red-700{border-color:var(--color-red-700)}.border-red-800{border-color:var(--color-red-800)}.border-transparent{border-color:#0000}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.border-white\\/20{border-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.border-zinc-600{border-color:var(--color-zinc-600)}.border-zinc-700{border-color:var(--color-zinc-700)}.border-zinc-800{border-color:var(--color-zinc-800)}.border-zinc-800\\/80{border-color:#27272acc}@supports (color:color-mix(in lab,red,red)){.border-zinc-800\\/80{border-color:color-mix(in oklab,var(--color-zinc-800) 80%,transparent)}}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-500\\/10{background-color:#f99c001a}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/10{background-color:color-mix(in oklab,var(--color-amber-500) 10%,transparent)}}.bg-amber-500\\/15{background-color:#f99c0026}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/15{background-color:color-mix(in oklab,var(--color-amber-500) 15%,transparent)}}.bg-amber-500\\/20{background-color:#f99c0033}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/20{background-color:color-mix(in oklab,var(--color-amber-500) 20%,transparent)}}.bg-amber-500\\/25{background-color:#f99c0040}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/25{background-color:color-mix(in oklab,var(--color-amber-500) 25%,transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab,red,red)){.bg-black\\/60{background-color:color-mix(in oklab,var(--color-black) 60%,transparent)}}.bg-black\\/75{background-color:#000000bf}@supports (color:color-mix(in lab,red,red)){.bg-black\\/75{background-color:color-mix(in oklab,var(--color-black) 75%,transparent)}}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-emerald-500\\/10{background-color:#00bb7f1a}@supports (color:color-mix(in lab,red,red)){.bg-emerald-500\\/10{background-color:color-mix(in oklab,var(--color-emerald-500) 10%,transparent)}}.bg-emerald-500\\/15{background-color:#00bb7f26}@supports (color:color-mix(in lab,red,red)){.bg-emerald-500\\/15{background-color:color-mix(in oklab,var(--color-emerald-500) 15%,transparent)}}.bg-red-500\\/15{background-color:#fb2c3626}@supports (color:color-mix(in lab,red,red)){.bg-red-500\\/15{background-color:color-mix(in oklab,var(--color-red-500) 15%,transparent)}}.bg-red-950\\/50{background-color:#46080980}@supports (color:color-mix(in lab,red,red)){.bg-red-950\\/50{background-color:color-mix(in oklab,var(--color-red-950) 50%,transparent)}}.bg-red-950\\/60{background-color:#46080999}@supports (color:color-mix(in lab,red,red)){.bg-red-950\\/60{background-color:color-mix(in oklab,var(--color-red-950) 60%,transparent)}}.bg-zinc-800\\/80{background-color:#27272acc}@supports (color:color-mix(in lab,red,red)){.bg-zinc-800\\/80{background-color:color-mix(in oklab,var(--color-zinc-800) 80%,transparent)}}.bg-zinc-900{background-color:var(--color-zinc-900)}.bg-zinc-900\\/50{background-color:#18181b80}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/50{background-color:color-mix(in oklab,var(--color-zinc-900) 50%,transparent)}}.bg-zinc-900\\/70{background-color:#18181bb3}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/70{background-color:color-mix(in oklab,var(--color-zinc-900) 70%,transparent)}}.bg-zinc-900\\/80{background-color:#18181bcc}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/80{background-color:color-mix(in oklab,var(--color-zinc-900) 80%,transparent)}}.bg-zinc-900\\/95{background-color:#18181bf2}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/95{background-color:color-mix(in oklab,var(--color-zinc-900) 95%,transparent)}}.bg-zinc-950{background-color:var(--color-zinc-950)}.bg-zinc-950\\/40{background-color:#09090b66}@supports (color:color-mix(in lab,red,red)){.bg-zinc-950\\/40{background-color:color-mix(in oklab,var(--color-zinc-950) 40%,transparent)}}.bg-zinc-950\\/60{background-color:#09090b99}@supports (color:color-mix(in lab,red,red)){.bg-zinc-950\\/60{background-color:color-mix(in oklab,var(--color-zinc-950) 60%,transparent)}}.bg-zinc-950\\/70{background-color:#09090bb3}@supports (color:color-mix(in lab,red,red)){.bg-zinc-950\\/70{background-color:color-mix(in oklab,var(--color-zinc-950) 70%,transparent)}}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-3\\.5{padding:calc(var(--spacing) * 3.5)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-3\\.5{padding-block:calc(var(--spacing) * 3.5)}.py-8{padding-block:calc(var(--spacing) * 8)}.pt-1{padding-top:var(--spacing)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-2\\.5{padding-top:calc(var(--spacing) * 2.5)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.text-amber-200{color:var(--color-amber-200)}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-emerald-300{color:var(--color-emerald-300)}.text-emerald-400{color:var(--color-emerald-400)}.text-red-200{color:var(--color-red-200)}.text-red-300{color:var(--color-red-300)}.text-zinc-100{color:var(--color-zinc-100)}.text-zinc-200{color:var(--color-zinc-200)}.text-zinc-300{color:var(--color-zinc-300)}.text-zinc-400{color:var(--color-zinc-400)}.text-zinc-500{color:var(--color-zinc-500)}.text-zinc-950{color:var(--color-zinc-950)}.capitalize{text-transform:capitalize}.uppercase{text-transform:uppercase}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_10px_rgba\\(245\\,158\\,11\\,0\\.35\\)\\]{--tw-shadow:0 0 10px var(--tw-shadow-color,#f59e0b59);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media(hover:hover){:is(:where(.group):hover .group-hover\\:flex){display:flex}.hover\\:border-amber-400:hover{border-color:var(--color-amber-400)}.hover\\:border-amber-500\\/50:hover{border-color:#f99c0080}@supports (color:color-mix(in lab,red,red)){.hover\\:border-amber-500\\/50:hover{border-color:color-mix(in oklab,var(--color-amber-500) 50%,transparent)}}.hover\\:border-amber-500\\/60:hover{border-color:#f99c0099}@supports (color:color-mix(in lab,red,red)){.hover\\:border-amber-500\\/60:hover{border-color:color-mix(in oklab,var(--color-amber-500) 60%,transparent)}}.hover\\:border-zinc-500:hover{border-color:var(--color-zinc-500)}.hover\\:border-zinc-600:hover{border-color:var(--color-zinc-600)}.hover\\:border-zinc-700:hover{border-color:var(--color-zinc-700)}.hover\\:bg-amber-400:hover{background-color:var(--color-amber-400)}.hover\\:bg-amber-500\\/20:hover{background-color:#f99c0033}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-amber-500\\/20:hover{background-color:color-mix(in oklab,var(--color-amber-500) 20%,transparent)}}.hover\\:bg-amber-500\\/30:hover{background-color:#f99c004d}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-amber-500\\/30:hover{background-color:color-mix(in oklab,var(--color-amber-500) 30%,transparent)}}.hover\\:bg-emerald-400:hover{background-color:var(--color-emerald-400)}.hover\\:bg-emerald-500\\/25:hover{background-color:#00bb7f40}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-emerald-500\\/25:hover{background-color:color-mix(in oklab,var(--color-emerald-500) 25%,transparent)}}.hover\\:bg-zinc-800:hover{background-color:var(--color-zinc-800)}.hover\\:bg-zinc-800\\/70:hover{background-color:#27272ab3}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-zinc-800\\/70:hover{background-color:color-mix(in oklab,var(--color-zinc-800) 70%,transparent)}}.hover\\:text-amber-200:hover{color:var(--color-amber-200)}.hover\\:text-amber-300:hover{color:var(--color-amber-300)}.hover\\:text-red-400:hover{color:var(--color-red-400)}.hover\\:text-zinc-100:hover{color:var(--color-zinc-100)}.hover\\:text-zinc-200:hover{color:var(--color-zinc-200)}.hover\\:underline:hover{text-decoration-line:underline}}.focus\\:border-amber-500:focus{border-color:var(--color-amber-500)}.focus\\:border-emerald-500:focus{border-color:var(--color-emerald-500)}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.disabled\\:opacity-35:disabled{opacity:.35}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}@media(hover:hover){.disabled\\:hover\\:bg-transparent:disabled:hover{background-color:#0000}}@media(min-width:40rem){.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:border-t-0{border-top-style:var(--tw-border-style);border-top-width:0}.sm\\:border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.sm\\:pt-0{padding-top:0}.sm\\:pl-3{padding-left:calc(var(--spacing) * 3)}}@media(min-width:64rem){.lg\\:col-span-5{grid-column:span 5/span 5}.lg\\:col-span-7{grid-column:span 7/span 7}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}}}.pf-root{--pf-primary:#d4a24c;--pf-accent:#f59e0b;--pf-surface:#1c1712;--pf-text:#f5ead6;--pf-border:#7c5a2b;--pf-surface-elevated:var(--pf-surface)}@supports (color:color-mix(in lab,red,red)){.pf-root{--pf-surface-elevated:color-mix(in srgb, var(--pf-surface) 82%, var(--pf-text) 18%)}}.pf-root{--pf-surface-recessed:var(--pf-surface)}@supports (color:color-mix(in lab,red,red)){.pf-root{--pf-surface-recessed:color-mix(in srgb, var(--pf-surface) 88%, #000 12%)}}.pf-root{--pf-muted:var(--pf-text)}@supports (color:color-mix(in lab,red,red)){.pf-root{--pf-muted:color-mix(in srgb, var(--pf-text) 65%, transparent)}}.pf-root{--pf-success:#22c55e;--pf-danger:#ef4444;--pf-warn:#f59e0b;--pf-font-display:Georgia, "Times New Roman", serif;--pf-font-body:system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--pf-font-mono:ui-monospace, "Cascadia Code", Consolas, monospace;--pf-radius:10px;box-sizing:border-box;color:var(--pf-text);background-color:var(--pf-surface);border:2px solid var(--pf-border);border-radius:var(--pf-radius);font-family:var(--pf-font-body);box-shadow:0 12px 32px #00000073,inset 0 0 0 1px var(--pf-primary);flex-direction:column;gap:14px;padding:20px;display:flex;position:relative;overflow:hidden}@supports (color:color-mix(in lab,red,red)){.pf-root{box-shadow:0 12px 32px #00000073,inset 0 0 0 1px color-mix(in srgb,var(--pf-primary) 25%,transparent)}}.pf-root{isolation:isolate}.pf-root *,.pf-root :before,.pf-root :after{box-sizing:border-box}.pf-bg-layer{opacity:.24;pointer-events:none;z-index:-2;background-position:50%;background-size:cover;position:absolute;top:0;right:0;bottom:0;left:0}.pf-pattern-layer{pointer-events:none;z-index:-1;position:absolute;top:0;right:0;bottom:0;left:0}.pf-root[data-theme=brass-alchemy]{--pf-primary:#d4a24c;--pf-accent:#f59e0b;--pf-surface:#1c1712;--pf-text:#f5ead6;--pf-border:#7c5a2b;--pf-font-display:Georgia, "Palatino Linotype", serif;background-image:radial-gradient(circle at 15% 15%,#d4a24c24,#0000 45%),radial-gradient(circle at 85% 85%,#f59e0b1a,#0000 45%)}.pf-root[data-theme=arcane-stone]{--pf-primary:#8b5cf6;--pf-accent:#38bdf8;--pf-surface:#141521;--pf-text:#e8e7f7;--pf-border:#46436b;--pf-font-display:"Palatino Linotype", Georgia, serif;background-image:radial-gradient(circle at 50% 0,#8b5cf633,#0000 55%),linear-gradient(#38bdf80f,#0000)}.pf-root[data-theme=rusted-boiler]{--pf-primary:#c25934;--pf-accent:#fb923c;--pf-surface:#1a1413;--pf-text:#efe2dc;--pf-border:#6b3b2c;--pf-radius:6px;background-image:repeating-linear-gradient(45deg,#c259340a 0,#c259340a 10px,#0000 10px,#0000 20px)}.pf-root[data-theme=cyber-crt]{--pf-primary:#22c55e;--pf-accent:#06b6d4;--pf-surface:#09110d;--pf-text:#d1fae5;--pf-border:#1f6f46;--pf-font-display:var(--pf-font-mono);--pf-font-body:var(--pf-font-mono);--pf-radius:4px}.pf-root[data-theme=cyber-crt] .pf-pattern-layer{background-image:repeating-linear-gradient(0deg,#22c55e0f 0,#22c55e0f 1px,#0000 1px,#0000 3px)}.pf-root[data-theme=parchment],.pf-root[data-theme=parchment-cipher]{--pf-primary:#8c2f39;--pf-accent:#b45309;--pf-surface:#f4ead5;--pf-text:#2c2015;--pf-border:#a68b67;--pf-surface-elevated:#fbf5e6;--pf-surface-recessed:#e6d6b5;--pf-font-display:Georgia, "Times New Roman", serif;background-image:radial-gradient(circle at 20% 20%,#a68b672e,#0000 55%),radial-gradient(circle at 80% 80%,#8c2f3914,#0000 55%)}.pf-root[data-theme=obsidian-vault]{--pf-primary:#e11d48;--pf-accent:#fbbf24;--pf-surface:#0d0c12;--pf-text:#f3f1f5;--pf-border:#4b2334;--pf-font-display:Georgia, serif;background-image:radial-gradient(circle at 50% 100%,#e11d4829,#0000 60%)}.pf-root[data-theme=tavern-wood]{--pf-primary:#b45309;--pf-accent:#d97706;--pf-surface:#2b1b12;--pf-surface-elevated:#3a2619;--pf-surface-recessed:#1f130c;--pf-text:#f5e7d0;--pf-border:#6b4423;--pf-radius:6px}.pf-root[data-theme=specimen]{--pf-primary:#d97706;--pf-accent:#f59e0b;--pf-surface:#1f1912;--pf-surface-elevated:#2a2219;--pf-surface-recessed:#16110c;--pf-text:#efe2c6;--pf-border:#6b4f2b;--pf-radius:6px}.pf-root[data-theme=wanted]{--pf-primary:#92400e;--pf-accent:#b91c1c;--pf-surface:#efe0be;--pf-surface-elevated:#f6ebd2;--pf-surface-recessed:#dec89b;--pf-text:#291a0d;--pf-border:#78552b;--pf-radius:4px}.pf-root[data-theme=blueprint]{--pf-primary:#38bdf8;--pf-accent:#0284c7;--pf-surface:#0f2942;--pf-surface-elevated:#163859;--pf-surface-recessed:#0a1e33;--pf-text:#e0f2fe;--pf-border:#3b82b6;--pf-font-display:var(--pf-font-mono);--pf-font-body:var(--pf-font-mono);--pf-radius:4px}.pf-root[data-theme=bestiary]{--pf-primary:#991b1b;--pf-accent:#4d7c0f;--pf-surface:#ece4cc;--pf-surface-elevated:#f5efe0;--pf-surface-recessed:#dcd1b2;--pf-text:#262118;--pf-border:#8c7d5c;--pf-radius:6px}.pf-root[data-theme=tablet]{--pf-primary:#a8a29e;--pf-accent:#d97706;--pf-surface:#292524;--pf-surface-elevated:#36312f;--pf-surface-recessed:#1c1917;--pf-text:#e7e5e4;--pf-border:#57534e;--pf-radius:6px}.pf-root[data-theme=pamphlet]{--pf-primary:#b91c1c;--pf-accent:#a16207;--pf-surface:#f2ead7;--pf-surface-elevated:#faf4e6;--pf-surface-recessed:#e2d6bc;--pf-text:#1f1b16;--pf-border:#78716c;--pf-radius:2px}.pf-root[data-theme=ledger]{--pf-primary:#047857;--pf-accent:#b91c1c;--pf-surface:#f3efe2;--pf-surface-elevated:#faf7ee;--pf-surface-recessed:#e4decb;--pf-text:#1f2924;--pf-border:#8b9b8e;--pf-radius:4px}.pf-root[data-theme=phone]{--pf-primary:#3b82f6;--pf-accent:#60a5fa;--pf-surface:#0f172a;--pf-surface-elevated:#1e293b;--pf-surface-recessed:#090f1d;--pf-text:#f1f5f9;--pf-border:#334155;--pf-font-display:var(--pf-font-body);--pf-radius:14px}.pf-root[data-theme=netlog]{--pf-primary:#f43f5e;--pf-accent:#fb7185;--pf-surface:#12090d;--pf-surface-elevated:#1e0f16;--pf-surface-recessed:#0a0507;--pf-text:#ffe4e6;--pf-border:#881337;--pf-font-display:var(--pf-font-mono);--pf-font-body:var(--pf-font-mono);--pf-radius:4px}.pf-root[data-theme=holoboard]{--pf-primary:#06b6d4;--pf-accent:#a855f7;--pf-surface:#071521;--pf-surface-elevated:#0c2235;--pf-surface-recessed:#040d15;--pf-text:#e0f2fe;--pf-border:#0e7490;--pf-font-display:var(--pf-font-mono);--pf-radius:8px}.pf-root[data-theme=memo]{--pf-primary:#2563eb;--pf-accent:#475569;--pf-surface:#f8fafc;--pf-surface-elevated:#fff;--pf-surface-recessed:#e2e8f0;--pf-text:#0f172a;--pf-border:#cbd5e1;--pf-font-display:var(--pf-font-body);--pf-radius:4px}.pf-root[data-theme=laptop]{--pf-primary:#6366f1;--pf-accent:#818cf8;--pf-surface:#11131a;--pf-surface-elevated:#1b1f2b;--pf-surface-recessed:#0a0c11;--pf-text:#e2e8f0;--pf-border:#31374a;--pf-font-display:var(--pf-font-body);--pf-radius:8px}.pf-root[data-theme=cctv]{--pf-primary:#ef4444;--pf-accent:#a3e635;--pf-surface:#0b0e0c;--pf-surface-elevated:#151a17;--pf-surface-recessed:#050706;--pf-text:#d4d4d8;--pf-border:#3f3f46;--pf-font-display:var(--pf-font-mono);--pf-font-body:var(--pf-font-mono);--pf-radius:2px}.pf-root[data-theme=datashard]{--pf-primary:#eab308;--pf-accent:#06b6d4;--pf-surface:#121210;--pf-surface-elevated:#1d1d19;--pf-surface-recessed:#090908;--pf-text:#fef9c3;--pf-border:#713f12;--pf-font-display:var(--pf-font-mono);--pf-font-body:var(--pf-font-mono);--pf-radius:4px}.pf-root[data-theme=contract]{--pf-primary:#ec4899;--pf-accent:#f59e0b;--pf-surface:#141118;--pf-surface-elevated:#201b27;--pf-surface-recessed:#0b090e;--pf-text:#f5f3ff;--pf-border:#6b21a8;--pf-font-display:var(--pf-font-mono);--pf-radius:4px}.pf-root[data-theme=pass]{--pf-primary:#0d9488;--pf-accent:#f59e0b;--pf-surface:#f0fdfa;--pf-surface-elevated:#fff;--pf-surface-recessed:#ccfbf1;--pf-text:#134e4a;--pf-border:#5eead4;--pf-font-display:var(--pf-font-body);--pf-radius:8px}.pf-root[data-theme=medical]{--pf-primary:#0284c7;--pf-accent:#10b981;--pf-surface:#f0f9ff;--pf-surface-elevated:#fff;--pf-surface-recessed:#e0f2fe;--pf-text:#0c4a6e;--pf-border:#7dd3fc;--pf-font-display:var(--pf-font-body);--pf-radius:6px}.pf-root[data-theme=evidence]{--pf-primary:#991b1b;--pf-accent:#b45309;--pf-surface:#f1e5cb;--pf-surface-elevated:#f8efe0;--pf-surface-recessed:#e2d1ae;--pf-text:#231b12;--pf-border:#9c835e;--pf-font-body:var(--pf-font-mono);--pf-radius:4px}.pf-root[data-theme=espionage-microfiche]{--pf-primary:#cbd5e1;--pf-accent:#94a3b8;--pf-surface:#161b22;--pf-surface-elevated:#1e2530;--pf-surface-recessed:#0f1318;--pf-text:#e2e8f0;--pf-border:#475569;--pf-font-display:var(--pf-font-mono);--pf-font-body:var(--pf-font-mono);--pf-radius:3px}.pf-root[data-theme=receipt]{--pf-primary:#374151;--pf-accent:#6b7280;--pf-surface:#f9fafb;--pf-surface-elevated:#fff;--pf-surface-recessed:#f3f4f6;--pf-text:#111827;--pf-border:#d1d5db;--pf-font-display:var(--pf-font-mono);--pf-font-body:var(--pf-font-mono);--pf-radius:2px}.pf-root[data-theme=newspaper]{--pf-primary:#18181b;--pf-accent:#71717a;--pf-surface:#eae6dc;--pf-surface-elevated:#f4f1ea;--pf-surface-recessed:#dcd6c8;--pf-text:#18181b;--pf-border:#a19b8e;--pf-font-body:Georgia, "Times New Roman", serif;--pf-radius:2px}.pf-root[data-theme=polaroid]{--pf-primary:#27272a;--pf-accent:#d97706;--pf-surface:#fafaf9;--pf-surface-elevated:#fff;--pf-surface-recessed:#e7e5e4;--pf-text:#1c1917;--pf-border:#d6d3d1;--pf-font-display:var(--pf-font-body);--pf-radius:4px}.pf-root[data-theme=postcard]{--pf-primary:#be123c;--pf-accent:#1d4ed8;--pf-surface:#fdf6e7;--pf-surface-elevated:#fffdf7;--pf-surface-recessed:#f1e4c9;--pf-text:#292524;--pf-border:#c7b299;--pf-radius:4px}.pf-root[data-theme=telegram]{--pf-primary:#92400e;--pf-accent:#b45309;--pf-surface:#f5e6c4;--pf-surface-elevated:#fcf2d9;--pf-surface-recessed:#e7d2a4;--pf-text:#291f14;--pf-border:#a18150;--pf-font-display:var(--pf-font-mono);--pf-font-body:var(--pf-font-mono);--pf-radius:3px}.pf-header{border-bottom:1px solid var(--pf-border);justify-content:space-between;align-items:flex-start;gap:12px;display:flex}@supports (color:color-mix(in lab,red,red)){.pf-header{border-bottom:1px solid color-mix(in srgb,var(--pf-border) 70%,transparent)}}.pf-header{padding-bottom:10px}.pf-title{font-family:var(--pf-font-display);letter-spacing:.02em;color:var(--pf-primary);margin:0;font-size:1.35rem}.pf-badges{flex-wrap:wrap;align-items:center;gap:6px;display:flex}.pf-badge{text-transform:uppercase;letter-spacing:.06em;border:1px solid var(--pf-border);background:var(--pf-surface-recessed);color:var(--pf-text);border-radius:999px;padding:3px 8px;font-size:.72rem;font-weight:600}.pf-badge--solved{border-color:var(--pf-success);color:var(--pf-success)}.pf-badge--failed{border-color:var(--pf-danger);color:var(--pf-danger)}.pf-badge--locked{border-color:var(--pf-warn);color:var(--pf-warn)}.pf-sfx-btn{-webkit-appearance:none;-moz-appearance:none;appearance:none;cursor:pointer;background:var(--pf-surface-recessed);border:1px solid var(--pf-border);color:var(--pf-text);border-radius:999px;padding:2px 8px;font-size:.78rem;line-height:1.3}.pf-sfx-btn:hover{border-color:var(--pf-primary)}.pf-flavor{color:var(--pf-muted);border-left:3px solid var(--pf-primary);background:var(--pf-surface-recessed);margin:0;padding:10px 12px;font-size:.94rem;font-style:italic;line-height:1.5}@supports (color:color-mix(in lab,red,red)){.pf-flavor{background:color-mix(in srgb,var(--pf-surface-recessed) 75%,transparent)}}.pf-flavor{border-radius:0 6px 6px 0}.pf-stage{flex-direction:column;align-items:center;gap:14px;padding:8px 0;display:flex}.pf-feedback{border:1px solid var(--pf-border);background:var(--pf-surface-recessed);border-radius:8px;width:100%;padding:10px 14px;font-size:.9rem;font-weight:500}.pf-feedback--solved{border-color:var(--pf-success);background:var(--pf-success)}@supports (color:color-mix(in lab,red,red)){.pf-feedback--solved{background:color-mix(in srgb,var(--pf-success) 14%,var(--pf-surface))}}.pf-feedback--solved{color:var(--pf-text)}.pf-feedback--failed{border-color:var(--pf-danger);background:var(--pf-danger)}@supports (color:color-mix(in lab,red,red)){.pf-feedback--failed{background:color-mix(in srgb,var(--pf-danger) 14%,var(--pf-surface))}}.pf-feedback--failed{color:var(--pf-text)}.pf-actions{flex-wrap:wrap;justify-content:center;gap:10px;display:flex}.pf-btn{-webkit-appearance:none;-moz-appearance:none;appearance:none;cursor:pointer;border:1px solid var(--pf-border);background:var(--pf-surface-elevated);color:var(--pf-text);border-radius:7px;padding:8px 16px;font-family:inherit;font-size:.88rem;font-weight:600;transition:transform .12s,border-color .12s,box-shadow .12s}.pf-btn:hover:not(:disabled){border-color:var(--pf-primary);box-shadow:0 0 12px var(--pf-primary)}@supports (color:color-mix(in lab,red,red)){.pf-btn:hover:not(:disabled){box-shadow:0 0 12px color-mix(in srgb,var(--pf-primary) 35%,transparent)}}.pf-btn:active:not(:disabled){transform:translateY(1px)}.pf-btn:disabled{opacity:.45;cursor:not-allowed}.pf-btn--primary{background:var(--pf-primary);border-color:var(--pf-primary);color:#111}.pf-glyph-svg{width:28px;height:28px;display:block}.pf-glyph-svg--lg{width:40px;height:40px}.pf-glyph-mini{vertical-align:middle;width:18px;height:18px;color:var(--pf-primary);display:inline-block}.pf-hints{border-top:1px solid var(--pf-border);flex-direction:column;gap:6px;display:flex}@supports (color:color-mix(in lab,red,red)){.pf-hints{border-top:1px solid color-mix(in srgb,var(--pf-border) 50%,transparent)}}.pf-hints{padding-top:10px}.pf-hint-item{background:var(--pf-accent);border-radius:6px;padding:7px 10px;font-size:.86rem}@supports (color:color-mix(in lab,red,red)){.pf-hint-item{background:color-mix(in srgb,var(--pf-accent) 12%,var(--pf-surface-recessed))}}.pf-hint-item{border:1px solid var(--pf-accent)}@supports (color:color-mix(in lab,red,red)){.pf-hint-item{border:1px solid color-mix(in srgb,var(--pf-accent) 40%,transparent)}}.pf-gm-panel{border:1px dashed var(--pf-accent);background:var(--pf-accent);border-radius:8px;padding:10px 12px}@supports (color:color-mix(in lab,red,red)){.pf-gm-panel{background:color-mix(in srgb,var(--pf-accent) 8%,var(--pf-surface-recessed))}}.pf-gm-panel{flex-direction:column;gap:6px;font-size:.84rem;display:flex}.pf-gm-label{text-transform:uppercase;letter-spacing:.06em;color:var(--pf-accent);font-size:.74rem;font-weight:700}.pf-dials-row{flex-wrap:wrap;justify-content:center;gap:14px;display:flex}.pf-dial{background:var(--pf-surface-recessed);border:1.5px solid var(--pf-border);border-radius:var(--pf-radius);flex-direction:column;align-items:center;gap:8px;min-width:92px;padding:12px 10px;display:flex}.pf-dial-label{text-transform:uppercase;letter-spacing:.06em;color:var(--pf-muted);font-size:.72rem}.pf-dial-step{border:1px solid var(--pf-border);background:var(--pf-surface-elevated);width:34px;height:26px;color:var(--pf-text);cursor:pointer;border-radius:6px;font-weight:700}.pf-dial-step:hover:not(:disabled){border-color:var(--pf-primary);color:var(--pf-primary)}.pf-dial-window{border:2px solid var(--pf-primary);background:var(--pf-surface);width:72px;height:76px;color:var(--pf-primary);border-radius:8px;flex-direction:column;justify-content:center;align-items:center;gap:4px;display:flex;box-shadow:inset 0 0 12px #00000073}.pf-dial-face-text{color:var(--pf-text);text-align:center;text-overflow:ellipsis;white-space:nowrap;max-width:66px;font-size:.72rem;overflow:hidden}.pf-dial-gm-target{color:var(--pf-accent);align-items:center;gap:4px;font-size:.7rem;font-weight:600;display:inline-flex}.pf-lights-grid{background:var(--pf-surface-recessed);border:1.5px solid var(--pf-border);border-radius:var(--pf-radius);gap:8px;padding:12px;display:grid}.pf-light-cell{border:2px solid var(--pf-border);background:var(--pf-surface);border-radius:8px;width:60px;height:60px}@supports (color:color-mix(in lab,red,red)){.pf-light-cell{background:color-mix(in srgb,var(--pf-surface) 90%,#000 10%)}}.pf-light-cell{cursor:pointer;color:var(--pf-muted);font-size:.72rem;font-weight:700;transition:background-color .14s,box-shadow .14s,transform .1s;position:relative}.pf-light-cell:hover:not(:disabled){border-color:var(--pf-primary)}.pf-light-cell--lit{background:radial-gradient(circle at 50% 45%,var(--pf-accent),var(--pf-primary));border-color:var(--pf-accent);color:#111;box-shadow:0 0 16px var(--pf-accent)}@supports (color:color-mix(in lab,red,red)){.pf-light-cell--lit{box-shadow:0 0 16px color-mix(in srgb,var(--pf-accent) 65%,transparent)}}.pf-light-cell--flash{background:var(--pf-accent);box-shadow:0 0 22px var(--pf-accent);border-color:#fff;transform:scale(1.06)}.pf-conduit-grid{background:var(--pf-surface-recessed);border:1.5px solid var(--pf-border);border-radius:var(--pf-radius);gap:3px;padding:10px;display:grid}.pf-conduit-tile{border:1px solid var(--pf-border);width:64px;height:64px;padding:0}@supports (color:color-mix(in lab,red,red)){.pf-conduit-tile{border:1px solid color-mix(in srgb,var(--pf-border) 55%,transparent)}}.pf-conduit-tile{background:var(--pf-surface);cursor:pointer;border-radius:6px;justify-content:center;align-items:center;transition:border-color .12s;display:flex;position:relative}.pf-conduit-tile:hover:not(:disabled){border-color:var(--pf-primary)}.pf-conduit-tile--locked{cursor:default;background:var(--pf-surface)}@supports (color:color-mix(in lab,red,red)){.pf-conduit-tile--locked{background:color-mix(in srgb,var(--pf-surface) 80%,var(--pf-border) 20%)}}.pf-conduit-svg{width:100%;height:100%;transition:transform .18s cubic-bezier(.22,1,.36,1)}.pf-conduit-pipe{stroke:var(--pf-text)}@supports (color:color-mix(in lab,red,red)){.pf-conduit-pipe{stroke:color-mix(in srgb,var(--pf-text) 35%,var(--pf-border))}}.pf-conduit-pipe{stroke-width:12px;stroke-linecap:round;fill:none}.pf-conduit-pipe--powered{stroke:var(--pf-accent);filter:drop-shadow(0 0 4px var(--pf-accent))}.pf-conduit-gm-hint{color:var(--pf-accent);pointer-events:none;font-size:.65rem;font-weight:700;position:absolute;top:2px;right:4px}.pf-slots-board{flex-direction:column;gap:14px;width:100%;display:flex}.pf-slots-row{grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;display:grid}.pf-slot-card{border-radius:var(--pf-radius);border:2px dashed var(--pf-border);background:var(--pf-surface-recessed);cursor:pointer;text-align:center;flex-direction:column;align-items:center;gap:6px;padding:10px;transition:border-color .14s,background-color .14s;display:flex}.pf-slot-card--filled{border-style:solid;border-color:var(--pf-primary)}.pf-slot-card--target{border-color:var(--pf-accent);background:var(--pf-accent)}@supports (color:color-mix(in lab,red,red)){.pf-slot-card--target{background:color-mix(in srgb,var(--pf-accent) 14%,var(--pf-surface-recessed))}}.pf-slot-title{color:var(--pf-primary);font-size:.78rem;font-weight:700}.pf-slot-clue{color:var(--pf-muted);font-size:.78rem;line-height:1.35}.pf-relic-tray{border-radius:var(--pf-radius);border:1px solid var(--pf-border);background:var(--pf-surface-elevated);flex-wrap:wrap;justify-content:center;gap:8px;padding:10px;display:flex}@supports (color:color-mix(in lab,red,red)){.pf-relic-tray{background:color-mix(in srgb,var(--pf-surface-elevated) 60%,transparent)}}.pf-relic-chip{border:1.5px solid var(--pf-border);background:var(--pf-surface);color:var(--pf-text);cursor:grab;border-radius:8px;align-items:center;gap:6px;padding:7px 11px;font-size:.84rem;font-weight:600;display:inline-flex}.pf-relic-chip--icon-only{color:var(--pf-primary);justify-content:center;padding:10px 12px}.pf-relic-chip--selected{border-color:var(--pf-accent);box-shadow:0 0 12px var(--pf-accent)}@supports (color:color-mix(in lab,red,red)){.pf-relic-chip--selected{box-shadow:0 0 12px color-mix(in srgb,var(--pf-accent) 55%,transparent)}}.pf-relic-chip--used{opacity:.5}.pf-levers-row{flex-wrap:wrap;justify-content:center;gap:12px;display:flex}.pf-lever-btn{border-radius:var(--pf-radius);border:2px solid var(--pf-border);background:var(--pf-surface-recessed);width:96px;color:var(--pf-text);cursor:pointer;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;transition:transform .14s,border-color .14s,background-color .14s;display:flex}.pf-lever-btn:hover:not(:disabled){border-color:var(--pf-primary)}.pf-lever-btn--pulled{border-color:var(--pf-accent);background:var(--pf-primary)}@supports (color:color-mix(in lab,red,red)){.pf-lever-btn--pulled{background:color-mix(in srgb,var(--pf-primary) 22%,var(--pf-surface))}}.pf-lever-btn--pulled{transform:translateY(3px)}.pf-lever-track{background:var(--pf-surface);border-radius:999px;width:14px;height:36px}@supports (color:color-mix(in lab,red,red)){.pf-lever-track{background:color-mix(in srgb,var(--pf-surface) 60%,#000)}}.pf-lever-track{border:1px solid var(--pf-border);position:relative}.pf-lever-knob{background:var(--pf-primary);border-radius:4px;width:20px;height:14px;transition:top .14s;position:absolute;top:2px;left:-4px}.pf-lever-btn--pulled .pf-lever-knob{background:var(--pf-accent);top:18px}.pf-lever-history{flex-direction:column;gap:6px;width:100%;display:flex}.pf-lever-history-row{background:var(--pf-surface-recessed);border:1px solid var(--pf-border);border-radius:6px;justify-content:space-between;align-items:center;gap:10px;padding:6px 10px;display:flex}@supports (color:color-mix(in lab,red,red)){.pf-lever-history-row{border:1px solid color-mix(in srgb,var(--pf-border) 50%,transparent)}}.pf-lever-history-row{font-size:.8rem}.pf-history-seq{flex-wrap:wrap;align-items:center;gap:6px;display:inline-flex}.pf-history-token{align-items:center;gap:4px;display:inline-flex}.pf-history-sep{opacity:.5;font-size:.75rem}.pf-led-group{gap:5px;display:inline-flex}.pf-led{border:1px solid #ffffff40;border-radius:50%;width:11px;height:11px}.pf-led--exact{background:var(--pf-success);box-shadow:0 0 6px var(--pf-success)}.pf-led--misplaced{background:var(--pf-warn);box-shadow:0 0 6px var(--pf-warn)}.pf-led--miss{background:#ffffff1f}.pf-root[data-artifact-theme]{--pf-primary:var(--artifact-primary);--pf-accent:var(--artifact-accent);--pf-surface:var(--artifact-surface);--pf-text:var(--artifact-text);--pf-border:var(--artifact-border);--pf-surface-elevated:var(--artifact-surface-elevated);--pf-surface-recessed:var(--artifact-surface-recessed);--pf-muted:var(--artifact-muted);--pf-font-display:var(--artifact-font-display);--pf-font-body:var(--artifact-font-body);--pf-radius:var(--artifact-radius)}:host{width:100%;height:100%;font-family:var(--ta-font-sans,"Inter", "Noto Sans Thai", system-ui, -apple-system, sans-serif);color-scheme:dark;background-color:var(--ta-bg,#09090b);color:var(--ta-text,#f4f4f5);font-size:16px;line-height:1.5;display:block}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}';
var Sd = { exports: {} }, Cr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var J0;
function xx() {
  if (J0) return Cr;
  J0 = 1;
  var s = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function c(o, u, f) {
    var m = null;
    if (f !== void 0 && (m = "" + f), u.key !== void 0 && (m = "" + u.key), "key" in u) {
      f = {};
      for (var g in u)
        g !== "key" && (f[g] = u[g]);
    } else f = u;
    return u = f.ref, {
      $$typeof: s,
      type: o,
      key: m,
      ref: u !== void 0 ? u : null,
      props: f
    };
  }
  return Cr.Fragment = i, Cr.jsx = c, Cr.jsxs = c, Cr;
}
var F0;
function zx() {
  return F0 || (F0 = 1, Sd.exports = xx()), Sd.exports;
}
var p = zx();
function xn({ glyphId: s, className: i = "w-6 h-6" }) {
  if (!s)
    return null;
  const c = ut(s);
  return c ? p.jsx("svg", { viewBox: "0 0 24 24", className: i, "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: c.svgBody } }) : null;
}
const wx = {
  fork: { label: "Fork", sample: "fork-a" },
  crescent: { label: "Arc", sample: "crescent-a" },
  spire: { label: "Spire", sample: "spire-a" },
  gate: { label: "Gate", sample: "gate-a" },
  labyrinth: { label: "Maze", sample: "labyrinth-a" },
  lozenge: { label: "Lozenge", sample: "lozenge-a" }
};
function kd({ activeFamily: s, onSelect: i }) {
  return p.jsx("div", { className: "grid grid-cols-2 gap-1 w-36 shrink-0", role: "group", "aria-label": "Sigil Family", children: ha.map((c) => {
    const o = wx[c], u = c === s;
    return p.jsxs("button", { type: "button", title: `Switch to ${o.label} family`, onClick: () => i(c), className: `flex items-center gap-1 rounded border px-1.5 py-1 text-[10px] font-medium transition ${u ? "border-amber-400 bg-amber-500/20 text-amber-200" : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"}`, children: [p.jsx(xn, { glyphId: o.sample, className: "w-3.5 h-3.5 shrink-0" }), p.jsx("span", { className: "truncate", children: o.label })] }, c);
  }) });
}
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sx = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), kx = (s) => s.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (i, c, o) => o ? o.toUpperCase() : c.toLowerCase()
), P0 = (s) => {
  const i = kx(s);
  return i.charAt(0).toUpperCase() + i.slice(1);
}, Tg = (...s) => s.filter((i, c, o) => !!i && i.trim() !== "" && o.indexOf(i) === c).join(" ").trim();
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var _x = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tx = I.forwardRef(
  ({
    color: s = "currentColor",
    size: i = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: o,
    className: u = "",
    children: f,
    iconNode: m,
    ...g
  }, v) => I.createElement(
    "svg",
    {
      ref: v,
      ..._x,
      width: i,
      height: i,
      stroke: s,
      strokeWidth: o ? Number(c) * 24 / Number(i) : c,
      className: Tg("lucide", u),
      ...g
    },
    [
      ...m.map(([z, x]) => I.createElement(z, x)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ge = (s, i) => {
  const c = I.forwardRef(
    ({ className: o, ...u }, f) => I.createElement(Tx, {
      ref: f,
      iconNode: i,
      className: Tg(
        `lucide-${Sx(P0(s))}`,
        `lucide-${s}`,
        o
      ),
      ...u
    })
  );
  return c.displayName = P0(s), c;
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nx = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
], Cx = Ge("arrow-left", Nx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jx = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
], Ex = Ge("book-open", jx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ax = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Dc = Ge("check", Ax);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mx = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ox = Ge("circle-check", Mx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rx = [
  [
    "path",
    { d: "M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z", key: "1pp7kr" }
  ],
  [
    "path",
    {
      d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10",
      key: "2ik1ml"
    }
  ],
  ["path", { d: "m17 10 4 4-4 4", key: "vp2hj1" }]
], Dx = Ge("clipboard-paste", Rx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lx = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Lc = Ge("copy", Lx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ux = [
  ["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2", key: "6agr2n" }],
  [
    "path",
    { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6", key: "1o487t" }
  ],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "M10 14h.01", key: "ssrbsk" }],
  ["path", { d: "M15 6h.01", key: "cblpky" }],
  ["path", { d: "M18 9h.01", key: "2061c0" }]
], Hx = Ge("dices", Ux);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qx = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
], Hd = Ge("download", qx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bx = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], Vx = Ge("eye", Bx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gx = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], $x = Ge("file-text", Gx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zx = [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
], Uc = Ge("folder-open", Zx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ix = [
  ["path", { d: "m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9", key: "eefl8a" }],
  ["path", { d: "m18 15 4-4", key: "16gjal" }],
  [
    "path",
    {
      d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",
      key: "b7pghm"
    }
  ]
], Yx = Ge("hammer", Ix);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qx = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], Xx = Ge("lock", Qx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kx = [
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  [
    "path",
    {
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
      key: "12rzf8"
    }
  ]
], Jx = Ge("palette", Kx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fx = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], W0 = Ge("pencil", Fx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Px = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], Wx = Ge("plus", Px);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const e2 = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], eg = Ge("radio", e2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t2 = [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
], a2 = Ge("redo-2", t2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], qd = Ge("rotate-ccw", l2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const n2 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], i2 = Ge("save", n2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const r2 = [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
], s2 = Ge("settings-2", r2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
], o2 = Ge("shield", c2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u2 = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
], d2 = Ge("sliders-horizontal", u2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f2 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], Ng = Ge("sparkles", f2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p2 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Wd = Ge("trash-2", p2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h2 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], m2 = Ge("triangle-alert", h2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g2 = [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
], v2 = Ge("undo-2", g2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b2 = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
], y2 = Ge("upload", b2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x2 = [
  [
    "path",
    {
      d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
      key: "ul74o6"
    }
  ],
  ["path", { d: "m14 7 3 3", key: "1r5n42" }],
  ["path", { d: "M5 6v4", key: "ilb8ba" }],
  ["path", { d: "M19 14v4", key: "blhpug" }],
  ["path", { d: "M10 2v2", key: "7u0qdc" }],
  ["path", { d: "M7 8H3", key: "zfb6yr" }],
  ["path", { d: "M21 16h-4", key: "1cnmox" }],
  ["path", { d: "M11 3H9", key: "1obp7u" }]
], tg = Ge("wand-sparkles", x2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z2 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], ef = Ge("x", z2);
function w2({ currentGlyphId: s, title: i = "Choose Confusable Sigil", onSelect: c, onClose: o }) {
  return I.useEffect(() => {
    const u = (f) => {
      f.key === "Escape" && (f.preventDefault(), f.stopPropagation(), o());
    };
    return window.addEventListener("keydown", u, !0), () => window.removeEventListener("keydown", u, !0);
  }, [o]), p.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4", role: "dialog", "aria-modal": "true", "aria-label": i, "data-ta-esc-trap": "true", children: p.jsxs("div", { className: "flex max-h-[85vh] w-full max-w-2xl flex-col rounded-xl border border-zinc-700 bg-zinc-900 shadow-2xl", children: [p.jsxs("div", { className: "flex items-center justify-between border-b border-zinc-800 px-4 py-3", children: [p.jsx("h3", { className: "text-sm font-semibold text-zinc-100", children: i }), p.jsx("button", { type: "button", onClick: o, className: "rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100", children: p.jsx(ef, { className: "w-4 h-4" }) })] }), p.jsx("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: ha.map((u) => {
    const f = fl(u);
    return p.jsxs("div", { className: "space-y-2", children: [p.jsxs("div", { className: "text-[11px] font-semibold uppercase tracking-wider text-amber-400", children: [u, " family"] }), p.jsx("div", { className: "grid grid-cols-6 gap-2", children: f.map((m) => {
      const g = m.id === s;
      return p.jsxs("button", { type: "button", title: `${m.id}: ${m.visualClue}`, onClick: () => {
        c(m.id), o();
      }, className: `flex flex-col items-center justify-center gap-1 rounded-lg border p-2.5 transition ${g ? "border-amber-400 bg-amber-500/20 text-amber-200" : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-amber-500/60"}`, children: [p.jsx(xn, { glyphId: m.id, className: "w-8 h-8" }), p.jsx("span", { className: "text-[10px] text-zinc-400", children: m.id })] }, m.id);
    }) })] }, u);
  }) })] }) });
}
function ag(s, i) {
  const c = new Blob([i], { type: "application/json" }), o = URL.createObjectURL(c), u = document.createElement("a");
  u.href = o, u.download = s, u.click(), URL.revokeObjectURL(o);
}
function S2({ records: s, activeId: i, title: c = "Local Preset Library", emptyMessage: o = 'No saved presets yet. Click "Save" in the top bar.', onSelect: u, onDuplicate: f, onDelete: m, onImportPresets: g, onClose: v }) {
  const [z, x] = I.useState(""), [y, M] = I.useState(null);
  I.useEffect(() => {
    const q = (B) => {
      B.key === "Escape" && (B.preventDefault(), B.stopPropagation(), v());
    };
    return window.addEventListener("keydown", q, !0), () => window.removeEventListener("keydown", q, !0);
  }, [v]);
  const O = s.filter(({ preset: q }) => {
    if (!z.trim())
      return !0;
    const B = z.toLowerCase();
    return q.title.toLowerCase().includes(B) || q.archetype.toLowerCase().includes(B) || q.tags.some((j) => j.toLowerCase().includes(B));
  }), F = async (q) => {
    if (!q)
      return;
    M(null);
    const B = await q.text(), j = qc(B);
    if (!j.ok) {
      M(j.errors.join(" | "));
      return;
    }
    g(j.presets);
  };
  return p.jsx("div", { className: "fixed inset-0 z-40 flex justify-end bg-black/60", role: "dialog", "aria-modal": "true", "aria-label": c, "data-ta-esc-trap": "true", children: p.jsxs("div", { className: "flex h-full w-full max-w-md flex-col border-l border-zinc-800 bg-zinc-900 shadow-2xl", children: [p.jsxs("div", { className: "flex items-center justify-between border-b border-zinc-800 px-4 py-3", children: [p.jsxs("div", { className: "flex items-center gap-2 font-semibold text-zinc-100", children: [p.jsx(Uc, { className: "w-4 h-4 text-amber-400" }), c, " (", s.length, ")"] }), p.jsx("button", { type: "button", onClick: v, className: "rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100", children: p.jsx(ef, { className: "w-4 h-4" }) })] }), p.jsxs("div", { className: "border-b border-zinc-800 p-3 space-y-2", children: [p.jsx("input", { type: "search", placeholder: "Filter by title, archetype, or tag...", value: z, onChange: (q) => x(q.target.value), className: "w-full rounded border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-amber-500 focus:outline-none" }), p.jsxs("div", { className: "flex gap-2", children: [p.jsxs("label", { className: "flex-1 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-400", children: [p.jsx(y2, { className: "w-3.5 h-3.5" }), " Import JSON", p.jsx("input", { type: "file", accept: ".json,application/json", className: "hidden", onChange: (q) => {
    var B;
    return F(((B = q.target.files) == null ? void 0 : B[0]) ?? null);
  } })] }), p.jsxs("button", { type: "button", disabled: s.length === 0, onClick: () => ag("puzzle-forge-pack.json", T1(s.map((q) => q.preset))), className: "flex-1 inline-flex items-center justify-center gap-1.5 rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-400 disabled:opacity-40", children: [p.jsx(Hd, { className: "w-3.5 h-3.5" }), " Export Pack"] })] }), y && p.jsx("div", { className: "rounded border border-red-700 bg-red-950/60 p-2 text-xs text-red-200", children: y })] }), p.jsxs("div", { className: "flex-1 overflow-y-auto p-3 space-y-2", children: [O.length === 0 && p.jsx("p", { className: "text-center text-xs text-zinc-500 py-8", children: o }), O.map((q) => {
    const { id: B, preset: j } = q, R = B === i || j.id === i;
    return p.jsx("div", { className: `rounded-lg border p-3 transition ${R ? "border-amber-500 bg-amber-500/10" : "border-zinc-800 bg-zinc-950/70 hover:border-zinc-700"}`, children: p.jsxs("div", { className: "flex items-start justify-between gap-2", children: [p.jsxs("button", { type: "button", onClick: () => {
      u(j, B), v();
    }, className: "text-left flex-1", children: [p.jsx("div", { className: "font-semibold text-sm text-zinc-100", children: j.title }), p.jsxs("div", { className: "text-[11px] text-zinc-400 mt-0.5", children: [j.archetype, " · ", j.difficulty, " · ", j.themeId] })] }), p.jsxs("div", { className: "flex items-center gap-1", children: [p.jsx("button", { type: "button", title: "Export JSON", onClick: () => ag(`${j.id}.json`, gg(j)), className: "p-1 text-zinc-400 hover:text-amber-300", children: p.jsx(Hd, { className: "w-3.5 h-3.5" }) }), p.jsx("button", { type: "button", title: "Duplicate", onClick: () => f(j), className: "p-1 text-zinc-400 hover:text-zinc-100", children: p.jsx(Lc, { className: "w-3.5 h-3.5" }) }), p.jsx("button", { type: "button", title: "Delete", onClick: () => m(B), className: "p-1 text-zinc-400 hover:text-red-400", children: p.jsx(Wd, { className: "w-3.5 h-3.5" }) })] })] }) }, B);
  })] })] }) });
}
const tf = "puzzle-forge:llm-settings", wc = {
  provider: "openai-compatible",
  baseUrl: "https://api.openai.com/v1",
  model: "gpt-4o-mini",
  apiKey: ""
};
function lg() {
  try {
    const s = localStorage.getItem(tf);
    return s ? { ...wc, ...JSON.parse(s) } : wc;
  } catch {
    return wc;
  }
}
function k2(s) {
  localStorage.setItem(tf, JSON.stringify(s));
}
function _2() {
  localStorage.removeItem(tf);
}
async function ng(s, i, c) {
  var v, z, x, y, M, O, F, q;
  if (c.provider === "gemini") {
    if (!c.apiKey.trim())
      throw new Error("Gemini API key is required.");
    const B = c.model.trim() || "gemini-2.5-flash", j = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(B)}:generateContent?key=${encodeURIComponent(c.apiKey.trim())}`, R = await fetch(j, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: s }] },
        contents: [{ role: "user", parts: [{ text: i }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });
    if (!R.ok) {
      const Q = await R.text();
      throw new Error(`Gemini API error (${R.status}): ${Q.slice(0, 300)}`);
    }
    const H = (M = (y = (x = (z = (v = (await R.json()).candidates) == null ? void 0 : v[0]) == null ? void 0 : z.content) == null ? void 0 : x.parts) == null ? void 0 : y[0]) == null ? void 0 : M.text;
    if (!H)
      throw new Error("Gemini returned an empty response.");
    return H;
  }
  const o = c.baseUrl.replace(/\/+$/, "") || "https://api.openai.com/v1", u = { "Content-Type": "application/json" };
  c.apiKey.trim() && (u.Authorization = `Bearer ${c.apiKey.trim()}`);
  const f = await fetch(`${o}/chat/completions`, {
    method: "POST",
    headers: u,
    body: JSON.stringify({
      model: c.model.trim() || "gpt-4o-mini",
      temperature: 0.7,
      messages: [
        { role: "system", content: s },
        { role: "user", content: i }
      ]
    })
  });
  if (!f.ok) {
    const B = await f.text();
    throw new Error(`API error (${f.status}): ${B.slice(0, 300)}`);
  }
  const g = (q = (F = (O = (await f.json()).choices) == null ? void 0 : O[0]) == null ? void 0 : F.message) == null ? void 0 : q.content;
  if (!g)
    throw new Error("Provider returned an empty response.");
  return g;
}
function ig(s, i, c) {
  if (s === "flavor-wrap")
    return vg(c, i);
  const o = qc(i);
  if (!o.ok || !o.presets[0])
    return { ok: !1, errors: o.errors };
  const u = o.presets[0], f = Zd(u);
  return f.solvable ? { ok: !0, preset: u, errors: [] } : { ok: !1, errors: f.errors };
}
async function T2(s) {
  const { mode: i, systemPrompt: c, gmOrder: o, currentPreset: u, settings: f, onStatus: m } = s;
  m == null || m("Sending short order to LLM...");
  const g = await ng(c, o, f), v = ig(i, g, u);
  if (v.ok && v.preset)
    return { ok: !0, preset: v.preset, rawOutput: g, retried: !1, errors: [] };
  m == null || m("Validation failed — auto-repairing JSON with LLM (1/1)...");
  const z = H1(v.errors, g), x = await ng(c, z, f), y = ig(i, x, u);
  return y.ok && y.preset ? { ok: !0, preset: y.preset, rawOutput: x, retried: !0, errors: [] } : {
    ok: !1,
    rawOutput: x,
    retried: !0,
    errors: y.errors
  };
}
const N2 = [
  "Flooded dwarven vault with 4 confusable sigil dials and eerie hints",
  "Vampire crypt altar where players match 4 blood-carved pedestals",
  "Rusted airship boiler circuit with 2 pressure outputs",
  "Re-theme this puzzle as a sunken eldritch observatory"
];
function C2({ currentPreset: s, onApplyPreset: i, onClose: c }) {
  const [o, u] = I.useState("quick-order"), [f, m] = I.useState("create"), [g, v] = I.useState("auto"), [z, x] = I.useState(s.difficulty), [y, M] = I.useState(""), [O, F] = I.useState(() => lg()), [q, B] = I.useState(() => !lg().apiKey), [j, R] = I.useState(!1), [$, H] = I.useState(!1), [Q, Z] = I.useState(null), [D, G] = I.useState(""), [K, V] = I.useState(!1), [P, J] = I.useState([]), ue = I.useRef(null);
  I.useEffect(() => {
    const ee = (Pe) => {
      Pe.key === "Escape" && (Pe.preventDefault(), Pe.stopPropagation(), c());
    };
    return window.addEventListener("keydown", ee, !0), () => {
      window.removeEventListener("keydown", ee, !0), ue.current && clearTimeout(ue.current);
    };
  }, [c]);
  const de = I.useMemo(() => Id({
    mode: f,
    archetype: g,
    difficulty: z,
    currentPreset: s
  }), [f, g, z, s]), ne = I.useMemo(() => {
    if (f === "flavor-wrap")
      return B1(s, y);
    const ee = g === "auto" ? s.archetype : g;
    return q1(ee, z, y);
  }, [f, s, g, z, y]), X = async () => {
    await navigator.clipboard.writeText(ne), V(!0), ue.current && clearTimeout(ue.current), ue.current = setTimeout(() => V(!1), 1800);
  }, ce = async () => {
    if (!y.trim()) {
      J(['Enter a short order describing what you want (e.g. "cursed crypt lock").']);
      return;
    }
    H(!0), J([]), Z(null);
    try {
      k2(O);
      const ee = await T2({
        mode: f,
        systemPrompt: de,
        gmOrder: y.trim(),
        currentPreset: s,
        settings: O,
        onStatus: Z
      });
      if (!ee.ok || !ee.preset) {
        G(ee.rawOutput), J(ee.errors);
        return;
      }
      i(ee.preset), c();
    } catch (ee) {
      J([ee instanceof Error ? ee.message : String(ee)]);
    } finally {
      H(!1), Z(null);
    }
  }, fe = () => {
    if (J([]), f === "flavor-wrap") {
      const jt = vg(s, D);
      if (!jt.ok || !jt.preset) {
        J(jt.errors);
        return;
      }
      i(jt.preset), c();
      return;
    }
    const ee = qc(D);
    if (!ee.ok || !ee.presets[0]) {
      J(ee.errors);
      return;
    }
    const Pe = ee.presets[0], Dt = Zd(Pe);
    if (!Dt.solvable) {
      J(Dt.errors);
      return;
    }
    i(Pe), c();
  }, Ee = () => {
    _2(), F(wc);
  };
  return p.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4", role: "dialog", "aria-modal": "true", "aria-label": "LLM Puzzle Studio", "data-ta-esc-trap": "true", children: p.jsxs("div", { className: "flex max-h-[92vh] w-full max-w-3xl flex-col rounded-xl border border-zinc-700 bg-zinc-900 shadow-2xl", children: [p.jsxs("div", { className: "flex items-center justify-between border-b border-zinc-800 px-5 py-3.5", children: [p.jsxs("div", { className: "flex items-center gap-2", children: [p.jsx(Ng, { className: "w-5 h-5 text-amber-400" }), p.jsx("h2", { className: "font-semibold text-zinc-100", children: "LLM Puzzle Studio" })] }), p.jsx("button", { type: "button", onClick: c, className: "rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100", children: p.jsx(ef, { className: "w-5 h-5" }) })] }), p.jsxs("div", { className: "flex border-b border-zinc-800 bg-zinc-950/60 px-5 pt-2.5 gap-2", children: [p.jsxs("button", { type: "button", onClick: () => u("quick-order"), className: `inline-flex items-center gap-1.5 rounded-t-lg px-4 py-2 text-xs font-semibold border-b-2 transition ${o === "quick-order" ? "border-amber-400 text-amber-300 bg-zinc-900" : "border-transparent text-zinc-400 hover:text-zinc-200"}`, children: [p.jsx(tg, { className: "w-3.5 h-3.5" }), " Quick Order (Direct API)"] }), p.jsxs("button", { type: "button", onClick: () => u("copy-paste"), className: `inline-flex items-center gap-1.5 rounded-t-lg px-4 py-2 text-xs font-semibold border-b-2 transition ${o === "copy-paste" ? "border-amber-400 text-amber-300 bg-zinc-900" : "border-transparent text-zinc-400 hover:text-zinc-200"}`, children: [p.jsx(Dx, { className: "w-3.5 h-3.5" }), " Copy / Paste (Zero-Cost)"] })] }), p.jsxs("div", { className: "flex-1 overflow-y-auto p-5 space-y-4 text-sm", children: [p.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5", children: [p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Action" }), p.jsxs("select", { value: f, onChange: (ee) => m(ee.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100", children: [p.jsx("option", { value: "create", children: "Create New Puzzle" }), p.jsx("option", { value: "flavor-wrap", children: "Flavor-Wrap / Re-theme Current" })] })] }), f === "create" && p.jsxs(p.Fragment, { children: [p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Archetype" }), p.jsxs("select", { value: g, onChange: (ee) => v(ee.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100", children: [o === "quick-order" && p.jsx("option", { value: "auto", children: "Auto (LLM chooses best)" }), Dr.map((ee) => p.jsx("option", { value: ee, children: ee }, ee))] })] }), p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Difficulty" }), p.jsx("select", { value: z, onChange: (ee) => x(ee.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100", children: Hc.map((ee) => p.jsx("option", { value: ee, children: ee }, ee)) })] })] })] }), p.jsxs("div", { className: "space-y-1.5", children: [p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs font-semibold text-amber-400", children: o === "quick-order" ? "Your Short Order (System Prompt, Schema & Confusable Sigils Already Loaded)" : "Theme / Story Concept (optional)" }), p.jsx("textarea", { rows: 3, placeholder: f === "flavor-wrap" ? "e.g. Re-theme as a frost giant glacier tomb with cryptic visual riddles..." : "e.g. Sunken dwarven vault lock with 4 eerie dials and hard cryptic hints...", value: y, onChange: (ee) => M(ee.target.value), className: "mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-sm text-zinc-100 focus:border-amber-500 focus:outline-none" })] }), p.jsx("div", { className: "flex flex-wrap gap-1.5", children: N2.map((ee) => p.jsx("button", { type: "button", onClick: () => M(ee), className: "rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-[11px] text-zinc-400 hover:border-amber-500/50 hover:text-zinc-200", children: ee }, ee)) })] }), o === "quick-order" && p.jsxs("div", { className: "space-y-3", children: [p.jsxs("div", { className: "rounded-lg border border-zinc-800 bg-zinc-950/70 p-3 space-y-2.5", children: [p.jsxs("div", { className: "flex items-center justify-between", children: [p.jsxs("button", { type: "button", onClick: () => B((ee) => !ee), className: "inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-amber-300", children: [p.jsx(s2, { className: "w-3.5 h-3.5" }), "API Endpoint Settings (", O.provider, " · ", O.model || "default", ")"] }), p.jsxs("button", { type: "button", onClick: Ee, className: "inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-red-400", children: [p.jsx(Wd, { className: "w-3.5 h-3.5" }), " Clear Key"] })] }), q && p.jsxs("div", { className: "space-y-2.5 pt-1", children: [p.jsxs("p", { className: "text-[11px] text-zinc-400", children: ["Stored locally in your browser's ", p.jsx("code", { children: "localStorage" }), " only (never saved to world settings). Supports OpenAI, OpenRouter, local Ollama/LM Studio (", p.jsx("code", { children: "http://localhost:11434/v1" }), "), or Google Gemini."] }), p.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: [p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Provider" }), p.jsxs("select", { value: O.provider, onChange: (ee) => F({
    ...O,
    provider: ee.target.value
  }), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-zinc-100", children: [p.jsx("option", { value: "openai-compatible", children: "OpenAI-Compatible / Local Ollama" }), p.jsx("option", { value: "gemini", children: "Google Gemini REST API" })] })] }), p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Model" }), p.jsx("input", { type: "text", value: O.model, onChange: (ee) => F({ ...O, model: ee.target.value }), placeholder: O.provider === "gemini" ? "gemini-2.5-flash" : "gpt-4o-mini", className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-zinc-100" })] })] }), O.provider === "openai-compatible" && p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Base URL" }), p.jsx("input", { type: "text", value: O.baseUrl, onChange: (ee) => F({ ...O, baseUrl: ee.target.value }), placeholder: "https://api.openai.com/v1", className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-zinc-100" })] }), p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "API Key (optional for local Ollama)" }), p.jsx("input", { type: "password", value: O.apiKey, onChange: (ee) => F({ ...O, apiKey: ee.target.value }), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-zinc-100" })] })] })] }), p.jsxs("div", { className: "rounded-lg border border-zinc-800/80 bg-zinc-950/40 px-3 py-2", children: [p.jsxs("button", { type: "button", onClick: () => R((ee) => !ee), className: "text-[11px] text-zinc-400 hover:text-zinc-200", children: [j ? "▾ Hide" : "▸ Inspect", " Baked-in System Prompt (sent automatically behind the scenes)"] }), j && p.jsx("textarea", { readOnly: !0, rows: 7, value: de, className: "mt-2 w-full rounded border border-zinc-800 bg-zinc-950 p-2 font-mono text-[11px] text-zinc-400" })] }), Q && p.jsx("div", { className: "rounded border border-amber-600/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200", children: Q })] }), o === "copy-paste" && p.jsxs("div", { className: "space-y-3", children: [p.jsxs("div", { className: "space-y-1.5", children: [p.jsxs("div", { className: "flex items-center justify-between", children: [p.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-zinc-400", children: "1. Copy Full Prompt into Any Web LLM Chat" }), p.jsxs("button", { type: "button", onClick: X, className: "inline-flex items-center gap-1.5 rounded bg-amber-500 px-3 py-1 text-xs font-semibold text-zinc-950 hover:bg-amber-400", children: [K ? p.jsx(Dc, { className: "w-3.5 h-3.5" }) : p.jsx(Lc, { className: "w-3.5 h-3.5" }), K ? "Copied!" : "Copy Prompt"] })] }), p.jsx("textarea", { readOnly: !0, rows: 6, value: ne, className: "w-full rounded border border-zinc-800 bg-zinc-950 p-2.5 font-mono text-xs text-zinc-300" })] }), p.jsxs("div", { className: "space-y-1.5", children: [p.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-zinc-400", children: "2. Paste Returned JSON (Markdown Fences Auto-Stripped)" }), p.jsx("textarea", { rows: 6, placeholder: "Paste the LLM JSON response here...", value: D, onChange: (ee) => G(ee.target.value), className: "w-full rounded border border-zinc-700 bg-zinc-950 p-2.5 font-mono text-xs text-zinc-100 focus:border-amber-500 focus:outline-none" })] })] }), P.length > 0 && p.jsxs("div", { className: "rounded border border-red-700 bg-red-950/60 p-3 text-xs text-red-200 space-y-1", children: [p.jsx("div", { className: "font-semibold", children: "Validation Errors:" }), P.map((ee, Pe) => p.jsxs("div", { children: ["• ", ee] }, Pe))] })] }), p.jsxs("div", { className: "flex justify-end gap-2 border-t border-zinc-800 px-5 py-3", children: [p.jsx("button", { type: "button", onClick: c, className: "rounded border border-zinc-700 px-4 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800", children: "Cancel" }), o === "quick-order" ? p.jsxs("button", { type: "button", disabled: $ || !y.trim(), onClick: ce, className: "inline-flex items-center gap-1.5 rounded bg-amber-500 px-4 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400 disabled:opacity-50", children: [p.jsx(tg, { className: "w-3.5 h-3.5" }), $ ? "Forging..." : "Order Puzzle"] }) : p.jsx("button", { type: "button", disabled: !D.trim(), onClick: fe, className: "rounded bg-amber-500 px-4 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400 disabled:opacity-50", children: "Validate & Apply to Studio" })] })] }) });
}
const j2 = [
  { key: "primary", label: "Primary" },
  { key: "accent", label: "Accent" },
  { key: "surface", label: "Surface" },
  { key: "text", label: "Text" },
  { key: "border", label: "Border" }
], _d = [
  "empty",
  "straight",
  "elbow",
  "tee",
  "cross",
  "source",
  "sink"
];
function E2({ preset: s, onChange: i, onPickBackgroundImage: c, hideThemeSection: o = !1 }) {
  const u = Qd(s.themeId), f = I.useMemo(() => Zd(s), [s]), [m, g] = I.useState(null), [v, z] = I.useState("rotate"), x = (j, R) => {
    i({ ...s, [j]: R }, !1);
  }, y = (j, R) => {
    const $ = { ...s.customCssVars, [j]: R };
    i({ ...s, customCssVars: $ }, !1);
  }, M = () => {
    i({ ...s, customCssVars: {} }, !1);
  }, O = (j, R) => {
    const $ = [...s.hints];
    $[j] = R, x("hints", $);
  }, F = () => {
    x("hints", [...s.hints, "Look closely at the subtle notch..."]);
  }, q = (j) => {
    x("hints", s.hints.filter((R, $) => $ !== j));
  }, B = async () => {
    if (!c)
      return;
    const j = await c(s.backgroundImageUrl);
    j !== null && x("backgroundImageUrl", j);
  };
  return p.jsxs("div", { className: "space-y-5 text-sm", children: [p.jsxs("section", { className: "rounded-lg border border-zinc-800 bg-zinc-900/70 p-4 space-y-3", children: [p.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wider text-amber-400", children: "Identity & Narrative" }), p.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Title" }), p.jsx("input", { type: "text", value: s.title, onChange: (j) => x("title", j.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none" })] }), p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Difficulty" }), p.jsx("select", { value: s.difficulty, onChange: (j) => x("difficulty", j.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none", children: Hc.map((j) => p.jsx("option", { value: j, children: j.toUpperCase() }, j)) })] })] }), p.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Tags (comma-separated)" }), p.jsx("input", { type: "text", value: s.tags.join(", "), onChange: (j) => x("tags", j.target.value.split(",").map((R) => R.trim()).filter(Boolean)), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none" })] }), p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Max Attempts (0 = Unlimited)" }), p.jsx("input", { type: "number", min: 0, max: 99, value: s.maxAttempts, onChange: (j) => x("maxAttempts", Math.max(0, Number(j.target.value) || 0)), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none" })] })] }), p.jsxs("label", { className: "flex items-center gap-2 text-xs text-zinc-300", children: [p.jsx("input", { type: "checkbox", checked: !!s.showSymbolLabels, onChange: (j) => x("showSymbolLabels", j.target.checked) }), "Show symbol text labels to players (off by default for We Were Here-style communication)"] }), p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Flavor Text (Player-Facing)" }), p.jsx("textarea", { rows: 2, value: s.flavorText, onChange: (j) => x("flavorText", j.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none" })] }), p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "GM Notes (Hidden from Players)" }), p.jsx("textarea", { rows: 2, value: s.gmNotes, onChange: (j) => x("gmNotes", j.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none" })] }), p.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "On Solve Text" }), p.jsx("input", { type: "text", value: s.onSolveText, onChange: (j) => x("onSolveText", j.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none" })] }), p.jsxs("label", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "On Fail Text" }), p.jsx("input", { type: "text", value: s.onFailText, onChange: (j) => x("onFailText", j.target.value), className: "mt-1 w-full rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none" })] })] })] }), !o && p.jsxs("section", { className: "rounded-lg border border-zinc-800 bg-zinc-900/70 p-4 space-y-3", children: [p.jsxs("div", { className: "flex items-center justify-between", children: [p.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wider text-amber-400", children: "CSS/SVG Theme & Background" }), p.jsxs("button", { type: "button", onClick: M, className: "inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-100", children: [p.jsx(qd, { className: "w-3.5 h-3.5" }), " Reset Colors"] })] }), p.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: Bc.map((j) => {
    const R = Yl(s.themeId) === j.id;
    return p.jsx("button", { type: "button", onClick: () => x("themeId", j.id), className: `rounded-md border px-2.5 py-2 text-left transition ${R ? "border-amber-400 bg-amber-500/10 text-amber-200" : "border-zinc-700 bg-zinc-950/70 text-zinc-300 hover:border-zinc-500"}`, children: p.jsxs("div", { className: "flex items-center gap-1.5", children: [p.jsx("span", { className: "inline-block w-3 h-3 rounded-full border border-white/20", style: { background: j.defaults.primary } }), p.jsx("span", { className: "font-medium text-xs truncate", children: j.name })] }) }, j.id);
  }) }), p.jsx("div", { className: "grid grid-cols-5 gap-2", children: j2.map(({ key: j, label: R }) => {
    const $ = s.customCssVars[j] ?? u.defaults[j];
    return p.jsxs("label", { className: "flex flex-col items-center gap-1", children: [p.jsx("span", { className: "text-[11px] text-zinc-400", children: R }), p.jsx("input", { type: "color", value: $, onChange: (H) => y(j, H.target.value), className: "h-8 w-full cursor-pointer rounded border border-zinc-700 bg-zinc-950 p-0.5" })] }, j);
  }) }), p.jsxs("div", { className: "block", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Optional Background Image URL (https:// or Foundry relative path)" }), p.jsxs("div", { className: "mt-1 flex items-center gap-2", children: [p.jsx("input", { type: "text", placeholder: "https://... or worlds/my-world/assets/vault.webp", value: s.backgroundImageUrl, onChange: (j) => x("backgroundImageUrl", j.target.value), className: "flex-1 rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-zinc-100 focus:border-amber-500 focus:outline-none" }), c && p.jsxs("button", { type: "button", onClick: () => void B(), title: "Browse Foundry Files", className: "inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-400 hover:text-amber-200 shrink-0", children: [p.jsx(Uc, { className: "w-3.5 h-3.5" }), " Browse"] })] })] })] }), p.jsxs("section", { className: "rounded-lg border border-zinc-800 bg-zinc-900/70 p-4 space-y-3", children: [p.jsxs("div", { className: "flex items-center justify-between gap-2", children: [p.jsxs("h3", { className: "text-xs font-semibold uppercase tracking-wider text-amber-400", children: ["Solution & Archetype Controls (", s.archetype, ")"] }), f.solvable ? p.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full border border-emerald-600/50 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300", children: [p.jsx(Ox, { className: "w-3 h-3" }), " Solvable"] }) : p.jsxs("span", { title: f.errors.join(" | "), className: "inline-flex items-center gap-1 rounded-full border border-red-600/60 bg-red-500/15 px-2 py-0.5 text-[11px] font-medium text-red-300", children: [p.jsx(m2, { className: "w-3 h-3" }), " Unsolvable"] })] }), !f.solvable && p.jsx("div", { className: "rounded border border-red-800 bg-red-950/50 p-2 text-[11px] text-red-200 space-y-0.5", children: f.errors.map((j, R) => p.jsxs("div", { children: ["• ", j] }, R)) }), s.archetype === "keypad-dial" && p.jsxs("div", { className: "space-y-2.5", children: [p.jsxs("p", { className: "text-[11px] text-zinc-400", children: ["Pick a ", p.jsx("strong", { children: "Family" }), " on the left to load its look-alike sigils into that ring, then click a ", p.jsx("strong", { children: "Sigil" }), " on the right to set the target."] }), s.config.dials.map((j, R) => {
    var Z, D;
    const $ = (Z = j.faces[0]) == null ? void 0 : Z.glyphId, H = $ ? (D = ut($)) == null ? void 0 : D.family : void 0, Q = (G) => {
      const K = fl(G), V = Math.min(K.length, Math.max(4, j.faces.length)), P = K.slice(0, V).map((ne) => ({ label: ne.label, glyphId: ne.id })), J = Math.min(j.targetIndex, P.length - 1), ue = j.initialIndex < P.length && j.initialIndex !== J ? j.initialIndex : (J + 1) % P.length, de = s.config.dials.map((ne, X) => X === R ? { ...ne, faces: P, targetIndex: J, initialIndex: ue } : ne);
      i({ ...s, config: { ...s.config, dials: de } }, !0);
    };
    return p.jsxs("div", { className: "rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 space-y-2", children: [p.jsxs("div", { className: "flex items-center justify-between", children: [p.jsx("span", { className: "text-xs font-semibold text-zinc-300", children: j.label || `Ring ${R + 1}` }), p.jsx("span", { className: "text-[10px] uppercase tracking-wider text-zinc-500", children: "Family (Left) · Target Sigil (Right)" })] }), p.jsxs("div", { className: "flex flex-col sm:flex-row items-start gap-3", children: [p.jsx(kd, { activeFamily: H, onSelect: Q }), p.jsx("div", { className: "flex-1 flex flex-wrap gap-1.5 border-t sm:border-t-0 sm:border-l border-zinc-800 pt-2 sm:pt-0 sm:pl-3", children: j.faces.map((G, K) => {
      var P;
      const V = j.targetIndex === K;
      return p.jsxs("div", { className: "relative group", children: [p.jsx("button", { type: "button", title: G.glyphId ? `${G.glyphId}: ${((P = ut(G.glyphId)) == null ? void 0 : P.visualClue) ?? G.label}` : G.label, onClick: () => {
        const J = s.config.dials.map((ue, de) => de === R ? { ...ue, targetIndex: K } : ue);
        i({ ...s, config: { ...s.config, dials: J } }, !0);
      }, className: `flex h-11 w-11 items-center justify-center rounded-lg border-2 transition ${V ? "border-amber-400 bg-amber-500/20 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.35)]" : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"}`, children: G.glyphId ? p.jsx(xn, { glyphId: G.glyphId, className: "w-7 h-7" }) : p.jsx("span", { className: "text-xs font-bold", children: G.label }) }), p.jsx("button", { type: "button", title: "Swap individual sigil", onClick: () => g({
        title: `Swap ${j.label || `Ring ${R + 1}`} Face #${K + 1}`,
        currentGlyphId: G.glyphId,
        onPick: (J) => {
          const ue = ut(J), de = s.config.dials.map((ne, X) => X === R ? {
            ...ne,
            faces: ne.faces.map((ce, fe) => fe === K ? {
              label: (ue == null ? void 0 : ue.label) ?? J,
              glyphId: J
            } : ce)
          } : ne);
          i({ ...s, config: { ...s.config, dials: de } }, !1);
        }
      }), className: "absolute -top-1.5 -right-1.5 hidden group-hover:flex h-5 w-5 items-center justify-center rounded-full border border-zinc-600 bg-zinc-900 text-zinc-300 hover:border-amber-400 hover:text-amber-300", children: p.jsx(W0, { className: "w-2.5 h-2.5" }) })] }, K);
    }) })] })] }, j.id);
  })] }), s.archetype === "symbol-slots" && (() => {
    var H, Q;
    const j = (H = s.config.relics[0]) == null ? void 0 : H.glyphId, R = j ? (Q = ut(j)) == null ? void 0 : Q.family : void 0, $ = (Z) => {
      const D = ha.indexOf(Z), G = [
        ...fl(Z),
        ...fl(ha[(D + 1) % ha.length])
      ], K = s.config.relics.map((V, P) => {
        const J = G[P % G.length];
        return { ...V, glyphId: J.id, label: J.label, clueTag: J.family };
      });
      i({ ...s, config: { ...s.config, relics: K } }, !1);
    };
    return p.jsxs("div", { className: "space-y-3", children: [p.jsxs("div", { className: "rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 space-y-2", children: [p.jsx("div", { className: "text-[11px] font-semibold text-zinc-300", children: "Relic Tray · Family (Left) & Sigils (Right — click any sigil to swap individually)" }), p.jsxs("div", { className: "flex flex-col sm:flex-row items-start gap-3", children: [p.jsx(kd, { activeFamily: R, onSelect: $ }), p.jsx("div", { className: "flex-1 flex flex-wrap gap-1.5 border-t sm:border-t-0 sm:border-l border-zinc-800 pt-2 sm:pt-0 sm:pl-3", children: s.config.relics.map((Z, D) => p.jsx("button", { type: "button", title: `Click to swap sigil (${Z.glyphId ?? Z.label})`, onClick: () => g({
      title: `Swap Relic #${D + 1} Sigil`,
      currentGlyphId: Z.glyphId,
      onPick: (G) => {
        const K = ut(G), V = s.config.relics.map((P, J) => J === D ? {
          ...P,
          glyphId: G,
          label: (K == null ? void 0 : K.label) ?? G,
          clueTag: (K == null ? void 0 : K.family) ?? P.clueTag
        } : P);
        i({ ...s, config: { ...s.config, relics: V } }, !1);
      }
    }), className: "flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-amber-400", children: Z.glyphId ? p.jsx(xn, { glyphId: Z.glyphId, className: "w-6 h-6" }) : p.jsx("span", { className: "text-[10px]", children: Z.label }) }, Z.id)) })] })] }), s.config.slots.map((Z, D) => p.jsxs("div", { className: "space-y-2 rounded border border-zinc-800 bg-zinc-950 p-2.5", children: [p.jsx("input", { type: "text", value: Z.label, onChange: (G) => {
      const K = s.config.slots.map((V, P) => P === D ? { ...V, label: G.target.value } : V);
      i({ ...s, config: { ...s.config, slots: K } }, !1);
    }, className: "w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs font-medium text-zinc-100" }), p.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [p.jsx("span", { className: "text-[11px] text-zinc-400 mr-1", children: "Target:" }), s.config.relics.map((G) => {
      var V;
      const K = Z.expectedRelicId === G.id;
      return p.jsx("button", { type: "button", title: G.glyphId ? `${G.glyphId}: ${((V = ut(G.glyphId)) == null ? void 0 : V.visualClue) ?? G.label}` : G.label, onClick: () => {
        const P = s.config.slots.map((J, ue) => ue === D ? { ...J, expectedRelicId: G.id } : J);
        i({ ...s, config: { ...s.config, slots: P } }, !0);
      }, className: `flex h-10 w-10 items-center justify-center rounded-lg border-2 transition ${K ? "border-amber-400 bg-amber-500/20 text-amber-300" : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600"}`, children: G.glyphId ? p.jsx(xn, { glyphId: G.glyphId, className: "w-6 h-6" }) : p.jsx("span", { className: "text-[10px]", children: G.label }) }, G.id);
    })] }), p.jsx("input", { type: "text", value: Z.clue, placeholder: "Riddle clue for this pedestal...", onChange: (G) => {
      const K = s.config.slots.map((V, P) => P === D ? { ...V, clue: G.target.value } : V);
      i({ ...s, config: { ...s.config, slots: K } }, !1);
    }, className: "w-full rounded border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-300" })] }, Z.id))] });
  })(), s.archetype === "sequence-levers" && (() => {
    var H, Q;
    const j = (H = s.config.levers[0]) == null ? void 0 : H.glyphId, R = j ? (Q = ut(j)) == null ? void 0 : Q.family : void 0, $ = (Z) => {
      const D = ha.indexOf(Z), G = [
        ...fl(Z),
        ...fl(ha[(D + 1) % ha.length])
      ], K = s.config.levers.map((V, P) => {
        const J = G[P % G.length];
        return { ...V, glyphId: J.id, label: J.label };
      });
      i({ ...s, config: { ...s.config, levers: K } }, !1);
    };
    return p.jsxs("div", { className: "space-y-3", children: [p.jsxs("label", { className: "flex items-center gap-2 text-xs text-zinc-300", children: [p.jsx("input", { type: "checkbox", checked: s.config.showPartialFeedback, onChange: (Z) => i({
      ...s,
      config: { ...s.config, showPartialFeedback: Z.target.checked }
    }, !1) }), "Show Mastermind partial-feedback indicator lamps"] }), p.jsxs("div", { className: "rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 space-y-2", children: [p.jsxs("div", { className: "flex items-center justify-between", children: [p.jsx("span", { className: "text-[11px] text-zinc-400", children: "Family (Left) · Click Sigils to set Target Order (Right)" }), p.jsx("button", { type: "button", onClick: () => i({ ...s, config: { ...s.config, targetSequence: [] } }, !0), className: "text-[11px] text-zinc-400 hover:text-amber-300", children: "Clear Order" })] }), p.jsxs("div", { className: "flex flex-col sm:flex-row items-start gap-3", children: [p.jsx(kd, { activeFamily: R, onSelect: $ }), p.jsx("div", { className: "flex-1 flex flex-wrap gap-2 border-t sm:border-t-0 sm:border-l border-zinc-800 pt-2 sm:pt-0 sm:pl-3", children: s.config.levers.map((Z, D) => {
      var V;
      const G = s.config.targetSequence.indexOf(Z.id), K = G !== -1;
      return p.jsxs("div", { className: "relative group", children: [p.jsxs("button", { type: "button", title: Z.glyphId ? `${Z.glyphId}: ${((V = ut(Z.glyphId)) == null ? void 0 : V.visualClue) ?? Z.label}` : Z.label, onClick: () => {
        const P = s.config.targetSequence, J = K ? P.filter((ue) => ue !== Z.id) : [...P, Z.id];
        i({
          ...s,
          config: { ...s.config, targetSequence: J }
        }, !0);
      }, className: `relative flex h-12 w-12 items-center justify-center rounded-lg border-2 transition ${K ? "border-amber-400 bg-amber-500/20 text-amber-300" : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"}`, children: [Z.glyphId ? p.jsx(xn, { glyphId: Z.glyphId, className: "w-7 h-7" }) : p.jsx("span", { className: "text-xs", children: Z.label }), K && p.jsxs("span", { className: "absolute -bottom-1.5 -left-1.5 rounded-full bg-amber-500 px-1.5 text-[10px] font-bold text-zinc-950", children: ["#", G + 1] })] }), p.jsx("button", { type: "button", title: "Swap individual lever sigil", onClick: () => g({
        title: `Swap Lever #${D + 1} Sigil`,
        currentGlyphId: Z.glyphId,
        onPick: (P) => {
          const J = ut(P), ue = s.config.levers.map((de, ne) => ne === D ? {
            ...de,
            glyphId: P,
            label: (J == null ? void 0 : J.label) ?? P
          } : de);
          i({ ...s, config: { ...s.config, levers: ue } }, !1);
        }
      }), className: "absolute -top-1.5 -right-1.5 hidden group-hover:flex h-5 w-5 items-center justify-center rounded-full border border-zinc-600 bg-zinc-900 text-zinc-300 hover:border-amber-400 hover:text-amber-300", children: p.jsx(W0, { className: "w-2.5 h-2.5" }) })] }, Z.id);
    }) })] })] })] });
  })(), s.archetype === "lights-grid" && p.jsxs("div", { className: "space-y-2.5", children: [p.jsxs("div", { className: "flex items-center justify-between text-xs text-zinc-400", children: [p.jsxs("span", { children: ["Mode: ", p.jsx("strong", { className: "text-zinc-200", children: s.config.mode }), " (", s.config.rows, "×", s.config.cols, ") —", " ", s.config.mode === "classic" ? "Click cells to toggle initial lit state." : "Click cells in order to build target sequence."] }), s.config.mode === "sequence" && p.jsx("button", { type: "button", onClick: () => i({ ...s, config: { ...s.config, targetSequence: [] } }, !0), className: "text-amber-400 hover:underline", children: "Clear Sequence" })] }), p.jsx("div", { className: "inline-grid gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 p-2.5", style: { gridTemplateColumns: `repeat(${s.config.cols}, 40px)` }, children: Array.from({ length: s.config.rows * s.config.cols }, (j, R) => {
    if (s.config.mode === "classic") {
      const H = !!s.config.initialCells[R];
      return p.jsx("button", { type: "button", onClick: () => {
        const Q = [...s.config.initialCells];
        Q[R] = !Q[R], i({ ...s, config: { ...s.config, initialCells: Q } }, !0);
      }, className: `h-10 w-10 rounded border text-xs font-bold transition ${H ? "border-amber-400 bg-amber-500 text-zinc-950" : "border-zinc-700 bg-zinc-900 text-zinc-500 hover:border-zinc-500"}`, children: H ? "ON" : "" }, R);
    }
    const $ = s.config.targetSequence.map((H, Q) => H === R ? Q + 1 : null).filter((H) => H !== null);
    return p.jsx("button", { type: "button", onClick: () => {
      const H = [...s.config.targetSequence, R];
      i({ ...s, config: { ...s.config, targetSequence: H } }, !0);
    }, className: `h-10 w-10 rounded border text-[11px] font-bold transition ${$.length > 0 ? "border-amber-400 bg-amber-500/25 text-amber-200" : "border-zinc-700 bg-zinc-900 text-zinc-500 hover:border-zinc-500"}`, children: $.join(",") }, R);
  }) })] }), s.archetype === "conduit-circuit" && p.jsxs("div", { className: "space-y-2.5", children: [p.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 text-xs", children: [p.jsx("span", { className: "text-zinc-400 mr-1", children: "Click Tool:" }), ["rotate", "cycle-kind", "lock"].map((j) => p.jsx("button", { type: "button", onClick: () => z(j), className: `rounded border px-2 py-0.5 text-[11px] capitalize ${v === j ? "border-amber-400 bg-amber-500/20 text-amber-200" : "border-zinc-700 bg-zinc-950 text-zinc-400"}`, children: j === "rotate" ? "Rotate Solution" : j === "cycle-kind" ? "Change Pipe Type" : "Lock / Unlock" }, j))] }), p.jsx("div", { className: "inline-grid gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-2", style: { gridTemplateColumns: `repeat(${s.config.cols}, 44px)` }, children: s.config.tiles.map((j, R) => {
    const $ = (j.solutionRotation % 4 + 4) % 4 * 90;
    return p.jsxs("button", { type: "button", title: `${j.kind} (sol ${$}°${j.locked ? ", locked" : ""})`, onClick: () => {
      const H = s.config.tiles.map((Q, Z) => {
        if (Z !== R)
          return Q;
        if (v === "rotate") {
          const D = (Q.solutionRotation + 1) % 4;
          return {
            ...Q,
            solutionRotation: D,
            rotation: Q.locked ? D : Q.rotation
          };
        }
        if (v === "cycle-kind") {
          const D = _d[(_d.indexOf(Q.kind) + 1) % _d.length];
          return { ...Q, kind: D, locked: D === "empty" || D === "source" || D === "sink" };
        }
        return { ...Q, locked: !Q.locked };
      });
      i({ ...s, config: { ...s.config, tiles: H } }, !0);
    }, className: `relative flex h-11 w-11 items-center justify-center rounded border text-[10px] transition ${j.locked ? "border-zinc-600 bg-zinc-800/80 text-amber-300" : "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-amber-400"}`, children: [p.jsxs("svg", { viewBox: "0 0 64 64", className: "w-9 h-9", style: { transform: `rotate(${$}deg)` }, children: [j.kind === "straight" && p.jsx("line", { x1: "32", y1: "0", x2: "32", y2: "64", stroke: "currentColor", strokeWidth: "10" }), j.kind === "elbow" && p.jsx("path", { d: "M32 0 L32 32 L64 32", fill: "none", stroke: "currentColor", strokeWidth: "10" }), j.kind === "tee" && p.jsx("path", { d: "M32 0 L32 64 M32 32 L64 32", fill: "none", stroke: "currentColor", strokeWidth: "10" }), j.kind === "cross" && p.jsx("path", { d: "M32 0 L32 64 M0 32 L64 32", fill: "none", stroke: "currentColor", strokeWidth: "10" }), j.kind === "source" && p.jsxs(p.Fragment, { children: [p.jsx("path", { d: "M32 0 L32 64 M0 32 L64 32", fill: "none", stroke: "currentColor", strokeWidth: "10" }), p.jsx("circle", { cx: "32", cy: "32", r: "14", fill: "#f59e0b" })] }), j.kind === "sink" && p.jsxs(p.Fragment, { children: [p.jsx("line", { x1: "32", y1: "0", x2: "32", y2: "32", stroke: "currentColor", strokeWidth: "10" }), p.jsx("rect", { x: "20", y: "20", width: "24", height: "24", rx: "4", fill: "#22c55e" })] })] }), j.locked && j.kind !== "empty" && p.jsx(Xx, { className: "absolute top-0.5 right-0.5 w-2.5 h-2.5 text-zinc-400" })] }, R);
  }) })] })] }), p.jsxs("section", { className: "rounded-lg border border-zinc-800 bg-zinc-900/70 p-4 space-y-2.5", children: [p.jsxs("div", { className: "flex items-center justify-between", children: [p.jsxs("h3", { className: "text-xs font-semibold uppercase tracking-wider text-amber-400", children: ["Progressive Hints (", s.hints.length, ")"] }), p.jsxs("button", { type: "button", onClick: F, className: "inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-200 hover:border-amber-400", children: [p.jsx(Wx, { className: "w-3.5 h-3.5" }), " Add Hint"] })] }), s.hints.map((j, R) => p.jsxs("div", { className: "flex items-center gap-2", children: [p.jsxs("span", { className: "text-xs text-zinc-500 w-5", children: ["#", R + 1] }), p.jsx("input", { type: "text", value: j, onChange: ($) => O(R, $.target.value), className: "flex-1 rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-100" }), p.jsx("button", { type: "button", onClick: () => q(R), className: "p-1 text-zinc-500 hover:text-red-400", "aria-label": "Remove hint", children: p.jsx(Wd, { className: "w-3.5 h-3.5" }) })] }, R))] }), m && p.jsx(w2, { title: m.title, currentGlyphId: m.currentGlyphId, onSelect: m.onPick, onClose: () => g(null) })] });
}
function A2({ preset: s, session: i, viewMode: c, onAction: o }) {
  const u = I.useRef(null), f = I.useRef(null), m = I.useRef(o);
  return m.current = o, I.useEffect(() => {
    const g = u.current;
    if (!g)
      return;
    const v = Sg(g, {
      preset: s,
      session: i,
      viewMode: c,
      onAction: (z) => m.current(z)
    });
    return f.current = v, () => {
      v.destroy(), f.current = null;
    };
  }, []), I.useEffect(() => {
    var g;
    (g = f.current) == null || g.update({ preset: s, session: i, viewMode: c });
  }, [s, i, c]), p.jsx("div", { ref: u, className: "w-full" });
}
const rg = {
  fork: {
    name: "Forked Prongs",
    subtitle: "Trident & tuning-fork silhouettes differing by flips, dots, crossbars, and missing tines"
  },
  crescent: {
    name: "Split Crescents",
    subtitle: "Left/right hooked arcs with inner dots, twin mouths, double walls, and spine slashes"
  },
  spire: {
    name: "Intersecting Spires",
    subtitle: "Hourglass triangles with horizontal/vertical spines, upper/lower dots, and open lids"
  },
  gate: {
    name: "Twin Gates",
    subtitle: "Flat and arched doorways with mirrored diagonals, hanging pillars, and crown chevrons"
  },
  labyrinth: {
    name: "Broken Labyrinths",
    subtitle: "Open-corner squares and opposing spirals with subtle central dots or bars"
  },
  lozenge: {
    name: "Slit Lozenges",
    subtitle: "Diamond frames with vertical/horizontal slits, peak/foot ticks, nested cores, and quadrants"
  }
};
function M2() {
  const [s, i] = I.useState("brass-alchemy"), [c, o] = I.useState("all"), [u, f] = I.useState(null), m = I.useRef(null);
  I.useEffect(() => () => {
    m.current && clearTimeout(m.current);
  }, []);
  const g = Qd(s), v = c === "all" ? ha : [c], z = async (x, y) => {
    await navigator.clipboard.writeText(y), f(x), m.current && clearTimeout(m.current), m.current = setTimeout(() => f(null), 1400);
  };
  return p.jsx("div", { className: "flex-1 overflow-y-auto bg-zinc-950 p-6", children: p.jsxs("div", { className: "mx-auto max-w-6xl space-y-6", children: [p.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-4 border-b border-zinc-800 pb-4", children: [p.jsxs("div", { children: [p.jsx("h2", { className: "text-xl font-bold text-amber-400", children: "GM Sigil Codex" }), p.jsxs("p", { className: "text-xs text-zinc-400 mt-1", children: ["All 36 ", p.jsx("em", { children: "We Were Here" }), "-style confusable abstract sigils grouped by look-alike family. Players never see text names by default—use these visual traits to craft cryptic clues."] })] }), p.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [p.jsx("span", { className: "text-xs text-zinc-400", children: "Preview Theme:" }), Bc.map((x) => p.jsxs("button", { type: "button", onClick: () => i(x.id), className: `inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition ${s === x.id ? "border-amber-400 bg-amber-500/15 text-amber-200" : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-600"}`, children: [p.jsx("span", { className: "inline-block w-2.5 h-2.5 rounded-full", style: { background: x.defaults.primary } }), x.name] }, x.id))] })] }), p.jsxs("div", { className: "flex flex-wrap gap-2", children: [p.jsx("button", { type: "button", onClick: () => o("all"), className: `rounded-full border px-3 py-1 text-xs font-medium transition ${c === "all" ? "border-amber-400 bg-amber-500 text-zinc-950" : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-600"}`, children: "All 6 Families (36)" }), ha.map((x) => p.jsxs("button", { type: "button", onClick: () => o(x), className: `rounded-full border px-3 py-1 text-xs font-medium transition ${c === x ? "border-amber-400 bg-amber-500 text-zinc-950" : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-600"}`, children: [rg[x].name, " (6)"] }, x))] }), p.jsx("div", { className: "space-y-8", children: v.map((x) => {
    const y = rg[x], M = fl(x);
    return p.jsxs("section", { className: "space-y-3", children: [p.jsxs("div", { children: [p.jsx("h3", { className: "text-sm font-bold uppercase tracking-wider text-amber-300", children: y.name }), p.jsx("p", { className: "text-xs text-zinc-400", children: y.subtitle })] }), p.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: M.map((O) => p.jsxs("div", { className: "rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5 flex gap-3.5 items-start", children: [p.jsx("div", { className: "flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border-2 shadow-inner", style: {
      backgroundColor: g.defaults.surface,
      borderColor: g.defaults.border,
      color: g.defaults.primary
    }, children: p.jsx(xn, { glyphId: O.id, className: "w-12 h-12" }) }), p.jsxs("div", { className: "flex-1 min-w-0 space-y-1.5", children: [p.jsxs("div", { className: "flex items-center justify-between gap-2", children: [p.jsx("span", { className: "font-mono text-xs font-bold text-zinc-100", children: O.id }), p.jsx("span", { className: "text-[11px] text-zinc-400", children: O.label })] }), p.jsx("p", { className: "text-xs leading-relaxed text-zinc-300", children: O.visualClue }), p.jsxs("div", { className: "flex gap-1.5 pt-1", children: [p.jsxs("button", { type: "button", onClick: () => z(`id:${O.id}`, O.id), className: "inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-0.5 text-[11px] text-zinc-300 hover:border-amber-400", children: [u === `id:${O.id}` ? p.jsx(Dc, { className: "w-3 h-3 text-emerald-400" }) : p.jsx(Lc, { className: "w-3 h-3" }), "ID"] }), p.jsxs("button", { type: "button", onClick: () => z(`clue:${O.id}`, O.visualClue), className: "inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-0.5 text-[11px] text-zinc-300 hover:border-amber-400", children: [u === `clue:${O.id}` ? p.jsx(Dc, { className: "w-3 h-3 text-emerald-400" }) : p.jsx(Lc, { className: "w-3 h-3" }), "Clue Text"] })] })] })] }, O.id)) })] }, x);
  }) })] }) });
}
const jr = 40;
function O2(s) {
  const c = (typeof s.composedPath == "function" ? s.composedPath() : [])[0] ?? s.target;
  if (!c || typeof c != "object")
    return !1;
  const o = typeof c.tagName == "string" ? c.tagName.toUpperCase() : "";
  return !!(o === "INPUT" || o === "TEXTAREA" || o === "SELECT" || c.isContentEditable);
}
function R2() {
  const [s, i] = I.useState({ past: [], future: [] }), c = I.useRef(s), o = I.useCallback((v) => {
    c.current = v, i(v);
  }, []), u = I.useCallback((v) => {
    const z = c.current, x = z.past.length >= jr ? [...z.past.slice(z.past.length - jr + 1), v] : [...z.past, v];
    o({ past: x, future: [] });
  }, [o]), f = I.useCallback((v) => {
    const z = c.current;
    if (z.past.length === 0)
      return null;
    const x = z.past[z.past.length - 1] ?? null;
    if (!x)
      return null;
    const y = z.past.slice(0, -1), M = [v, ...z.future].slice(0, jr);
    return o({ past: y, future: M }), x;
  }, [o]), m = I.useCallback((v) => {
    const z = c.current;
    if (z.future.length === 0)
      return null;
    const x = z.future[0] ?? null;
    if (!x)
      return null;
    const y = z.future.slice(1), M = z.past.length >= jr ? [...z.past.slice(z.past.length - jr + 1), v] : [...z.past, v];
    return o({ past: M, future: y }), x;
  }, [o]), g = I.useCallback(() => {
    o({ past: [], future: [] });
  }, [o]);
  return {
    canUndo: s.past.length > 0,
    canRedo: s.future.length > 0,
    undoCount: s.past.length,
    redoCount: s.future.length,
    push: u,
    undo: f,
    redo: m,
    clear: g
  };
}
function Td() {
  return Math.random().toString(36).slice(2, 8);
}
function D2({
  title: s,
  broadcastAllLabel: i,
  broadcastSelectedLabel: c,
  closeAllLabel: o,
  broadcastIcon: u,
  disabled: f,
  onBroadcast: m,
  onCloseAll: g
}) {
  const v = I.useRef(null), z = I.useRef(null), x = I.useRef(!1), [y, M] = I.useState(!1), O = I.useRef({
    title: s,
    broadcastAllLabel: i,
    broadcastSelectedLabel: c,
    closeAllLabel: o,
    broadcastIcon: u,
    disabled: f,
    onBroadcast: m,
    onCloseAll: g
  });
  return I.useEffect(() => {
    const F = v.current, q = ba();
    if (!F || !(q != null && q.live)) {
      M(!0);
      return;
    }
    M(!1);
    const B = q.live.createBroadcastCard(O.current);
    return z.current = B, F.replaceChildren(B.element), () => {
      B.destroy(), z.current = null, x.current = !1;
    };
  }, []), I.useEffect(() => {
    var F;
    if (!x.current) {
      x.current = !0;
      return;
    }
    (F = z.current) == null || F.update({
      title: s,
      broadcastAllLabel: i,
      broadcastSelectedLabel: c,
      closeAllLabel: o,
      broadcastIcon: u,
      disabled: f,
      onBroadcast: m,
      onCloseAll: g
    });
  }, [
    s,
    i,
    c,
    o,
    u,
    f,
    m,
    g
  ]), y ? /* @__PURE__ */ p.jsx("section", { className: "ta-live-card", children: /* @__PURE__ */ p.jsx("p", { className: "text-xs text-amber-300", children: "Tabletop Artifacts Lib v1.2.0+ is required to display live broadcast controls." }) }) : /* @__PURE__ */ p.jsx("div", { ref: v });
}
function L2({
  activeThemeId: s,
  customCssVars: i,
  onSelectTheme: c,
  onChangeColorOverrides: o,
  onResetColorOverrides: u
}) {
  const f = I.useRef(null), m = I.useRef(null), [g, v] = I.useState(!1), z = I.useRef(c), x = I.useRef(o), y = I.useRef(u);
  z.current = c, x.current = o, y.current = u;
  const M = Yl(s), O = JSON.stringify(i ?? {}), F = I.useRef(M), q = I.useRef(O);
  return I.useEffect(() => {
    const B = f.current, j = ba();
    if (!B || !(j != null && j.design)) {
      v(!0);
      return;
    }
    v(!1);
    const R = j.design.createThemePicker({
      activeThemeId: M,
      storageKey: "pf-favorite-themes",
      showSearch: !0,
      showFavorites: !0,
      showColorOverrides: !0,
      customCssVars: i,
      onSelectTheme: ($) => {
        const H = Yl($);
        F.current = H, z.current(H);
      },
      onChangeColorOverrides: ($) => {
        const H = {
          ...$.primary ? { primary: $.primary } : {},
          ...$.accent ? { accent: $.accent } : {},
          ...$.surface ? { surface: $.surface } : {},
          ...$.text ? { text: $.text } : {},
          ...$.border ? { border: $.border } : {}
        };
        q.current = JSON.stringify(H), x.current(H);
      },
      onResetColorOverrides: () => {
        q.current = "{}", y.current();
      }
    });
    return m.current = R, B.replaceChildren(R.element), () => {
      R.destroy(), m.current = null;
    };
  }, []), I.useEffect(() => {
    m.current && (M === F.current && O === q.current || (F.current = M, q.current = O, m.current.update({
      activeThemeId: M,
      customCssVars: i
    })));
  }, [i, M, O]), g ? /* @__PURE__ */ p.jsx("div", { className: "rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200", children: "Tabletop Artifacts Lib v1.3.0+ is required to display the unified Theme Picker." }) : /* @__PURE__ */ p.jsx("div", { ref: f });
}
function U2(s) {
  const i = Ar();
  let c = null;
  s && (c = i.find((u) => u.id === s || u.preset.id === s) ?? null), c || (c = i[0] ?? null);
  const o = (c == null ? void 0 : c.preset) ?? Ld("keypad-dial", "forge-1", "medium");
  return { worldPuzzles: i, initialRecord: c, initialPreset: o };
}
function H2({
  initialPuzzleId: s = null,
  onRegisterExternalSelect: i,
  onPickBackgroundImage: c
}) {
  var jn, Gr;
  const [o] = I.useState(() => U2(s)), [u, f] = I.useState(o.worldPuzzles), [m, g] = I.useState(
    ((jn = o.initialRecord) == null ? void 0 : jn.id) ?? o.initialPreset.id
  ), [v, z] = I.useState(o.initialPreset), [x, y] = I.useState(((Gr = o.initialRecord) == null ? void 0 : Gr.meta) ?? {}), [M, O] = I.useState(
    () => Nt(o.initialPreset)
  ), [F, q] = I.useState(() => !o.initialRecord), [B, j] = I.useState(!1), [R, $] = I.useState(!1), [H, Q] = I.useState(""), [Z, D] = I.useState(o.initialPreset.archetype), [G, K] = I.useState(
    o.initialPreset.difficulty
  ), [V, P] = I.useState("classic"), [J, ue] = I.useState(4), [de, ne] = I.useState("studio"), [X, ce] = I.useState("editor"), [fe, Ee] = I.useState("player"), [ee, Pe] = I.useState(!1), [Dt, jt] = I.useState(!1), [S, Y] = I.useState("shared"), ae = R2(), pe = I.useRef(null);
  I.useEffect(() => () => {
    pe.current && clearTimeout(pe.current);
  }, []);
  const Ae = I.useMemo(
    () => de === "live" ? [...game.macros] : [],
    [de]
  ), Te = I.useCallback(() => {
    f(Ar());
  }, []), Ne = I.useCallback(() => F ? window.confirm("You have unsaved changes. Discard them and continue?") : !0, [F]), re = I.useCallback(
    (A) => {
      ae.clear(), g(A.id), z(A.preset), y(A.meta), D(A.preset.archetype), K(A.preset.difficulty), O(Nt(A.preset)), q(!1), Q(`Loaded "${A.preset.title}".`);
    },
    [ae]
  ), be = I.useCallback(
    (A) => {
      if (A === m) return;
      const ge = u.find((Ue) => Ue.id === A || Ue.preset.id === A);
      ge && Ne() && re(ge);
    },
    [m, Ne, re, u]
  );
  I.useEffect(() => {
    if (i)
      return i((A) => {
        const ge = Ar();
        f(ge);
        const Ue = ge.find((dt) => dt.id === A || dt.preset.id === A);
        Ue && Ne() && re(Ue);
      }), () => i(null);
  }, [Ne, re, i]);
  const ya = () => {
    if (!Ne()) return;
    const A = Ld(Z, Td(), G, {
      lightsMode: Z === "lights-grid" ? V : void 0,
      gridSize: Z === "lights-grid" || Z === "conduit-circuit" ? J : void 0
    });
    ae.push(v), g(A.id), z(A), y({}), O(Nt(A)), q(!0), ne("studio"), Q(`Generated new ${Z} puzzle.`);
  }, xa = (A, ge = !1) => {
    ae.push(v), z(A), q(!0), ge && O(Nt(A));
  }, Ea = I.useCallback(() => {
    const A = ae.undo(v);
    A && (z(A), D(A.archetype), K(A.difficulty), O(Nt(A)), q(!0), Q("Undid last change."));
  }, [ae, v]), Lt = I.useCallback(() => {
    const A = ae.redo(v);
    A && (z(A), D(A.archetype), K(A.difficulty), O(Nt(A)), q(!0), Q("Redid change."));
  }, [ae, v]), nt = (A) => {
    y((ge) => ({ ...ge, ...A })), q(!0);
  }, Ye = I.useCallback(
    (A) => {
      O((ge) => xg(v, ge, A).session);
    },
    [v]
  ), _t = I.useCallback(async () => {
    j(!0);
    try {
      const A = await Mr({
        id: m,
        preset: v,
        meta: x
      });
      return g(A.id), y(A.meta), q(!1), Te(), V0(A.id), $(!0), Q(`Saved "${v.title}" to World Settings.`), pe.current && clearTimeout(pe.current), pe.current = setTimeout(() => $(!1), 1500), A;
    } catch (A) {
      return ui.notifications.error(
        `Failed to save puzzle: ${A instanceof Error ? A.message : String(A)}`
      ), null;
    } finally {
      j(!1);
    }
  }, [m, x, v, Te]);
  I.useEffect(() => {
    const A = (ge) => {
      if (!(ge.ctrlKey || ge.metaKey)) return;
      const dt = ge.key.toLowerCase();
      if (dt === "s") {
        ge.preventDefault(), B || _t();
        return;
      }
      O2(ge) || (dt === "z" && !ge.shiftKey ? ae.canUndo && (ge.preventDefault(), Ea()) : (dt === "y" || dt === "z" && ge.shiftKey) && ae.canRedo && (ge.preventDefault(), Lt()));
    };
    return window.addEventListener("keydown", A), () => window.removeEventListener("keydown", A);
  }, [Lt, _t, Ea, ae.canRedo, ae.canUndo, B]);
  const Xl = I.useCallback(
    async ({ mode: A, userIds: ge }) => {
      if (A === "selected" && (!ge || ge.length === 0)) return;
      let Ue = m;
      const dt = u.some((Oa) => Oa.id === m);
      if (F || !dt) {
        const Oa = await _t();
        if (!Oa) return;
        Ue = Oa.id;
      }
      const Kl = Array.from(
        A === "all" ? /* @__PURE__ */ new Set([game.user.id, ...game.users.filter((Oa) => Oa.active).map((Oa) => Oa.id)]) : /* @__PURE__ */ new Set([game.user.id, ...ge ?? []])
      );
      await kg({
        puzzleId: Ue,
        mode: S,
        targetUserIds: Kl
      });
    },
    [m, _t, F, S, u]
  ), Aa = I.useCallback(() => {
    nx(m), ui.notifications.info("Closed puzzle for all players."), Q("Closed puzzle for all players.");
  }, [m]), Tn = I.useCallback(
    (A) => F ? `Save & Launch to Selected (${A})` : `Launch to Selected (${A})`,
    [F]
  ), Nn = async () => {
    const A = u.some((Ue) => Ue.id === m), ge = {
      ...x,
      sharedSession: void 0,
      individualSessions: void 0
    };
    y(ge), A && (await Rc(m, ge), Te(), V0(m), ui.notifications.info("Reset saved world sessions for this puzzle."), Q("Reset saved world sessions."));
  }, gl = () => {
    const A = new Blob([gg(v)], { type: "application/json" }), ge = URL.createObjectURL(A), Ue = document.createElement("a");
    Ue.href = ge, Ue.download = `${v.id}.json`, Ue.click(), URL.revokeObjectURL(ge);
  }, Ti = () => {
    const A = Z1(v), ge = new Blob([A], { type: "text/html;charset=utf-8" }), Ue = URL.createObjectURL(ge);
    if (!window.open(Ue, "_blank", "noopener,noreferrer")) {
      const Kl = document.createElement("a");
      Kl.href = Ue, Kl.download = `${v.id}-clue-handout.html`, Kl.click();
    }
    setTimeout(() => URL.revokeObjectURL(Ue), 1e4);
  }, Cn = async (A) => {
    const ge = {
      ...A,
      id: `${A.id}-${Td()}`,
      title: `${A.title} (Copy)`
    };
    await Mr({ id: ge.id, preset: ge }), Te();
  }, Ni = async (A) => {
    await K1(A);
    const ge = Ar();
    if (f(ge), A === m)
      if (ge[0])
        re(ge[0]);
      else {
        ae.clear();
        const Ue = Ld("keypad-dial", Td(), "medium");
        g(Ue.id), z(Ue), y({}), O(Nt(Ue)), q(!0);
      }
  }, Vr = async (A) => {
    let ge = null;
    for (const Ue of A) {
      const dt = await Mr({ id: Ue.id, preset: Ue });
      ge || (ge = dt);
    }
    Te(), ge && (re(ge), ui.notifications.info(`Imported ${A.length} puzzle(s) into World Settings.`));
  }, Ma = I.useMemo(
    () => u.map((A) => ({
      id: A.id,
      updatedAt: A.updatedAt,
      preset: A.preset
    })),
    [u]
  ), Ci = Object.keys(x.individualSessions ?? {}).length;
  return /* @__PURE__ */ p.jsxs("div", { className: "flex h-full w-full flex-col bg-zinc-950 text-zinc-100", children: [
    /* @__PURE__ */ p.jsx("div", { role: "status", "aria-live": "polite", className: "sr-only", children: H }),
    /* @__PURE__ */ p.jsxs("header", { className: "flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/95 px-3 py-1.5", children: [
      /* @__PURE__ */ p.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ p.jsx("div", { className: "flex h-7 w-7 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/15 text-xs font-bold text-amber-400", children: "PF" }),
        /* @__PURE__ */ p.jsxs(
          "select",
          {
            "aria-label": "World Puzzle Switcher",
            value: u.some((A) => A.id === m) ? m : "__unsaved__",
            onChange: (A) => {
              A.target.value !== "__unsaved__" && be(A.target.value);
            },
            className: "max-w-[200px] truncate rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs font-medium text-zinc-100 focus:border-amber-500 focus:outline-none",
            children: [
              !u.some((A) => A.id === m) && /* @__PURE__ */ p.jsxs("option", { value: "__unsaved__", children: [
                "* ",
                v.title,
                " (Unsaved)"
              ] }),
              u.map((A) => /* @__PURE__ */ p.jsx("option", { value: A.id, children: A.preset.title }, A.id))
            ]
          }
        ),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            onClick: () => Pe(!0),
            title: "Open World Puzzle Library & JSON Import/Export",
            className: "inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs font-medium text-zinc-200 hover:border-amber-400",
            children: [
              /* @__PURE__ */ p.jsx(Uc, { className: "w-3.5 h-3.5 text-amber-400" }),
              " Library (",
              u.length,
              ")"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        /* @__PURE__ */ p.jsxs("nav", { className: "inline-flex rounded-md border border-zinc-800 bg-zinc-950 p-0.5", children: [
          /* @__PURE__ */ p.jsxs(
            "button",
            {
              type: "button",
              onClick: () => ne("studio"),
              className: `inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${de === "studio" ? "bg-amber-500 text-zinc-950" : "text-zinc-400 hover:text-zinc-100"}`,
              children: [
                /* @__PURE__ */ p.jsx(Yx, { className: "w-3.5 h-3.5" }),
                " Studio"
              ]
            }
          ),
          /* @__PURE__ */ p.jsxs(
            "button",
            {
              type: "button",
              onClick: () => ne("codex"),
              className: `inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${de === "codex" ? "bg-amber-500 text-zinc-950" : "text-zinc-400 hover:text-zinc-100"}`,
              children: [
                /* @__PURE__ */ p.jsx(Ex, { className: "w-3.5 h-3.5" }),
                " Sigil Codex"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ p.jsx(
          "select",
          {
            "aria-label": "Archetype",
            value: Z,
            onChange: (A) => D(A.target.value),
            className: "rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-100",
            children: Dr.map((A) => /* @__PURE__ */ p.jsx("option", { value: A, children: A }, A))
          }
        ),
        /* @__PURE__ */ p.jsx(
          "select",
          {
            "aria-label": "Difficulty",
            value: G,
            onChange: (A) => K(A.target.value),
            className: "rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-100",
            children: Hc.map((A) => /* @__PURE__ */ p.jsx("option", { value: A, children: A }, A))
          }
        ),
        Z === "lights-grid" && /* @__PURE__ */ p.jsxs(
          "select",
          {
            "aria-label": "Lights Mode",
            value: V,
            onChange: (A) => P(A.target.value),
            className: "rounded border border-zinc-700 bg-zinc-950 px-1.5 py-1 text-xs text-zinc-100",
            children: [
              /* @__PURE__ */ p.jsx("option", { value: "classic", children: "Classic" }),
              /* @__PURE__ */ p.jsx("option", { value: "sequence", children: "Sequence" })
            ]
          }
        ),
        (Z === "lights-grid" || Z === "conduit-circuit") && /* @__PURE__ */ p.jsx(
          "select",
          {
            "aria-label": "Grid Size",
            value: J,
            onChange: (A) => ue(Number(A.target.value)),
            className: "rounded border border-zinc-700 bg-zinc-950 px-1.5 py-1 text-xs text-zinc-100",
            children: [3, 4, 5, 6].map((A) => /* @__PURE__ */ p.jsxs("option", { value: A, children: [
              A,
              "×",
              A
            ] }, A))
          }
        ),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            onClick: ya,
            className: "inline-flex items-center gap-1 rounded bg-amber-500 px-2.5 py-1 text-xs font-semibold text-zinc-950 hover:bg-amber-400",
            children: [
              /* @__PURE__ */ p.jsx(Hx, { className: "w-3.5 h-3.5" }),
              " Generate"
            ]
          }
        ),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            onClick: () => jt(!0),
            className: "inline-flex items-center gap-1 rounded border border-amber-500/50 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/20",
            children: [
              /* @__PURE__ */ p.jsx(Ng, { className: "w-3.5 h-3.5" }),
              " LLM Studio"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "inline-flex items-center rounded border border-zinc-800 bg-zinc-950 p-0.5", children: [
          /* @__PURE__ */ p.jsx(
            "button",
            {
              type: "button",
              disabled: !ae.canUndo,
              onClick: Ea,
              title: "Undo (Ctrl+Z)",
              "aria-label": "Undo",
              className: "rounded p-1 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 disabled:opacity-35 disabled:hover:bg-transparent",
              children: /* @__PURE__ */ p.jsx(v2, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ p.jsx(
            "button",
            {
              type: "button",
              disabled: !ae.canRedo,
              onClick: Lt,
              title: "Redo (Ctrl+Y)",
              "aria-label": "Redo",
              className: "rounded p-1 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 disabled:opacity-35 disabled:hover:bg-transparent",
              children: /* @__PURE__ */ p.jsx(a2, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            disabled: B,
            onClick: () => void _t(),
            title: "Save to World Settings (Ctrl+S)",
            className: `inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-semibold transition ${F ? "border-amber-400 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30" : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-amber-400"}`,
            children: [
              R ? /* @__PURE__ */ p.jsx(Dc, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ p.jsx(i2, { className: "w-3.5 h-3.5" }),
              R ? "Saved" : F ? "Save *" : "Save"
            ]
          }
        ),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            "aria-pressed": de === "live",
            onClick: () => ne((A) => A === "live" ? "studio" : "live"),
            className: `inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-semibold transition ${de === "live" ? "border-emerald-400 bg-emerald-500 text-zinc-950 shadow-sm hover:bg-emerald-400" : "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"}`,
            children: [
              /* @__PURE__ */ p.jsx(eg, { className: "w-3.5 h-3.5" }),
              " Live"
            ]
          }
        ),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            onClick: Ti,
            title: "Open printable Split-Party Clue Handout",
            className: "inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs font-medium text-zinc-200 hover:border-amber-400",
            children: [
              /* @__PURE__ */ p.jsx($x, { className: "w-3.5 h-3.5" }),
              " Handout"
            ]
          }
        ),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            onClick: gl,
            title: "Download current puzzle as JSON",
            className: "inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs font-medium text-zinc-200 hover:border-amber-400",
            children: [
              /* @__PURE__ */ p.jsx(Hd, { className: "w-3.5 h-3.5" }),
              " JSON"
            ]
          }
        )
      ] })
    ] }),
    de === "codex" ? /* @__PURE__ */ p.jsx(M2, {}) : de === "live" ? /* @__PURE__ */ p.jsx("div", { className: "ta-live-page", children: /* @__PURE__ */ p.jsxs("div", { className: "ta-live-container", children: [
      /* @__PURE__ */ p.jsxs("div", { className: "ta-live-header", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "ta-live-header-left", children: [
          /* @__PURE__ */ p.jsx("div", { className: "ta-live-header-icon", children: /* @__PURE__ */ p.jsx(eg, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ p.jsxs("div", { className: "ta-live-header-text", children: [
            /* @__PURE__ */ p.jsx("h1", { className: "ta-live-header-title", children: "Live Broadcast" }),
            /* @__PURE__ */ p.jsx("p", { className: "ta-live-header-subtitle", children: v.title })
          ] })
        ] }),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            onClick: () => ne("studio"),
            className: "ta-live-back-btn",
            children: [
              /* @__PURE__ */ p.jsx(Cx, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ p.jsx("span", { children: "Back to Editor" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ p.jsx(
        D2,
        {
          broadcastAllLabel: F ? "Save & Launch to All Players" : "Launch Puzzle to All Players",
          broadcastSelectedLabel: Tn,
          closeAllLabel: "Close Puzzle for All Players",
          broadcastIcon: "send",
          onBroadcast: Xl,
          onCloseAll: Aa
        }
      ),
      /* @__PURE__ */ p.jsxs("section", { className: "ta-live-card", children: [
        /* @__PURE__ */ p.jsx("h3", { className: "ta-live-card-title", children: "Launch Mode" }),
        /* @__PURE__ */ p.jsxs("label", { className: "block space-y-1", children: [
          /* @__PURE__ */ p.jsx("span", { className: "sr-only", children: "Launch Mode" }),
          /* @__PURE__ */ p.jsxs(
            "select",
            {
              value: S,
              onChange: (A) => Y(A.target.value),
              className: "w-full rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none",
              children: [
                /* @__PURE__ */ p.jsx("option", { value: "shared", children: "Shared (Collaborative Board)" }),
                /* @__PURE__ */ p.jsx("option", { value: "individual", children: "Individual (Per-Player Board)" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ p.jsxs("section", { className: "ta-live-card", children: [
        /* @__PURE__ */ p.jsx("h3", { className: "ta-live-card-title", children: "Foundry Automation Macros" }),
        /* @__PURE__ */ p.jsxs("p", { className: "text-[11px] text-zinc-400", children: [
          "Executed automatically by the authoritative GM client when players solve or fail this puzzle. Remember to click ",
          /* @__PURE__ */ p.jsx("strong", { children: "Save" }),
          " to persist changes."
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ p.jsxs("label", { className: "block", children: [
            /* @__PURE__ */ p.jsx("span", { className: "text-xs text-zinc-400", children: "On-Solve Macro" }),
            /* @__PURE__ */ p.jsxs(
              "select",
              {
                value: x.onSolveMacroUuid ?? "",
                onChange: (A) => nt({
                  onSolveMacroUuid: A.target.value || void 0
                }),
                className: "mt-1 w-full rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-amber-500 focus:outline-none",
                children: [
                  /* @__PURE__ */ p.jsx("option", { value: "", children: "— None —" }),
                  Ae.map((A) => /* @__PURE__ */ p.jsx("option", { value: A.uuid, children: A.name }, A.uuid))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ p.jsxs("label", { className: "block", children: [
            /* @__PURE__ */ p.jsx("span", { className: "text-xs text-zinc-400", children: "On-Fail Macro" }),
            /* @__PURE__ */ p.jsxs(
              "select",
              {
                value: x.onFailMacroUuid ?? "",
                onChange: (A) => nt({
                  onFailMacroUuid: A.target.value || void 0
                }),
                className: "mt-1 w-full rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-amber-500 focus:outline-none",
                children: [
                  /* @__PURE__ */ p.jsx("option", { value: "", children: "— None —" }),
                  Ae.map((A) => /* @__PURE__ */ p.jsx("option", { value: A.uuid, children: A.name }, A.uuid))
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ p.jsxs("section", { className: "ta-live-card", children: [
        /* @__PURE__ */ p.jsx("h3", { className: "ta-live-card-title", children: "Persisted World Sessions" }),
        /* @__PURE__ */ p.jsxs("div", { className: "flex flex-wrap items-center gap-6 text-xs text-zinc-400", children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            "Shared Session:",
            " ",
            /* @__PURE__ */ p.jsx("strong", { className: "text-zinc-200", children: x.sharedSession ? x.sharedSession.status : "Not started" })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { children: [
            "Individual Sessions:",
            " ",
            /* @__PURE__ */ p.jsx("strong", { className: "text-zinc-200", children: Ci })
          ] })
        ] }),
        /* @__PURE__ */ p.jsxs(
          "button",
          {
            type: "button",
            onClick: () => void Nn(),
            className: "inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors",
            children: [
              /* @__PURE__ */ p.jsx(qd, { className: "w-3.5 h-3.5" }),
              " Reset Saved World Sessions"
            ]
          }
        )
      ] })
    ] }) }) : /* @__PURE__ */ p.jsxs("main", { className: "grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 overflow-hidden", children: [
      /* @__PURE__ */ p.jsxs("section", { className: "lg:col-span-5 flex flex-col overflow-hidden border-r border-zinc-800", children: [
        /* @__PURE__ */ p.jsxs(
          "div",
          {
            role: "tablist",
            "aria-label": "Puzzle Sidebar Tabs",
            className: "grid shrink-0 grid-cols-2 border-b border-zinc-800 bg-zinc-900/80 p-1 gap-1",
            children: [
              /* @__PURE__ */ p.jsxs(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": X === "editor",
                  onClick: () => ce("editor"),
                  className: `inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${X === "editor" ? "bg-amber-500 text-zinc-950 shadow-sm" : "text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-100"}`,
                  children: [
                    /* @__PURE__ */ p.jsx(d2, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ p.jsx("span", { children: "Editor" })
                  ]
                }
              ),
              /* @__PURE__ */ p.jsxs(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": X === "design",
                  onClick: () => ce("design"),
                  className: `inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${X === "design" ? "bg-amber-500 text-zinc-950 shadow-sm" : "text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-100"}`,
                  children: [
                    /* @__PURE__ */ p.jsx(Jx, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ p.jsx("span", { children: "Design" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ p.jsx("div", { className: "flex-1 overflow-y-auto p-4", children: X === "editor" ? /* @__PURE__ */ p.jsx(
          E2,
          {
            preset: v,
            onChange: xa,
            onPickBackgroundImage: c,
            hideThemeSection: !0
          }
        ) : /* @__PURE__ */ p.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ p.jsx(
            L2,
            {
              activeThemeId: v.themeId,
              customCssVars: v.customCssVars,
              onSelectTheme: (A) => xa({ ...v, themeId: A }, !1),
              onChangeColorOverrides: (A) => xa({ ...v, customCssVars: A }, !1),
              onResetColorOverrides: () => xa({ ...v, customCssVars: {} }, !1)
            }
          ),
          /* @__PURE__ */ p.jsxs("section", { className: "rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 space-y-2", children: [
            /* @__PURE__ */ p.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ p.jsx("h3", { className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300", children: "Background Image" }),
              v.backgroundImageUrl && /* @__PURE__ */ p.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => xa({ ...v, backgroundImageUrl: "" }, !1),
                  className: "text-[11px] text-zinc-400 hover:text-zinc-100",
                  children: "Clear"
                }
              )
            ] }),
            /* @__PURE__ */ p.jsx("p", { className: "text-[11px] text-zinc-400", children: "Optional https:// URL or Foundry relative asset path overlaid behind the puzzle board." }),
            /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ p.jsx(
                "input",
                {
                  type: "text",
                  placeholder: "https://... or worlds/my-world/assets/vault.webp",
                  value: v.backgroundImageUrl,
                  onChange: (A) => xa(
                    { ...v, backgroundImageUrl: A.target.value },
                    !1
                  ),
                  className: "flex-1 min-w-0 rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-amber-500 focus:outline-none"
                }
              ),
              /* @__PURE__ */ p.jsxs(
                "button",
                {
                  type: "button",
                  onClick: async () => {
                    const A = await c(v.backgroundImageUrl);
                    A !== null && xa(
                      { ...v, backgroundImageUrl: A },
                      !1
                    );
                  },
                  title: "Browse Foundry Files",
                  className: "inline-flex shrink-0 items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-400 hover:text-amber-200",
                  children: [
                    /* @__PURE__ */ p.jsx(Uc, { className: "w-3.5 h-3.5" }),
                    " Browse"
                  ]
                }
              )
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ p.jsxs("section", { className: "lg:col-span-7 flex flex-col overflow-y-auto bg-zinc-950 p-5", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
          /* @__PURE__ */ p.jsxs("div", { className: "inline-flex rounded-lg border border-zinc-800 bg-zinc-900 p-0.5", children: [
            /* @__PURE__ */ p.jsxs(
              "button",
              {
                type: "button",
                onClick: () => Ee("player"),
                className: `inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition ${fe === "player" ? "bg-amber-500 text-zinc-950" : "text-zinc-400 hover:text-zinc-100"}`,
                children: [
                  /* @__PURE__ */ p.jsx(Vx, { className: "w-3.5 h-3.5" }),
                  " Player View"
                ]
              }
            ),
            /* @__PURE__ */ p.jsxs(
              "button",
              {
                type: "button",
                onClick: () => Ee("gm"),
                className: `inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition ${fe === "gm" ? "bg-amber-500 text-zinc-950" : "text-zinc-400 hover:text-zinc-100"}`,
                children: [
                  /* @__PURE__ */ p.jsx(o2, { className: "w-3.5 h-3.5" }),
                  " GM View"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ p.jsxs(
            "button",
            {
              type: "button",
              onClick: () => O(Nt(v)),
              className: "inline-flex items-center gap-1.5 rounded border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300 hover:border-amber-400",
              children: [
                /* @__PURE__ */ p.jsx(qd, { className: "w-3.5 h-3.5" }),
                " Reset Preview"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ p.jsx("div", { className: "mx-auto w-full max-w-2xl", children: /* @__PURE__ */ p.jsx(
          A2,
          {
            preset: v,
            session: M,
            viewMode: fe,
            onAction: Ye
          }
        ) })
      ] })
    ] }),
    Dt && /* @__PURE__ */ p.jsx(
      C2,
      {
        currentPreset: v,
        onApplyPreset: (A) => {
          ae.push(v), z(A), D(A.archetype), K(A.difficulty), O(Nt(A)), q(!0), Q(`Applied LLM puzzle "${A.title}".`);
        },
        onClose: () => jt(!1)
      }
    ),
    ee && /* @__PURE__ */ p.jsx(
      S2,
      {
        records: Ma,
        activeId: m,
        title: "World Puzzle Library",
        emptyMessage: 'No puzzles saved in this world yet. Click "Save *" in the top bar or import JSON.',
        onSelect: (A, ge) => {
          if (!Ne()) return;
          const Ue = u.find(
            (dt) => dt.id === ge || dt.preset.id === A.id
          );
          Ue ? re(Ue) : (ae.clear(), g(ge), z(A), y({}), D(A.archetype), K(A.difficulty), O(Nt(A)), q(!1));
        },
        onDuplicate: (A) => void Cn(A),
        onDelete: (A) => void Ni(A),
        onImportPresets: (A) => void Vr(A),
        onClose: () => Pe(!1)
      }
    )
  ] });
}
let bc = null, Ia = null;
function q2(s) {
  class i extends s {
    constructor(u) {
      super({
        id: "puzzle-forge-studio"
      });
      Na(this, "initialPuzzleId");
      Na(this, "externalSelectHandler", null);
      this.initialPuzzleId = (u == null ? void 0 : u.initialPuzzleId) ?? null;
    }
    selectPuzzle(u) {
      var f;
      this.initialPuzzleId = u, (f = this.externalSelectHandler) == null || f.call(this, u);
    }
    getStyles() {
      return [{ id: "pf-studio-css", css: yx }];
    }
    getTailwindPropertiesStyleId() {
      return "pf-tw-properties";
    }
    mountContent(u) {
      const f = bx.createRoot(u);
      return f.render(
        dx.createElement(H2, {
          initialPuzzleId: this.initialPuzzleId,
          onRegisterExternalSelect: (m) => {
            this.externalSelectHandler = m;
          },
          onPickBackgroundImage: async (m) => {
            var v;
            const g = ba();
            return g != null && g.filePicker ? g.filePicker.open({
              type: "image",
              current: m || ""
            }) : ((v = ui.notifications) == null || v.warn("Tabletop Artifacts FilePicker is unavailable."), null);
          }
        })
      ), () => {
        this.externalSelectHandler = null, f.unmount();
      };
    }
    async _onClose(u) {
      Ia === this && (Ia = null), await super._onClose(u);
    }
  }
  return Na(i, "DEFAULT_OPTIONS", {
    id: "puzzle-forge-studio",
    classes: ["ta-studio-window", "puzzle-forge-studio-window"],
    tag: "div",
    window: {
      title: "Puzzle Forge Studio",
      icon: "fa-solid fa-puzzle-piece",
      resizable: !0,
      minimizable: !0
    },
    position: {
      width: 1280,
      height: 820
    }
  }), i;
}
function B2() {
  if (bc) return bc;
  const s = ba();
  return s != null && s.ArtifactStudioShell ? (bc = q2(s.ArtifactStudioShell), bc) : null;
}
function Cg(s = null) {
  var o, u, f;
  if (!((o = game.user) != null && o.isGM)) {
    (u = ui.notifications) == null || u.warn("Only the GM can open Puzzle Forge Studio.");
    return;
  }
  if (Ia != null && Ia.rendered) {
    s && Ia.selectPuzzle(s), typeof Ia.bringToFront == "function" ? Ia.bringToFront() : Ia.render({ force: !1 });
    return;
  }
  const i = B2();
  if (!i) {
    (f = ui.notifications) == null || f.error(
      "Tabletop Artifacts Lib (>= 1.3.0) must be enabled to open Puzzle Forge Studio."
    );
    return;
  }
  const c = new i({ initialPuzzleId: s });
  Ia = c, c.render({ force: !0 });
}
function sg(s = null) {
  Cg(s);
}
Hooks.once("init", () => {
  X1();
});
Hooks.once("ready", async () => {
  const s = ba();
  if (!s) {
    ui.notifications.error(
      `Puzzle Forge requires "${Jd}" (>= 1.1.0) to be installed and enabled.`
    );
    return;
  }
  if (game.user.isGM)
    try {
      await P1();
    } catch (c) {
      console.error(`[${Zt}] Legacy journal migration failed`, c);
    }
  _g(), W1({
    onLaunch: (c) => {
      rx({
        puzzleId: c.puzzleId,
        mode: c.mode,
        sessionOwnerId: c.sessionOwnerId,
        preset: c.preset,
        session: c.session
      });
    },
    onSync: (c) => {
      sx(c.puzzleId, c.sessionOwnerId, c.preset, c.session);
    },
    onClose: (c) => {
      cx(dl(c) ?? void 0);
    }
  }), ax(), s.toolbar.registerTool({
    id: Zt,
    label: "Puzzle Forge",
    icon: "fa-solid fa-puzzle-piece",
    description: "Author, manage & launch interactive tabletop puzzles",
    order: 20,
    gmOnly: !0,
    onClick: () => sg()
  });
  const i = game.modules.get(Zt);
  i && (i.api = {
    openManager: sg,
    openStudio: Cg,
    listPuzzles: Ar,
    importJson: J1,
    launch: kg
  });
});
export {
  sg as openPuzzleForgeManager
};