// Furnace card: a Home Assistant Lovelace card that draws a boiler (CO) with a 4-way mixing valve, the heating pump on
// the hot side of the valve, the underfloor heating in the house and the hot water tank (CWU) with its zone valve and electric heater.
// Pipes are coloured by temperature. The pump and the fire have no entities: they follow the boiler supply temperature
// with thresholds from the config.
const CARD_VERSION = "1.10.0";

const I18N = {
  pl: {
    title: "Kotłownia", outdoor: "Zewnętrzna", boiler_supply: "zasilanie kotła", boiler_return: "powrót kotła",
    supply: "zasilanie CO", return: "powrót CO", valve: "zawór 4D", pump: "Pompa CO", flue: "spaliny", fan: "wentylator", battery: "magazyn energii", washer: "Pralka", dryer: "Suszarka", ev: "Ładowanie auta", done: "zakończone {m} min temu",
    boiler: "Kocioł CO", burning: "pali się", out: "wygaszony", alarm: "Alarm kotła", fuel_low: "Mało paliwa", night: "Tryb nocny",
    thermostat: "termostat", hotwater: "CWU", hw_valve_1: "zawór", hw_valve_2: "CWU", heater: "grzałka", pv1: "Falownik 1", pv2: "Falownik 2", pv3: "Falownik 3", pv_total: "razem", grid: "Sieć",
    no_flow: "brak przepływu",
  },
  en: {
    title: "Boiler room", outdoor: "Outdoor", boiler_supply: "boiler supply", boiler_return: "boiler return",
    supply: "heating supply", return: "heating return", valve: "4-way valve", pump: "Heating pump", flue: "flue gas", fan: "fan", battery: "battery", washer: "Washer", dryer: "Dryer", ev: "EV charging", done: "finished {m} min ago",
    boiler: "Boiler", burning: "burning", out: "out", alarm: "Boiler alarm", fuel_low: "Low fuel", night: "Night mode",
    thermostat: "thermostat", hotwater: "DHW", hw_valve_1: "DHW", hw_valve_2: "valve", heater: "heater", pv1: "Inverter 1", pv2: "Inverter 2", pv3: "Inverter 3", pv_total: "total", grid: "Grid",
    no_flow: "no flow",
  },
};

const EDITOR_I18N = {
  pl: {
    title: "Tytuł", layout: "Układ (auto: poziomy od 760 px)", language: "Język", entities: "Encje", logic: "Pompa i palenie (z temperatury)", scale: "Skala kolorów",
    boiler_supply: "Zasilanie kotła", boiler_return: "Powrót kotła", supply: "Zasilanie CO (za zaworem 4D)",
    return: "Powrót CO", hotwater: "Temperatura CWU", hotwater_valve: "Zawór CWU", heater: "Grzałka CWU",
    room: "Temperatura w domu", outdoor: "Temperatura zewnętrzna", grid: "Sieć – moc (+ pobór)", grid_invert: "Odwróć kierunek sieci",
    weather: "Pogoda (ikona)", pv1: "Falownik 1 – moc", pv2: "Falownik 2 – moc", pv3: "Falownik 3 – moc",
    pv: "Fotowoltaika", pv1_name: "Falownik 1 – podpis", pv2_name: "Falownik 2 – podpis", pv3_name: "Falownik 3 – podpis",
    pv1_max: "Falownik 1 – moc maks. (kW)", pv2_max: "Falownik 2 – moc maks. (kW)", pv3_max: "Falownik 3 – moc maks. (kW)", valve: "Zawór 4D – pozycja %",
    thermostat: "Termostat (temperatura zadana)", pump_on: "Pompa CO włącza się od (°C zasilania kotła)",
    pump_hysteresis: "Histereza pompy (°C)", burning_on: "Pali się od (°C zasilania kotła)",
    burning_hysteresis: "Histereza palenia (°C)", min_temp: "Kolor: minimum (°C)", max_temp: "Kolor: maksimum (°C)",
    valve_step: "Krok zaworu 4D (%)", pump: "Pompa CO (puste: z temperatury zasilania kotła)", flue: "Temperatura spalin",
    burner: "Stan kotła (puste: z temperatury zasilania kotła)", burner_states: "Stany kotła oznaczające palenie",
    alarm: "Alarm kotła (wykrzyknik, gdy włączony)", fuel_low: "Mało paliwa (wskaźnik w palenisku)",
    night: "Tryb nocny (puste: z presetu termostatu)", night_presets: "Presety termostatu oznaczające noc",
    burner_idle_states: "Stany kotła oznaczające żar (nadzór)",
    fan: "Wentylator (%)", battery_soc: "Magazyn energii – naładowanie %", battery_power: "Magazyn energii – moc (+ ładowanie)",
    battery_invert: "Odwróć kierunek magazynu", appliances: "Odbiorniki w domu", washer: "Pralka", dryer: "Suszarka",
    ev_power: "Ładowanie auta – moc", consumption: "Zużycie domu – moc (puste: PV + sieć − ładowanie magazynu)",
    appliance_states: "Stany tekstowe oznaczające pracę", appliance_power_on: "Praca od mocy (W)",
    appliance_done_minutes: "Znacznik zakończenia przez (min)",
  },
  en: {
    title: "Title", layout: "Layout (auto: landscape from 760 px)", language: "Language", entities: "Entities", logic: "Pump and fire (from temperature)", scale: "Colour scale",
    boiler_supply: "Boiler supply", boiler_return: "Boiler return", supply: "Heating supply (after the 4-way valve)",
    return: "Heating return", hotwater: "Hot water temperature", hotwater_valve: "Hot water valve",
    heater: "Hot water heater", room: "Indoor temperature", outdoor: "Outdoor temperature", grid: "Grid power (+ import)", grid_invert: "Invert grid direction",
    weather: "Weather (icon)",
    pv1: "Inverter 1 – power", pv2: "Inverter 2 – power", pv: "Photovoltaics", pv1_name: "Inverter 1 – label",
    pv1_max: "Inverter 1 – max power (kW)", pv2_max: "Inverter 2 – max power (kW)",
    pv2_name: "Inverter 2 – label", pv3: "Inverter 3 – power", pv3_name: "Inverter 3 – label",
    pv3_max: "Inverter 3 – max power (kW)",
    valve: "4-way valve – position %", thermostat: "Thermostat (setpoint)",
    pump_on: "Heating pump starts at (°C boiler supply)", pump_hysteresis: "Pump hysteresis (°C)",
    burning_on: "Burning from (°C boiler supply)", burning_hysteresis: "Burning hysteresis (°C)",
    min_temp: "Colour: minimum (°C)", max_temp: "Colour: maximum (°C)", valve_step: "4-way valve step (%)",
    pump: "Heating pump (empty: from the boiler supply temperature)", flue: "Flue gas temperature",
    burner: "Boiler state (empty: from the boiler supply temperature)", burner_states: "Boiler states that mean burning",
    alarm: "Boiler alarm (exclamation mark while on)", fuel_low: "Low fuel (gauge in the fire box)",
    night: "Night mode (empty: from the thermostat preset)", night_presets: "Thermostat presets that mean night",
    burner_idle_states: "Boiler states that mean embers (supervision)",
    fan: "Fan (%)", battery_soc: "Battery – charge %", battery_power: "Battery – power (+ charging)",
    battery_invert: "Invert battery direction", appliances: "Home appliances", washer: "Washer", dryer: "Dryer",
    ev_power: "EV charging – power", consumption: "House consumption – power (empty: PV + grid − battery charging)",
    appliance_states: "Text states that mean running", appliance_power_on: "Running from power (W)",
    appliance_done_minutes: "Show the finished mark for (min)",
  },
};

const ENTITY_KEYS = ["grid", "weather", "pv1", "pv2", "pv3", "boiler_supply", "boiler_return", "supply", "return", "hotwater", "hotwater_valve", "heater",
  "room", "outdoor", "valve", "thermostat", "pump", "flue", "burner", "alarm", "fuel_low", "night", "fan", "battery_soc", "battery_power", "washer", "dryer", "ev_power", "consumption"];

const DEFAULTS = {
  pump_on: 40, pump_hysteresis: 2, burning_on: 45, burning_hysteresis: 2, min_temp: 20, max_temp: 80, valve_step: 5,
  pv1_max: 10, pv2_max: 10, pv3_max: 10, appliance_power_on: 5, appliance_done_minutes: 60,
};

const ON_STATES = ["on", "open", "opening"];
const OFF = "var(--disabled-color, #c4c7cc)";
// Colour stops as fractions of min_temp..max_temp (20..80 °C: blue 20, cyan 35, green 45, yellow 55, orange 65, red 80)
const STOPS = [[0, [37, 99, 235]], [0.25, [6, 182, 212]], [0.4167, [34, 197, 94]], [0.5833, [234, 179, 8]],
  [0.75, [249, 115, 22]], [1, [220, 38, 38]]];

function tcol(t, min, max) {
  if (!Number.isFinite(t)) return OFF;
  const f = Math.min(1, Math.max(0, (t - min) / (max - min)));
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [a, ca] = STOPS[i];
    const [b, cb] = STOPS[i + 1];
    if (f <= b) {
      const k = (f - a) / (b - a);
      const c = ca.map((x, j) => Math.round(x + (cb[j] - x) * k));
      return `rgb(${c[0]},${c[1]},${c[2]})`;
    }
  }
  return "rgb(220,38,38)";
}

const PUMP_VANES = [0, 90, 180, 270]
  .map((r) => `<path d="M0,0 C5,-2 8,-7 8,-12 C3,-10 1,-5 0,0 Z" transform="rotate(${r})"/>`).join("");
// Underfloor heating coil: in from the supply on the left wall (y 170), meanders right in vertical loops, out to the
// return on the right wall (y 200).
const FLOOR_COIL = (() => {
  let d = "M316,170 H320 Q324,170 324,174 V206";
  let x = 324;
  for (let i = 1; i < 16; i++) {
    const down = i % 2 === 0;
    d += down ? ` A4,4 0 0 1 ${x + 8},184 V206` : ` A4,4 0 0 0 ${x + 8},206 V184`;
    x += 8;
  }
  // 16 columns end going up at x 444; the last one runs down to the outlet
  return `${d} A4,4 0 0 1 ${x + 8},184 V196 Q${x + 8},200 ${x + 12},200 H472`;
})();
// Wavy ring around the dryer drum (12 waves, radius 7.5 ± 0.7 around the door centre 15,22); it turns while drying.
const WAVY_RING = Array.from({ length: 97 }, (_, i) => {
  const a = (i / 96) * 2 * Math.PI, r = 7.5 + 0.7 * Math.sin(12 * a);
  return `${i ? "L" : "M"}${(15 + r * Math.cos(a)).toFixed(2)},${(22 + r * Math.sin(a)).toFixed(2)}`;
}).join("") + "Z";
const APPLIANCE = (key, y) => `
    <g id="grp-${key}" class="appl click" data-entity="${key}" transform="translate(436,${y})"><title id="title-${key}"></title>
      <rect width="30" height="36" rx="3" class="box" stroke-width="1.5"/>
      <path d="M0,8 H30" class="outline-stroke" stroke-width="1"/>
      <circle cx="6" cy="4.5" r="1.8" class="appl-led"/>
      <rect x="15" y="3" width="11" height="3" rx="1" class="frame-fill" fill-opacity=".5"/>
      <circle cx="15" cy="22" r="10" class="appl-door appl-${key}" stroke-width="1.5"/>
      <g id="done-${key}" class="hidden" transform="translate(29,3)">
        <circle r="6.5" fill="#188038" class="done-badge"/>
        <path d="M-3.2,0.2 L-1,2.6 L3.4,-2.2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      ${key === "washer"
        // water in the lower half of the door
        ? `<path d="M7,23 q2,-1.6 4,0 t4,0 t4,0 t4,0 A8,8 0 0 1 7,23 Z" class="appl-mark water"/>`
        // wavy drum ring, turns while drying
        : `<path d="${WAVY_RING}" class="appl-ring"/>`}
    </g>`;
