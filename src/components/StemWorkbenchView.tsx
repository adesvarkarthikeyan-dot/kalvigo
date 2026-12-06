import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Binary, 
  Calculator, 
  Sparkles, 
  Copy, 
  Check, 
  Search, 
  RefreshCw, 
  ArrowRight, 
  BookOpen, 
  Zap, 
  Compass, 
  Layers,
  HelpCircle,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { cn, safeFetchJSON } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

interface VariableDetail {
  symbol: string;
  name: string;
  siUnit: string;
  description: string;
}

interface DerivationStep {
  stepNumber: number;
  math: string;
  explanation: string;
}

interface FormulaAnalysis {
  formulaName: string;
  latexFormatted: string;
  physicalIntuition: string;
  variables: VariableDetail[];
  derivationSteps: DerivationStep[];
  applications: string[];
}

const SYMBOL_CATEGORIES = [
  {
    name: "Greek Symbols",
    symbols: [
      { label: "α (alpha)", latex: "\\alpha " },
      { label: "β (beta)", latex: "\\beta " },
      { label: "γ (gamma)", latex: "\\gamma " },
      { label: "δ (delta)", latex: "\\delta " },
      { label: "ε (epsilon)", latex: "\\epsilon " },
      { label: "θ (theta)", latex: "\\theta " },
      { label: "λ (lambda)", latex: "\\lambda " },
      { label: "μ (mu)", latex: "\\mu " },
      { label: "π (pi)", latex: "\\pi " },
      { label: "σ (sigma)", latex: "\\sigma " },
      { label: "ω (omega)", latex: "\\omega " },
      { label: "Δ (Delta)", latex: "\\Delta " },
      { label: "Σ (Sigma)", latex: "\\Sigma " },
      { label: "Ω (Omega)", latex: "\\Omega " },
    ]
  },
  {
    name: "Calculus & Analysis",
    symbols: [
      { label: "∫ Integral", latex: "\\int_{a}^{b} f(x)\\,dx " },
      { label: "∬ Double Int", latex: "\\iint_{D} f(x,y)\\,dx\\,dy " },
      { label: "∮ Contour Int", latex: "\\oint_{C} \\mathbf{F} \\cdot d\\mathbf{r} " },
      { label: "∂ Partial", latex: "\\frac{\\partial f}{\\partial x} " },
      { label: "d/dx Derivative", latex: "\\frac{df}{dx} " },
      { label: "∇ Nabla / Grad", latex: "\\nabla " },
      { label: "lim Limit", latex: "\\lim_{x \\to 0} " },
      { label: "∑ Summation", latex: "\\sum_{i=1}^{n} a_i " },
      { label: "∏ Product", latex: "\\prod_{i=1}^{n} x_i " },
      { label: "√ Square Root", latex: "\\sqrt{x} " },
    ]
  },
  {
    name: "Physics & Constants",
    symbols: [
      { label: "ħ Reduced Planck", latex: "\\hbar " },
      { label: "ε₀ Permittivity", latex: "\\varepsilon_0 " },
      { label: "μ₀ Permeability", latex: "\\mu_0 " },
      { label: "c Speed of Light", latex: "c " },
      { label: "G Gravitational", latex: "G " },
      { label: "k_B Boltzmann", latex: "k_B " },
      { label: "N_A Avogadro", latex: "N_A " },
      { label: "v⃗ Vector", latex: "\\vec{v} " },
      { label: "î Unit Vector", latex: "\\hat{i} " },
    ]
  },
  {
    name: "Logic & Sets",
    symbols: [
      { label: "∈ Element of", latex: "\\in " },
      { label: "⊂ Subset", latex: "\\subset " },
      { label: "∀ For all", latex: "\\forall " },
      { label: "∃ There exists", latex: "\\exists " },
      { label: "⟹ Implies", latex: "\\implies " },
      { label: "⟺ Equiv", latex: "\\iff " },
      { label: "± Plus-Minus", latex: "\\pm " },
      { label: "≈ Approx", latex: "\\approx " },
      { label: "≠ Not Equal", latex: "\\neq " },
      { label: "∞ Infinity", latex: "\\infty " },
    ]
  }
];

