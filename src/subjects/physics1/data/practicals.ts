import { PracticalExperiment } from '../types/textbook';

export const PRACTICALS: PracticalExperiment[] = [
  {
    id: 1,
    title: 'Bar Pendulum: Acceleration due to Gravity (g) and Radius of Gyration (k)',
    chapterRef: 'Chapter 1: Oscillation',
    aim: 'To determine the acceleration due to gravity ($g$) and the radius of gyration ($k$) of a given uniform metal bar using a bar pendulum.',
    apparatus: [
      'Drilled uniform metal bar pendulum with two removable knife-edges',
      'Rigid wall bracket with grooved glass plate support',
      'Digital stopwatch (0.01 s least count)',
      'Meter scale and spirit level',
    ],
    theory: [
      'A bar pendulum is a uniform rigid body oscillating in a vertical plane about a horizontal knife-edge at distance $l$ from its center of gravity $G$.',
      'Its time period is $T = 2\\pi\\sqrt{\\frac{k^2 + l^2}{lg}} = 2\\pi\\sqrt{\\frac{L}{g}}$, where equivalent length $L = l + k^2/l$. Plotting $T$ against distance from $G$ on both sides yields two symmetric curves; a horizontal line at period $T$ cuts the curves at four collinear points $A, B, C, D$ such that $L = \\frac{AC + BD}{2}$.',
    ],
    formulaLatex: 'g = 4\\pi^2 \\frac{L}{T^2}, \\qquad k = \\sqrt{l_1 \\cdot l_2} = \\frac{L_{\\min}}{2}',
    formulaSymbols: [
      '$L = \\frac{AC + BD}{2}$: Equivalent length of simple pendulum (m)',
      '$T$: Time period corresponding to horizontal line cutting $A, B, C, D$ (s)',
      '$l_1, l_2$: Distances from $G$ on the same side giving equal period $T$',
    ],
    diagramId: 'lab-bar-pendulum',
    procedure: [
      'Balance the bar horizontally on a knife-edge to locate and mark its center of gravity $G$ (near $50\\text{ cm}$).',
      'Suspend the bar vertically from the outermost hole above $G$, measure distance $l$ from hole edge to $G$, and displace slightly ($\\theta < 5^\\circ$).',
      'Record time for $20$ complete oscillations twice using stopwatch; compute mean period $T = t/20$.',
      'Repeat for all holes on both sides of $G$ (excluding holes very close to $G$).',
      'Plot $T$ (y-axis) vs distance from $G$ (x-axis, positive on one side, negative on the other).',
      'Draw horizontal lines intersecting both curves at 4 points $A, B, C, D$ to obtain $L$, $g$, and $k$.',
    ],
    observationColumns: ['Hole No.', 'Distance from $G$ ($\\text{cm}$)', 'Time for 20 osc. $t_1$ ($\\text{s}$)', '$t_2$ ($\\text{s}$)', 'Mean $t$ ($\\text{s}$)', 'Period $T = t/20$ ($\\text{s}$)'],
    observationNote: 'Record actual stopwatch readings in your lab notebook; do not fabricate data. Take at least 8–10 holes on each side of G.',
    calculationSteps: [
      'From graph horizontal lines at $3$ different $T$ values, measure $AC$ and $BD$ in meters.',
      'Calculate $L = (AC + BD)/2$ and $g = 4\\pi^2 L / T^2$ for each line, then take mean $g$.',
      'Read distances $l_1 = GA$ and $l_2 = GB$ (or $T_{\\min}$ tangent point) to compute $k = \\sqrt{l_1 l_2}$.',
    ],
    graphGuide: 'Plot $T$ vs signed distance $h$ from $G$. Two symmetric U-shaped branches appear on left ($-h$) and right ($+h$) with asymptotic divergence at $h=0$ and minimum $T_{\\min}$ at $h = \\pm k$.',
    resultStatement: 'Measured $g = \\underline{\\qquad\\quad}\\text{ m/s}^2$ (Standard: $9.80\\text{ m/s}^2$) and $k = \\underline{\\qquad\\quad}\\text{ m}$.',
    precautions: [
      'Keep angular amplitude small ($\\le 4^\\circ\\text{–}5^\\circ$) so $\\sin\\theta \\approx \\theta$ holds.',
      'Ensure knife-edge is horizontal and free of dust or rocking.',
      'Count oscillations crossing the mean position with a vertical reference mark.',
    ],
    vivaQuestions: [
      { question: 'Why is a bar pendulum preferred over a simple pendulum for measuring g?', answer: 'It has no idealized point-mass or massless-string errors, and buoyancy/air drag corrections are much smaller.' },
      { question: 'What happens to time period if suspended right at the center of gravity G?', answer: 'Restoring torque vanishes ($l=0$), so $T \\to \\infty$ and the bar does not oscillate.' },
      { question: 'What is the theoretical radius of gyration of a uniform bar of length 1 m?', answer: '$k = L_0 / \\sqrt{12} = 1 / 3.464 = 0.2887\\text{ m}$.' },
    ],
  },
  {
    id: 2,
    title: 'Torsion Pendulum: Modulus of Rigidity (η) & Moment of Inertia (I)',
    chapterRef: 'Chapter 1: Oscillation',
    aim: 'To determine the moment of inertia ($I$) of a circular disc about its central perpendicular axis and the modulus of rigidity ($\\eta$) of the suspension wire using a torsion pendulum.',
    apparatus: [
      'Uniform circular brass/iron disc with central chuck',
      'Long thin experimental wire with rigid ceiling clamp',
      'Two identical auxiliary cylindrical masses',
      'Stopwatch, screw gauge (for wire diameter), vernier calipers, meter scale',
    ],
    theory: [
      'Twisting the disc horizontally produces restoring torque $\\tau = -c\\theta$ with $c = \\frac{\\pi\\eta r^4}{2L}$ and period $T = 2\\pi\\sqrt{I/c}$.',
      'If $T_0$ is the period of the bare disc ($I$) and $T_1, T_2$ are periods with identical masses placed symmetrically at distances $d_1, d_2$, parallel axis theorem eliminates $c$ to yield $I$ experimentally.',
    ],
    formulaLatex: 'I = \\frac{1}{2}MR^2, \\qquad \\eta = \\frac{8\\pi I L}{T^2 r^4}',
    formulaSymbols: [
      '$M, R$: Mass (kg) and radius (m) of circular disc',
      '$L, r$: Length (m) and radius (m) of suspension wire',
      '$T$: Time period of torsional oscillations (s)',
    ],
    diagramId: 'ch1-torsion-pendulum',
    procedure: [
      'Measure wire diameter at 5 places in perpendicular directions using a screw gauge to find mean radius $r$.',
      'Measure wire length $L$ between upper and lower chucks, and disc diameter $2R$ using calipers.',
      'Twist the disc slightly in the horizontal plane (avoiding lateral swinging) and record time for $20$ oscillations.',
      'Repeat at two different wire lengths $L$ or with auxiliary masses at $d_1, d_2$ if determining $I$ dynamically.',
    ],
    observationColumns: ['Trial No.', 'Wire Length $L$ ($\\text{m}$)', 'Time for 20 osc. $t_1$ ($\\text{s}$)', '$t_2$ ($\\text{s}$)', 'Mean $T$ ($\\text{s}$)', '$L/T^2$ ($\\text{m/s}^2$)'],
    observationNote: 'Record screw gauge zero error carefully because $r$ is raised to the 4th power.',
    calculationSteps: [
      'Calculate $I = \\frac{1}{2}MR^2$ (or $I = 2m(d_2^2 - d_1^2)\\frac{T_0^2}{T_2^2 - T_1^2}$ when using auxiliary masses).',
      'Substitute $I, L, T, r$ in SI units into $\\eta = \\frac{8\\pi I L}{T^2 r^4}$.',
    ],
    resultStatement: 'Moment of inertia $I = \\underline{\\qquad\\quad}\\text{ kg}\\cdot\\text{m}^2$, Modulus of rigidity $\\eta = \\underline{\\qquad\\quad}\\text{ N/m}^2$.',
    precautions: [
      'Ensure purely horizontal torsional oscillations without wobbling.',
      'Keep wire straight and free of kinks.',
      'Measure wire diameter carefully at multiple points since $\\eta \\propto 1/r^4$.',
    ],
    vivaQuestions: [
      { question: 'Why does the time period remain constant even for relatively large twist angles?', answer: 'Restoring torque $\\tau = -c\\theta$ is strictly linear in $\\theta$ within the elastic limit—no small-angle $\\sin\\theta \\approx \\theta$ approximation is involved.' },
      { question: 'Does a torsion pendulum work inside an orbiting spacecraft ($g=0$)?', answer: 'Yes! Restoring torque comes from shear elasticity $\\eta$ of the wire, completely independent of gravity $g$.' },
    ],
  },
  {
    id: 3,
    title: "Thermal Conductivity of a Bad Conductor by Lee's Disc Method",
    chapterRef: 'Chapter 3: Heat & Thermodynamics',
    aim: 'To determine the coefficient of thermal conductivity ($k$) of a bad conductor (ebonite/cardboard/glass) using Lee\'s disc apparatus.',
    apparatus: [
      'Lee\'s disc apparatus (steam chamber, heavy brass disc B, specimen disc C)',
      'Two calibrated thermometers ($0.1^\\circ\\text{C}$ resolution)',
      'Steam boiler, stop-watch, screw gauge, vernier calipers, physical balance',
    ],
    theory: [
      'In steady state, heat conducted per second through bad conductor thickness $d$ and area $A = \\pi r^2$ equals heat radiated by the exposed surface of brass disc $B$ at steady temperature $\\theta_2$: $k A \\frac{\\theta_1 - \\theta_2}{d} = m s \\left|\\frac{d\\theta}{dt}\\right|_{\\theta_2}$.',
    ],
    formulaLatex: 'k = \\frac{m\\,s\\,d\\,(d\\theta/dt)_{\\theta_2}}{A\\,(\\theta_1 - \\theta_2)}',
    formulaSymbols: [
      '$m, s$: Mass (kg) and specific heat capacity (J/kg·K) of lower brass disc B',
      '$d, A$: Thickness (m) and cross-sectional area $\\pi r^2$ ($\\text{m}^2$) of bad conductor',
      '$\\theta_1, \\theta_2$: Steady temperatures of steam chamber and brass disc',
      '$(d\\theta/dt)_{\\theta_2}$: Cooling rate of brass disc at $\\theta_2$ from cooling curve',
    ],
    diagramId: 'lab-lees-disc',
    procedure: [
      'Measure thickness $d$ and diameter of bad conductor, and mass $m$ of brass disc $B$.',
      'Assemble specimen between steam chamber and brass disc; pass steam until $\\theta_1$ and $\\theta_2$ remain constant for $10\\text{ min}$.',
      'Remove specimen, heat disc $B$ directly to $\\sim \\theta_2 + 10^\\circ\\text{C}$, place specimen back on top as cover, and record $\\theta$ every $30\\text{ s}$ as disc $B$ cools past $\\theta_2$.',
      'Plot cooling curve $\\theta$ vs $t$ and draw tangent at $\\theta = \\theta_2$ to obtain slope $|d\\theta/dt|$.',
    ],
    observationColumns: ['Time $t$ ($\\text{min}$)', 'Cooling Temp $\\theta$ ($^\\circ\\text{C}$)', 'Steady $\\theta_1$ ($^\\circ\\text{C}$)', 'Steady $\\theta_2$ ($^\\circ\\text{C}$)'],
    observationNote: 'Record cooling temperatures from $\\theta_2 + 8^\\circ\\text{C}$ down to $\\theta_2 - 8^\\circ\\text{C}$ every $30\\text{ s}$.',
    calculationSteps: [
      'Compute $A = \\pi r^2$ and tangent slope $|d\\theta/dt|$ in $^\\circ\\text{C/s}$ (or K/s).',
      'Substitute into $k = \\frac{msd(d\\theta/dt)}{A(\\theta_1 - \\theta_2)}$.',
    ],
    graphGuide: 'Plot Temperature $\\theta$ (y-axis) vs Time $t$ (x-axis) during cooling; draw a smooth curve and take the tangent slope at $\\theta = \\theta_2$.',
    resultStatement: 'Thermal conductivity of given bad conductor $k = \\underline{\\qquad\\quad}\\text{ W/(m}\\cdot\\text{K)}$.',
    precautions: [
      'Use a thin specimen disc so radial heat loss from edges is negligible.',
      'Allow sufficient time to establish true thermal steady state before noting $\\theta_1, \\theta_2$.',
    ],
    vivaQuestions: [
      { question: 'Why is Lee\'s method unsuitable for good conductors like copper?', answer: 'Copper conducts heat so fast that $\\theta_1 - \\theta_2$ becomes vanishingly small, introducing huge percentage error.' },
    ],
  },
  {
    id: 4,
    title: 'Mechanical Equivalent of Heat (J) by Electrical Method',
    chapterRef: 'Chapter 3: Heat & Thermodynamics',
    aim: 'To determine the mechanical equivalent of heat ($J$) using Joule\'s electrical calorimeter.',
    apparatus: [
      'Joule\'s copper calorimeter with heating coil and stirrer',
      'DC power supply, ammeter, voltmeter, rheostat, key, stopwatch, thermometer',
    ],
    theory: [
      'Electrical energy $W = V I t$ (Joules) dissipated in the submerged resistor converts into thermal energy $H = (m_w s_w + m_c s_c)\\Delta T$ (calories). By Joule\'s law $W = J H$.',
    ],
    formulaLatex: 'J = \\frac{V I t}{(m_w s_w + m_c s_c)(\\theta_2 - \\theta_1 + \\Delta\\theta_{\\text{cool}})}',
    formulaSymbols: [
      '$V, I, t$: Constant voltage (V), current (A), and heating duration (s)',
      '$m_w, m_c$: Masses of water and calorimeter (g or kg)',
      '$s_w, s_c$: Specific heats in cal/(g·°C)',
    ],
    diagramId: 'lab-joule-calorimeter',
    procedure: [
      'Weigh empty calorimeter with stirrer ($m_c$) and calorimeter + water ($m_c + m_w$).',
      'Connect DC circuit with ammeter in series and voltmeter across heating coil.',
      'Pass steady current $I$ for measured time $t$ while stirring gently until temperature rises by $\\sim 8\\text{–}10^\\circ\\text{C}$; apply radiation cooling correction.',
    ],
    observationColumns: ['Time (min)', 'Voltmeter V (V)', 'Ammeter I (A)', 'Temp θ (°C)'],
    observationNote: 'Use radiation correction (half final cooling drop added to $\\theta_2 - \\theta_1$) or start slightly below room temperature.',
    calculationSteps: [
      'Compute electrical work $W = V I t$ in Joules and heat $H = (m_w s_w + m_c s_c)\\Delta\\theta$ in calories.',
      'Divide $J = W / H$ (expected $\\approx 4.186\\text{ J/cal}$).',
    ],
    resultStatement: 'Mechanical equivalent of heat $J = \\underline{\\qquad\\quad}\\text{ J/cal}$.',
    precautions: [
      'Keep current strictly constant throughout using the rheostat.',
      'Ensure the heating coil is completely submerged in water before switching on power.',
    ],
    vivaQuestions: [
      { question: 'What is the SI equivalent of J?', answer: 'In SI units both work and heat are in Joules, so $J = 4.186\\text{ J/cal}$ acts purely as the conversion factor between calories and Joules.' },
    ],
  },
  {
    id: 5,
    title: "Wavelength of Sodium Light Using Newton's Rings",
    chapterRef: 'Chapter 4: Optics',
    aim: 'To determine the wavelength ($\\lambda$) of monochromatic sodium light using Newton\'s rings.',
    apparatus: [
      'Sodium vapor lamp',
      'Travelling microscope with Vernier scale',
      'Plano-convex lens of large radius of curvature ($R \\approx 100\\text{ cm}$) and optically flat glass plate',
      '45° inclined glass plate inside wooden frame',
    ],
    theory: [
      'Monochromatic light reflected from the upper plate and lower flat glass forms concentric circular air-film fringes. Diameter of $n$-th dark ring satisfies $D_n^2 = 4n\\lambda R$.',
    ],
    formulaLatex: '\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4\\,p\\,R}',
    formulaSymbols: [
      '$D_n, D_{n+p}$: Diameters of $n$-th and $(n+p)$-th dark rings (m)',
      '$p$: Ring order difference (e.g., $p = 5$ or $10$)',
      '$R$: Radius of curvature of plano-convex lens (m)',
    ],
    diagramId: 'ch4-newtons-rings',
    procedure: [
      'Clean lens and glass plate; illuminate normally via $45^\\circ$ plate using sodium lamp.',
      'Focus travelling microscope on the central dark spot and move crosswire outward across rings (avoiding backlash by moving in one direction only).',
      'Record left-side and right-side Vernier readings for rings $n = 2, 4, 6,\\dots, 20$.',
    ],
    observationColumns: ['Ring Order $n$', 'Left Reading ($\\text{cm}$)', 'Right Reading ($\\text{cm}$)', 'Diameter $D_n$ ($\\text{cm}$)', '$D_n^2$ ($\\text{cm}^2$)'],
    observationNote: 'Avoid backlash error by always turning the micrometer screw in the same direction across the entire diameter.',
    calculationSteps: [
      'Compute $D_n = |\\text{Left} - \\text{Right}|$ and $D_n^2$.',
      'Take differences $D_{n+p}^2 - D_n^2$ (for $p=10$) or plot $D_n^2$ vs $n$ and measure slope $m = 4\\lambda R$.',
    ],
    graphGuide: 'Plot $D_n^2$ (y-axis) vs ring number $n$ (x-axis). A straight line passes near origin; $\\lambda = \\text{Slope} / (4R)$.',
    resultStatement: 'Wavelength of sodium light $\\lambda = \\underline{\\qquad\\quad}\\text{ Å}$ (Standard: $5893\\text{ Å}$).',
    precautions: [
      'Move microscope crosswire strictly in one direction to eliminate backlash.',
      'Use a long-focal-length plano-convex lens so rings are wide and sharp.',
    ],
    vivaQuestions: [
      { question: 'Why is the central spot dark in reflected Newton\'s rings?', answer: 'At the contact point $t=0$, reflection from the lower denser glass surface adds a $\\pi$ phase change ($\\lambda/2$ path difference), causing destructive interference.' },
    ],
  },
  {
    id: 6,
    title: 'Wavelength of Sodium Light Using Wedge-Shaped Air Film',
    chapterRef: 'Chapter 4: Optics',
    aim: 'To determine the wavelength ($\\lambda$) of sodium light using interference fringes formed by a wedge-shaped air film.',
    apparatus: [
      'Two optically flat rectangular glass plates',
      'Thin paper/foil spacer of thickness $t$ measured by screw gauge',
      'Sodium lamp, $45^\\circ$ glass plate reflector, travelling microscope',
    ],
    theory: [
      'An air wedge of small angle $\\theta = t/L$ produces equally spaced straight parallel fringes parallel to the line of contact with fringe width $\\beta = \\frac{\\lambda}{2\\theta} = \\frac{\\lambda L}{2t}$.',
    ],
    formulaLatex: '\\lambda = \\frac{2\\,t\\,\\beta}{L}',
    formulaSymbols: [
      '$t$: Thickness of spacer foil/wire (m)',
      '$L$: Distance from contact edge to spacer (m)',
      '$\\beta$: Fringe width (mean spacing between adjacent dark fringes, m)',
    ],
    diagramId: 'lab-wedge-film',
    procedure: [
      'Clamp two clean plates together at one end and insert thin spacer of measured thickness $t$ at distance $L$.',
      'View straight parallel fringes under sodium light via $45^\\circ$ reflector through travelling microscope.',
      'Record micrometer readings across every $5$ or $10$ fringes to compute mean fringe width $\\beta$.',
    ],
    observationColumns: ['Fringe No.', 'Microscope Reading (cm)', 'Width for 10 fringes (cm)', 'Fringe width β (cm)'],
    observationNote: 'Measure spacer thickness $t$ carefully with micrometer screw gauge at several points.',
    calculationSteps: [
      'Calculate mean $\\beta$ in meters from $10$-fringe intervals.',
      'Substitute $\\lambda = 2t\\beta / L$.',
    ],
    resultStatement: 'Wavelength of sodium light $\\lambda = \\underline{\\qquad\\quad}\\text{ nm}$.',
    precautions: [
      'Plates must be completely dust-free so they touch cleanly at the apex.',
      'Align microscope crosswire strictly parallel to the straight fringes.',
    ],
    vivaQuestions: [
      { question: 'How do wedge fringes differ visually from Newton\'s rings?', answer: 'Wedge fringes are straight, equally spaced lines (constant thickness loci), whereas Newton\'s rings are circular and get closer outward.' },
    ],
  },
  {
    id: 7,
    title: 'Wavelength of LASER Light by Diffraction Grating & Particle Size of Lycopodium Powder',
    chapterRef: 'Chapter 4: Optics',
    aim: 'To determine the wavelength ($\\lambda$) of LASER light using a plane transmission grating and hence find the average particle size of lycopodium powder.',
    apparatus: [
      'He-Ne or Diode LASER source',
      'Plane transmission diffraction grating (e.g., $N = 15,000\\text{ lines/inch}$)',
      'Glass slide dusted thinly with lycopodium powder',
      'Optical bench / screen and meter scale',
    ],
    theory: [
      'Laser light diffracts through grating spacing $d$ according to $d\\sin\\theta_m = m\\lambda$, where $\\tan\\theta_m = x_m / D$. Next, shining the calibrated laser through lycopodium powder produces a circular diffraction halo (Babinet\'s principle) of first dark ring radius $r$ on screen at distance $D$, giving particle diameter $a \\approx \\frac{1.22\\lambda}{\\sin\\phi}$.',
    ],
    formulaLatex: '\\lambda = \\frac{d\\sin\\theta_m}{m}, \\qquad a = \\frac{1.22\\,\\lambda\\,\\sqrt{D^2 + r^2}}{r}',
    formulaSymbols: [
      '$d$: Grating element ($1/\\text{lines per m}$)',
      '$x_m, D$: Spot distance from central max and grating-to-screen distance (m)',
      '$r$: Radius of first dark circular halo from lycopodium slide (m)',
    ],
    diagramId: 'lab-laser-grating',
    procedure: [
      'Align LASER perpendicular to grating and measure $D$ to screen.',
      'Mark positions of central ($m=0$) and left/right diffracted spots ($m=1, 2$) to get $x_m$, hence $\\theta_m = \\tan^{-1}(x_m/D)$ and $\\lambda$.',
      'Replace grating with lycopodium-dusted glass slide; measure radius $r$ of first dark ring around bright center to find particle size $a$.',
    ],
    observationColumns: ['Order $m$', '$2x_m$ (L–R, $\\text{cm}$)', '$x_m$ ($\\text{cm}$)', '$D$ ($\\text{cm}$)', '$\\theta = \\tan^{-1}(x_m/D)$', '$\\lambda$ ($\\text{nm}$)'],
    observationNote: 'Never look directly into the LASER beam or specular reflections.',
    calculationSteps: [
      'Convert grating rulings (e.g. $5905.5\\text{ lines/cm}$) to $d$ in meters.',
      'Compute mean $\\lambda$ and substitute into Babinet halo formula for lycopodium diameter $a$ (typically $\\sim 25\\text{–}35\\,\\mu\\text{m}$).',
    ],
    resultStatement: 'LASER wavelength $\\lambda = \\underline{\\qquad\\quad}\\text{ nm}$, Lycopodium particle size $a = \\underline{\\qquad\\quad}\\,\\mu\\text{m}$.',
    precautions: [
      'Never stare into the LASER beam.',
      'Dust lycopodium powder uniformly in a thin single layer on the slide.',
    ],
    vivaQuestions: [
      { question: 'Which optical principle links a circular pinhole diffraction pattern to lycopodium dust particles?', answer: 'Babinet\'s principle: complementary screens (opaque circular particles vs circular apertures of same size) produce identical diffraction patterns outside the central spot.' },
    ],
  },
  {
    id: 8,
    title: 'Focal Length of Two Lenses Separated by a Finite Distance',
    chapterRef: 'Chapter 4: Optics',
    aim: 'To determine the equivalent focal length ($F$) of a combination of two convex lenses separated by finite distance $d$ and verify $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$.',
    apparatus: [
      'Optical bench with uprights',
      'Two convex lenses $L_1, L_2$',
      'Illuminated object needle/slit and screen (or plane mirror for nodal slide / auto-collimation)',
    ],
    theory: [
      'Individual focal lengths $f_1, f_2$ are measured first, then lenses are mounted coaxially at separation $d$. Using conjugate object-image distances or displacement/nodal method, combined focal length $F$ is determined.',
    ],
    formulaLatex: '\\frac{1}{F_{\\text{calc}}} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}, \\qquad F_{\\text{obs}} = \\frac{D^2 - x^2}{4D}',
    formulaSymbols: [
      '$f_1, f_2$: Individual focal lengths (m)',
      '$d$: Separation between optical centers of $L_1$ and $L_2$ (m)',
      '$D, x$: Object-to-screen distance and lens-pair shift in Bessel displacement method',
    ],
    diagramId: 'ch4-lens-separation',
    procedure: [
      'Determine $f_1$ and $f_2$ individually by focusing a distant object or $u\\text{–}v$ method.',
      'Mount $L_1$ and $L_2$ coaxially on a single carrier separated by known $d$ (say $5\\text{ cm}$).',
      'Place object needle at distance $> 4F$ from screen; locate two sharp image positions of the lens carrier ($x$ apart) and compute $F_{\\text{obs}} = \\frac{D^2 - x^2}{4D}$.',
    ],
    observationColumns: ['Separation $d$ ($\\text{cm}$)', '$D$ ($\\text{cm}$)', 'Pos. 1 ($\\text{cm}$)', 'Pos. 2 ($\\text{cm}$)', 'Shift $x$ ($\\text{cm}$)', '$F_{\\text{obs}}$ ($\\text{cm}$)'],
    observationNote: 'Ensure object-screen distance $D > 4F$ so two sharp real images exist.',
    calculationSteps: [
      'Compare $F_{\\text{obs}}$ with theoretical $F_{\\text{calc}} = \\frac{f_1 f_2}{f_1 + f_2 - d}$.',
    ],
    resultStatement: 'Experimental $F = \\underline{\\qquad\\quad}\\text{ cm}$, Theoretical $F = \\underline{\\qquad\\quad}\\text{ cm}$.',
    precautions: [
      'Keep optical centers of both lenses at the exact same height and coaxial.',
      'Eliminate parallax errors when using optical pins.',
    ],
    vivaQuestions: [
      { question: 'Why is the Bessel displacement method accurate for a thick/separated lens pair?', answer: 'Because the separation between principal planes cancels out in the shift $x$ between the two conjugate lens positions!' },
    ],
  },
  {
    id: 9,
    title: 'Longitudinal Chromatic Aberration of a Convex Lens (Red vs Blue)',
    chapterRef: 'Chapter 4: Optics',
    aim: 'To determine the longitudinal chromatic aberration ($f_r - f_v$) and dispersive power ($\\omega$) of a convex lens between red and blue colors.',
    apparatus: [
      'Convex lens of moderate focal length ($\\sim 15\\text{–}20\\text{ cm}$)',
      'White light source with red and blue/violet glass filters',
      'Optical bench, illuminated cross-wire object, and sharp screen',
    ],
    theory: [
      'Glass refractive index is higher for blue light than red light ($\\mu_b > \\mu_r$), so a convex lens bends blue rays more strongly, focusing blue closer ($f_b < f_r$). Longitudinal chromatic aberration is $\\Delta f = f_r - f_b$, and dispersive power is $\\omega = \\frac{f_r - f_b}{f_{\\text{mean}}}$.',
    ],
    formulaLatex: '\\Delta f = f_r - f_b, \\qquad \\omega = \\frac{f_r - f_b}{\\sqrt{f_r f_b}}',
    formulaSymbols: [
      '$f_r, f_b$: Focal lengths of lens for red and blue/violet light',
      '$\\omega$: Dispersive power of lens material',
    ],
    diagramId: 'lab-chromatic-aberration',
    procedure: [
      'Place red filter in front of illuminated cross-wire at object distance $u$.',
      'Move screen to get sharpest red image ($v_r$); compute $f_r = \\frac{uv_r}{u+v_r}$ (magnitude).',
      'Keeping $u$ fixed, replace red filter with blue filter and refocus screen sharply at $v_b$ to obtain $f_b$.',
    ],
    observationColumns: ['Trial', 'Object dist $u$ ($\\text{cm}$)', 'Red $v_r$ ($\\text{cm}$)', 'Blue $v_b$ ($\\text{cm}$)', '$f_r$ ($\\text{cm}$)', '$f_b$ ($\\text{cm}$)', '$\\Delta f = f_r - f_b$'],
    observationNote: 'Use a large-aperture lens (or annular ring stop) to make chromatic separation easier to detect.',
    calculationSteps: [
      'Compute $f_r$ and $f_b$ for 3–4 values of $u$, find mean $\\Delta f = f_r - f_b$ and $\\omega$.',
    ],
    resultStatement: 'Longitudinal chromatic aberration $\\Delta f = \\underline{\\qquad\\quad}\\text{ cm}$, Dispersive power $\\omega = \\underline{\\qquad\\quad}$.',
    precautions: [
      'Do not move the lens or object when switching from red to blue filter.',
      'Perform experiment in a darkened room for clear color focus.',
    ],
    vivaQuestions: [
      { question: 'Why is focal length smaller for blue light than red light?', answer: 'By Cauchy\'s dispersion relation, $\\mu$ increases at shorter wavelengths ($\\mu_b > \\mu_r$), and by Lensmaker\'s formula $1/f \\propto (\\mu - 1)$, larger $\\mu$ means shorter $f$.' },
    ],
  },
  {
    id: 10,
    title: 'Capacitance by Charging and Discharging Through a Resistor',
    chapterRef: 'Chapter 5: Electrostatics',
    aim: 'To determine the capacitance ($C$) of a given capacitor by studying its charging and discharging curves through a known resistor $R$.',
    apparatus: [
      'DC power supply ($10\\text{–}12\\text{ V}$)',
      'Unknown electrolytic/film capacitor ($C \\sim 470\\text{–}2200\\,\\mu\\text{F}$), high-value resistor $R$ ($10\\text{–}50\\text{ k}\\Omega$)',
      'High-impedance voltmeter (or microammeter), two-way switch, stopwatch',
    ],
    theory: [
      'During charging through $R$, capacitor voltage rises as $V(t) = V_0(1 - e^{-t/RC})$. During discharging, $V(t) = V_0 e^{-t/RC}$. Time constant $\\tau = RC$ is the time to reach $63.2\\%$ of $V_0$ (charging) or drop to $36.8\\%$ of $V_0$ (discharging).',
    ],
    formulaLatex: 'C = \\frac{\\tau}{R} = \\frac{t_{1/2}}{R\\,\\ln 2}',
    formulaSymbols: [
      '$\\tau = RC$: Capacitive time constant (s)',
      '$t_{1/2}$: Half-life time where voltage reaches $0.5 V_0$ (s)',
    ],
    diagramId: 'ch5-rc-curves',
    procedure: [
      'Short capacitor terminals briefly to ensure zero initial charge.',
      'Close switch to Charge and record voltmeter readings every $5\\text{ s}$ until $V$ approaches $V_0$.',
      'Flip switch to Discharge through $R$ and record decaying $V(t)$ every $5\\text{ s}$.',
      'Plot $V(t)$ vs $t$ for both charging and discharging; find $t$ at $0.632 V_0$ (or $0.368 V_0$) or intersection ($0.5 V_0$).',
    ],
    observationColumns: ['Time $t$ ($\\text{s}$)', 'Charging $V_c$ ($\\text{V}$)', 'Discharging $V_d$ ($\\text{V}$)'],
    observationNote: 'Choose $R$ and $C$ such that $\\tau = RC \\approx 20\\text{–}50\\text{ s}$ for comfortable manual timing.',
    calculationSteps: [
      'Read $\\tau$ from graph (or slope of $\\ln(V_0/V_d)$ vs $t$ equals $1/RC$).',
      'Calculate $C = \\tau / R$.',
    ],
    graphGuide: 'Plot $V_c(t)$ and $V_d(t)$ vs $t$ on the same axes; both curves intersect at $t = \\tau\\ln 2$ and $V = V_0/2$.',
    resultStatement: 'Unknown capacitance $C = \\underline{\\qquad\\quad}\\,\\mu\\text{F}$.',
    precautions: [
      'Observe electrolytic capacitor polarity ($+$ to $+$ of DC supply).',
      'Discharge capacitor completely before starting a fresh run.',
    ],
    vivaQuestions: [
      { question: 'What is the physical meaning of the intersection point of charging and discharging curves?', answer: 'At the intersection, $1 - e^{-t/RC} = e^{-t/RC} \\implies e^{-t/RC} = 0.5$, giving $V = V_0/2$ and $t = RC\\ln 2$.' },
    ],
  },
  {
    id: 11,
    title: 'Frequency–Current Curve in Series LCR Circuit & Quality Factor (Q)',
    chapterRef: 'Chapter 1: Oscillation & Chapter 6',
    aim: 'To plot the resonance curve between frequency ($f$) and current ($I$) in a series LCR circuit and determine its resonant frequency ($f_0$) and quality factor ($Q$).',
    apparatus: [
      'Audio-frequency signal generator (sine wave)',
      'Inductor $L$, Capacitor $C$, non-inductive Resistor $R$',
      'AC milliammeter and connecting wires',
    ],
    theory: [
      'Circuit impedance $Z = \\sqrt{R^2 + (2\\pi f L - \\frac{1}{2\\pi f C})^2}$ minimizes to $R$ at resonance $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$, maximizing current $I_{\\max} = V/R$. Quality factor measures sharpness of the resonance peak.',
    ],
    formulaLatex: 'Q = \\frac{f_0}{f_2 - f_1} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}',
    formulaSymbols: [
      '$f_0$: Resonant frequency at peak current $I_{\\max}$ (Hz)',
      '$f_1, f_2$: Lower and upper half-power frequencies where $I = I_{\\max}/\\sqrt{2} = 0.707 I_{\\max}$ (Hz)',
    ],
    diagramId: 'lab-lcr-resonance',
    procedure: [
      'Connect signal generator, $L$, $C$, $R$, and AC milliammeter in series; keep generator output voltage constant.',
      'Sweep frequency $f$ in steps and record current $I$, taking fine steps near the peak $f_0$.',
      'Plot $I$ vs $f$; draw horizontal line at $I = 0.707 I_{\\max}$ to read $f_1$ and $f_2$.',
    ],
    observationColumns: ['Frequency f (Hz)', 'Current I (mA)', 'Impedance Z = V/I (Ω)'],
    observationNote: 'Verify generator voltage remains constant at every frequency step.',
    calculationSteps: [
      'Read $f_0$, $f_1$, and $f_2$ from the resonance graph.',
      'Compute $Q = f_0 / (f_2 - f_1)$ and compare with $\\frac{1}{R_{\\text{total}}}\\sqrt{L/C}$.',
    ],
    graphGuide: 'Plot Current $I$ (y-axis) vs Frequency $f$ (x-axis) to get a bell-shaped resonance peak; mark $0.707 I_{\\max}$ bandwidth $\\Delta f = f_2 - f_1$.',
    resultStatement: 'Resonant frequency $f_0 = \\underline{\\qquad\\quad}\\text{ Hz}$, Quality factor $Q = \\underline{\\qquad\\quad}$.',
    precautions: [
      'Remember total resistance includes the internal winding resistance of the inductor coil ($R_{\\text{total}} = R + R_L$).',
    ],
    vivaQuestions: [
      { question: 'Why is the current multiplied by 0.707 (1/√2) to find bandwidth?', answer: 'Power dissipated $P = I^2 R$ drops to half of maximum power when $I = I_{\\max}/\\sqrt{2} \\approx 0.707 I_{\\max}$.' },
    ],
  },
  {
    id: 12,
    title: 'Growth and Decay of Current in LR Circuit & Self-Inductance (L)',
    chapterRef: 'Chapter 6: Electromagnetism',
    aim: 'To study the growth and decay of current in a series $LR$ circuit and determine the self-inductance ($L$) of the given inductor.',
    apparatus: [
      'Inductor coil $L$, series resistor $R$, DC supply / square-wave generator',
      'Dual-trace Oscilloscope (CRO/DSO) or data logger (for ms time constants)',
    ],
    theory: [
      'Growth: $i(t) = I_0(1 - e^{-Rt/L})$; Decay: $i(t) = I_0 e^{-Rt/L}$. Voltage across series resistor $V_R(t) = i(t)R$ directly tracks current waveform on an oscilloscope.',
    ],
    formulaLatex: 'L = \\tau_L \\cdot R = \\frac{t_{1/2} \\cdot R}{\\ln 2}',
    formulaSymbols: [
      '$\\tau_L = L/R$: Inductive time constant (s)',
      '$R$: Total loop resistance ($R_{\\text{ext}} + R_{\\text{coil}}$)',
    ],
    diagramId: 'ch6-lr-circuit',
    procedure: [
      'Connect square-wave source across $L$ and $R$ in series; observe $V_R(t)$ across $R$ on oscilloscope.',
      'Measure time $\\tau_L$ where $V_R$ rises to $63.2\\%$ of steady plateau (or decays to $36.8\\%$, or halves at $t_{1/2}$).',
      'Repeat for two values of $R$ and compute mean $L$.',
    ],
    observationColumns: ['Total $R$ ($\\Omega$)', 'Half-time $t_{1/2}$ ($\\text{ms}$)', '$\\tau_L = t_{1/2}/0.693$ ($\\text{ms}$)', '$L = \\tau_L R$ ($\\text{mH}$)'],
    observationNote: 'Ensure square-wave half-period is $\\ge 5\\tau_L$ so current reaches steady state before flipping.',
    calculationSteps: [
      'Compute $L = \\tau_L (R + R_{\\text{coil}})$ for each trial.',
    ],
    graphGuide: 'Trace exponential rise and decay of $V_R(t)$ vs $t$ from oscilloscope display.',
    resultStatement: 'Self-inductance of given inductor $L = \\underline{\\qquad\\quad}\\text{ mH}$.',
    precautions: [
      'Include coil DC resistance $R_{\\text{coil}}$ (measured via multimeter) in total resistance $R$.',
    ],
    vivaQuestions: [
      { question: 'Why must square-wave excitation + oscilloscope be used for typical mH inductors instead of a stopwatch?', answer: 'For $L = 10\\text{ mH}$ and $R = 100\\,\\Omega$, $\\tau_L = 0.1\\text{ ms}$, far too fast for human reaction time.' },
    ],
  },
  {
    id: 13,
    title: 'Dielectric Constant (k) of a Given Solid Material',
    chapterRef: 'Chapter 5: Electrostatics',
    aim: 'To determine the dielectric constant ($k$ or $\\varepsilon_r$) of a given solid insulating slab (bakelite/glass/acrylic).',
    apparatus: [
      'Parallel-plate variable capacitor assembly with micrometer adjustment',
      'Digital LCR meter / capacitance bridge',
      'Solid dielectric sheet, vernier calipers, screw gauge',
    ],
    theory: [
      'Air-filled parallel plate capacitance is $C_0 = \\frac{\\varepsilon_0 A}{d}$. Inserting a dielectric slab of thickness $d$ and area $A$ completely filling the gap raises capacitance to $C = \\frac{k\\varepsilon_0 A}{d} = k C_0$.',
    ],
    formulaLatex: 'k = \\frac{C}{C_0} = \\frac{C\\,d}{\\varepsilon_0 A}',
    formulaSymbols: [
      '$C$: Capacitance with dielectric slab inserted (F)',
      '$C_0$: Air-gap capacitance at identical plate spacing $d$ (F)',
      '$A, d$: Plate area ($\\text{m}^2$) and dielectric thickness (m)',
    ],
    diagramId: 'lab-dielectric',
    procedure: [
      'Measure thickness $d$ of dielectric slab at multiple points with screw gauge, and plate dimensions to find area $A$.',
      'Measure capacitance $C$ with dielectric tightly sandwiched between the plates (subtracting lead stray capacitance $C_{\\text{stray}}$).',
      'Remove dielectric without changing spacing $d$ and measure air capacitance $C_0$ (or compute $\\varepsilon_0 A / d$).',
    ],
    observationColumns: ['Trial', 'Thickness $d$ ($\\text{mm}$)', '$C_{\\text{slab}}$ ($\\text{pF}$)', '$C_{\\text{air}}$ ($\\text{pF}$)', '$k = C / C_0$'],
    observationNote: 'Always measure and subtract connecting-wire stray capacitance before computing ratio $C/C_0$.',
    calculationSteps: [
      'Subtract stray capacitance from both readings: $C_{\\text{net}} = C_{\\text{meas}} - C_{\\text{stray}}$.',
      'Compute $k = C_{\\text{net}} / C_{0,\\text{net}}$ (and verify against $C_{\\text{net}} d / (\\varepsilon_0 A)$).',
    ],
    resultStatement: 'Dielectric constant of given material $k = \\underline{\\qquad\\quad}$.',
    precautions: [
      'Eliminate air gaps between plates and dielectric slab.',
      'Account for lead stray capacitance carefully because measured capacitances are in picofarads.',
    ],
    vivaQuestions: [
      { question: 'Why does inserting a dielectric increase capacitance?', answer: 'Bound polarization charges on the dielectric surface create an opposing field, reducing net electric field $E$ and voltage $V = Ed$ for the same free charge $Q$, so $C = Q/V$ increases.' },
    ],
  },
];