const SUN_RAYS = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4;
  const p = (r) => `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
  return `<path d="M${p(12)} L${p(16)}"/>`;
}).join("");
// PV field on the left roof slope: top edge follows the slope 3 px below it, bottom at y=79, x 330..382 (left of the
// gable window). Module grid: 4 columns, rows parallel to the slope, clipped to the field.
const PV_FIELD = "330,69.5 382,39 382,79 330,79";
const PV_GRID = [343, 356, 369].map((x) => `M${x},30 V80`).join(" ") + " " +
  [1, 2, 3, 4].map((k) => `M330,${69.5 + 10 * k} L382,${39 + 10 * k}`).join(" ");
// Weather icons (50 x 60 box) for the HA weather conditions.
const WX_CLOUD = "M14,44 a9,9 0 0 1 5,-16 a12,12 0 0 1 22,3 a8,8 0 0 1 2,15 h-26 a7,7 0 0 1 -3,-2 z";
const wxSun = (x, y, r) => `<g fill="#fbbc04" stroke="#fbbc04" stroke-width="2" stroke-linecap="round">` +
  Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const p = (d) => `${(x + d * Math.cos(a)).toFixed(1)},${(y + d * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${p(r + 3)} L${p(r + 7)}"/>`;
  }).join("") + `<circle cx="${x}" cy="${y}" r="${r}" stroke="none"/></g>`;
const wxMoon = (x, y) => `<path d="M${x + 4},${y - 11} A11,11 0 1 0 ${x + 11},${y + 6} A9,9 0 0 1 ${x + 4},${y - 11} Z" fill="#fde68a" stroke="#d6b44a" stroke-width="1"/>`;
const wxCloud = (fill = "#fff", dx = 0, dy = 0) =>
  `<path d="${WX_CLOUD}" transform="translate(${dx},${dy})" fill="${fill}" stroke="#9aa0a6" stroke-width="1.5"/>`;
const wxDrops = (n) => [18, 28, 38, 23, 33].slice(0, n).map((x, i) =>
  `<path d="M${x},${i < 3 ? 50 : 55} l-3,6" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round"/>`).join("");