const STEM_FORMULA_CATALOGUE = [
  {
    category: "Classical Mechanics",
    formulas: [
      { name: "Newton's Second Law", latex: "F = \\frac{dp}{dt} = m a", desc: "Net force equals rate of change of linear momentum." },
      { name: "Kinetic Energy", latex: "E_k = \\frac{1}{2} m v^2 = \\frac{p^2}{2m}", desc: "Translational energy of a moving mass." },
      { name: "Universal Gravitation", latex: "F_g = G \\frac{m_1 m_2}{r^2}", desc: "Inverse-square attractive force between two point masses." },
      { name: "Simple Harmonic Oscillator", latex: "\\omega = \\sqrt{\\frac{k}{m}}, \\quad T = 2\\pi \\sqrt{\\frac{m}{k}}", desc: "Angular frequency and period of a mass on a spring." }
    ]
  },
  {
    category: "Electromagnetism",
    formulas: [
      { name: "Coulomb's Law", latex: "F_e = \\frac{1}{4\\pi \\varepsilon_0} \\frac{|q_1 q_2|}{r^2}", desc: "Electrostatic force between two stationary point charges." },
      { name: "Lorentz Force", latex: "\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})", desc: "Force exerted on a charged particle moving through E and B fields." },
      { name: "Faraday's Law of Induction", latex: "\\mathcal{E} = -\\frac{d\\Phi_B}{dt}", desc: "Induced EMF equals negative time derivative of magnetic flux." },
      { name: "Maxwell-Ampere Law", latex: "\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}", desc: "Curl of magnetic field induced by currents and displacement currents." }
    ]
  },
  {
    category: "Thermodynamics & Statistical Mechanics",
    formulas: [
      { name: "First Law of Thermo", latex: "dU = dQ - dW = T dS - P dV", desc: "Conservation of energy in closed thermodynamic systems." },
      { name: "Ideal Gas Equation", latex: "P V = n R T = N k_B T", desc: "Equation of state for ideal gases." },
      { name: "Boltzmann Entropy Formula", latex: "S = k_B \\ln \\Omega", desc: "Statistical entropy proportional to the number of microstates." },
      { name: "Carnot Efficiency", latex: "\\eta = 1 - \\frac{T_C}{T_H}", desc: "Maximum theoretical efficiency of a reversible heat engine." }
    ]
  },
  {
    category: "Quantum Mechanics",
    formulas: [
      { name: "Time-Dependent Schrödinger Eq", latex: "i \\hbar \\frac{\\partial}{\\partial t} \\Psi(\\mathbf{r},t) = \\hat{H} \\Psi(\\mathbf{r},t)", desc: "Fundamental equation governing the time evolution of a quantum state." },
      { name: "Heisenberg Uncertainty Principle", latex: "\\Delta x \\Delta p \\ge \\frac{\\hbar}{2}", desc: "Fundamental limit on precision of conjugate observable measurements." },
      { name: "de Broglie Wavelength", latex: "\\lambda = \\frac{h}{p}", desc: "Wavelength associated with a particle of momentum p." }
    ]
  },
  {
    category: "Calculus & Linear Algebra",
    formulas: [
      { name: "Fundamental Theorem of Calculus", latex: "\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)", desc: "Connects differentiation and integration." },
      { name: "Euler's Formula", latex: "e^{i\\theta} = \\cos\\theta + i\\sin\\theta", desc: "Deep bridge connecting trigonometry and complex exponentials." },
      { name: "Eigenvalue Equation", latex: "A \\mathbf{v} = \\lambda \\mathbf{v} \\iff \\det(A - \\lambda I) = 0", desc: "Characteristic equation for matrix eigenvalues and eigenvectors." },
      { name: "Taylor Series Expansion", latex: "f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!} (x - a)^n", desc: "Polynomial approximation of an infinitely differentiable function." }
    ]
  }
];

