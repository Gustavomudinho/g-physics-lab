function abrirAba(id, btn) {
  document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(el => el.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  btn.classList.add("active");
}

function val(id) {
  return Number(document.getElementById(id).value);
}

function txt(id) {
  return document.getElementById(id).value;
}

function showSolution(title, formula, substitution, result) {
  document.getElementById("resultBox").innerText =
`${title}

Fórmula:
${formula}

Substituindo os valores:
${substitution}

Resultado:
${result}`;
}

function showError(msg) {
  document.getElementById("resultBox").innerText = `Erro:\n${msg}`;
}

function massToKg(value, unit) {
  if (unit === "mg") return value / 1000000;
  if (unit === "g") return value / 1000;
  if (unit === "kg") return value;
  if (unit === "t") return value * 1000;
  if (unit === "lb") return value * 0.453592;
  if (unit === "oz") return value * 0.0283495;
  return value;
}

function timeToSeconds(value, unit) {
  if (unit === "ms") return value / 1000;
  if (unit === "s") return value;
  if (unit === "min") return value * 60;
  if (unit === "h") return value * 3600;
  if (unit === "day") return value * 86400;
  return value;
}

function distanceToMeters(value, unit) {
  if (unit === "m") return value;
  if (unit === "km") return value * 1000;
  if (unit === "mi") return value * 1609.34;
  return value;
}

function metersToDistance(value, unit) {
  if (unit === "m") return value;
  if (unit === "km") return value / 1000;
  if (unit === "mi") return value / 1609.34;
  return value;
}

function velocityToMs(value, unit) {
  if (unit === "ms") return value;
  if (unit === "kmh") return value / 3.6;
  if (unit === "mih") return value * 0.44704;
  return value;
}

function msToVelocity(value, unit) {
  if (unit === "ms") return value;
  if (unit === "kmh") return value * 3.6;
  if (unit === "mih") return value / 0.44704;
  return value;
}

function velocityUnitName(unit) {
  if (unit === "ms") return "m/s";
  if (unit === "kmh") return "km/h";
  if (unit === "mih") return "mi/h";
  return unit;
}

function distanceUnitName(unit) {
  if (unit === "m") return "m";
  if (unit === "km") return "km";
  if (unit === "mi") return "mi";
  return unit;
}

function tempToC(value, unit) {
  if (unit === "C") return value;
  if (unit === "F") return (value - 32) * 5 / 9;
  if (unit === "K") return value - 273.15;
  return value;
}

/* Matemática */
function mathAdd() {
  const a = val("mathA"), b = val("mathB");
  showSolution("Soma", "R = a + b", `${a} + ${b}`, `R = ${a + b}`);
}

function mathSub() {
  const a = val("mathA"), b = val("mathB");
  showSolution("Subtração", "R = a - b", `${a} - ${b}`, `R = ${a - b}`);
}

function mathMul() {
  const a = val("mathA"), b = val("mathB");
  showSolution("Multiplicação", "R = a × b", `${a} × ${b}`, `R = ${a * b}`);
}

function mathDiv() {
  const a = val("mathA"), b = val("mathB");
  if (b === 0) return showError("não pode dividir por zero.");
  showSolution("Divisão", "R = a / b", `${a} / ${b}`, `R = ${a / b}`);
}

function mathPow() {
  const a = val("mathA"), b = val("mathB");
  showSolution("Potência", "R = a^b", `${a}^${b}`, `R = ${a ** b}`);
}

function mathRoot() {
  const a = val("mathA");
  if (a < 0) return showError("raiz real só para número positivo.");
  showSolution("Raiz quadrada", "R = √a", `√${a}`, `R = ${Math.sqrt(a)}`);
}

function mathPercent() {
  const a = val("mathA"), b = val("mathB");
  showSolution("Porcentagem", "R = (a/100) × b", `(${a}/100) × ${b}`, `R = ${(a / 100) * b}`);
}

function mathLog10() {
  const a = val("mathA");
  if (a <= 0) return showError("log só funciona com número maior que zero.");
  showSolution("Logaritmo decimal", "R = log10(a)", `log10(${a})`, `R = ${Math.log10(a)}`);
}

function mathLn() {
  const a = val("mathA");
  if (a <= 0) return showError("ln só funciona com número maior que zero.");
  showSolution("Logaritmo natural", "R = ln(a)", `ln(${a})`, `R = ${Math.log(a)}`);
}

function mathSin() {
  const a = val("mathA");
  showSolution("Seno", "R = sen(a)", `sen(${a})`, `R = ${Math.sin(a)}`);
}

function mathCos() {
  const a = val("mathA");
  showSolution("Cosseno", "R = cos(a)", `cos(${a})`, `R = ${Math.cos(a)}`);
}

function mathTan() {
  const a = val("mathA");
  showSolution("Tangente", "R = tan(a)", `tan(${a})`, `R = ${Math.tan(a)}`);
}

function mathFactorial() {
  const n = val("mathA");
  if (n < 0 || !Number.isInteger(n)) return showError("fatorial só funciona com inteiro não negativo.");
  let r = 1;
  let conta = "";
  for (let i = 1; i <= n; i++) {
    r *= i;
    conta += i < n ? `${i} × ` : `${i}`;
  }
  if (n === 0) conta = "0! = 1";
  showSolution("Fatorial", "R = n!", conta, `R = ${r}`);
}

function solveQuadratic() {
  const a = val("bhaA"), b = val("bhaB"), c = val("bhaC");
  if (a === 0) return showError("em Bhaskara, 'a' não pode ser zero.");
  const delta = b * b - 4 * a * c;
  if (delta < 0) return showError("delta negativo. Não há raízes reais.");
  const x1 = (-b + Math.sqrt(delta)) / (2 * a);
  const x2 = (-b - Math.sqrt(delta)) / (2 * a);
  showSolution("Bhaskara", "Δ = b² - 4ac | x = (-b ± √Δ)/(2a)", `Δ = ${b}² - 4×${a}×${c} = ${delta}`, `x₁ = ${x1}\nx₂ = ${x2}`);
}

function areaRectangle() {
  const b = val("rectBase"), h = val("rectHeight");
  showSolution("Área do retângulo", "A = b × h", `A = ${b} × ${h}`, `A = ${b * h}`);
}

function areaTriangle() {
  const b = val("triBase"), h = val("triHeight");
  showSolution("Área do triângulo", "A = (b × h)/2", `A = (${b} × ${h})/2`, `A = ${(b * h) / 2}`);
}

function areaCircle() {
  const r = val("circleRadius");
  if (r < 0) return showError("raio inválido.");
  showSolution("Área do círculo", "A = πr²", `A = π × ${r}²`, `A = ${Math.PI * r * r}`);
}

function pythagoras() {
  const a = val("pitA"), b = val("pitB");
  showSolution("Teorema de Pitágoras", "c = √(a² + b²)", `c = √(${a}² + ${b}²)`, `c = ${Math.sqrt(a * a + b * b)}`);
}

function solvePA() {
  const a1 = val("paA1"), r = val("paR"), n = val("paN");
  const an = a1 + (n - 1) * r;
  const s = (n * (a1 + an)) / 2;
  showSolution("Progressão aritmética", "an = a1 + (n-1)r | S = n(a1+an)/2", `an = ${a1} + (${n}-1)×${r}`, `an = ${an}\nS = ${s}`);
}

function solvePG() {
  const a1 = val("pgA1"), q = val("pgQ"), n = val("pgN");
  const an = a1 * (q ** (n - 1));
  const s = q === 1 ? a1 * n : a1 * ((q ** n) - 1) / (q - 1);
  showSolution("Progressão geométrica", "an = a1·q^(n-1)", `an = ${a1}×${q}^(${n}-1)`, `an = ${an}\nS = ${s}`);
}

/* Física */
function physicsAverageVelocity() {
  const d = distanceToMeters(val("kinDistance"), txt("kinDistanceUnit"));
  const t = timeToSeconds(val("kinTime"), txt("kinTimeUnit"));
  const outUnit = txt("kinVelOut");
  if (t === 0) return showError("tempo não pode ser zero.");
  const v = msToVelocity(d / t, outUnit);
  showSolution("Velocidade média", "v = d / t", `v = ${d} / ${t}`, `v = ${v} ${velocityUnitName(outUnit)}`);
}

function physicsDistance() {
  const v = velocityToMs(val("kinVelocity"), txt("kinVelocityUnit"));
  const t = timeToSeconds(val("kinTime2"), txt("kinTime2Unit"));
  const outUnit = txt("kinDistOut");
  const d = metersToDistance(v * t, outUnit);
  showSolution("Distância", "d = v × t", `d = ${v} × ${t}`, `d = ${d} ${distanceUnitName(outUnit)}`);
}

function physicsFinalVelocity() {
  const v0 = val("mruvV0"), a = val("mruvA"), t = val("mruvT");
  showSolution("Velocidade final", "v = v0 + a × t", `v = ${v0} + ${a} × ${t}`, `v = ${v0 + a * t} m/s`);
}

function physicsMRUVSpace() {
  const s0 = val("mruvS0"), v0 = val("mruvV0Space"), a = val("mruvASpace"), t = val("mruvTSpace");
  const s = s0 + v0 * t + (a * t * t) / 2;
  showSolution("Posição no MRUV", "s = s0 + v0t + (at²)/2", `s = ${s0} + ${v0}×${t} + (${a}×${t}²)/2`, `s = ${s} m`);
}

function physicsForce() {
  const m = massToKg(val("forceMass"), txt("forceMassUnit"));
  const a = val("forceAcc");
  showSolution("Força", "F = m × a", `F = ${m} × ${a}`, `F = ${m * a} N`);
}

function physicsKineticEnergy() {
  const m = massToKg(val("keMass"), txt("keMassUnit"));
  const v = val("keVel");
  showSolution("Energia cinética", "Ec = m·v² / 2", `Ec = (${m}×${v}²)/2`, `Ec = ${(m * v * v) / 2} J`);
}

function physicsPotentialEnergy() {
  const m = massToKg(val("peMass"), txt("peMassUnit"));
  const g = val("peG"), h = val("peH");
  showSolution("Energia potencial", "Ep = m·g·h", `Ep = ${m}×${g}×${h}`, `Ep = ${m * g * h} J`);
}

function physicsWork() {
  const f = val("workF"), d = val("workD");
  showSolution("Trabalho", "T = F × d", `T = ${f} × ${d}`, `T = ${f * d} J`);
}

function physicsPower() {
  const w = val("powerWork"), t = val("powerTime");
  if (t === 0) return showError("tempo não pode ser zero.");
  showSolution("Potência", "P = T / t", `P = ${w} / ${t}`, `P = ${w / t} W`);
}

function physicsMomentum() {
  const m = massToKg(val("momentumMass"), txt("momentumMassUnit"));
  const v = val("momentumVel");
  showSolution("Quantidade de movimento", "Q = m × v", `Q = ${m} × ${v}`, `Q = ${m * v} kg·m/s`);
}

function physicsGravitation() {
  const G = 6.674e-11;
  const m1 = val("gravM1"), m2 = val("gravM2"), r = val("gravR");
  if (r <= 0) return showError("distância deve ser maior que zero.");
  showSolution("Força gravitacional", "F = G·m1·m2 / r²", `F = ${G}×${m1}×${m2}/${r}²`, `F = ${G * m1 * m2 / (r * r)} N`);
}

function physicsDensity() {
  const m = massToKg(val("densMass"), txt("densMassUnit"));
  const v = val("densVol");
  if (v === 0) return showError("volume não pode ser zero.");
  showSolution("Densidade", "d = m / V", `d = ${m} / ${v}`, `d = ${m / v} kg/m³`);
}

function physicsPressure() {
  const f = val("pressF"), a = val("pressA");
  if (a === 0) return showError("área não pode ser zero.");
  showSolution("Pressão", "P = F / A", `P = ${f} / ${a}`, `P = ${f / a} Pa`);
}

function physicsHydroPressure() {
  const d = val("hydroD"), g = val("hydroG"), h = val("hydroH");
  showSolution("Pressão hidrostática", "P = d × g × h", `P = ${d} × ${g} × ${h}`, `P = ${d * g * h} Pa`);
}

function physicsHeat() {
  const m = massToKg(val("heatMass"), txt("heatMassUnit"));
  const c = val("heatC");
  const ti = tempToC(val("heatTi"), txt("heatTiUnit"));
  const tf = tempToC(val("heatTf"), txt("heatTfUnit"));
  const q = m * c * (tf - ti);
  showSolution("Quantidade de calor", "Q = m × c × ΔT", `Q = ${m} × ${c} × (${tf} - ${ti})`, `Q = ${q} J`);
}

function physicsCurrent() {
  const V = val("ohmV"), R = val("ohmR");
  if (R === 0) return showError("resistência não pode ser zero.");
  showSolution("Corrente elétrica", "i = V / R", `i = ${V} / ${R}`, `i = ${V / R} A`);
}

function physicsVoltage() {
  const I = val("ohmI"), R = val("ohmR2");
  showSolution("Tensão elétrica", "V = i × R", `V = ${I} × ${R}`, `V = ${I * R} V`);
}

function physicsElectricPower() {
  const V = val("powerV"), I = val("powerI");
  showSolution("Potência elétrica", "P = V × i", `P = ${V} × ${I}`, `P = ${V * I} W`);
}

function physicsWaveSpeed() {
  const f = val("waveF"), l = val("waveL");
  showSolution("Velocidade da onda", "v = f × λ", `v = ${f} × ${l}`, `v = ${f * l} m/s`);
}

function physicsRefraction() {
  const c = 3e8, v = val("refractionV");
  if (v <= 0) return showError("velocidade deve ser maior que zero.");
  showSolution("Índice de refração", "n = c / v", `n = ${c} / ${v}`, `n = ${c / v}`);
}

function physicsLensPower() {
  const f = val("lensF");
  if (f === 0) return showError("foco não pode ser zero.");
  showSolution("Grau da lente", "G = 1 / f", `G = 1 / ${f}`, `G = ${1 / f} di`);
}

function physicsPhotonEnergy() {
  const h = 6.626e-34, f = val("quantumF");
  if (f <= 0) return showError("frequência deve ser maior que zero.");
  showSolution("Energia do fóton", "E = h × f", `E = ${h} × ${f}`, `E = ${h * f} J`);
}

function physicsWaveEnergy() {
  const h = 6.626e-34, c = 3e8, lambda = val("quantumLambda");
  if (lambda <= 0) return showError("comprimento de onda deve ser maior que zero.");
  showSolution("Energia por comprimento de onda", "E = hc / λ", `E = (${h} × ${c}) / ${lambda}`, `E = ${(h * c) / lambda} J`);
}

function physicsDeBroglie() {
  const h = 6.626e-34, m = val("deBroglieM"), v = val("deBroglieV");
  if (m <= 0 || v <= 0) return showError("massa e velocidade devem ser maiores que zero.");
  showSolution("Comprimento de onda de de Broglie", "λ = h / mv", `λ = ${h} / (${m} × ${v})`, `λ = ${h / (m * v)} m`);
}

function physicsPhotoelectric() {
  const h = 6.626e-34, f = val("photoF"), f0 = val("photoF0");
  if (f <= 0 || f0 <= 0) return showError("frequências devem ser maiores que zero.");
  showSolution("Efeito fotoelétrico", "Ec = h(f - f0)", `Ec = ${h} × (${f} - ${f0})`, `Ec = ${h * (f - f0)} J`);
}

function physicsNuclearEnergy() {
  const c = 3e8, m = val("nuclearMass");
  if (m < 0) return showError("defeito de massa inválido.");
  showSolution("Energia nuclear", "E = mc²", `E = ${m} × ${c}²`, `E = ${m * c * c} J`);
}

function physicsDecay() {
  const m0 = val("decayM0"), half = val("decayHalf"), t = val("decayT");
  if (m0 <= 0 || half <= 0 || t < 0) return showError("valores inválidos.");
  showSolution("Decaimento radioativo", "m = m0 × (1/2)^(t/T)", `m = ${m0} × (1/2)^(${t}/${half})`, `m = ${m0 * Math.pow(0.5, t / half)}`);
}

/* Química */
function chemMol() {
  const m = val("chemMass"), M = val("chemMolarMass");
  if (M <= 0) return showError("massa molar deve ser maior que zero.");
  showSolution("Quantidade de mol", "n = m / M", `n = ${m} / ${M}`, `n = ${m / M} mol`);
}

function chemMass() {
  const n = val("chemMolValue"), M = val("chemMolarMass2");
  if (M <= 0) return showError("massa molar deve ser maior que zero.");
  showSolution("Massa", "m = n × M", `m = ${n} × ${M}`, `m = ${n * M} g`);
}

function chemParticles() {
  const n = val("chemParticlesMol"), NA = 6.022e23;
  showSolution("Número de partículas", "N = n × NA", `N = ${n} × ${NA}`, `N = ${n * NA}`);
}

function chemStoichiometry() {
  const mKnown = val("stoMassKnown");
  const MKnown = val("stoMolarKnown");
  const MWanted = val("stoMolarWanted");
  if (MKnown <= 0 || MWanted <= 0) return showError("massas molares devem ser maiores que zero.");
  const n = mKnown / MKnown;
  const mWanted = n * MWanted;
  showSolution("Estequiometria simples", "n = m/M e m = n×M", `n = ${mKnown}/${MKnown}\nm = ${n}×${MWanted}`, `m = ${mWanted} g`);
}

function chemMolarConcentration() {
  const n = val("solMol"), V = val("solVolume");
  if (V <= 0) return showError("volume deve ser maior que zero.");
  showSolution("Concentração molar", "C = n / V", `C = ${n} / ${V}`, `C = ${n / V} mol/L`);
}

function chemCommonConcentration() {
  const m = val("solMass"), V = val("solVolume2");
  if (V <= 0) return showError("volume deve ser maior que zero.");
  showSolution("Concentração comum", "C = m / V", `C = ${m} / ${V}`, `C = ${m / V} g/L`);
}

function chemPercent() {
  const solute = val("percentSolute"), solution = val("percentSolution");
  if (solution <= 0) return showError("massa da solução deve ser maior que zero.");
  showSolution("Teor percentual", "T = (m soluto / m solução) × 100", `T = (${solute}/${solution}) × 100`, `T = ${(solute / solution) * 100}%`);
}

function chemPH() {
  const H = val("phH");
  if (H <= 0) return showError("[H+] deve ser maior que zero.");
  showSolution("pH", "pH = -log[H+]", `pH = -log(${H})`, `pH = ${-Math.log10(H)}`);
}

function chemGasPressure() {
  const n = val("gasN"), T = val("gasT"), V = val("gasV");
  const R = 0.082;
  if (n <= 0 || T <= 0 || V <= 0) return showError("valores do gás devem ser maiores que zero.");
  showSolution("Pressão do gás", "P = (nRT)/V", `P = (${n} × ${R} × ${T}) / ${V}`, `P = ${(n * R * T) / V} atm`);
}

function chemDilution() {
  const C1 = val("dilutionC1"), V1 = val("dilutionV1"), C2 = val("dilutionC2");
  if (C2 <= 0) return showError("concentração final deve ser maior que zero.");
  showSolution("Diluição", "C1V1 = C2V2", `V2 = (${C1} × ${V1}) / ${C2}`, `V2 = ${(C1 * V1) / C2} L`);
}