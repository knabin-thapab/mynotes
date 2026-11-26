export type DiagramId =
  | 'ch1-dc-ohm-basic'
  | 'ch1-series-resistors'
  | 'ch1-parallel-resistors'
  | 'ch1-kvl-loop'
  | 'ch1-kcl-node'
  | 'ch1-ideal-vs-practical-source'
  | 'ch1-controlled-sources'
  | 'ch1-thevenin-process'
  | 'ch1-norton-process'
  | 'ch1-max-power'
  | 'ch1-ex-2082-chaitra-q1'
  | 'ch1-ex-2082-chaitra-q1-s1'
  | 'ch1-ex-2082-chaitra-q1-s2'
  | 'ch1-ex-2082-kartik-q1'
  | 'ch1-ex-2082-kartik-q1-th'
  | 'ch1-ex-2081-baishakh-q1'
  | 'ch1-ex-2081-kartik-q1'
  | 'ch1-ex-2081-chaitra-q1'
  | 'ch1-series-parallel-red-orig'
  | 'ch1-series-parallel-red-s1'
  | 'ch1-series-parallel-red-s2'
  | 'ch2-ac-generator'
  | 'ch2-sine-characteristics'
  | 'ch2-avg-rms-visual'
  | 'ch2-half-wave-rect'
  | 'ch2-full-wave-rect'
  | 'ch2-ramp-2081-chaitra'
  | 'ch3-pure-r-phasor'
  | 'ch3-pure-l-phasor'
  | 'ch3-pure-c-phasor'
  | 'ch3-series-rl'
  | 'ch3-series-rc'
  | 'ch3-series-rlc'
  | 'ch3-impedance-triangle'
  | 'ch3-power-triangle'
  | 'ch3-parallel-ac-2082-chaitra'
  | 'ch3-series-parallel-2082-kartik'
  | 'ch3-series-parallel-2081-baishakh'
  | 'ch3-series-parallel-2081-chaitra'
  | 'ch3-three-phase-gen'
  | 'ch3-star-connection'
  | 'ch3-delta-connection'
  | 'ch4-pn-junction'
  | 'ch4-forward-reverse-bias'
  | 'ch4-diode-vi-curve'
  | 'ch4-diode-models'
  | 'ch4-clipper-series-parallel'
  | 'ch4-clamper-circuit'
  | 'ch4-clamper-2082-kartik'
  | 'ch4-clamper-partial'
  | 'ch4-zener-regulator'
  | 'ch4-zener-2082-chaitra'
  | 'ch4-special-diodes'
  | 'ch4-half-wave-rectifier'
  | 'ch4-center-tap-rectifier'
  | 'ch4-bridge-rectifier'
  | 'ch5-bjt-npn-pnp'
  | 'ch5-bjt-cb-ce-cc'
  | 'ch5-bjt-ce-chars'
  | 'ch5-bjt-fixed-bias'
  | 'ch5-bjt-emitter-bias'
  | 'ch5-bjt-voltage-divider'
  | 'ch5-bjt-dc-load-line'
  | 'ch5-bjt-switch'
  | 'ch5-bjt-t-pi-model'
  | 'ch5-bjt-diff-amp'
  | 'ch5-jfet-structure'
  | 'ch5-emosfet-structure'
  | 'ch5-dmosfet-structure'
  | 'ch5-mosfet-chars'
  | 'ch5-cmos-inverter'
  | 'ch6-opamp-model'
  | 'ch6-opamp-inverting'
  | 'ch6-opamp-non-inverting'
  | 'ch6-opamp-summing'
  | 'ch6-opamp-subtractor'
  | 'ch6-opamp-integrator'
  | 'ch6-opamp-differentiator'
  | 'ch6-feedback-block'
  | 'ch6-square-wave-gen'
  | 'ch6-triangular-wave-gen'
  | 'ch6-phase-shift-osc'
  | 'ch6-wien-bridge-osc'
  | 'lab-1-bench'
  | 'lab-11-ldr-sensor';