const wxSnow = [17, 27, 37].map((x, i) => `<circle cx="${x}" cy="${i === 1 ? 56 : 53}" r="2" fill="#60a5fa"/>`).join("");
const WX_BOLT = '<path d="M28,38 L21,51 H27 L24,60 L35,45 H29 L32,38 Z" fill="#fbbc04" stroke="#b45309" stroke-width=".8"/>';
const WX_FOG = '<path d="M10,51 H44 M14,57 H40" stroke="#9aa0a6" stroke-width="2.5" stroke-linecap="round"/>';
const WX_WIND = '<path d="M6,22 H30 a5,5 0 1 0 -5,-5 M6,30 H40 a5,5 0 1 1 -5,5 M10,38 H26" fill="none" stroke="#9aa0a6" stroke-width="2.5" stroke-linecap="round"/>';
function weatherIcon(cond, night) {
  const behind = night ? wxMoon(22, 22) : wxSun(22, 24, 9);
  const grey = wxCloud("#cfd4da", 8, -9);
  switch (cond) {
    case "sunny": return wxSun(26, 28, 11);
    case "clear-night": return wxMoon(26, 28);
    case "partlycloudy": return behind + wxCloud();
    case "cloudy": return grey + wxCloud();
    case "rainy": return grey + wxCloud() + wxDrops(3);
    case "pouring": return grey + wxCloud("#b8bec6") + wxDrops(5);
    case "snowy": return grey + wxCloud() + wxSnow;
    case "snowy-rainy": return grey + wxCloud() + wxDrops(2) + wxSnow;
    case "hail": return grey + wxCloud() + wxSnow.replace(/#60a5fa/g, "#cbd5e1");
    case "lightning": return grey + wxCloud("#b8bec6") + WX_BOLT;
    case "lightning-rainy": return grey + wxCloud("#b8bec6") + wxDrops(2) + WX_BOLT;
    case "fog": return wxCloud() + WX_FOG;
    case "windy": return WX_WIND;
    case "windy-variant": return wxCloud("#fff", 4, -6) + WX_WIND.replace("M6,22", "M6,44").replace("M6,30", "M6,50").replace("M10,38", "M10,56");
    default: return behind + wxCloud();
  }
}

const PV_COLORS = ["#c026d3", "#4f8ff7", "#14b8a6"];
const MINUS = '<circle r="18"/><path d="M-8,0 H8"/>';
const PLUS = '<circle r="18"/><path d="M-8,0 H8 M0,-8 V8"/>';
// Material Design Icons (mdi:thermostat, mdi:flash), 24×24
const MDI_THERMOSTAT = "M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";
const MDI_FLASH = "M7,2V13H10V22L17,10H13L17,2H7Z";
const MDI_FAN = "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";
// states of a text boiler entity that mean "burning" when burner_states is not set
const APPLIANCE_STATES = ["on", "true", "run", "running", "wash", "washing", "rinse", "rinsing", "spin", "spinning", "dry",
  "drying", "pranie", "płukanie", "wirowanie", "suszenie", "praca", "w toku"];
const BURNER_STATES = ["on", "true", "praca", "pali się", "burning", "heating", "work", "running"];
// boiler states that mean only embers (no flame) when burner_idle_states is not set
const IDLE_STATES = ["nadzór", "podtrzymanie", "supervision"];
// climate preset_mode values that mean night when night_presets is not set
const NIGHT_PRESETS = ["sleep", "night", "noc"];
// crescent moon, 24×24 like the MDI icons
const MOON = "M14.5,2.5 A9.5,9.5 0 1 0 21.5,15.5 A7.5,7.5 0 0 1 14.5,2.5 Z";

// Coil inside the horizontal tank: vertical loops over the whole length, in on the left, out on the right.
const COIL = (() => {
  let d = "M336,330 H346";
  for (let i = 0; i < 11; i++) {
    const down = i % 2 === 0;
    d += down ? " V358" : " V330";
    if (i < 10) d += down ? " a5.5,5.5 0 0 0 11,0" : " a5.5,5.5 0 0 1 11,0";
  }
  return `${d} H476`;
})();

// Two arrangements of the same drawing (same element ids, so _update() does not care which one is shown):
//   portrait  – 500 wide: boiler bottom left, house top right, hot water tank under the house
//   landscape – 680 wide: boiler left next to the 4-way valve and the pump, house with the tank under it
// Groups (boiler, house with PV, tank) are drawn once in portrait coordinates and moved with `translate`.
// 4D ports: N = boiler supply in, W = boiler return out, E = heating supply out (to the pump), S = heating return in.
const LAYOUTS = {
  portrait: {
    viewBox: "0 -80 500 595", boiler: [0, 0], house: [0, 0], tank: [0, 0],
    pipes: {
      boiler_supply: "M40,330 V110 H190 V150", boiler_return: "M170,170 H80 V330", supply: "M210,170 H316",
      hw_supply: "M300,170 V330 H336", hw_return: "M476,358 H488", ret: "M472,200 H488 V450 H190 V190",
    },
    valBoilerSupply: [115, 101], valBoilerReturn: [125, 159], valve: [190, 170],
    valvePill: [190, 220], pump: [264, 170], valSupply: [213, 201], valReturn: [202, 425],
    hwValve: [300, 288, -90], hwPill: [240, 288], hwLbl: [240, 314], legend: [184, 494], ev: [0, -2],
  },
  landscape: {
    viewBox: "0 -104 680 560", boiler: [14, -110], house: [174, -20], tank: [174, -20],
    pipes: {
      boiler_supply: "M54,220 V90 H280 V130", boiler_return: "M260,150 H94 V220", supply: "M300,150 H490",
      hw_supply: "M450,150 V310 H510", hw_return: "M650,338 H662", ret: "M646,180 H662 V420 H280 V170",
    },
    valBoilerSupply: [167, 81], valBoilerReturn: [177, 139], valve: [280, 150],
    valvePill: [280, 192], pump: [380, 150], valSupply: [303, 141], valReturn: [294, 397],
    hwValve: [450, 268, -90], hwPill: [390, 268], hwLbl: [390, 294], legend: [330, 444], ev: [10, -22],
  },
};

// EV charging cable: from the left insulator down the power pole, along the ground to the nose of the car. Pole
// points are house-local, the car end EV-group-local.
function evLine(L) {
  const hx = L.house[0], hy = L.house[1], ex = L.ev[0] + 111, ey = L.ev[1] + 47;
  const px = hx + 198, gy = hy + 63;
  return `M${hx + 189.5},${hy + 8.5} Q${px},${hy + 10} ${px},${hy + 16} V${gy - 7} Q${px},${gy} ${px - 7},${gy}`
    + ` H${ex + 10} Q${ex + 3},${gy} ${ex + 2},${gy - 6} Q${ex + 1.5},${ey + 3} ${ex},${ey}`;
}

// Inverter gauges above the house (house coordinates): label baseline y, bar below it. The first row cannot go
// higher (portrait viewBox top is -80); with three rows the bars are thinner and the total sits lower, above the
// roof apex (y=28).
function pvRows(three) {
  const [ys, barDy, barH, divY, totalY] = three ? [[-68, -44, -20], 5, 5, -2, 16] : [[-68, -37], 7, 6, -14, 9];
  return ys.map((y, i) => `
    <g id="row-pv${i + 1}" class="click" data-entity="pv${i + 1}">
      <text id="lbl-pv${i + 1}" x="312" y="${y}" class="lbl"></text>
      <text id="val-pv${i + 1}" x="476" y="${y}" text-anchor="end" class="val"></text>
      <rect x="312" y="${y + barDy}" width="164" height="${barH}" rx="${barH / 2}" class="pv-track"/>
      <rect id="bar-pv${i + 1}" x="312" y="${y + barDy}" width="0" height="${barH}" rx="${barH / 2}" fill="${PV_COLORS[i]}"/>
    </g>`).join("") + `
    <g id="pv-total">
      <rect x="312" y="${divY}" width="164" height="1.5" fill="url(#grad-divider)"/>
      <text x="394" y="${totalY}" text-anchor="middle"><tspan class="lbl" data-i18n="pv_total"></tspan><tspan id="val-pv-total" class="val big18" dx="8"></tspan></text>
    </g>`;
}

function buildSvg(L, pv3) {
  const t = ([x, y]) => `translate(${x},${y})`;
  const P = L.pipes;
  return `
<svg viewBox="${L.viewBox}" font-size="13">
  <defs>
    <linearGradient id="grad-rad" x1="0" y1="0" x2="1" y2="0">
      <stop id="grad-rad-in" offset="0"/><stop id="grad-rad-out" offset="1"/>
    </linearGradient>
    <linearGradient id="grad-tank" x1="0" y1="0" x2="1" y2="0">
      <stop id="grad-tank-in" offset="0"/><stop id="grad-tank-out" offset="1"/>
    </linearGradient>
    <linearGradient id="grad-legend"></linearGradient>
    <linearGradient id="grad-divider" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" class="divider-stop" stop-opacity="0"/><stop offset=".5" class="divider-stop" stop-opacity=".55"/>
      <stop offset="1" class="divider-stop" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <g id="grp-outdoor" transform="translate(0,-66)">
    <g id="wx-icon" class="click" data-entity="weather"></g>
    <g class="click" data-entity="outdoor">
      <text x="64" y="20" class="lbl" data-i18n="outdoor"></text>
      <text id="val-outdoor" x="64" y="48" class="val big28"></text>
    </g>
  </g>

  <!-- EV charging under the outdoor temperature: the car facing the power pole, the power below; a check mark after
       charging stops. The charging cable (grp-ev-line) runs down the pole and along the ground to the car. -->
  <g id="grp-ev" class="click" data-entity="ev_power" transform="${t(L.ev)}"><title id="title-ev"></title>
    <!-- car: CC0 silhouette from SVG Repo (svgrepo.com/svg/8636), unchanged apart from the colours, mirrored to face the pole -->
    <g transform="translate(112.25,5.4) scale(-.1724,.1724)" stroke-width="8.7" stroke-linejoin="round">
      <path class="ev-body" d="M51.596,305.781c-0.006-0.321-0.044-0.638-0.044-0.95c0-30.665,24.95-55.607,55.603-55.607 c30.655,0,55.605,24.955,55.605,55.607c0,1.118-0.104,2.208-0.166,3.303c61.037-0.706,127.083-3.647,179.589-6.553 c1.695-29.15,25.876-52.357,55.435-52.357c26.798,0,49.219,19.044,54.457,44.314c38.744-7.546,29.991-24.08,30.597-33.955 c0.649-10.703-14.391-10.703-10.468-21.403c3.928-10.7-0.657-90.584-46.45-101.286c-45.788-10.698-168.131-7.133-211.307,4.995 s-107.942,57.769-117.754,59.2c-9.814,1.425-88.317,28.535-94.858,42.802c-6.546,14.267,6.541,56.348,6.541,56.348 C19.617,302.707,34.374,304.507,51.596,305.781z"/>
      <path class="ev-wheel" d="M107.155,257.066c-26.377,0-47.752,21.392-47.752,47.757c0,0.505,0.06,0.99,0.076,1.486 c0.793,25.676,21.811,46.266,47.685,46.266c25.23,0,45.845-19.588,47.588-44.374c0.078-1.126,0.172-2.235,0.172-3.386 C154.917,278.458,133.532,257.066,107.155,257.066z"/>
      <path class="ev-wheel" d="M397.617,257.066c-25.127,0-45.673,19.429-47.568,44.07c-0.084,1.226-0.185,2.444-0.185,3.694 c0,26.377,21.392,47.753,47.753,47.753c26.381,0,47.757-21.38,47.757-47.753c0-3.435-0.377-6.784-1.066-10.015 C439.707,273.253,420.556,257.066,397.617,257.066z"/>
    </g>
    <path id="ev-bolt" d="${MDI_FLASH}" transform="translate(62,38) scale(.6)" fill="#22c55e"/>
    <text id="val-ev" x="71" y="81" text-anchor="middle" class="val" font-size="15"></text>
    <g id="done-ev" class="hidden" transform="translate(32,30)">
      <circle r="6.5" fill="#188038" class="done-badge"/>
      <path d="M-3.2,0.2 L-1,2.6 L3.4,-2.2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>
  <g id="grp-ev-line">
    <path d="${evLine(L)}" class="wire" fill="none"/>
    <path id="ev-flow" d="${evLine(L)}" class="grid-flow idle" fill="none"/>
  </g>

  <path id="pipe-boiler-supply" class="pipe" d="${P.boiler_supply}"/>
  <path id="pipe-boiler-return" class="pipe" d="${P.boiler_return}"/>
  <path id="pipe-supply" class="pipe" d="${P.supply}"/>
  <path id="pipe-hw-supply" class="pipe" d="${P.hw_supply}"/>
  <path id="pipe-hw-return" class="pipe" d="${P.hw_return}"/>
  <path id="pipe-return" class="pipe" d="${P.ret}"/>
  <g id="flows">
    <path id="flow-boiler-supply" class="flow" d="${P.boiler_supply}"/>
    <path class="flow" d="${P.supply}"/>
    <path id="flow-hw" class="flow" d="${P.hw_supply}"/>
    <path class="flow" d="${P.ret}"/>
    <path id="flow-boiler-return" class="flow" d="${P.boiler_return}"/>
  </g>

  <g id="boiler" transform="${t(L.boiler)}">
    <rect x="94" y="310" width="12" height="20" class="frame-fill"/>
    <g id="smoke" class="smoke">
      <circle cx="104" cy="302" r="3"/><circle cx="111" cy="295" r="4"/><circle cx="120" cy="287" r="5"/>
    </g>
    <!-- flue gas temperature, next to the smoke -->
    <g id="grp-flue" class="click" data-entity="flue"><title data-i18n="flue"></title>
      <text id="val-flue" x="128" y="293" class="val flue"></text>
    </g>
    <rect id="boiler-box" x="6" y="330" width="108" height="180" rx="6" class="box steel" stroke-width="2"/>
    <rect x="14" y="340" width="92" height="42" rx="4" class="outline panel"/>
    <text x="60" y="358" text-anchor="middle" class="title" data-i18n="boiler"></text>
    <text id="st-burner" x="60" y="375" text-anchor="middle" class="lbl"></text>
    <rect x="14" y="390" width="92" height="78" rx="4" fill="#2a1a12" class="outline-stroke"/>
    <g transform="translate(60,464) scale(0.66) translate(-190,-392)">
      <g id="flame" class="flame">
        <path d="M190,392 c-28,0 -38,-22 -28,-44 c6,12 12,14 14,6 c-4,-18 6,-34 18,-44 c-2,16 10,22 16,34 c4,-6 4,-12 2,-18 c14,14 18,34 8,50 c-6,10 -16,16 -30,16 z" fill="#f97316"/>
        <path d="M190,392 c-14,0 -20,-12 -14,-24 c4,6 8,6 8,0 c0,-10 6,-16 12,-22 c0,10 8,14 10,24 c4,12 -4,22 -16,22 z" fill="#fde047"/>
      </g>
    </g>
    <!-- embers instead of the flame while the boiler only smoulders (e.g. "Nadzór") -->
    <g id="embers" class="embers">
      <ellipse cx="60" cy="462" rx="30" ry="5" fill="#451a03"/>
      <ellipse cx="44" cy="459" rx="8" ry="4" fill="#c2410c"/><ellipse cx="60" cy="457" rx="9" ry="4.5" fill="#ea580c"/>
      <ellipse cx="76" cy="459" rx="8" ry="4" fill="#c2410c"/><ellipse cx="52" cy="455" rx="5" ry="2.5" fill="#f59e0b"/>
      <ellipse cx="69" cy="455" rx="5" ry="2.5" fill="#fbbf24"/>
    </g>
    <!-- low fuel: amber gauge pointing at empty in the top left corner of the fire box -->
    <g id="grp-fuel" class="click hidden" data-entity="fuel_low"><title data-i18n="fuel_low"></title>
      <path d="M20,412 A10,10 0 0 1 40,412" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
      <path d="M20,412 A10,10 0 0 1 22.9,404.9" fill="none" stroke="#d93025" stroke-width="3" stroke-linecap="round"/>
      <path d="M30,412 L22.5,406" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      <circle cx="30" cy="412" r="2.2" fill="#fff"/>
    </g>
    <!-- boiler alarm: red warning triangle in the top right corner of the fire box, the boiler frame turns red -->
    <g id="grp-alarm" class="click hidden" data-entity="alarm"><title data-i18n="alarm"></title>
      <g class="alarm-blink">
        <path d="M91,394 L104,416 H78 Z" fill="#d93025" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M91,401 V409" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="91" cy="413" r="1.5" fill="#fff"/>
      </g>
    </g>
    <rect x="14" y="476" width="92" height="26" rx="4" class="outline panel"/>
    <!-- ash door: vent slots instead of a label -->
    <g id="ribs">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${29 + i * 10}" y="482" width="4" height="14" rx="2" class="rib"/>`).join("")}</g>
    <!-- combustion air fan in the ash door instead of the vent slots: spins faster with a higher % -->
    <g id="grp-fan" class="click" data-entity="fan"><title data-i18n="fan"></title>
      <g transform="translate(22,478) scale(.92)"><path id="fan-icon" d="${MDI_FAN}" class="mdi-icon"/></g>
      <text id="val-fan" x="74" y="495" text-anchor="middle" class="val" font-size="15"></text>
    </g>
  </g>
  <!-- pipe temperatures without labels (the colour and position say enough); the name is the hover tooltip -->
  <g class="click" data-entity="boiler_supply"><title data-i18n="boiler_supply"></title>
    <text id="val-boiler-supply" x="${L.valBoilerSupply[0]}" y="${L.valBoilerSupply[1]}" text-anchor="middle" class="val"></text>
  </g>
  <g class="click" data-entity="boiler_return"><title data-i18n="boiler_return"></title>
    <text id="val-boiler-return" x="${L.valBoilerReturn[0]}" y="${L.valBoilerReturn[1]}" text-anchor="middle" class="val"></text>
  </g>

  <g class="click" data-entity="valve" transform="${t(L.valve)}"><title data-i18n="valve"></title>
    <!-- disc split in half, turning with the valve: the hot half joins the boiler supply (N) with the heating supply
         (E) when open and with the boiler return (W) when closed; the other half carries the return water the same
         way. Hot half in the boiler supply colour, the other in the heating return colour. -->
    <circle r="20" class="box" stroke-width="2"/>
    <g id="valve-disc">
      <path id="valve-hot" fill="${OFF}" d="M-14.14,-14.14 A20,20 0 0 1 14.14,14.14 Z"/>
      <path id="valve-cold" fill="${OFF}" d="M14.14,14.14 A20,20 0 0 1 -14.14,-14.14 Z"/>
      <path d="M-14.14,-14.14 L14.14,14.14" class="valve-ring" stroke-width="2.5"/>
    </g>
    <!-- a halo in the card colour separates the ring from the pipes, so it stays visible on dark themes -->
    <circle r="22.5" fill="none" stroke="var(--card-background-color, #fff)" stroke-width="3"/>
    <circle r="20" fill="none" class="valve-ring" stroke-width="2.5"/>
    <circle r="3" class="dot"/>
  </g>
  <!-- slider: the pill with the position slides along the track (drag it or click the track) -->
  <g id="grp-valve" transform="${t(L.valvePill)}">
    <rect x="-94" y="-18" width="188" height="36" fill="transparent"/>
    <rect id="valve-track" x="-66" y="-5" width="132" height="10" rx="5" class="track"/>
    <rect id="valve-fill" x="-66" y="-5" height="10" rx="5"/>
    <g id="valve-thumb">
      <rect x="-26" y="-14" width="52" height="28" rx="14" id="valve-pill" class="thumb"/>
      <text id="val-valve" text-anchor="middle" y="6" fill="#fff" font-weight="bold" font-size="16"></text>
    </g>
  </g>

  <g id="grp-pump" data-entity="pump" transform="${t(L.pump)}"><title data-i18n="pump"></title>
    <circle r="16" fill="#fff" stroke="#5f6368" stroke-width="2"/>
    <g id="impeller">${PUMP_VANES}<circle r="2.5" fill="#fff" stroke="#5f6368"/></g>
  </g>
  <!-- pump state as an ON/OFF pill, like the hot water valve -->
  <g id="grp-pump-pill" data-entity="pump" transform="translate(${L.pump[0]},${L.pump[1] - 32})"><title data-i18n="pump"></title>
    <rect x="-21" y="-11" width="42" height="22" rx="11" id="pump-pill"/>
    <text id="st-pump" text-anchor="middle" y="5" fill="#fff" font-weight="bold" font-size="14"></text>
  </g>
  <g class="click" data-entity="supply">
    <title data-i18n="supply"></title>
    <text id="val-supply" x="${L.valSupply[0]}" y="${L.valSupply[1]}" class="val"></text>
  </g>
  <g class="click" data-entity="return">
    <title data-i18n="return"></title>
    <text id="val-return" x="${L.valReturn[0]}" y="${L.valReturn[1]}" class="val"></text>
  </g>

  <g transform="${t(L.house)}">
  <g id="grp-pv">
    <g id="pv-beams" stroke="#fbbc04" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round" opacity=".8" class="beams">
      <path d="M254,-22 L346,48"/><path d="M250,-14 L334,62"/><path d="M256,-30 L358,30"/>
    </g>
    <g id="pv-sun" transform="translate(238,-34)">
      <g id="pv-rays" stroke-width="2.2" stroke-linecap="round">${SUN_RAYS}</g>
      <circle r="9"/>
    </g>
    <!-- two or three horizontal gauges, a faint divider and the total; three rows sit closer and the total moves
         down towards the roof apex (y=28), so the card keeps its size -->
