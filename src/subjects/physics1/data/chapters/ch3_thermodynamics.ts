import { ChapterData } from '../../types/textbook';

export const ch3Thermodynamics: ChapterData = {
  id: 3,
  slug: 'heat-and-thermodynamics',
  numberLabel: 'Chapter 3',
  title: 'Heat and Thermodynamics',
  hours: 8,
  priorityNote: 'New in ENSH 102 (2080) · 10–12 Marks Expected · Derivations & Conceptual Numericals',
  overview:
    'Calorific value & bomb calorimeter, Dulong-Petit & Einstein specific heat laws, equipartition & atomicity of gases, Van der Waals critical constants, thermodynamic laws, Clapeyron equation, entropy, negative energy/temperature, Maxwell relations, Gibbs free energy, Fourier conduction, thermal resistance, convection, Fick\'s diffusion, Stefan-Newton cooling, pyrheliometer & pyrometer.',
  syllabusTopics: [
    'Calorific value of foods & fuels, Bomb calorimeter',
    'Specific heat of solids: Dulong-Petit law & Einstein\'s law',
    'Degrees of freedom, Equipartition of energy & Atomicity of gases',
    'Van der Waals equation of real gases & Critical constants',
    'Laws of thermodynamics, Clapeyron latent heat equation, Entropy & Third law',
    'Negative energy/temperature, Maxwell\'s thermodynamic relations, Gibbs free energy & phase transitions',
    'Fourier\'s law, Building thermal conductivity, Thermal resistance, Convection & Law of diffusion',
    'Stefan\'s law & Newton\'s law of cooling, Pyrheliometer & Pyrometer',
  ],
  diagramIds: ['ch3-bomb-calorimeter', 'ch3-van-der-waals', 'ch3-conduction'],
  topics: [
    {
      id: 'ch3-calorimetry-solid-heat',
      code: '3.1.1 – 3.1.3',
      title: 'Calorific Value, Bomb Calorimeter & Specific Heat of Solids',
      basicUnderstanding:
        'Calorific value tells you how much heat energy you get by burning $1\\text{ kg}$ of fuel (like petrol or coal) or digesting $1\\text{ g}$ of food. We measure it inside a heavy-walled steel Bomb Calorimeter so not a single drop of heat escapes. Meanwhile, inside solid crystals, atoms vibrate like tiny 3D springs—giving $C_v = 3R$ at room temperature (Dulong-Petit), though quantum freezing drops $C_v \\to 0$ near absolute zero (Einstein\'s law).',
      realLifeExample:
        'Food nutrition labels (kcal per 100g) and coal/diesel quality testing in power plants rely on Bomb Calorimetry.',
      examDefinition:
        'Calorific value is the total heat liberated by complete combustion of unit mass (or unit volume for gases) of a fuel or food. Dulong–Petit law states that the molar specific heat at constant volume of most solid elements is constant and equal to $3R \\approx 24.94\\text{ J mol}^{-1}\\text{K}^{-1}$.',
      physicalMeaning:
        'In a Bomb Calorimeter, combustion occurs at constant volume ($dV = 0$), so heat released equals internal energy drop ($-\\Delta U$). For solids, each atom oscillates in 3 perpendicular axes with 2 quadratic energy terms per axis ($3 \\times 2 = 6$ degrees of freedom), giving $U = 3RT$ classically. Einstein quantized these oscillators with $h\\nu$, explaining why $C_v$ vanishes exponentially as $T \\to 0\\text{ K}$.',
      diagramIds: ['ch3-bomb-calorimeter'],
      formulas: [
        {
          id: 'f3-1',
          name: 'Bomb Calorimeter Gross Calorific Value (GCV)',
          latex: '\\text{GCV} = \\frac{(M_w + W)\\, s_w\\, (T_2 - T_1)}{m_f}',
          symbols: [
            { symbol: '\\text{GCV}', meaning: 'Higher (Gross) calorific value of fuel', unit: 'J/kg (or kJ/kg)' },
            { symbol: 'M_w', meaning: 'Mass of water in calorimeter', unit: 'kg' },
            { symbol: 'W', meaning: 'Water equivalent of calorimeter & bomb', unit: 'kg' },
            { symbol: 's_w', meaning: 'Specific heat capacity of water (4186 J/kg·K)', unit: 'J/(kg·K)' },
            { symbol: 'T_2 - T_1', meaning: 'Corrected temperature rise', unit: 'K (or °C)' },
            { symbol: 'm_f', meaning: 'Mass of fuel sample burned', unit: 'kg' },
          ],
          calculates: 'Energy content per kg of solid or liquid fuel/food.',
          whenToUse: 'Use for Bomb calorimeter problems (subtract latent heat of steam formed by hydrogen to get Net Calorific Value: $\\text{NCV} = \\text{GCV} - 0.09\\,H\\cdot L_{\\text{steam}}$).',
          questionCue: 'Keywords: "bomb calorimeter", "water equivalent", "calorific value", "GCV/NCV".',
        },
        {
          id: 'f3-2',
          name: "Dulong-Petit & Einstein's Specific Heat Law",
          latex: 'C_v^{\\text{DP}} = 3R, \\qquad C_v^{\\text{Einstein}} = 3R \\left(\\frac{\\Theta_E}{T}\\right)^2 \\frac{e^{\\Theta_E/T}}{(e^{\\Theta_E/T} - 1)^2}',
          symbols: [
            { symbol: 'R', meaning: 'Universal gas constant (8.314 J/mol·K)', unit: 'J/(mol·K)' },
            { symbol: '\\Theta_E', meaning: 'Einstein temperature ($h\\nu / k_B$)', unit: 'K' },
            { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
          ],
          calculates: 'Molar heat capacity of crystalline solids at high ($T \\gg \\Theta_E$) and low temperatures.',
          whenToUse: 'Use $3R$ at room/high $T$, and Einstein\'s quantum formula when $\\Theta_E$ and $T$ are given.',
          questionCue: 'Keywords: "Dulong-Petit", "Einstein temperature", "specific heat of solid at low T".',
        },
      ],
      simpleExample: {
        question: '$0.8\\text{ g}$ of coal is burned in a bomb calorimeter containing $2.0\\text{ kg}$ of water (water equivalent $W = 0.4\\text{ kg}$). Temperature rises from $20^\\circ\\text{C}$ to $22.6^\\circ\\text{C}$. Find GCV ($s_w = 4.186\\text{ kJ/kg}\\cdot\\text{K}$).',
        given: ['$m_f = 0.8\\text{ g} = 8\\times 10^{-4}\\text{ kg}$', '$M_w = 2.0\\text{ kg}$', '$W = 0.4\\text{ kg}$', '$\\Delta T = 2.6\\text{ K}$'],
        toFind: 'Gross Calorific Value (GCV)',
        formulaUsed: '$\\text{GCV} = \\frac{(M_w + W)s_w\\Delta T}{m_f}$',
        steps: [
          'Total heat absorbed $= (2.0 + 0.4) \\times 4.186 \\times 2.6 = 26.12\\text{ kJ}$',
          '$\\text{GCV} = \\frac{26.12\\text{ kJ}}{8\\times 10^{-4}\\text{ kg}} = 32,651\\text{ kJ/kg} \\approx 32.65\\text{ MJ/kg}$',
        ],
        finalAnswer: '$\\text{GCV} = 32.65\\text{ MJ/kg}$',
      },
      examPoints: [
        'Dulong-Petit fails for light, strongly bonded solids like Diamond, Boron, and Silicon at room temperature because their $\\Theta_E > 300\\text{ K}$.',
        'Einstein assumed all atoms vibrate at one single frequency $\\nu$; at ultra-low $T$, $C_v$ drops exponentially (Debye improved this to $T^3$).',
      ],
    },
    {
      id: 'ch3-kinetic-real-gas',
      code: '3.2.1 – 3.2.5',
      title: 'Degrees of Freedom, Equipartition, Atomicity & Van der Waals Real Gas',
      basicUnderstanding:
        'Gas molecules move in $x, y, z$ directions (3 translational motions), and polyatomic molecules also tumble (rotational) and stretch (vibrational). Maxwell\'s equipartition says nature shares thermal energy equally: $\\frac{1}{2}k_B T$ per active degree of freedom! Real gases also occupy physical volume ($b$) and pull gently on each other ($a/V^2$), which Van der Waals modeled to predict gas liquefaction at critical point $(P_c, V_c, T_c)$.',
      realLifeExample:
        'Compressing LPG/CNG or nitrogen below its critical temperature $T_c$ turns it into liquid inside cylinders.',
      examDefinition:
        'Degrees of freedom ($f$) is the total number of independent squared coordinates required to specify the dynamical configuration and energy of a molecule. Maxwell\'s law of equipartition of energy states that in thermal equilibrium at temperature $T$, each quadratic degree of freedom carries an average energy of $\\frac{1}{2}k_B T$.',
      physicalMeaning:
        'Knowing $f$ immediately determines the atomicity and adiabatic ratio $\\gamma = C_p/C_v = 1 + \\frac{2}{f}$: monatomic ($f=3, \\gamma=1.67$), diatomic rigid ($f=5, \\gamma=1.40$), polyatomic non-linear ($f=6, \\gamma=1.33$). In real gases, excluded molecular volume reduces free volume to $(V - nb)$, and intermolecular attraction lowers wall pressure by $a(n/V)^2$.',
      diagramIds: ['ch3-van-der-waals'],
      formulas: [
        {
          id: 'f3-3',
          name: 'Equipartition & Atomicity Ratio',
          latex: '\\bar{E} = \\frac{f}{2} k_B T, \\quad C_v = \\frac{f}{2}R, \\quad C_p = \\left(\\frac{f}{2}+1\\right)R, \\quad \\gamma = \\frac{C_p}{C_v} = 1 + \\frac{2}{f}',
          symbols: [
            { symbol: 'f', meaning: 'Degrees of freedom (3 mono, 5 diatomic, 6 polyatomic)', unit: 'unitless' },
            { symbol: '\\gamma', meaning: 'Adiabatic index (ratio of specific heats)', unit: 'unitless' },
          ],
          calculates: 'Molar heat capacities and atomicity of an ideal gas.',
          whenToUse: 'Use when given gas atomicity or $\\gamma$ to identify $f$ or compute $C_v, C_p$.',
          questionCue: 'Keywords: "degree of freedom", "equipartition", "atomicity", "Cp/Cv".',
        },
        {
          id: 'f3-4',
          name: 'Van der Waals Equation & Critical Constants',
          latex: '\\left(P + \\frac{a}{V_m^2}\\right)(V_m - b) = RT, \\quad V_c = 3b, \\quad P_c = \\frac{a}{27b^2}, \\quad T_c = \\frac{8a}{27Rb}',
          symbols: [
            { symbol: 'a', meaning: 'Attraction correction constant', unit: 'Pa·m⁶/mol²' },
            { symbol: 'b', meaning: 'Co-volume (4× actual molecular volume per mole)', unit: 'm³/mol' },
            { symbol: 'P_c, V_c, T_c', meaning: 'Critical pressure, molar volume, and temperature', unit: 'Pa, m³/mol, K' },
          ],
          calculates: 'Real gas pressure/temperature or critical constants $(P_c, V_c, T_c)$ from $(a, b)$ and vice versa.',
          whenToUse: 'Use for real gas liquefaction or Van der Waals parameter problems.',
          questionCue: 'Notice the universal compressibility factor at critical point: $\\frac{P_c V_c}{R T_c} = \\frac{3}{8} = 0.375$.',
        },
      ],
      simpleExample: {
        question: 'For $\\text{CO}_2$ gas, $a = 0.364\\text{ Pa}\\cdot\\text{m}^6/\\text{mol}^2$ and $b = 4.27\\times 10^{-5}\\text{ m}^3/\\text{mol}$. Calculate its critical temperature $T_c$ ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$).',
        given: ['$a = 0.364\\text{ Pa}\\cdot\\text{m}^6/\\text{mol}^2$', '$b = 4.27\\times 10^{-5}\\text{ m}^3/\\text{mol}$'],
        toFind: 'Critical temperature $T_c$',
        formulaUsed: '$T_c = \\frac{8a}{27Rb}$',
        steps: [
          '$T_c = \\frac{8 \\times 0.364}{27 \\times 8.314 \\times 4.27\\times 10^{-5}}$',
          '$T_c = \\frac{2.912}{9.585\\times 10^{-3}} = 303.8\\text{ K}$ ($30.6^\\circ\\text{C}$)',
        ],
        finalAnswer: '$T_c = 303.8\\text{ K}$ ($30.6^\\circ\\text{C}$)',
      },
      examPoints: [
        'Co-volume $b$ equals $4$ times the actual volume of 1 mole of spherical molecules ($b = 4 N_A \\cdot \\frac{4}{3}\\pi r^3$).',
        'At the critical point, $(\\partial P / \\partial V)_T = 0$ and $(\\partial^2 P / \\partial V^2)_T = 0$ simultaneously.',
      ],
    },
    {
      id: 'ch3-thermodynamics-laws',
      code: '3.3.1 – 3.3.6',
      title: 'Laws of Thermodynamics, Clapeyron, Entropy, Negative Energy, Maxwell & Gibbs',
      basicUnderstanding:
        'Thermodynamics governs energy bookkeeping: Energy is conserved (1st Law), disorder/entropy never decreases spontaneously (2nd Law), and absolute zero $0\\text{ K}$ is unreachable with zero entropy in perfect crystals (3rd Law). Gibbs free energy $G = H - TS$ tells us when water freezes or boils, while Maxwell\'s 4 relations act as calculus bridges connecting measurable $P, V, T$ to hidden entropy $S$.',
      realLifeExample:
        'Why ice skates glide (Clapeyron equation shows pressure lowers water\'s melting point!), refrigerator cycles, and laser population inversion (an inverted system with more atoms in high-energy states behaves like a negative Kelvin temperature!).',
      examDefinition:
        '1st Law: $dQ = dU + P\\,dV$. 2nd Law: Entropy of an isolated system never decreases ($dS \\ge dQ/T$). 3rd Law (Nernst–Planck): As $T \\to 0\\text{ K}$, the entropy of any pure, perfectly crystalline substance approaches zero ($\\lim_{T\\to 0} S = 0$). Gibbs free energy is $G = U + PV - TS = H - TS$.',
      physicalMeaning:
        'Negative Energy / Negative Absolute Temperature: In systems with an upper bound on energy (like nuclear spins in a magnetic field or laser levels), adding energy beyond the midpoint forces more particles into the upper state ($N_2 > N_1$), so entropy $S$ decreases as $U$ increases! Since $\\frac{1}{T} = (\\frac{\\partial S}{\\partial U})_V < 0$, the system exhibits negative temperature $T < 0$ (which is actually hotter than $+\\infty\\text{ K}$ because heat flows from $T<0$ to $T>0$). Similarly, bound states (like electrons in atoms or gravitational orbits) have negative potential/total energy relative to free particles.',
      formulas: [
        {
          id: 'f3-5',
          name: 'Clausius–Clapeyron Latent Heat Equation',
          latex: '\\frac{dP}{dT} = \\frac{L}{T(V_2 - V_1)}',
          symbols: [
            { symbol: 'dP/dT', meaning: 'Slope of phase coexistence curve (melting/boiling)', unit: 'Pa/K' },
            { symbol: 'L', meaning: 'Specific (or molar) latent heat of phase change', unit: 'J/kg (or J/mol)' },
            { symbol: 'V_1, V_2', meaning: 'Specific volumes of initial and final phases', unit: 'm³/kg' },
          ],
          calculates: 'Shift in boiling/melting temperature with pressure.',
          whenToUse: 'Use for phase transition pressure-temperature problems.',
          questionCue: 'Keywords: "Clapeyron", "melting point changes with pressure", "boiling point at altitude".',
        },
        {
          id: 'f3-6',
          name: "Maxwell's Four Thermodynamic Relations & Gibbs Function",
          latex: '\\begin{aligned} (1)\\;& \\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V & (2)\\;& \\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P \\\\ (3)\\;& \\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V & (4)\\;& \\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P \\end{aligned}',
          symbols: [
            { symbol: 'G = H - TS', meaning: 'Gibbs free energy; dG = -S dT + V dP (constant across phase transition)', unit: 'J' },
          ],
          calculates: 'Exact partial derivatives linking entropy $S$ to $P, V, T$ via exact differentials of $U, H, F, G$.',
          whenToUse: 'Use to derive Clapeyron equation (from Relation 3) or $C_p - C_v = R$.',
          questionCue: 'Mnemonic for 4 potentials: "Good Physicists Have Studied Under Very Fine Teachers" ($dG = -SdT + VdP$, etc.).',
        },
      ],
      simpleExample: {
        question: 'Calculate the change in melting point of ice when pressure increases by $10\\text{ atm}$ ($1.013\\times 10^6\\text{ Pa}$). Given $L_f = 3.34\\times 10^5\\text{ J/kg}$, $v_{\\text{ice}} = 1.091\\times 10^{-3}\\text{ m}^3/\\text{kg}$, $v_{\\text{water}} = 1.000\\times 10^{-3}\\text{ m}^3/\\text{kg}$, $T = 273\\text{ K}$.',
        given: ['$\\Delta P = 1.013\\times 10^6\\text{ Pa}$', '$L = 3.34\\times 10^5\\text{ J/kg}$', '$V_2 - V_1 = -0.091\\times 10^{-3}\\text{ m}^3/\\text{kg}$', '$T = 273\\text{ K}$'],
        toFind: 'Change in melting point $\\Delta T$',
        formulaUsed: '$\\frac{dP}{dT} = \\frac{L}{T(V_2 - V_1)} \\implies \\Delta T = \\frac{T(V_2 - V_1)\\Delta P}{L}$',
        steps: [
          '$\\Delta T = \\frac{273 \\times (-0.091\\times 10^{-3}) \\times 1.013\\times 10^6}{3.34\\times 10^5}$',
          '$\\Delta T = \\frac{-25166}{334000} = -0.0753\\text{ K}$ (or $-0.075^\\circ\\text{C}$)',
        ],
        finalAnswer: '$\\Delta T = -0.075\\text{ K}$ (melting point drops by $0.075^\\circ\\text{C}$)',
      },
      examPoints: [
        'At any first-order phase transition (solid$\\leftrightarrow$liquid$\\leftrightarrow$vapor), $T$ and $P$ are constant and $G_1 = G_2$ ($\Delta G = 0$), while $S$ and $V$ jump discontinuously.',
        'Third Law consequence: Specific heats $C_p, C_v \\to 0$ and thermal expansion $\\beta \\to 0$ as $T \\to 0\\text{ K}$, proving absolute zero is unattainable in finite steps.',
      ],
    },
    {
      id: 'ch3-heat-mass-transfer',
      code: '3.4.1 – 3.4.7',
      title: 'Heat & Mass Transfer: Fourier, Thermal Resistance, Convection, Diffusion, Radiation & Pyrometry',
      basicUnderstanding:
        'Heat moves in three ways: Conduction through walls (Fourier\'s law, resisted by thermal resistance $R_{\\text{th}}$), Convection via moving air/water (natural vs forced), and Radiation via electromagnetic waves (Stefan\'s law $T^4$, which simplifies to Newton\'s cooling law for small $\\Delta T$). Meanwhile, perfume or ink spreads by Fick\'s diffusion law. To measure blazing furnace temperatures or sunlight without melting a thermometer, engineers use Pyrometers and Pyrheliometers.',
      realLifeExample:
        'Cavity brick walls and fiberglass roof insulation in buildings increase thermal resistance $R_{\\text{th}}$ to reduce winter heating costs; optical pyrometers measure molten steel at $1600^\\circ\\text{C}$ from a safe distance.',
      examDefinition:
        'Fourier\'s law states that the rate of heat conduction $\\frac{dQ}{dt}$ through a homogeneous material is proportional to cross-sectional area $A$ and negative temperature gradient $-\\frac{dT}{dx}$: $\\frac{dQ}{dt} = -kA\\frac{dT}{dx}$. Thermal resistance is $R_{\\text{th}} = \\frac{L}{kA}$.',
      physicalMeaning:
        'In building sciences, multi-layer walls (brick + air gap + plaster) act like series thermal resistors $R_{\\text{total}} = \\sum \\frac{L_i}{k_i A}$. In mass transfer, Fick\'s first law $J = -D\\frac{dC}{dx}$ is mathematically identical to Fourier\'s law (concentration gradient drives mass flux). For radiation, expanding Stefan\'s $e\\sigma(T^4 - T_0^4)$ when $T - T_0 \\ll T_0$ directly yields Newton\'s law of cooling $\\frac{dT}{dt} \\propto -(T - T_0)$.',
      diagramIds: ['ch3-conduction'],
      formulas: [
        {
          id: 'f3-7',
          name: "Fourier's Law, Thermal Resistance & Fick's Diffusion Law",
          latex: '\\frac{dQ}{dt} = -kA\\frac{dT}{dx} = \\frac{T_1 - T_2}{R_{\\text{th}}}, \\quad R_{\\text{th}} = \\frac{L}{kA}, \\quad J = -D\\frac{dC}{dx}',
          symbols: [
            { symbol: 'k', meaning: 'Thermal conductivity', unit: 'W/(m·K)' },
            { symbol: 'R_{\\text{th}}', meaning: 'Thermal resistance', unit: 'K/W' },
            { symbol: 'J', meaning: 'Diffusive mass/molar flux', unit: 'kg/(m²·s) or mol/(m²·s)' },
            { symbol: 'D', meaning: 'Diffusion coefficient (diffusivity)', unit: 'm²/s' },
          ],
          calculates: 'Steady-state heat flow across walls, interface temperature, or diffusive flux.',
          whenToUse: 'Use for slabs in series/parallel, building insulation, or gas/solute diffusion.',
          questionCue: 'Keywords: "thermal conductivity", "composite wall", "thermal resistance", "Fick\'s law", "diffusion".',
        },
        {
          id: 'f3-8',
          name: "Stefan's Law & Newton's Law of Cooling",
          latex: 'P = e\\sigma A (T^4 - T_0^4) \\xrightarrow{\\Delta T \\ll T_0} 4 e\\sigma A T_0^3 (T - T_0)',
          symbols: [
            { symbol: '\\sigma', meaning: 'Stefan-Boltzmann constant (5.67 × 10⁻⁸)', unit: 'W/(m²·K⁴)' },
            { symbol: 'e', meaning: 'Emissivity (0 ≤ e ≤ 1)', unit: 'unitless' },
            { symbol: 'T, T_0', meaning: 'Absolute temperatures of body and surroundings', unit: 'K' },
          ],
          calculates: 'Radiative power loss and linear cooling approximation for small temperature excess.',
          whenToUse: 'Use Stefan\'s law for large $\\Delta T$ (furnaces, stars, filaments) and Newton\'s cooling for small $\\Delta T$ ($<30\\text{ K}$).',
          questionCue: 'Keywords: "Stefan\'s law", "Newton\'s law of cooling", "pyrometer", "pyrheliometer".',
        },
      ],
      simpleExample: {
        question: 'A brick wall ($k_1 = 0.7\\text{ W/m}\\cdot\\text{K}$, thickness $20\\text{ cm}$) is insulated with foam ($k_2 = 0.035\\text{ W/m}\\cdot\\text{K}$, thickness $5\\text{ cm}$). If inner surface is at $22^\\circ\\text{C}$ and outer at $2^\\circ\\text{C}$, find heat loss per $\\text{m}^2$.',
        given: ['$L_1 = 0.20\\text{ m}, k_1 = 0.7$', '$L_2 = 0.05\\text{ m}, k_2 = 0.035$', '$\\Delta T = 20\\text{ K}$', '$A = 1\\text{ m}^2$'],
        toFind: 'Heat flux $Q/(At)$ in $\\text{W/m}^2$',
        formulaUsed: '$\\frac{Q}{t} = \\frac{T_1 - T_2}{R_1 + R_2}$',
        steps: [
          '$R_1 = \\frac{0.20}{0.7 \\times 1} = 0.2857\\text{ K/W}$; $R_2 = \\frac{0.05}{0.035 \\times 1} = 1.4286\\text{ K/W}$',
          '$R_{\\text{total}} = 0.2857 + 1.4286 = 1.7143\\text{ K/W}$',
          '$\\frac{Q}{t} = \\frac{20}{1.7143} = 11.67\\text{ W/m}^2$',
        ],
        finalAnswer: 'Heat loss $= 11.67\\text{ W/m}^2$',
      },
      examPoints: [
        'Convection types: Natural (free) convection driven by buoyancy density differences vs Forced convection driven by fans/pumps.',
        'Pyrheliometer (e.g., Angstrom Pyrheliometer) measures direct beam solar irradiance ($\\text{W/m}^2$) via electrical compensation heating of a blackened manganin strip.',
        'Pyrometer (Disappearing-filament Optical Pyrometer & Radiation Pyrometer) measures high furnace temperatures ($>700^\\circ\\text{C}$) non-contact using Planck/Stefan thermal radiation.',
      ],
    },
  ],
  derivations: [
    {
      id: 'd3-critical-constants',
      title: 'Critical Constants (Pc, Vc, Tc) from Van der Waals Equation',
      marks: 5,
      examFrequencyNote: 'High-Priority ENSH 102 Derivation',
      goal: 'Derive $V_c = 3b$, $P_c = \\frac{a}{27b^2}$, and $T_c = \\frac{8a}{27Rb}$ from Van der Waals equation for 1 mole.',
      diagramId: 'ch3-van-der-waals',
      basicPrinciple: 'At the critical point on the $P\\text{–}V$ isotherm, the curve has a horizontal point of inflection: $\\left(\\frac{\\partial P}{\\partial V}\\right)_{T_c} = 0$ and $\\left(\\frac{\\partial^2 P}{\\partial V^2}\\right)_{T_c} = 0$.',
      assumptions: ['Gas obeys $(P + a/V^2)(V - b) = RT$ for 1 mole.'],
      steps: [
        {
          explanation: 'Express $P$ explicitly in terms of $V$ and $T$:',
          math: 'P = \\frac{RT}{V - b} - \\frac{a}{V^2}',
        },
        {
          explanation: 'Set the first derivative at $T = T_c, V = V_c$ to zero:',
          math: '\\left(\\frac{\\partial P}{\\partial V}\\right)_{T_c} = -\\frac{RT_c}{(V_c - b)^2} + \\frac{2a}{V_c^3} = 0 \\implies \\frac{RT_c}{(V_c - b)^2} = \\frac{2a}{V_c^3} \\quad \\text{--- (1)}',
        },
        {
          explanation: 'Set the second derivative at $(V_c, T_c)$ to zero:',
          math: '\\left(\\frac{\\partial^2 P}{\\partial V^2}\\right)_{T_c} = \\frac{2RT_c}{(V_c - b)^3} - \\frac{6a}{V_c^4} = 0 \\implies \\frac{2RT_c}{(V_c - b)^3} = \\frac{6a}{V_c^4} \\quad \\text{--- (2)}',
        },
        {
          explanation: 'Divide equation (1) by equation (2):',
          math: '\\frac{V_c - b}{2} = \\frac{V_c}{3} \\implies 3V_c - 3b = 2V_c \\implies V_c = 3b',
        },
        {
          explanation: 'Substitute $V_c = 3b$ into equation (1) to find $T_c$:',
          math: '\\frac{RT_c}{(2b)^2} = \\frac{2a}{(3b)^3} \\implies T_c = \\frac{8a}{27Rb}',
        },
        {
          explanation: 'Substitute $V_c$ and $T_c$ into the Van der Waals equation for $P_c$:',
          math: 'P_c = \\frac{R(8a/27Rb)}{3b - b} - \\frac{a}{(3b)^2} = \\frac{4a}{27b^2} - \\frac{3a}{27b^2} = \\frac{a}{27b^2}',
        },
      ],
      finalEquation: 'V_c = 3b, \\quad T_c = \\frac{8a}{27Rb}, \\quad P_c = \\frac{a}{27b^2}',
    },
    {
      id: 'd3-clapeyron-maxwell',
      title: 'Maxwell Relations & Derivation of Clausius–Clapeyron Equation',
      marks: 5,
      examFrequencyNote: 'Core ENSH 102 Derivation',
      goal: 'Derive Maxwell\'s 4 thermodynamic relations and obtain $\\frac{dP}{dT} = \\frac{L}{T(V_2 - V_1)}$.',
      basicPrinciple: 'Thermodynamic potentials $U, H, F, G$ are exact differentials, so mixed second partial derivatives are equal ($\\frac{\\partial^2 \\Phi}{\\partial x \\partial y} = \\frac{\\partial^2 \\Phi}{\\partial y \\partial x}$).',
      assumptions: ['Reversible, quasi-static processes in closed hydrostatic systems.'],
      steps: [
        {
          explanation: 'From 1st & 2nd Laws, $dU = TdS - PdV$. Defining $H = U + PV$, $F = U - TS$, and $G = H - TS$ gives:',
          math: 'dU = TdS - PdV, \\quad dH = TdS + VdP, \\quad dF = -SdT - PdV, \\quad dG = -SdT + VdP',
        },
        {
          explanation: 'Applying Euler\'s reciprocity theorem ($\\partial_y M = \\partial_x N$ for exact differential $Mdx + Ndy$) to each potential yields Maxwell\'s 4 relations:',
          math: '\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V, \\; \\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P, \\; \\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V, \\; \\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P',
        },
        {
          explanation: 'Take the 3rd Maxwell relation $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$ and multiply both sides by $T$:',
          math: 'T\\left(\\frac{\\partial S}{\\partial V}\\right)_T = T\\left(\\frac{\\partial P}{\\partial T}\\right)_V \\implies \\left(\\frac{\\partial Q}{\\partial V}\\right)_T = T\\frac{dP}{dT}',
        },
        {
          explanation: 'During an isothermal phase transition of unit mass at constant $T$ and $P$, heat absorbed is latent heat $L$ while volume changes from $V_1$ to $V_2$:',
          math: '\\frac{L}{V_2 - V_1} = T\\frac{dP}{dT} \\implies \\frac{dP}{dT} = \\frac{L}{T(V_2 - V_1)}',
        },
      ],
      finalEquation: '\\frac{dP}{dT} = \\frac{L}{T(V_2 - V_1)}',
    },
    {
      id: 'd3-stefan-newton',
      title: "Relation Between Stefan's Law & Newton's Law of Cooling",
      marks: 4,
      examFrequencyNote: 'Frequently tested 4-mark derivation',
      goal: 'Show that Newton\'s law of cooling is a special small-temperature-difference limit of Stefan–Boltzmann\'s law.',
      basicPrinciple: 'Net radiative power $P = e\\sigma A (T^4 - T_0^4)$ equated to $mc\\left(-\\frac{dT}{dt}\\right)$.',
      assumptions: ['Temperature excess $\\Delta T = T - T_0$ is small compared to surrounding temperature $T_0$ ($\\Delta T / T_0 \\ll 1$).'],
      steps: [
        {
          explanation: 'By Stefan–Boltzmann\'s law, a body at $T = T_0 + \\Delta T$ in surroundings $T_0$ loses net heat at rate:',
          math: '-\\frac{dQ}{dt} = e\\sigma A (T^4 - T_0^4) = e\\sigma A \\left[(T_0 + \\Delta T)^4 - T_0^4\\right]',
        },
        {
          explanation: 'Factor out $T_0^4$ and apply the Binomial approximation $(1 + x)^4 \\approx 1 + 4x$ for $x = \\Delta T / T_0 \\ll 1$:',
          math: '-\\frac{dQ}{dt} = e\\sigma A T_0^4 \\left[\\left(1 + \\frac{\\Delta T}{T_0}\\right)^4 - 1\\right] \\approx e\\sigma A T_0^4 \\left[1 + 4\\frac{\\Delta T}{T_0} - 1\\right] = 4e\\sigma A T_0^3 (T - T_0)',
        },
        {
          explanation: 'Since $dQ = mc\\,dT$, the rate of cooling is proportional to $(T - T_0)$:',
          math: '-\\frac{dT}{dt} = \\left(\\frac{4e\\sigma A T_0^3}{mc}\\right)(T - T_0) = K(T - T_0)',
        },
      ],
      finalEquation: '-\\frac{dT}{dt} = K(T - T_0), \\quad K = \\frac{4e\\sigma A T_0^3}{mc}',
    },
  ],
  numericals: [
    {
      id: 'n3-1',
      title: 'Composite Wall Thermal Resistance & Interface Temperature (Intermediate)',
      level: 'Intermediate',
      sourceNote: 'ENSH 102 Syllabus Practice',
      question: 'A furnace wall consists of two layers: firebrick ($L_1 = 24\\text{ cm}, k_1 = 1.2\\text{ W/m}\\cdot\\text{K}$) and insulating brick ($L_2 = 12\\text{ cm}, k_2 = 0.2\\text{ W/m}\\cdot\\text{K}$). The inner temperature is $1000^\\circ\\text{C}$ and outer temperature is $100^\\circ\\text{C}$. Calculate (a) heat flux through the wall and (b) interface temperature.',
      whatQuestionAsks: 'Find steady-state heat transfer per $\\text{m}^2$ and the temperature $T_i$ at the junction between the two bricks.',
      givenValues: [
        { label: '$L_1, k_1$', original: '24 cm, 1.2 W/m·K', siValue: '0.24 m, 1.2 W/m·K' },
        { label: '$L_2, k_2$', original: '12 cm, 0.2 W/m·K', siValue: '0.12 m, 0.2 W/m·K' },
        { label: '$T_1, T_2$', original: '1000°C, 100°C', siValue: '$\\Delta T = 900\\text{ K}$' },
      ],
      siConversionNote: 'Convert cm $\\to$ m. Temperature difference $\\Delta T$ is numerically identical in °C and K.',
      toCalculate: 'Heat flux $q = \\frac{Q}{At}$ and interface temperature $T_i$.',
      selectedFormula: '$q = \\frac{T_1 - T_2}{(L_1/k_1) + (L_2/k_2)}$ and $q = \\frac{k_1(T_1 - T_i)}{L_1}$',
      whyThisFormula: 'In steady state, the exact same heat flux passes serially through both layers.',
      steps: [
        { description: 'Calculate thermal resistances per unit area:', math: 'r_1 = \\frac{0.24}{1.2} = 0.20\\text{ m}^2\\text{K/W}, \\quad r_2 = \\frac{0.12}{0.2} = 0.60\\text{ m}^2\\text{K/W}' },
        { description: 'Find heat flux $q$:', math: 'q = \\frac{1000 - 100}{0.20 + 0.60} = \\frac{900}{0.80} = 1125\\text{ W/m}^2' },
        { description: 'Find interface temperature $T_i$ from first layer:', math: 'T_1 - T_i = q \\cdot r_1 = 1125 \\times 0.20 = 225^\\circ\\text{C} \\implies T_i = 1000 - 225 = 775^\\circ\\text{C}' },
      ],
      finalAnswer: '(a) Heat flux $= 1125\\text{ W/m}^2$, (b) Interface temperature $T_i = 775^\\circ\\text{C}$',
      commonMistakes: ['Averaging $k_1$ and $k_2$ directly instead of adding thermal resistances $L_1/k_1 + L_2/k_2$.'],
      patternRecognition: 'Series composite slabs always equate heat rate $H$ across each layer, just like electrical current through series resistors.',
    },
    {
      id: 'n3-2',
      title: 'Gas Atomicity & Specific Heats from Equipartition (Basic)',
      level: 'Basic',
      sourceNote: 'ENSH 102 Syllabus Practice',
      question: 'A gas molecule is rigid and diatomic (like $\\text{N}_2$ at room temperature). Using Maxwell\'s law of equipartition of energy, calculate its molar heat capacities $C_v, C_p$ and adiabatic constant $\\gamma$. ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$).',
      whatQuestionAsks: 'Compute $C_v$, $C_p$, and $\\gamma$ from degrees of freedom $f$.',
      givenValues: [
        { label: 'Degrees of freedom $f$', original: 'Rigid diatomic: 3 trans + 2 rot', siValue: '$f = 5$' },
        { label: '$R$', original: '8.314 J/(mol·K)', siValue: '8.314 J/(mol·K)' },
      ],
      siConversionNote: 'All constants are in SI.',
      toCalculate: '$C_v$, $C_p$, and $\\gamma$.',
      selectedFormula: '$C_v = \\frac{f}{2}R$, $C_p = C_v + R$, $\\gamma = 1 + \\frac{2}{f}$',
      whyThisFormula: 'Each active quadratic degree of freedom adds $\\frac{1}{2}R$ to $C_v$.',
      steps: [
        { description: 'Calculate $C_v$:', math: 'C_v = \\frac{5}{2}(8.314) = 20.785\\text{ J/(mol}\\cdot\\text{K)}' },
        { description: 'Calculate $C_p$ using Mayer\'s relation:', math: 'C_p = C_v + R = 20.785 + 8.314 = 29.099\\text{ J/(mol}\\cdot\\text{K)}' },
        { description: 'Calculate $\\gamma$:', math: '\\gamma = \\frac{C_p}{C_v} = 1 + \\frac{2}{5} = 1.40' },
      ],
      finalAnswer: '$C_v = 20.79\\text{ J/mol}\\cdot\\text{K}$, $C_p = 29.10\\text{ J/mol}\\cdot\\text{K}$, $\\gamma = 1.40$',
      commonMistakes: ['Using $f = 6$ for diatomic molecules (rotation along the bond axis has negligible moment of inertia, so only 2 rotational modes are active).'],
      patternRecognition: 'If $\\gamma$ is given (e.g., $1.67, 1.40, 1.33$), reverse-solve $f = \\frac{2}{\\gamma - 1}$ to determine atomicity.',
    },
  ],
  theoryQuestions: [
    {
      id: 't3-1',
      category: 'Short Answer',
      marks: 3,
      question: 'What is meant by "negative energy" and "negative absolute temperature" in thermodynamics and physics?',
      answer: [
        'In physics, negative energy occurs in bound systems (such as an electron in a hydrogen atom, $E_n = -13.6/n^2\\text{ eV}$, or planets in gravitational orbit) where energy must be supplied to free the particle to the zero-energy state at infinity.',
        'Negative absolute temperature ($T < 0\\text{ K}$) occurs in quantum systems with an upper energy bound (e.g., spin systems or laser active media under population inversion) where more particles occupy the high-energy state than the ground state. Since $\\frac{1}{T} = \\left(\\frac{\\partial S}{\\partial U}\\right)_V < 0$, adding energy decreases entropy; physically, negative-$T$ systems are hotter than $+\\infty\\text{ K}$.',
      ],
    },
    {
      id: 't3-2',
      category: 'Difference Between',
      marks: 4,
      question: 'Distinguish between Pyrheliometer and Pyrometer, and between Natural and Forced Convection.',
      answer: ['Comparison of temperature/radiation instruments and convection mechanisms:'],
      comparisonTable: {
        leftHeader: 'Pyrheliometer / Natural Convection',
        rightHeader: 'Pyrometer / Forced Convection',
        rows: [
          ['Pyrheliometer measures direct solar radiation intensity (W/m²) incident normally on Earth.', 'Pyrometer measures very high temperatures (>700°C) of furnaces/kilns without physical contact.'],
          ['Natural Convection: fluid moves solely due to buoyancy forces caused by temperature-induced density gradients.', 'Forced Convection: fluid is driven externally by a fan, blower, or pump for faster heat transfer.'],
        ],
      },
    },
  ],
};