export interface DiagramExplanation {
  id: DiagramId;
  title: string;
  caption: string;
  components: string[];
  currentFlow: string;
  voltageBehavior: string;
  inputChangeEffect: string;
}

export interface FormulaDefinition {
  name: string;
  expression: string;
  symbols: { symbol: string; meaning: string; unit: string }[];
  calculates: string;
  whenToUse: string;
  examCue: string;
}

export interface NumericalStep {
  label: string;
  detail: string;
  diagramId?: DiagramId;
}

export interface NumericalProblem {
  id: string;
  title: string;
  level: 'Basic' | 'Intermediate' | 'IOE Exam-Level';
  sourceNote?: string;
  question: string;
  asking: string;
  given: string[];
  required: string;
  formula: string;
  formulaReason: string;
  substitution: string;
  steps: NumericalStep[];
  units: string;
  finalAnswer: string;
  verification?: string;
  initialDiagramId?: DiagramId;
}

export interface DerivationItem {
  id: string;
  title: string;
  marksHint: string;
  toDerive: string;
  diagramId?: DiagramId;
  basicLaw: string;
  steps: { explanation: string; math: string }[];
  finalEquation: string;
  assumptions: string[];
}

export interface TopicSection {
  id: string;
  code: string;
  title: string;
  syllabusHours?: string;
  basicUnderstanding: {
    summary: string;
    realLifeExamples: { device: string; connection: string }[];
  };
  technicalDefinition: string;
  workingPrinciple: string[];
  formulas: FormulaDefinition[];
  diagrams: DiagramExplanation[];
  simpleExample: NumericalProblem;
  ioeExample: NumericalProblem;
  derivations?: DerivationItem[];
  commonMistakes: { mistake: string; correction: string }[];
}

export interface ChapterData {
  id: number;
  slug: string;
  numberLabel: string;
  title: string;
  hours: number;
  priorityNote: string;
  shortDescription: string;
  syllabusOutline: string[];
  interactiveWidgetId?:
    | 'dc-divider'
    | 'ac-wave-phasor'
    | 'rlc-impedance'
    | 'rectifier-zener'
    | 'bjt-loadline'
    | 'opamp-oscillator';
  topics: TopicSection[];
}

export interface ExamQuestionItem {
  id: string;
  chapterId: number;
  topicCode: string;
  category: 'Verified Past Question' | 'Syllabus-Based Important' | 'Predicted Practice';
  yearSession?: string;
  marks?: string;
  sourceRef?: string;
  priority: 'High' | 'Medium' | 'Foundational';
  reasonForSelection: string;
  question: string;
  diagramId?: DiagramId;
  solutionSteps: string[];
  finalAnswer: string;
}

export interface FormulaBookEntry {
  id: string;
  chapterId: number;
  chapterTitle: string;
  name: string;
  expression: string;
  symbols: string;
  siUnits: string;
  application: string;
  miniExample: string;
}

export interface LabExperiment {
  number: number;
  title: string;
  chapterRef: string;
  aim: string;
  apparatus: string[];
  diagramId: DiagramId;
  diagramCaption: string;
  theory: string[];
  formulas: string[];
  procedure: string[];
  observationNote: string;
  observationHeaders: string[];
  illustrativeRows: string[][];
  sampleCalculation: string[];
  expectedGraphNote: string;
  resultStatement: string;
  precautions: string[];
  vivaQA: { q: string; a: string }[];
}

export interface PracticeQuestionItem {
  id: string;
  chapterId: number;
  difficulty: 'Basic' | 'Intermediate' | 'IOE Exam-Level';
  topicTitle: string;
  question: string;
  diagramId?: DiagramId;
  hint: string;
  solutionSteps: string[];
  explanation: string;
  finalAnswer: string;
  numericCheck?: {
    expectedValue: number;
    tolerance: number;
    unit: string;
    promptLabel: string;
  };
}