${pvRows(pv3)}
  </g>

  <!-- power pole with the line to the house; dashes run along the wire (import: to the house, export: to the pole).
       No label: the colour and the direction of the dashes say import / export, the name is the tooltip. -->
  <g id="grp-grid">
    <path id="grid-wire" d="M211,9 Q258,66 316,92" fill="none" class="wire"/>
    <path id="grid-flow" d="M211,9 Q258,66 316,92" fill="none" class="grid-flow"/>
    <g class="pole">
      <path d="M200,2 V62 M196,62 H204"/>
      <path d="M189,10 H211 M192,19 H208" class="pole-arm"/>
      <path d="M200,2 L190,10 M200,2 L210,10" class="pole-brace"/>
      <circle cx="189.5" cy="8.5" r="1.8"/><circle cx="210.5" cy="8.5" r="1.8"/><circle cx="192.5" cy="17.5" r="1.6"/><circle cx="207.5" cy="17.5" r="1.6"/>
    </g>
    <g class="click" data-entity="grid"><title data-i18n="grid"></title>
      <text id="val-grid" x="186" y="40" text-anchor="end" class="val"></text>
    </g>
  </g>
  <!-- battery storage between the pole and the house, under the line: charge level, %, power (▲ charging,
       ▼ discharging); a cable to the house wall carries dashes like the grid line -->
  <g id="grp-battery"><title data-i18n="battery"></title>
    <path id="batt-wire" d="M220,104 V109 H316" fill="none" class="wire"/>
    <path id="batt-flow" d="M220,104 V109 H316" fill="none" class="grid-flow"/>
    <rect x="216" y="69" width="8" height="4" rx="1" class="batt-frame"/>
    <rect x="212" y="72" width="16" height="32" rx="3" class="batt-frame" stroke-width="2"/>
    <rect id="batt-level" x="214.5" width="11" rx="1.5"/>
    <path id="batt-bolt" d="${MDI_FLASH}" transform="translate(215.2,83.2) scale(.4)" fill="#fff"/>
    <g class="click" data-entity="battery_soc"><text id="val-batt-soc" x="234" y="87" class="val" font-size="15"></text></g>
    <g class="click" data-entity="battery_power"><text id="val-batt-power" x="234" y="103" class="lbl" font-size="12" font-weight="bold"></text></g>
  </g>

  <g id="house">
    <rect x="440" y="38" width="16" height="32" class="roof-dark"/>
    <rect x="436" y="34" width="24" height="6" rx="1.5" class="roof-dark"/>
    <path d="M302,82 L394,28 L486,82 Z" class="roof" stroke-width="2" stroke-linejoin="round"/>
    <path d="M394,37 L456,74" fill="none" stroke="#9a3412" stroke-width="1.5" stroke-opacity=".6"/>
    <g id="pv-panels">
      <clipPath id="pv-clip"><polygon points="${PV_FIELD}"/></clipPath>
      <polygon points="${PV_FIELD}" class="pv-module"/>
      <path d="${PV_GRID}" class="pv-grid" clip-path="url(#pv-clip)"/>
      <polygon points="${PV_FIELD}" fill="none" stroke="#93c5fd" stroke-width="1"/>
    </g>
    <circle cx="394" cy="62" r="9" class="glass"/>
    <path d="M394,53 V71 M385,62 H403" class="outline-stroke" stroke-width="1.2"/>
    <rect x="316" y="82" width="156" height="138" rx="4" class="box wall" stroke-width="2"/>
    <!-- underfloor heating: floor slab and the coil, coloured from the supply (left) to the return (right) -->
    <rect x="320" y="176" width="148" height="40" rx="4" fill="url(#grad-rad)" fill-opacity=".22"/>
    <path id="floor-coil" d="${FLOOR_COIL}" fill="none" stroke="url(#grad-rad)" stroke-width="4" stroke-linejoin="round"/>
    <!-- appliances at the right wall: the door lights up while running, the water sloshes, the dryer ring turns -->
    ${APPLIANCE("washer", 132 - 42)}
    ${APPLIANCE("dryer", 132)}
    <!-- consumption from its own sensor, or PV + grid (import positive) - battery charging, at the top of the house -->
    <g id="grp-usage" data-entity="consumption">
      <path id="usage-icon" d="${MDI_FLASH}" transform="translate(360,92) scale(.65)" fill="#f59e0b"/>
      <text id="val-usage" x="402" y="106" text-anchor="middle" class="lbl" font-weight="bold"></text>
    </g>
    <g class="click" data-entity="room">
      <text id="val-room" x="394" y="142" text-anchor="middle" class="val big22"></text>
    </g>
  </g>
  <g id="grp-thermostat" transform="translate(394,256)">
    <g class="click" data-entity="thermostat">
      <path id="sp-icon" d="${MDI_THERMOSTAT}" transform="translate(-10,-31) scale(.85)" class="mdi-icon"><title id="title-sp-icon"></title></path>
    </g>
    <g class="btn" id="btn-sp-down" transform="translate(-56,0)">${MINUS}</g>
    <text id="val-setpoint" class="val click" data-entity="thermostat" text-anchor="middle" y="5"></text>
    <g class="btn" id="btn-sp-up" transform="translate(56,0)">${PLUS}</g>
  </g>
  </g>

  <!-- horizontal tank: name + temperature on top, coil (vertical loops) in the middle, heater at the bottom -->
  <g transform="${t(L.tank)}">
    <g class="click" data-entity="hotwater">
      <rect x="336" y="290" width="140" height="102" rx="36" fill="url(#grad-tank)" fill-opacity=".3" class="outline-stroke" stroke-width="2"/>
      <text x="406" y="312" text-anchor="middle"><tspan class="title" data-i18n="hotwater"></tspan><tspan id="val-hotwater" class="val" dx="8"></tspan></text>
    </g>
    <path id="hw-coil" d="${COIL}" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path id="heater" d="M380,380 l4,-5 l7,10 l7,-10 l7,10 l7,-10 l7,10 l7,-10 l4,5" fill="none" stroke-width="3" stroke-linejoin="round"/>
    <g id="grp-heater" class="click" data-entity="heater" transform="translate(360,402)">
      <path id="heater-icon" d="M11,15H6L13,1V9H18L11,23V15Z" transform="scale(.8)"/>
      <text x="20" y="14" class="lbl" data-i18n="heater"></text>
      <text id="st-heater" x="78" y="14" class="val"></text>
    </g>
  </g>
  <g id="grp-hw-valve">
    <g class="click" data-entity="hotwater_valve" transform="translate(${L.hwValve[0]},${L.hwValve[1]}) rotate(${L.hwValve[2]})">
      <rect x="-7" y="-28" width="14" height="10" rx="2" class="box" stroke-width="1.5"/>
      <path d="M0,-18 V-12" class="outline-stroke" stroke-width="2"/>
      <circle r="12" class="box" stroke-width="2"/>
      <rect id="hw-valve-bore" x="-10" y="-4" width="20" height="8" rx="2"/>
    </g>
    <g id="btn-hw-valve" transform="${t(L.hwPill)}">
      <rect x="-21" y="-11" width="42" height="22" rx="11" id="hw-valve-pill"/>
      <text id="val-hw-valve" text-anchor="middle" y="5" fill="#fff" font-weight="bold" font-size="14"></text>
    </g>
    <text x="${L.hwLbl[0]}" y="${L.hwLbl[1]}" text-anchor="middle" class="lbl click" data-entity="hotwater_valve" font-size="13"><tspan data-i18n="hw_valve_1"></tspan><tspan x="${L.hwLbl[0]}" dy="13" data-i18n="hw_valve_2"></tspan></text>
  </g>

  <g transform="${t(L.legend)}">
    <rect width="130" height="7" rx="2" fill="url(#grad-legend)"/>
    <text id="lg-min" class="lbl" x="0" y="-5" font-size="13"></text>
    <text id="lg-mid" class="lbl" x="65" y="-5" text-anchor="middle" font-size="13"></text>
    <text id="lg-max" class="lbl" x="130" y="-5" text-anchor="end" font-size="13"></text>
    <rect x="150" width="26" height="7" rx="3.5" class="off-fill"/>
    <text class="lbl" x="182" y="7" font-size="13" data-i18n="no_flow"></text>
  </g>