export default function StemWorkbenchView() {
  const { language } = useLanguage();
  const [latexInput, setLatexInput] = useState("\\int_{0}^{\\infty} e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}");
  const [copiedCode, setCopiedCode] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [isExplaining, setIsExplaining] = useState(false);
  const [formulaAnalysis, setFormulaAnalysis] = useState<FormulaAnalysis | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Unit Converter States
  const [unitCategory, setUnitCategory] = useState<'energy' | 'pressure' | 'force' | 'power' | 'length'>('energy');
  const [unitValue, setUnitValue] = useState<number>(1);
  const [unitFrom, setUnitFrom] = useState('joule');
  const [unitTo, setUnitTo] = useState('ev');

  const handleCopyLatex = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleInsertSymbol = (latex: string) => {
    setLatexInput(prev => prev + latex);
  };

  const handleExplainFormula = async (formulaText: string, domainName?: string) => {
    setIsExplaining(true);
    setAnalysisError(null);

    try {
      const data = await safeFetchJSON('/api/stem/explain-formula', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formula: formulaText,
          domain: domainName || "STEM Mathematical Physics",
          targetLanguage: language.name
        })
      });
      setFormulaAnalysis(data);
    } catch (err: any) {
      console.error("Formula explain error:", err);
      setAnalysisError(err.message || "Failed to analyze formula derivation.");
    } finally {
      setIsExplaining(false);
    }
  };

  // Convert units
  const convertUnit = (val: number, cat: string, from: string, to: string): string => {
    if (isNaN(val)) return '0';

    if (cat === 'energy') {
      const toJoules: Record<string, number> = {
        joule: 1,
        ev: 1.602176634e-19,
        calorie: 4.184,
        kwh: 3.6e6,
        btu: 1055.06
      };
      const inJ = val * (toJoules[from] || 1);
      const res = inJ / (toJoules[to] || 1);
      return res >= 1e-4 && res <= 1e5 ? res.toFixed(5) : res.toExponential(4);
    }

    if (cat === 'pressure') {
      const toPascal: Record<string, number> = {
        pascal: 1,
        atm: 101325,
        bar: 100000,
        torr: 133.322,
        psi: 6894.76
      };
      const inPa = val * (toPascal[from] || 1);
      const res = inPa / (toPascal[to] || 1);
      return res >= 1e-4 && res <= 1e5 ? res.toFixed(4) : res.toExponential(4);
    }

    if (cat === 'force') {
      const toNewton: Record<string, number> = {
        newton: 1,
        dyne: 1e-5,
        lbf: 4.44822,
        kgf: 9.80665
      };
      const inN = val * (toNewton[from] || 1);
      const res = inN / (toNewton[to] || 1);
      return res >= 1e-4 && res <= 1e5 ? res.toFixed(4) : res.toExponential(4);
    }

    return val.toString();
  };

  const filteredCatalogue = STEM_FORMULA_CATALOGUE.map(cat => ({
    ...cat,
    formulas: cat.formulas.filter(f => 
      f.name.toLowerCase().includes(searchFilter.toLowerCase()) || 
      f.desc.toLowerCase().includes(searchFilter.toLowerCase()) ||
      f.latex.toLowerCase().includes(searchFilter.toLowerCase())
    )
  })).filter(cat => cat.formulas.length > 0);

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="p-2 bg-blue-500/10 text-blue-800 rounded-xl">
              <Binary className="w-5 h-5" />
            </span>
            <h2 className="serif text-3xl font-bold tracking-tight text-natural-text">
              STEM Formula & LaTeX Workbench
            </h2>
          </div>
          <p className="text-xs text-natural-tan font-medium max-w-2xl leading-relaxed">
            A high-precision mathematical and scientific environment: Live LaTeX scratchpad, searchable core formula reference sheet, dimensional unit converter, and first-principles derivation AI explainer.
          </p>
        </div>
      </div>

      {/* Top Grid: LaTeX Editor & Quick Symbol Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: LaTeX Scratchpad & Live Preview */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-natural-tan flex items-center gap-2">
                <Calculator className="w-4 h-4 text-natural-sage" />
                LaTeX Equation Sandbox
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyLatex(latexInput)}
                  className="text-xs font-bold text-natural-tan hover:text-natural-text flex items-center gap-1 bg-natural-bg px-2.5 py-1 rounded-lg transition-all"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? "Copied LaTeX" : "Copy Code"}</span>
                </button>
              </div>
            </div>

            {/* LaTeX Textarea */}
            <textarea
              value={latexInput}
              onChange={(e) => setLatexInput(e.target.value)}
              rows={4}
              placeholder="Type or insert LaTeX equations here, e.g. \int_{0}^{\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2}"
              className="w-full font-mono text-xs p-3.5 bg-natural-bg/40 border border-natural-border rounded-2xl focus:outline-none focus:border-natural-sage focus:ring-2 focus:ring-natural-sage/10 text-natural-text"
            />

            {/* Equation Live Render Box */}
            <div className="p-6 bg-natural-bg/50 border border-natural-border/80 rounded-2xl text-center space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan block">
                Visual Math Syntax Format
              </span>
              <div className="font-mono text-base font-bold text-natural-text py-2 overflow-x-auto select-all">
                {latexInput || <span className="text-natural-tan italic font-normal text-xs">Enter LaTeX formula above</span>}
              </div>
            </div>

            {/* Explain Formula Button */}
            <button
              type="button"
              onClick={() => handleExplainFormula(latexInput)}
              disabled={isExplaining || !latexInput.trim()}
              className="w-full py-3 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer disabled:opacity-50"
            >
              {isExplaining ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Deconstructing Equation From First Principles...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Explain Variables & Derive Step-by-Step</span>
                </>
              )}
            </button>

            {analysisError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800">
                {analysisError}
              </div>
            )}
          </div>

          {/* AI Formula Deconstruction Result */}
          {formulaAnalysis && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-5"
            >
              <div className="flex items-center justify-between border-b border-natural-border pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan">First-Principles Deconstruction</span>
                  <h3 className="serif text-xl font-bold text-natural-text">{formulaAnalysis.formulaName}</h3>
                </div>
                <div className="px-3 py-1 bg-blue-50 border border-blue-200 rounded-xl text-[11px] font-mono font-bold text-blue-900">
                  {formulaAnalysis.latexFormatted}
                </div>
              </div>

              {/* Physical Intuition */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-natural-tan">Physical Intuition</h4>
                <p className="text-xs text-natural-text leading-relaxed bg-natural-bg/30 p-3.5 rounded-xl border border-natural-border/60">
                  {formulaAnalysis.physicalIntuition}
                </p>
              </div>

              {/* Granular Variable Breakdown */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-natural-tan">Variables & SI Units</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {formulaAnalysis.variables.map((v, idx) => (
                    <div key={idx} className="p-2.5 bg-natural-bg/40 border border-natural-border/60 rounded-xl text-xs space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-natural-text">{v.symbol}</span>
                        <span className="text-[10px] font-mono text-purple-800 bg-purple-100 px-1.5 py-0.2 rounded font-bold">{v.siUnit}</span>
                      </div>
                      <p className="font-semibold text-natural-text/90 text-[11px]">{v.name}</p>
                      <p className="text-[10px] text-natural-tan">{v.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Derivation Steps */}
              {formulaAnalysis.derivationSteps.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-natural-tan">Step-by-Step Derivation</h4>
                  <div className="space-y-2">
                    {formulaAnalysis.derivationSteps.map((step) => (
                      <div key={step.stepNumber} className="p-3 bg-natural-bg/30 border border-natural-border/50 rounded-xl text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-natural-tan uppercase">Step {step.stepNumber}</span>
                          <span className="font-mono text-xs font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded">{step.math}</span>
                        </div>
                        <p className="text-[11px] text-natural-text leading-relaxed">{step.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Right: Quick-Insert Palette & Unit Converter */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Symbol Palette */}
          <div className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-4">
            <span className="text-xs font-black uppercase tracking-wider text-natural-tan flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-700" />
              Symbol & Operator Quick-Insert
            </span>

            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
              {SYMBOL_CATEGORIES.map((cat) => (
                <div key={cat.name} className="space-y-1.5">
                  <span className="text-[10px] font-bold text-natural-tan uppercase">{cat.name}</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {cat.symbols.map((sym) => (
                      <button
                        key={sym.label}
                        type="button"
                        onClick={() => handleInsertSymbol(sym.latex)}
                        className="p-1.5 text-left bg-natural-bg/40 hover:bg-purple-50 hover:border-purple-300 border border-natural-border/60 rounded-xl text-[11px] font-mono text-natural-text transition-all truncate cursor-pointer"
                        title={`Insert ${sym.latex}`}
                      >
                        {sym.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* High-Precision Scientific Unit Converter */}
          <div className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-4">
            <span className="text-xs font-black uppercase tracking-wider text-natural-tan flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-700" />
              Dimensional & Unit Converter
            </span>

            {/* Category Selector */}
            <div className="flex gap-1 bg-natural-bg p-1 rounded-xl">
              {(['energy', 'pressure', 'force'] as const).map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setUnitCategory(cat);
                    if (cat === 'energy') { setUnitFrom('joule'); setUnitTo('ev'); }
                    if (cat === 'pressure') { setUnitFrom('atm'); setUnitTo('pascal'); }
                    if (cat === 'force') { setUnitFrom('newton'); setUnitTo('lbf'); }
                  }}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-bold rounded-lg capitalize transition-all",
                    unitCategory === cat ? "bg-white text-natural-text shadow-2xs" : "text-natural-tan hover:text-natural-text"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-natural-tan uppercase">Value & From</label>
                <input
                  type="number"
                  value={unitValue}
                  onChange={(e) => setUnitValue(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-mono font-bold"
                />
                <select
                  value={unitFrom}
                  onChange={(e) => setUnitFrom(e.target.value)}
                  className="w-full p-1.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-semibold"
                >
                  {unitCategory === 'energy' && (
                    <>
                      <option value="joule">Joule (J)</option>
                      <option value="ev">Electron-volt (eV)</option>
                      <option value="calorie">Calorie (cal)</option>
                      <option value="kwh">Kilowatt-hour (kWh)</option>
                      <option value="btu">BTU</option>
                    </>
                  )}
                  {unitCategory === 'pressure' && (
                    <>
                      <option value="pascal">Pascal (Pa)</option>
                      <option value="atm">Atmosphere (atm)</option>
                      <option value="bar">Bar</option>
                      <option value="torr">Torr / mmHg</option>
                      <option value="psi">PSI (lbf/in²)</option>
                    </>
                  )}
                  {unitCategory === 'force' && (
                    <>
                      <option value="newton">Newton (N)</option>
                      <option value="dyne">Dyne</option>
                      <option value="lbf">Pound-force (lbf)</option>
                      <option value="kgf">Kilogram-force (kgf)</option>
                    </>
                  )}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-natural-tan uppercase">Converted Result</label>
                <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-mono font-bold text-emerald-950 truncate">
                  {convertUnit(unitValue, unitCategory, unitFrom, unitTo)}
                </div>
                <select
                  value={unitTo}
                  onChange={(e) => setUnitTo(e.target.value)}
                  className="w-full p-1.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-semibold"
                >
                  {unitCategory === 'energy' && (
                    <>
                      <option value="ev">Electron-volt (eV)</option>
                      <option value="joule">Joule (J)</option>
                      <option value="calorie">Calorie (cal)</option>
                      <option value="kwh">Kilowatt-hour (kWh)</option>
                      <option value="btu">BTU</option>
                    </>
                  )}
                  {unitCategory === 'pressure' && (
                    <>
                      <option value="pascal">Pascal (Pa)</option>
                      <option value="atm">Atmosphere (atm)</option>
                      <option value="bar">Bar</option>
                      <option value="torr">Torr / mmHg</option>
                      <option value="psi">PSI (lbf/in²)</option>
                    </>
                  )}
                  {unitCategory === 'force' && (
                    <>
                      <option value="lbf">Pound-force (lbf)</option>
                      <option value="newton">Newton (N)</option>
                      <option value="dyne">Dyne</option>
                      <option value="kgf">Kilogram-force (kgf)</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: STEM Core Formula Catalogue */}
      <div className="bg-white rounded-3xl border border-natural-border p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="serif text-2xl font-bold text-natural-text">High-Yield STEM Formula Reference Sheet</h3>
            <p className="text-xs text-natural-tan font-medium">Click any formula to load it into the LaTeX scratchpad or request an AI derivation</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-natural-tan" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search formulas or domains..."
              className="w-full pl-9 pr-3.5 py-2 bg-natural-bg/50 border border-natural-border rounded-xl text-xs focus:outline-none focus:border-natural-sage"
            />
          </div>
        </div>

        <div className="space-y-6">
          {filteredCatalogue.map((cat) => (
            <div key={cat.category} className="space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-natural-tan block border-b border-natural-border/60 pb-1">
                {cat.category}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {cat.formulas.map((f) => (
                  <div
                    key={f.name}
                    onClick={() => {
                      setLatexInput(f.latex);
                      handleExplainFormula(f.latex, cat.category);
                    }}
                    className="p-4 bg-natural-bg/30 hover:bg-white hover:border-natural-sage border border-natural-border/80 rounded-2xl transition-all cursor-pointer group shadow-2xs hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-xs text-natural-text group-hover:text-natural-sage transition-colors">
                        {f.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-natural-tan opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                    <div className="font-mono text-xs font-bold text-purple-900 bg-purple-50/70 p-2 rounded-xl mb-2 overflow-x-auto">
                      {f.latex}
                    </div>
                    <p className="text-[11px] text-natural-tan leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