</svg>`;
}

const STYLE = `
  :host { display: block; }
  ha-card { padding: 8px 8px 4px; overflow: hidden; }
  .card-title { padding: 4px 8px 0; font-size: 1.2em; color: var(--primary-text-color); }
  svg { width: 100%; height: auto; display: block; margin: 0 auto; }
  svg.portrait { max-width: 560px; }
  .pipe { fill: none; stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; transition: stroke .4s; }
  .flow { stroke-dasharray: 2 18; stroke-width: 3; stroke: #fff; stroke-opacity: .55; fill: none; stroke-linecap: round;
          animation: flow 1.2s linear infinite; }
  @keyframes flow { to { stroke-dashoffset: -20; } }
  .lbl { fill: var(--secondary-text-color, #5f6368); font-size: 14px; }
  .mdi-icon { fill: var(--secondary-text-color, #5f6368); }
  .val { fill: var(--primary-text-color, #202124); font-size: 16px; font-weight: bold; }
  .big18 { font-size: 20px; }
  .big28 { font-size: 28px; }
  .big22 { font-size: 24px; }
  .title { fill: var(--primary-text-color, #202124); font-size: 16px; font-weight: bold; }
  .box { fill: var(--card-background-color, #fff); stroke: var(--secondary-text-color, #5f6368); }
  .outline { fill: none; stroke: var(--secondary-text-color, #5f6368); stroke-width: 1.5; }
  /* tinted backgrounds mixed with the card colour, so they work in light and dark themes */
  .wall { fill: color-mix(in srgb, #9aa0a6 22%, var(--card-background-color, #fff)); }
  .steel { fill: color-mix(in srgb, #7f97b2 26%, var(--card-background-color, #fff)); }
  .pv-module { fill: #1e3a8a; transition: fill .4s; }
  .pv-module.producing { fill: #2563eb; }
  .pv-track { fill: var(--secondary-text-color, #5f6368); fill-opacity: .18; }
  .divider-stop { stop-color: var(--secondary-text-color, #5f6368); }
  #bar-pv1, #bar-pv2, #bar-pv3 { transition: width .6s ease; }
  /* sun beams run from the sun to the panels, faster with more PV power */
  .beams path { animation: dash8 1s linear infinite; animation-duration: inherit; }
  @keyframes dash8 { to { stroke-dashoffset: -16; } }
  .wire { stroke: var(--secondary-text-color, #5f6368); stroke-width: 1.5; stroke-opacity: .7; }
  .grid-flow { stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 3 11; animation: dash14 1s linear infinite; }
  @keyframes dash14 { to { stroke-dashoffset: -28; } }
  .grid-flow.export { animation-direction: reverse; }
  .grid-flow.idle { display: none; }
  .pole path { stroke: var(--secondary-text-color, #5f6368); stroke-width: 3.5; stroke-linecap: round; fill: none; }
  .pole .pole-arm { stroke-width: 3; }
  .pole .pole-brace { stroke-width: 1.5; }
  .pole circle { fill: var(--secondary-text-color, #5f6368); }
  .pv-grid { stroke: #93c5fd; stroke-width: .8; fill: none; }
  .rib { fill: var(--secondary-text-color, #5f6368); fill-opacity: .7; }
  .panel { fill: var(--card-background-color, #fff); }
  .outline-stroke { stroke: var(--secondary-text-color, #5f6368); }
  .valve-ring { stroke: var(--primary-text-color, #202124); }
  .frame-fill { fill: var(--secondary-text-color, #5f6368); }
  #valve-disc { transform-box: fill-box; transform-origin: center; transition: transform .6s ease; }
  #valve-hot, #valve-cold { transition: fill .6s ease; }
  .dot { fill: var(--primary-text-color, #202124); }
  .smoke { fill: var(--secondary-text-color, #5f6368); fill-opacity: .45; }
  /* boiler out: the smoke stays (the flue gas temperature next to it keeps its place) but is pale, only outlined */
  .embers { animation: glow 2.4s ease-in-out infinite alternate; }
  @keyframes glow { from { opacity: .65; } to { opacity: 1; } }
  #sp-icon.night { fill: #7c8cf0; }
  .smoke.cold { fill-opacity: .08; stroke: var(--secondary-text-color, #5f6368); stroke-opacity: .45; stroke-width: 1; }
  #boiler-box.alarm { stroke: #d93025; stroke-width: 3; }
  .alarm-blink { animation: blink 1.2s ease-in-out infinite alternate; }
  @keyframes blink { from { opacity: 1; } to { opacity: .35; } }
  .batt-frame { fill: var(--card-background-color, #fff); stroke: var(--secondary-text-color, #5f6368); }
  #fan-icon.spin { animation-timing-function: linear; }
  .appl-door { fill: var(--card-background-color, #fff); stroke: var(--secondary-text-color, #5f6368); transition: fill .4s; }
  .appl-mark { fill: var(--secondary-text-color, #5f6368); fill-opacity: .55; }
  .appl.on .appl-mark { fill: #1d4ed8; fill-opacity: .85; }
  .appl-mark.water { transform-origin: 15px 22px; }
  .appl-ring { fill: none; stroke: var(--secondary-text-color, #5f6368); stroke-opacity: .55; stroke-width: 1.2;
               transform-origin: 15px 22px; }
  .appl.on .appl-ring { stroke: #dc2626; stroke-opacity: 1; animation: spin 2s linear infinite; }
  .appl.on .appl-mark.water { animation: slosh 1.4s ease-in-out infinite alternate; }
  @keyframes slosh { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }
  .ev-body { fill: color-mix(in srgb, #1a73e8 16%, var(--card-background-color, #fff)); stroke: var(--secondary-text-color, #5f6368); }
  .ev-wheel { fill: #374151; stroke: var(--card-background-color, #fff); stroke-width: 1.5; }
  .done-badge { stroke: var(--card-background-color, #fff); stroke-width: 1.5; }
  .appl-led { fill: var(--secondary-text-color, #5f6368); fill-opacity: .4; }
  .appl.on .appl-washer { fill: #93c5fd; }
  .appl.on .appl-dryer { fill: #fcd34d; }
  .appl.on .appl-led { fill: #22c55e; fill-opacity: 1; }
  .val.flue { fill: var(--secondary-text-color, #5f6368); font-size: 14px; }
  .roof { fill: #c2410c; stroke: var(--secondary-text-color, #5f6368); }
  .roof-dark { fill: #9a3412; stroke: var(--secondary-text-color, #5f6368); stroke-width: 1.5; }
  .glass { fill: #bfdbfe; stroke: var(--secondary-text-color, #5f6368); stroke-width: 1.5; }
  .off-fill { fill: ${OFF}; }
  .click { cursor: pointer; }
  .click:hover { opacity: .75; }
  .btn { cursor: pointer; }
  .track { fill: #9aa0a6; fill-opacity: .35; }
  .thumb { stroke: var(--card-background-color, #fff); stroke-width: 2; }
  #grp-valve.settable { cursor: pointer; touch-action: none; }
  #grp-valve.settable.dragging { cursor: grabbing; }
  .btn circle { fill: var(--card-background-color, #fff); stroke: var(--primary-color, #1a73e8); stroke-width: 1.5; }
  .btn path { stroke: var(--primary-color, #1a73e8); stroke-width: 3.5; stroke-linecap: round; fill: none; }
  .btn:hover circle { fill: var(--primary-color, #1a73e8); fill-opacity: .15; }
  .hidden { display: none; }
  .spin { transform-box: fill-box; transform-origin: center; animation: spin 1.6s steps(48) infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .flame { transform-box: fill-box; transform-origin: 50% 100%; animation: flick .9s ease-in-out infinite alternate; }
  @keyframes flick { from { transform: scale(1, .92); } to { transform: scale(.94, 1.06); } }
  @media (prefers-reduced-motion: reduce) { .spin, .flame, .appl-mark, .appl-ring, .flow, .grid-flow, .beams path, .alarm-blink, .embers { animation: none; } }
`;

// <ha-form> is lazy-loaded by HA; opening a built-in card editor that uses it makes sure it is defined.
async function loadHaForm() {
  if (customElements.get("ha-form") || !window.loadCardHelpers) return;
  const helpers = await window.loadCardHelpers();
  const card = await helpers.createCardElement({ type: "entities", entities: [] });
  if (card && card.constructor.getConfigElement) await card.constructor.getConfigElement();
}

function pickLang(config, hass) {
  if (config.language) return config.language;
  const l = (hass && (hass.locale?.language || hass.language)) || "en";
  return l.startsWith("pl") ? "pl" : "en";
}

class FurnaceCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("furnace-card-editor");
  }

  static getStubConfig() {
    return { entities: {} };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    if (config.entities !== undefined && (typeof config.entities !== "object" || config.entities === null))
      throw new Error("entities: must be a map of key: entity_id");
    const unknown = Object.keys(config.entities || {}).filter((k) => !ENTITY_KEYS.includes(k));
    if (unknown.length) throw new Error(`Unknown entity keys: ${unknown.join(", ")}`);
    if (config.language && !I18N[config.language]) throw new Error("language: must be pl or en");
    if (config.layout && !["auto", "portrait", "landscape"].includes(config.layout))
      throw new Error("layout: must be auto, portrait or landscape");
    for (const k of ["grid_invert", "battery_invert"])
      if (config[k] !== undefined && typeof config[k] !== "boolean") throw new Error(`${k}: must be true or false`);
    for (const k of ["burner_states", "burner_idle_states", "night_presets"])
      if (config[k] !== undefined && !(Array.isArray(config[k]) || typeof config[k] === "string"))
        throw new Error(`${k}: must be a list of states`);
    for (const k of ["pv1_name", "pv2_name", "pv3_name"])
      if (config[k] !== undefined && typeof config[k] !== "string") throw new Error(`${k}: must be text`);
    for (const k of Object.keys(DEFAULTS))
      if (config[k] !== undefined && !Number.isFinite(Number(config[k]))) throw new Error(`${k}: must be a number`);
    const c = { ...DEFAULTS, ...config, entities: { ...(config.entities || {}) } };
    for (const k of Object.keys(DEFAULTS)) c[k] = Number(c[k]);
    if (c.max_temp <= c.min_temp) throw new Error("max_temp must be greater than min_temp");
    for (const k of ["pv1_max", "pv2_max", "pv3_max"]) if (c[k] <= 0) throw new Error(`${k} must be greater than 0`);
    this._config = c;
    this._pumpOn = undefined;
    this._burning = undefined;
    if (this._root) this._build();
  }

  getCardSize() {
    return 9;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._root) this._build();
    else if (this._lang !== pickLang(this._config, hass)) this._build();
    this._update();
  }

  // Below this card width the portrait drawing is used (phones, narrow columns). The landscape drawing is 680 units
  // wide, so from 760 px on its text is at least as large as in the portrait one (500 units shown up to 560 px).
  _wantedLayout() {
    const l = this._config.layout;
    if (l === "portrait" || l === "landscape") return l;
    const w = this.clientWidth;
    return w && w >= 760 ? "landscape" : "portrait";
  }

  connectedCallback() {
    if (!this._resizeObserver) {
      this._resizeObserver = new ResizeObserver(() => {
        // rebuild outside the observer callback (avoids "ResizeObserver loop" warnings)
        requestAnimationFrame(() => {
          if (this._root && this._config && this._wantedLayout() !== this._layout) this._build();
        });
      });
    }
    this._resizeObserver.observe(this);
  }

  disconnectedCallback() {
    if (this._resizeObserver) this._resizeObserver.disconnect();
  }

  _build() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    this._layout = this._wantedLayout();
    this._lang = pickLang(this._config, this._hass);
    const t = I18N[this._lang];
    const title = this._config.title ?? t.title;
    this._root.innerHTML = `<style>${STYLE}</style><ha-card>${title ? `<div class="card-title"></div>` : ""}${buildSvg(LAYOUTS[this._layout], !!this._config.entities.pv3)}</ha-card>`;
    this._root.querySelector("svg").classList.add(this._layout);
    if (title) this._root.querySelector(".card-title").textContent = title;
    this._root.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t[el.dataset.i18n]; });
    const $ = (id) => this._root.getElementById(id);
    this.$ = $;
    this._wxKey = undefined;

    $("lbl-pv1").textContent = this._config.pv1_name ?? t.pv1;
    $("lbl-pv2").textContent = this._config.pv2_name ?? t.pv2;
    if ($("lbl-pv3")) $("lbl-pv3").textContent = this._config.pv3_name ?? t.pv3;

    const { min_temp: min, max_temp: max } = this._config;
    $("grad-legend").innerHTML = STOPS.map(([f]) =>
      `<stop offset="${f}" stop-color="${tcol(min + f * (max - min), min, max)}"/>`).join("");
    $("lg-min").textContent = `${min}°`;
    $("lg-mid").textContent = `${Math.round((min + max) / 2)}°`;
    $("lg-max").textContent = `${max}°`;

    this._root.querySelectorAll("[data-entity]").forEach((el) => el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const id = this._entityFor(el.dataset.entity);
      if (id) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
    }));
    this._bindValveSlider($("grp-valve"), $("valve-track"));
    $("btn-sp-down").addEventListener("click", () => this._stepSetpoint(-1));
    $("btn-sp-up").addEventListener("click", () => this._stepSetpoint(1));
    $("btn-hw-valve").addEventListener("click", () => this._toggleHwValve());
    this._pendingValve = this._pendingSp = undefined;
    if (this._hass) this._update();
  }

  // The indoor temperature falls back to a climate thermostat's current temperature.
  _entityFor(key) {
    const e = this._config.entities;
    if (key === "room" && !e.room && this._domain(e.thermostat) === "climate") return e.thermostat;
    if (key === "outdoor" && !e.outdoor) return e.weather;
    return e[key];
  }

  _domain(id) {
    return id ? id.split(".")[0] : undefined;
  }

  _state(key) {
    const id = this._config.entities[key];
    return id && this._hass ? this._hass.states[id] : undefined;
  }

  _num(key) {
    const st = this._state(key);
    if (!st) return NaN;
    const v = parseFloat(st.state);
    return Number.isFinite(v) ? v : NaN;
  }

  _isOn(key) {
    const st = this._state(key);
    return st ? ON_STATES.includes(st.state) : undefined;
  }

  // An appliance runs when its entity is on, its power (W, or kW) is above appliance_power_on, or its text state is
  // one of appliance_states.
  _running(key) {
    const st = this._state(key);
    if (!st) return false;
    const s = String(st.state).trim().toLowerCase();
    if (/^-?\d+(\.\d+)?$/.test(s)) {
      const unit = st.attributes.unit_of_measurement;
      const w = parseFloat(s) * (unit === "kW" ? 1000 : 1);
      return w > (this._config.appliance_power_on ?? DEFAULTS.appliance_power_on);
    }
    const states = [].concat(this._config.appliance_states ?? APPLIANCE_STATES).map((x) => String(x).trim().toLowerCase());
    return ON_STATES.includes(s) || states.includes(s);
  }

  // When the appliance stopped (ms), or NaN. A stop seen by this card is remembered in localStorage, so it survives a
  // reload. Without one, an on/off or text entity that is not running counts as stopped at its last change (it most
  // likely changed from running); a power sensor does not, its value changes all the time.
  _stoppedAt(st, running) {
    const id = st.entity_id, mem = (this._applRunning ||= {}), storeKey = `furnace-card:stopped:${id}`;
    const was = mem[id];
    mem[id] = running;
    if (running) {
      try { localStorage.removeItem(storeKey); } catch (_) { /* storage blocked */ }
      return NaN;
    }
    if (was === true) {
      const at = Date.parse(st.last_changed) || Date.now();
      try { localStorage.setItem(storeKey, String(at)); } catch (_) { /* storage blocked */ }
      return at;
    }
    let stored = NaN;
    try { stored = Number(localStorage.getItem(storeKey) || NaN); } catch (_) { /* storage blocked */ }
    if (Number.isFinite(stored)) return stored;
    if (/^-?\d+(\.\d+)?$/.test(st.state) || ["unavailable", "unknown"].includes(st.state)) return NaN;
    return Date.parse(st.last_changed);
  }

  _fmt(v, digits = 1) {
    if (!Number.isFinite(v)) return "—";
    return `${new Intl.NumberFormat(this._lang, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v)} °C`;
  }

  // Power in kW, whatever unit the sensor reports (W, kW, MW).
  _kw(key) {
    const st = this._state(key);
    const v = st ? parseFloat(st.state) : NaN;
    if (!Number.isFinite(v)) return NaN;
    const unit = st.attributes.unit_of_measurement;
    return unit === "W" ? v / 1000 : unit === "MW" ? v * 1000 : v;
  }

  _fmtKw(v) {
    if (!Number.isFinite(v)) return "—";
    const digits = Math.abs(v) < 10 ? 2 : 1;
    return `${new Intl.NumberFormat(this._lang, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v)} kW`;
  }

  // On at `on` °C, off below `on - hysteresis`; in between keep the last state.
  _threshold(prev, t, on, hyst) {
    if (!Number.isFinite(t)) return false;
    if (t >= on) return true;
    if (t < on - hyst) return false;
    return prev ?? false;
  }

  _valvePos() {
    const st = this._state("valve");
    if (!st) return NaN;
    const d = this._domain(st.entity_id);
    const v = d === "cover" || d === "valve" ? Number(st.attributes.current_position) : parseFloat(st.state);
    return Number.isFinite(v) ? v : NaN;
  }

  _setpoint() {
    const st = this._state("thermostat");
    if (!st) return NaN;
    const v = this._domain(st.entity_id) === "climate" ? Number(st.attributes.temperature) : parseFloat(st.state);
    return Number.isFinite(v) ? v : NaN;
  }

  _update() {
    if (!this._hass || !this._root) return;
    const $ = this.$;
    const c = this._config;
    const e = c.entities;
    const col = (t) => tcol(t, c.min_temp, c.max_temp);
    const t = this._lang && I18N[this._lang];

    const bs = this._num("boiler_supply");
    const br = this._num("boiler_return");
    const sup = this._num("supply");
    const ret = this._num("return");
    const hw = this._num("hotwater");
    // the pump follows its entity when one is set, otherwise the boiler supply temperature
    this._pumpOn = e.pump ? this._isOn("pump") === true : this._threshold(this._pumpOn, bs, c.pump_on, c.pump_hysteresis);
    // the fire follows the boiler state entity when one is set (any text state listed in burner_states),
    // otherwise the boiler supply temperature
    const burnerSt = this._state("burner");
    if (e.burner) {
      const states = [].concat(c.burner_states ?? BURNER_STATES).map((x) => String(x).trim().toLowerCase());
      this._burning = !!burnerSt && states.includes(String(burnerSt.state).trim().toLowerCase());
    } else this._burning = this._threshold(this._burning, bs, c.burning_on, c.burning_hysteresis);
    const lower = (list) => [].concat(list).map((x) => String(x).trim().toLowerCase());
    const smouldering = !this._burning && !!e.burner && !!burnerSt &&
      lower(c.burner_idle_states ?? IDLE_STATES).includes(String(burnerSt.state).trim().toLowerCase());
    const pump = this._pumpOn;
    const hwOpen = e.hotwater_valve ? this._isOn("hotwater_valve") === true : true;
    const hwFlow = pump && hwOpen;

    // pipes
    const pipe = (id, temp, active) => { $(id).style.stroke = active && Number.isFinite(temp) ? col(temp) : OFF; };
    pipe("pipe-boiler-supply", bs, pump);
    pipe("pipe-boiler-return", br, pump);
    pipe("pipe-supply", sup, pump);
    pipe("pipe-hw-supply", sup, hwFlow);
    pipe("pipe-hw-return", ret, hwFlow);
    pipe("pipe-return", ret, pump);
    $("hw-coil").style.stroke = hwFlow && Number.isFinite(sup) ? col(sup) : OFF;
    $("flows").style.display = pump ? "" : "none";
    $("flow-hw").style.display = hwFlow ? "" : "none";
    $("grad-rad-in").setAttribute("stop-color", pump && Number.isFinite(sup) ? col(sup) : OFF);
    $("grad-rad-out").setAttribute("stop-color", pump && Number.isFinite(ret) ? col(ret) : OFF);
    // tank: coil inlet (supply) on the left, outlet (return) on the right; without flow the tank temperature only
    const tankCol = (t) => (Number.isFinite(t) ? col(t) : Number.isFinite(hw) ? col(hw) : OFF);
    $("grad-tank-in").setAttribute("stop-color", hwFlow ? tankCol(sup) : tankCol(hw));
    $("grad-tank-out").setAttribute("stop-color", hwFlow ? tankCol(ret) : tankCol(hw));

    // values
    const val = (id, v, colour = true) => {
      $(id).textContent = this._fmt(v);
      $(id).style.fill = colour && Number.isFinite(v) ? col(v) : "";
    };
    val("val-boiler-supply", bs);
    val("val-boiler-return", br);
    val("val-supply", sup);
    val("val-return", ret);
    val("val-hotwater", hw, false);

    // photovoltaics: the sun shines while any inverter produces
    const pvKeys = ["pv1", "pv2", "pv3"].filter((k) => $(`row-${k}`));
    const pv = pvKeys.map((k) => this._kw(k));
    const producing = pv.some((v) => v > 0.005);
    const pvCount = pvKeys.filter((k) => e[k]).length;
    $("grp-pv").classList.toggle("hidden", !pvCount);
    $("pv-panels").classList.toggle("hidden", !pvCount);
    pvKeys.forEach((k, i) => {
      $(`row-${k}`).classList.toggle("hidden", !e[k]);
      $(`val-${k}`).textContent = this._fmtKw(pv[i]);
      const f = Number.isFinite(pv[i]) ? Math.min(1, Math.max(0, pv[i] / c[`${k}_max`])) : 0;
      $(`bar-${k}`).setAttribute("width", (164 * f).toFixed(1));
    });
    // the total only makes sense with at least two inverters
    const pvTotal = pv.filter(Number.isFinite).reduce((a, b) => a + b, 0);
    $("pv-total").classList.toggle("hidden", pvCount < 2);
    $("val-pv-total").textContent = this._fmtKw(pvTotal);
    $("pv-sun").setAttribute("fill", producing ? "#fbbc04" : OFF);
    $("pv-rays").setAttribute("stroke", producing ? "#fbbc04" : OFF);
    $("pv-beams").style.display = producing ? "" : "none";
    $("pv-beams").style.animationDuration = `${Math.min(4, Math.max(0.3, 2 / Math.max(pvTotal, 0.01))).toFixed(2)}s`;
    this._root.querySelectorAll(".pv-module").forEach((m) => m.classList.toggle("producing", producing));

    // grid: dashes run to the house while importing, back to the pole while exporting; faster with more power
    $("grp-grid").classList.toggle("hidden", !e.grid);
    let grid = this._kw("grid");
    if (c.grid_invert) grid = -grid;
    const flowEl = $("grid-flow");
    const active = Number.isFinite(grid) && Math.abs(grid) >= 0.01;
    flowEl.setAttribute("class", `grid-flow${active ? (grid < 0 ? " export" : "") : " idle"}`);
    flowEl.style.stroke = grid < 0 ? "#22c55e" : "#ef4444";
    flowEl.style.animationDuration = active ? `${Math.min(4, Math.max(0.25, 1.5 / Math.abs(grid))).toFixed(2)}s` : "";
    $("val-grid").textContent = this._fmtKw(Number.isFinite(grid) ? Math.abs(grid) : NaN);
    $("val-grid").style.fill = active ? (grid < 0 ? "#22c55e" : "#ef4444") : "";
    // house consumption: its own sensor, or what the panels give plus what comes from the grid (export lowers it)
    $("grp-usage").classList.toggle("hidden", !e.grid && !e.consumption);
    $("grp-usage").classList.toggle("click", !!e.consumption);
    // battery: + = charging (battery_invert flips it); charging takes power away from the house
    let batt = this._kw("battery_power");
    if (c.battery_invert) batt = -batt;
    const soc = this._num("battery_soc");
    $("grp-battery").classList.toggle("hidden", !e.battery_soc && !e.battery_power);
    const f = Number.isFinite(soc) ? Math.min(1, Math.max(0, soc / 100)) : 0;
    $("batt-level").setAttribute("y", (101.5 - 27 * f).toFixed(1));
    $("batt-level").setAttribute("height", (27 * f).toFixed(1));
    $("batt-level").setAttribute("fill", soc < 20 ? "#ef4444" : soc < 50 ? "#f59e0b" : "#22c55e");
    $("val-batt-soc").textContent = Number.isFinite(soc) ? `${Math.round(soc)}%` : "";
    const battActive = Number.isFinite(batt) && Math.abs(batt) >= 0.01;
    $("batt-bolt").style.display = battActive && batt > 0 ? "" : "none";
    $("val-batt-power").textContent = !e.battery_power ? "" : battActive
      ? `${batt > 0 ? "▲" : "▼"} ${this._fmtKw(Math.abs(batt))}` : this._fmtKw(0);
    $("val-batt-power").style.fill = battActive ? (batt > 0 ? "#22c55e" : "#f59e0b") : "";
    // cable dashes: to the battery while charging, to the house while discharging; faster with more power
    const bFlow = $("batt-flow");
    bFlow.setAttribute("class", `grid-flow${battActive ? (batt > 0 ? " export" : "") : " idle"}`);
    bFlow.style.stroke = batt > 0 ? "#22c55e" : "#f59e0b";
    bFlow.style.animationDuration = battActive ? `${Math.min(4, Math.max(0.25, 1.5 / Math.abs(batt))).toFixed(2)}s` : "";
    $("val-usage").textContent = this._fmtKw(e.consumption ? this._kw("consumption") : Number.isFinite(grid)
      ? Math.max(0, pvTotal + grid - (Number.isFinite(batt) ? batt : 0)) : NaN);
    // the icon sits just left of the centred value (its width changes with the number)
    const usageW = e.grid || e.consumption ? $("val-usage").getComputedTextLength() : 0;
    // appliances at the right wall push the consumption and the room temperature to the left
    const appl = !!(e.washer || e.dryer);
    const cx = appl ? 376 : 394;
    $("val-usage").setAttribute("x", cx + 8);
    $("val-room").setAttribute("x", cx);
    // (before the card is laid out the width reads 0: assume a typical "3,62 kW")
    $("usage-icon").setAttribute("transform", `translate(${(cx + 8 - (usageW || 60) / 2 - 17).toFixed(1)},92) scale(.65)`);
    // EV charging: charging above 50 W; dashes to the car, faster with more power
    const evSt = this._state("ev_power"), ev = this._kw("ev_power"), charging = ev >= 0.05;
    $("grp-ev").classList.toggle("hidden", !e.ev_power);
    $("grp-ev-line").classList.toggle("hidden", !e.ev_power || !e.grid);
    $("grp-ev").classList.toggle("on", charging);
    $("val-ev").textContent = this._fmtKw(Number.isFinite(ev) ? Math.max(0, ev) : NaN);
    $("val-ev").style.fill = charging ? "#22c55e" : "";
    $("ev-bolt").style.display = charging ? "" : "none";
    const evFlow = $("ev-flow");
    evFlow.setAttribute("class", `grid-flow${charging ? "" : " idle"}`);
    evFlow.style.stroke = "#22c55e";
    evFlow.style.animationDuration = charging ? `${Math.min(4, Math.max(0.3, 3 / ev)).toFixed(2)}s` : "";
    const evStopped = evSt ? this._stoppedAt(evSt, charging) : NaN;
    const evAgo = (Date.now() - evStopped) / 60000;
    const evDone = evAgo >= 0 && evAgo < (c.appliance_done_minutes ?? DEFAULTS.appliance_done_minutes);
    $("done-ev").classList.toggle("hidden", !evDone);
    $("title-ev").textContent = `${t.ev}: ${$("val-ev").textContent}` + (evDone ? ` · ${t.done.replace("{m}", Math.round(evAgo))}` : "");

    for (const key of ["washer", "dryer"]) {
      const st = this._state(key);
      $(`grp-${key}`).classList.toggle("hidden", !e[key]);
      const running = this._running(key);
      $(`grp-${key}`).classList.toggle("on", running);
      // green check mark for appliance_done_minutes after the appliance stopped
      const stopped = st ? this._stoppedAt(st, running) : NaN;
      const ago = (Date.now() - stopped) / 60000;
      const done = ago >= 0 && ago < (c.appliance_done_minutes ?? DEFAULTS.appliance_done_minutes);
      $(`done-${key}`).classList.toggle("hidden", !done);
      $(`title-${key}`).textContent = `${t[key]}: ${st ? this._hass.formatEntityState?.(st) ?? st.state : "—"}`
        + (done ? ` · ${t.done.replace("{m}", Math.round(ago))}` : "");
    }

    // outdoor: temperature sensor, or the weather entity's temperature; icon from the weather condition
    const wx = this._state("weather");
    let out = this._num("outdoor");
    if (!e.outdoor && wx) out = Number(wx.attributes.temperature);
    const night = this._hass.states["sun.sun"]?.state === "below_horizon";
    const wxKey = `${wx ? wx.state : ""}|${night}`;
    if (this._wxKey !== wxKey) {
      this._wxKey = wxKey;
      $("wx-icon").innerHTML = weatherIcon(wx ? wx.state : "", night);
    }
    $("grp-outdoor").classList.toggle("hidden", !e.outdoor && !e.weather);
    $("val-outdoor").textContent = this._fmt(out, 0).replace(/^-0 /, "0 ");
    $("val-outdoor").style.fill = out < 0 ? "#3b82f6" : "";

    let room = this._num("room");
    if (!e.room && this._domain(e.thermostat) === "climate")
      room = Number(this._state("thermostat")?.attributes.current_temperature);
    $("val-room").textContent = this._fmt(room);

    // pump and fire
    $("impeller").classList.toggle("spin", pump);
    $("impeller").setAttribute("fill", pump ? "#1a73e8" : "#9aa0a6");
    $("st-pump").textContent = pump ? "ON" : "OFF";
    $("pump-pill").setAttribute("fill", pump ? "#188038" : "#5f6368");
    ["grp-pump", "grp-pump-pill"].forEach((id) => $(id).classList.toggle("click", !!e.pump));
    const burning = this._burning;
    $("flame").style.display = burning ? "" : "none";
    $("smoke").classList.toggle("cold", !burning);
    $("embers").style.display = smouldering ? "" : "none";
    $("grp-fuel").classList.toggle("hidden", !(e.fuel_low && this._isOn("fuel_low") === true));
    const alarm = !!e.alarm && this._isOn("alarm") === true;
    $("grp-alarm").classList.toggle("hidden", !alarm);
    $("boiler-box").classList.toggle("alarm", alarm);
    $("grp-flue").classList.toggle("hidden", !e.flue);
    $("val-flue").textContent = this._fmt(this._num("flue"), 0);
    // a text state (e.g. "Rozpalanie", "Wygaszanie") is shown as it is; on/off and the temperature rule as pali się / wygaszony
    const burnerText = e.burner && burnerSt && !["on", "off"].includes(burnerSt.state)
      ? (this._hass.formatEntityState?.(burnerSt) ?? burnerSt.state) : null;
    $("st-burner").textContent = burnerText ?? (burning ? t.burning : t.out);

    // combustion fan
    const fanSt = this._state("fan");
    const fanPct = !fanSt ? NaN : this._domain(fanSt.entity_id) === "fan"
      ? (fanSt.state === "off" ? 0 : Number(fanSt.attributes.percentage)) : parseFloat(fanSt.state);
    $("grp-fan").classList.toggle("hidden", !e.fan);
    $("ribs").classList.toggle("hidden", !!e.fan);
    $("val-fan").textContent = Number.isFinite(fanPct) ? `${Math.round(fanPct)}%` : "—";
    const fanOn = fanPct > 0;
    $("fan-icon").classList.toggle("spin", fanOn);
    $("fan-icon").style.animationDuration = fanOn ? `${Math.min(4, Math.max(0.3, 60 / fanPct)).toFixed(2)}s` : "";
    $("fan-icon").style.fill = fanOn ? "#1a73e8" : "";

    // 4D valve disc. Ports: N boiler supply, E heating supply, S heating return, W boiler return.
    // 100 %: hot half N–E (boiler water to the house), cold half S–W (return to the boiler).
    //   0 %: turned 90° back: hot N–W (the boiler loops on itself), cold S–E (the house loops on itself).
    const pos = this._pendingValve ?? this._valvePos();
    const open = Number.isFinite(pos) ? Math.min(1, Math.max(0, pos / 100)) : 0.5;
    $("valve-disc").style.transform = `rotate(${(-90 * (1 - open)).toFixed(1)}deg)`;
    $("valve-hot").setAttribute("fill", pump && Number.isFinite(bs) ? col(bs) : OFF);
    $("valve-cold").setAttribute("fill", pump && Number.isFinite(ret) ? col(ret) : OFF);
    // the pump drives the boiler loop only through the open part of the valve: the dots there slow down as it
    // closes and creep at 0 % (the boiler water still circulates a little); the heating side keeps the pump speed
    const boilerFlow = e.valve && Number.isFinite(pos) ? 0.08 + 0.92 * open : 1;
    for (const id of ["flow-boiler-supply", "flow-boiler-return"])
      $(id).style.animationDuration = `${(1.2 / boilerFlow).toFixed(2)}s`;
    $("grp-valve").classList.toggle("hidden", !e.valve);
    $("val-valve").textContent = Number.isFinite(pos) ? `${Math.round(pos)}%` : "—";
    const valveCol = pos > 0 ? "#188038" : "#5f6368";
    $("valve-pill").setAttribute("fill", valveCol);
    const vf = this._valveFrac(pos);
    $("valve-thumb").setAttribute("transform", `translate(${(-66 + 132 * vf).toFixed(1)},0)`);
    $("valve-fill").setAttribute("width", (132 * vf).toFixed(1));
    $("valve-fill").setAttribute("fill", valveCol);
    $("grp-valve").classList.toggle("settable", this._valveSettable());

    // thermostat
    const sp = this._pendingSp ?? this._setpoint();
    $("grp-thermostat").classList.toggle("hidden", !e.thermostat);
    $("val-setpoint").textContent = this._fmt(sp);
    // night mode: own entity, or a climate preset listed in night_presets; the thermostat icon turns into a moon
    const tst = this._state("thermostat");
    const nightMode = e.night ? this._isOn("night") === true
      : !!tst && this._domain(tst.entity_id) === "climate" &&
        lower(c.night_presets ?? NIGHT_PRESETS).includes(String(tst.attributes.preset_mode ?? "").trim().toLowerCase());
    $("sp-icon").setAttribute("d", nightMode ? MOON : MDI_THERMOSTAT);
    $("sp-icon").classList.toggle("night", nightMode);
    $("title-sp-icon").textContent = nightMode ? t.night : t.thermostat;

    // hot water valve: bore along the pipe = open, across = closed
    $("grp-hw-valve").classList.toggle("hidden", !e.hotwater_valve);
    $("hw-valve-bore").setAttribute("transform", hwOpen ? "" : "rotate(90)");
    $("hw-valve-bore").setAttribute("fill", hwOpen ? "#188038" : "#5f6368");
    $("hw-valve-pill").setAttribute("fill", hwOpen ? "#188038" : "#5f6368");
    $("val-hw-valve").textContent = hwOpen ? "ON" : "OFF";
    $("btn-hw-valve").setAttribute("class", this._hwToggleable() ? "btn" : "click");

    // electric heater
    const heater = this._isOn("heater") === true;
    $("grp-heater").classList.toggle("hidden", !e.heater);
    $("heater").style.stroke = heater ? "#dc2626" : OFF;
    $("heater-icon").style.fill = heater ? "#fbbc04" : OFF;
    $("st-heater").textContent = heater ? "ON" : "OFF";
  }

  _hwToggleable() {
    return ["switch", "input_boolean", "valve"].includes(this._domain(this._config.entities.hotwater_valve));
  }

  _toggleHwValve() {
    const id = this._config.entities.hotwater_valve;
    if (!id) return;
    if (!this._hwToggleable()) {
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
      return;
    }
    const d = this._domain(id);
    this._hass.callService(d === "valve" ? "valve" : d, "toggle", { entity_id: id });
  }

  _valveSettable() {
    return ["number", "input_number", "cover", "valve"].includes(this._domain(this._config.entities.valve));
  }

  _valveRange() {
    const st = this._state("valve");
    const min = Number(st?.attributes.min ?? 0);
    const max = Number(st?.attributes.max ?? 100);
    return max > min ? [min, max] : [0, 100];
  }

  _valveFrac(pos) {
    const [min, max] = this._valveRange();
    return Number.isFinite(pos) ? Math.min(1, Math.max(0, (pos - min) / (max - min))) : 0;
  }

  // Drag the pill or click the track; the position follows the pointer (rounded to valve_step) and is sent on release.
  // A read-only valve (sensor) opens more-info instead.
  _bindValveSlider(grp, track) {
    const at = (ev) => {
      const r = track.getBoundingClientRect();
      const [min, max] = this._valveRange();
      const step = this._config.valve_step || 1;
      const f = r.width ? Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)) : 0;
      return Math.min(max, Math.max(min, Math.round((min + f * (max - min)) / step) * step));
    };
    grp.addEventListener("pointerdown", (ev) => {
      const id = this._config.entities.valve;
      if (!id) return;
      ev.stopPropagation();
      if (!this._valveSettable()) {
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
        return;
      }
      clearTimeout(this._valveTimer);
      try { grp.setPointerCapture(ev.pointerId); } catch (_) { /* synthetic events have no capture */ }
      grp.classList.add("dragging");
      this._pendingValve = at(ev);
      this._update();
      const move = (e) => { this._pendingValve = at(e); this._update(); };
      const up = (e) => {
        grp.removeEventListener("pointermove", move);
        grp.removeEventListener("pointerup", up);
        grp.removeEventListener("pointercancel", up);
        grp.classList.remove("dragging");
        this._setValve(e.type === "pointercancel" ? this._pendingValve : at(e));
      };
      grp.addEventListener("pointermove", move);
      grp.addEventListener("pointerup", up);
      grp.addEventListener("pointercancel", up);
    });
  }

  _setValve(v) {
    const st = this._state("valve");
    if (!st || !Number.isFinite(v)) return;
    const d = this._domain(st.entity_id);
    this._pendingValve = v;
    this._update();
    if (d === "cover") this._hass.callService("cover", "set_cover_position", { entity_id: st.entity_id, position: v });
    else if (d === "valve") this._hass.callService("valve", "set_valve_position", { entity_id: st.entity_id, position: v });
    else this._hass.callService(d, "set_value", { entity_id: st.entity_id, value: v });
    clearTimeout(this._valveTimer);
    this._valveTimer = setTimeout(() => { this._pendingValve = undefined; this._update(); }, 1500);
  }

  _stepSetpoint(dir) {
    const st = this._state("thermostat");
    if (!st) return;
    const climate = this._domain(st.entity_id) === "climate";
    const step = Number(climate ? st.attributes.target_temp_step : st.attributes.step) || 0.5;
    const min = Number(climate ? st.attributes.min_temp : st.attributes.min);
    const max = Number(climate ? st.attributes.max_temp : st.attributes.max);
    const cur = this._pendingSp ?? this._setpoint();
    if (!Number.isFinite(cur)) return;
    let v = Math.round((cur + dir * step) / step) * step;
    if (Number.isFinite(min)) v = Math.max(min, v);
    if (Number.isFinite(max)) v = Math.min(max, v);
    this._pendingSp = Number(v.toFixed(2));
    this._update();
    clearTimeout(this._spTimer);
    this._spTimer = setTimeout(() => {
      const value = this._pendingSp;
      if (climate) this._hass.callService("climate", "set_temperature", { entity_id: st.entity_id, temperature: value });
      else this._hass.callService(this._domain(st.entity_id), "set_value", { entity_id: st.entity_id, value });
      setTimeout(() => { this._pendingSp = undefined; this._update(); }, 1500);
    }, 700);
  }
}

class FurnaceCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  connectedCallback() {
    loadHaForm().then(() => this._render());
  }

  _schema() {
    const ent = (name, domain) => ({ name, selector: { entity: { domain } } });
    const num = (name, min, max, step) => ({ name, selector: { number: { min, max, step, mode: "box" } } });
    return [
      { name: "title", selector: { text: {} } },
      { name: "layout", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: "auto" }, { value: "portrait", label: "portrait" }, { value: "landscape", label: "landscape" }] } } },
      { name: "language", selector: { select: { mode: "dropdown", options: [{ value: "pl", label: "Polski" }, { value: "en", label: "English" }] } } },
      {
        name: "entities", type: "expandable", expanded: true, schema: [
          ent("boiler_supply", "sensor"), ent("boiler_return", "sensor"), ent("supply", "sensor"), ent("return", "sensor"),
          ent("hotwater", "sensor"), ent("hotwater_valve", ["switch", "binary_sensor", "input_boolean", "valve"]),
          ent("heater", ["binary_sensor", "switch", "input_boolean"]), ent("room", "sensor"), ent("outdoor", "sensor"),
          ent("valve", ["number", "input_number", "sensor", "cover", "valve"]),
          ent("thermostat", ["climate", "number", "input_number"]), ent("weather", "weather"), ent("grid", "sensor"), ent("consumption", "sensor"), ent("pv1", "sensor"), ent("pv2", "sensor"), ent("pv3", "sensor"),
          ent("pump", ["binary_sensor", "switch", "input_boolean"]), ent("flue", "sensor"), { name: "burner", selector: { entity: {} } },
          ent("alarm", ["binary_sensor", "switch", "input_boolean"]), ent("fuel_low", ["binary_sensor", "input_boolean"]),
          ent("night", ["binary_sensor", "switch", "input_boolean"]),
          ent("fan", ["sensor", "fan", "number", "input_number"]), ent("battery_soc", "sensor"), ent("battery_power", "sensor"),
        ],
      },
      { name: "pv", type: "expandable", flatten: true, schema: [
        { name: "grid_invert", selector: { boolean: {} } }, { name: "battery_invert", selector: { boolean: {} } },
        { name: "pv1_name", selector: { text: {} } }, num("pv1_max", 0.1, 1000, 0.1),
        { name: "pv2_name", selector: { text: {} } }, num("pv2_max", 0.1, 1000, 0.1),
        { name: "pv3_name", selector: { text: {} } }, num("pv3_max", 0.1, 1000, 0.1),
      ] },
      { name: "appliances", type: "expandable", flatten: true, schema: [
        { name: "entities", type: "grid", schema: [{ name: "washer", selector: { entity: {} } }, { name: "dryer", selector: { entity: {} } },
          { name: "ev_power", selector: { entity: { domain: "sensor" } } }] },
        { name: "appliance_states", selector: { text: { multiple: true } } }, num("appliance_power_on", 0, 5000, 1),
        num("appliance_done_minutes", 0, 1440, 5),
      ] },
      {
        name: "logic", type: "expandable", flatten: true, schema: [
          num("pump_on", 0, 100, 0.5), num("pump_hysteresis", 0, 20, 0.5),
          num("burning_on", 0, 100, 0.5), num("burning_hysteresis", 0, 20, 0.5),
          { name: "burner_states", selector: { text: { multiple: true } } },
          { name: "burner_idle_states", selector: { text: { multiple: true } } },
          { name: "night_presets", selector: { text: { multiple: true } } },
        ],
      },
      {
        name: "scale", type: "expandable", flatten: true, schema: [
          num("min_temp", -20, 100, 1), num("max_temp", 0, 120, 1), num("valve_step", 1, 50, 1),
        ],
      },
    ];
  }

  _render() {
    if (!this._config || !customElements.get("ha-form")) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        const config = { ...ev.detail.value };
        // keep the YAML short: drop empty values and numbers equal to their defaults
        for (const k of Object.keys(config))
          if (config[k] === "" || config[k] === undefined || DEFAULTS[k] === Number(config[k])) delete config[k];
        if (config.entities) {
          config.entities = { ...config.entities };
          for (const k of Object.keys(config.entities)) if (!config.entities[k]) delete config.entities[k];
        }
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    const lang = pickLang(this._config, this._hass);
    const labels = EDITOR_I18N[lang];
    this._form.hass = this._hass;
    this._form.data = { ...DEFAULTS, ...this._config, entities: { ...(this._config.entities || {}) } };
    this._form.schema = this._schema();
    this._form.computeLabel = (s) => labels[s.name] ?? s.name;
  }
}

customElements.define("furnace-card", FurnaceCard);
customElements.define("furnace-card-editor", FurnaceCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "furnace-card",
  name: "Furnace / boiler room",
  description: "Boiler with a 4-way valve, heating pump, underfloor heating and hot water tank; pipes coloured by temperature.",
  preview: false,
});
console.info(`%c FURNACE-CARD %c ${CARD_VERSION} `, "background:#c2410c;color:#fff", "");
