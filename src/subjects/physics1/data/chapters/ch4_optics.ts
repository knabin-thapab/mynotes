import { ChapterData } from '../../types/textbook';

export const ch4Optics: ChapterData = {
  id: 4,
  slug: 'optics',
  numberLabel: 'Chapter 4',
  title: 'Optics',
  hours: 17,
  priorityNote: 'MAJOR PRIORITY CHAPTER (17 Hours) · ~25–30 Marks in Exam (5 Questions Typical)',
  overview:
    'Geometrical optics (separated lenses & achromatism), Interference (thin films, wedge films, Newton\'s rings), Diffraction (single slit, grating, X-ray Bragg diffraction), Polarization (double refraction, Nicol prism, wave plates, optical activity), Laser (He-Ne & semiconductor), and Fiber Optics (step/graded index, numerical aperture, acceptance angle).',
  syllabusTopics: [
    'Geometrical Optics: Lens separation & Chromatism in lens combinations',
    'Interference: Thin films (reflected/transmitted), Wedge-shaped film, Newton\'s rings (λ & μ)',
    'Diffraction: Fresnel vs Fraunhofer, Single-slit intensity, Multiple slits, Grating, X-ray diffraction',
    'Polarization: Double refraction, Nicol prism, Quarter/Half-wave plates, Plane/Elliptical/Circular, Optical activity',
    'Laser: Properties, Absorption/Spontaneous/Stimulated emission, Population inversion, Pumping, He-Ne & Semiconductor laser',
    'Fiber Optics: Step-index & Graded-index, Single/Multimode, Self-focusing, Acceptance angle & Numerical aperture',
  ],
  diagramIds: [
    'ch4-lens-separation',
    'ch4-thin-film',
    'ch4-newtons-rings',
    'ch4-single-slit',
    'ch4-nicol-prism',
    'ch4-hene-laser',
    'ch4-optical-fiber',
  ],
  topics: [
    {
      id: 'ch4-geometrical-optics',
      code: '4.1.1 – 4.1.2',
      title: 'Lens Separation, Principal Points & Achromatism in Lens Combinations',
      basicUnderstanding:
        'A single glass lens bends violet light slightly more than red light, creating colored fringes (chromatic aberration). By combining two lenses of focal lengths $f_1, f_2$ separated by distance $d$, we can both compute an exact equivalent lens with two reference "principal planes" ($H_1, H_2$) AND eliminate color blurring completely!',
      realLifeExample:
        'Camera telephoto lenses, microscopes, and Ramsden/Huygens eyepieces use two separated lenses to cancel chromatic and spherical aberrations.',
      examDefinition:
        'Equivalent focal length $F$ of two thin lenses of focal lengths $f_1, f_2$ separated coaxially by distance $d$ in air is $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$. Achromatism is the elimination of chromatic aberration so that red and violet rays focus at the same point.',
      physicalMeaning:
        'For two lenses separated by $d$, parallel rays are bent at $L_1$ and strike $L_2$ closer to the axis. Extending the final emergent ray back to meet the original incoming ray locates the second principal plane $H_2$ at distance $\\beta = -\\frac{dF}{f_1}$ from $L_2$ (and $H_1$ at $\\alpha = +\\frac{dF}{f_2}$ from $L_1$). Setting $\\frac{dF}{d\\lambda} = 0$ yields the achromatic separation $d = \\frac{\\omega_1 f_2 + \\omega_2 f_1}{\\omega_1 + \\omega_2}$, which simplifies to $d = \\frac{f_1 + f_2}{2}$ when both lenses are of the same glass ($\\omega_1 = \\omega_2$).',
      diagramIds: ['ch4-lens-separation'],
      formulas: [
        {
          id: 'f4-1',
          name: 'Separated Lenses: Equivalent Focal Length & Principal Points',
          latex: '\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}, \\quad \\alpha = L_1 H_1 = \\frac{dF}{f_2}, \\quad \\beta = L_2 H_2 = -\\frac{dF}{f_1}',
          symbols: [
            { symbol: 'F', meaning: 'Equivalent focal length (measured from H₁ or H₂)', unit: 'm (or cm)' },
            { symbol: 'd', meaning: 'Coaxial separation between lenses L₁ and L₂', unit: 'm (or cm)' },
            { symbol: '\\alpha, \\beta', meaning: 'Positions of 1st and 2nd principal points from L₁ and L₂', unit: 'm (or cm)' },
          ],
          calculates: 'Equivalent power/focal length, cardinal/principal points, and final image position.',
          whenToUse: 'Use whenever two lenses are separated by distance $d$. Remember object distance $u$ is measured from $H_1$ and image distance $v$ from $H_2$ when using $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{F}$ (or apply thin-lens formula sequentially!).',
          questionCue: 'Keywords: "two thin lenses separated by", "principal points", "cardinal points", "equivalent focal length".',
        },
        {
          id: 'f4-2',
          name: 'Condition of Achromatism',
          latex: '\\text{In contact (d=0): } \\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0 \\qquad \\text{Separated (same glass): } d = \\frac{f_1 + f_2}{2}',
          symbols: [
            { symbol: '\\omega_1, \\omega_2', meaning: 'Dispersive powers of lens materials', unit: 'unitless' },
          ],
          calculates: 'Separation $d$ or individual focal lengths for an achromatic doublet.',
          whenToUse: 'Use $d = \\frac{f_1+f_2}{2}$ when both lenses are of same material; use $\\omega_1/f_1 + \\omega_2/f_2 = 0$ when in contact.',
          questionCue: 'Note: Condition for minimum spherical aberration for two lenses of same glass is $d = f_1 - f_2$. Combining both ($d = \\frac{f_1+f_2}{2} = f_1 - f_2$) gives $f_1 = 3 f_2$ and $d = 2f_2$!',
        },
      ],
      ioeExample: {
        question: '(IOE 2083 Baishakh Q.8 / 2076 Ashwin Q.4) Two thin lenses of focal lengths $f_1$ and $f_2$ separated by distance $d$ have equivalent focal length $0.3\\text{ m}$ and both lenses are of same material. The combination satisfies achromatism and minimization of spherical aberration. Find $f_1$ and $f_2$.',
        given: ['$F = 0.3\\text{ m}$', 'Same material $\\Rightarrow \\omega_1 = \\omega_2$'],
        toFind: '$f_1$ and $f_2$ (and $d$)',
        formulaUsed: 'Achromatism: $d = \\frac{f_1+f_2}{2}$; Min spherical aberration: $d = f_1 - f_2$; Equivalent focal length: $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$',
        steps: [
          'Equate the two conditions for $d$: $\\frac{f_1+f_2}{2} = f_1 - f_2 \\implies f_1 + f_2 = 2f_1 - 2f_2 \\implies f_1 = 3f_2$',
          'Thus $d = f_1 - f_2 = 3f_2 - f_2 = 2f_2$.',
          'Substitute into $\\frac{1}{F}$: $\\frac{1}{0.3} = \\frac{1}{3f_2} + \\frac{1}{f_2} - \\frac{2f_2}{3f_2^2} = \\frac{1 + 3 - 2}{3f_2} = \\frac{2}{3f_2}$',
          'Solve for $f_2$: $3f_2 = 2 \\times 0.3 = 0.6 \\implies f_2 = 0.2\\text{ m}$',
          'Then $f_1 = 3 f_2 = 0.6\\text{ m}$ (and $d = 0.4\\text{ m}$).',
        ],
        finalAnswer: '$f_1 = 0.6\\text{ m}$, $f_2 = 0.2\\text{ m}$ (separation $d = 0.4\\text{ m}$)',
      },
      examPoints: [
        'For Ramsden eyepiece: $f_1 = f_2 = f$ and $d = \\frac{2}{3}f$, giving $F = \\frac{3}{4}f$.',
        'For Huygens eyepiece: $f_1 = 3f, f_2 = f, d = 2f$ (satisfies BOTH achromatism and minimum spherical aberration!).',
      ],
    },
    {
      id: 'ch4-interference',
      code: '4.2.1 – 4.2.4',
      title: "Thin-Film Interference, Wedge Films & Newton's Rings",
      basicUnderstanding:
        'Why do soap bubbles or thin oil slicks on wet roads shimmer with rainbow colors? Light bounces off BOTH the top and bottom surfaces of the thin film. Depending on film thickness, those two reflected waves either align crest-to-crest (bright) or crest-to-trough (dark). When we trap a thin wedge of air under a curved lens on a flat glass plate, circular dark and bright rings appear—called Newton\'s rings.',
      realLifeExample:
        'Anti-reflective coatings on eyeglasses use destructive thin-film interference ($\\mu t = \\lambda/4$) to cancel reflections.',
      examDefinition:
        'Interference is the redistribution of light intensity resulting from the superposition of two coherent light waves. In thin films, optical path difference between top-reflected and bottom-reflected rays is $2\\mu t \\cos r$, plus an additional $\\lambda/2$ phase-reversal path difference upon reflection at a denser medium.',
      physicalMeaning:
        'Because the extra $\\lambda/2$ phase flip happens in the reflected system (at the air-film or glass-air boundary) but NOT in the transmitted system, bright fringes in reflected light correspond to dark fringes in transmitted light—they are strictly complementary! In Newton\'s rings, air thickness $t \\approx \\frac{r^2}{2R}$ grows quadratically with radius $r$, making rings pack closer together as order $n$ increases ($r_n \\propto \\sqrt{n}$).',
      diagramIds: ['ch4-thin-film', 'ch4-newtons-rings'],
      formulas: [
        {
          id: 'f4-3',
          name: 'Thin-Film & Wedge-Film Interference Conditions',
          latex: '\\text{Reflected: } 2\\mu t \\cos r = \\begin{cases} n\\lambda & \\text{(Dark)} \\\\ (2n-1)\\frac{\\lambda}{2} & \\text{(Bright)} \\end{cases} \\qquad \\text{Wedge fringe width: } \\beta = \\frac{\\lambda}{2\\mu\\theta}',
          symbols: [
            { symbol: '\\mu', meaning: 'Refractive index of film (1 for air)', unit: 'unitless' },
            { symbol: 't', meaning: 'Thickness of film at point of incidence', unit: 'm' },
            { symbol: 'r', meaning: 'Angle of refraction inside the film', unit: 'rad/deg' },
            { symbol: '\\theta', meaning: 'Angle of wedge', unit: 'rad' },
            { symbol: '\\beta', meaning: 'Fringe width (distance between adjacent dark/bright fringes)', unit: 'm' },
          ],
          calculates: 'Film thickness, absent wavelengths in reflected light, or wedge angle $\\theta$.',
          whenToUse: 'Use for soap/oil films viewed at angle $i$ (find $\\cos r = \\sqrt{1 - \\sin^2 i / \\mu^2}$) or air wedges.',
          questionCue: 'Keywords: "soap film", "absent from reflected light", "wedge shaped film", "angle of wedge".',
        },
        {
          id: 'f4-4',
          name: "Newton's Rings: Wavelength & Liquid Refractive Index",
          latex: '\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4 p R}, \\qquad \\mu = \\frac{(D_{n+p}^2 - D_n^2)_{\\text{air}}}{(D_{n+p}^2 - D_n^2)_{\\text{liquid}}} = \\frac{D_{\\text{air}}^2}{D_{\\text{liquid}}^2}',
          symbols: [
            { symbol: 'D_n', meaning: 'Diameter of $n$-th dark ring (reflected: $D_n^2 = 4n\\lambda R/\\mu$)', unit: 'm' },
            { symbol: 'R', meaning: 'Radius of curvature of plano-convex lens', unit: 'm' },
            { symbol: 'p', meaning: 'Order difference between measured rings', unit: 'integer' },
          ],
          calculates: 'Monochromatic wavelength $\\lambda$ or refractive index $\\mu$ of liquid introduced between lens and plate.',
          whenToUse: 'Use difference formula $(D_{n+p}^2 - D_n^2)$ whenever dust at contact point might shift the center.',
          questionCue: 'In reflected light, central spot is dark ($t=0 \\implies \\Delta = \\lambda/2$). To make central spot bright in reflected system, put a fluid of $\\mu_{\\text{lens}} > \\mu_{\\text{liquid}} > \\mu_{\\text{plate}}$ so BOTH boundaries reverse phase (or lift the lens by $\\lambda/4$)!',
        },
      ],
      ioeExample: {
        question: '(IOE 2083 Baishakh Q.6 / 2075 Ashwin Q.5) A soap film $5\\times 10^{-5}\\text{ cm}$ thick is viewed at an angle of $35^\\circ$ to the normal ($\\mu = 1.33$). Find the wavelengths of visible light ($4000\\text{–}7500\\text{ Å}$) absent from the reflected light.',
        given: ['$t = 5\\times 10^{-5}\\text{ cm} = 5\\times 10^{-7}\\text{ m}$', '$i = 35^\\circ$', '$\\mu = 1.33$'],
        toFind: 'Absent (dark) wavelengths $\\lambda$ in visible range',
        formulaUsed: '$\\mu = \\frac{\\sin i}{\\sin r}$ and destructive reflected condition $2\\mu t \\cos r = n\\lambda$',
        steps: [
          'Find angle of refraction $r$: $\\sin r = \\frac{\\sin 35^\\circ}{1.33} = \\frac{0.5736}{1.33} = 0.4313 \\implies \\cos r = \\sqrt{1 - (0.4313)^2} = 0.9022$.',
          'Compute $2\\mu t \\cos r = 2(1.33)(5\\times 10^{-7})(0.9022) = 1.200\\times 10^{-6}\\text{ m} = 12000\\text{ Å}$.',
          'For $n=1$: $\\lambda_1 = 12000\\text{ Å}$ (IR, outside visible).',
          'For $n=2$: $\\lambda_2 = \\frac{12000}{2} = 6000\\text{ Å}$ (Visible!).',
          'For $n=3$: $\\lambda_3 = \\frac{12000}{3} = 4000\\text{ Å}$ (Visible edge!).',
          'For $n=4$: $\\lambda_4 = 3000\\text{ Å}$ (UV, outside visible).',
        ],
        finalAnswer: 'Absent visible wavelengths: $\\lambda = 6000\\text{ Å}$ (and $4000\\text{ Å}$)',
      },
      examPoints: [
        'Always check whether the problem specifies reflected light (central spot dark, $D_n^2 = 4n\\lambda R$) or transmitted light (central spot bright, $D_n^2 = 4n\\lambda R$ for bright rings!).',
      ],
    },
    {
      id: 'ch4-diffraction',
      code: '4.3.1 – 4.3.5',
      title: 'Diffraction: Single Slit, Diffraction Grating & X-Ray Diffraction',
      basicUnderstanding:
        'When light squeezes through a narrow slit, it bends and fans out instead of casting a razor-sharp shadow. Putting thousands of parallel slits side by side creates a Diffraction Grating that splits white light into ultra-sharp rainbow wavelengths. Because X-rays have wavelengths around $1\\text{ Å}$—matching atomic spacing in crystals—crystals act as natural 3D gratings for X-rays (Bragg\'s law).',
      realLifeExample:
        'DVD/CD rainbow reflections (microscopic track grating), astronomical spectrometers identifying star elements, and X-ray crystallography (which discovered the DNA double helix).',
      examDefinition:
        'Diffraction is the bending of light waves around sharp edges or apertures into the geometrical shadow region. In Fraunhofer diffraction, source and screen are effectively at infinity (plane wavefronts). In Fresnel diffraction, source or screen are at finite distances (spherical/cylindrical wavefronts).',
      physicalMeaning:
        'Across a single slit of width $e$, Huygens wavelets from top and bottom halves cancel whenever path difference $e\\sin\\theta = n\\lambda$. Between minima, partial constructive interference creates weak secondary maxima at $\\beta = \\pm \\frac{3\\pi}{2}, \\pm \\frac{5\\pi}{2},\\dots$ with rapidly falling intensity $I_1 = 4.54\\%\\, I_0$ and $I_2 = 1.62\\%\\, I_0$. In a grating of spacing $d = 1/N_{\\text{cm}}$, principal maxima sharpen to $d\\sin\\theta = m\\lambda$, with resolving power $R = \\frac{\\lambda}{\\Delta\\lambda} = mN$.',
      diagramIds: ['ch4-single-slit'],
      formulas: [
        {
          id: 'f4-5',
          name: 'Single-Slit Diffraction Intensity',
          latex: 'I = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2, \\quad \\beta = \\frac{\\pi e \\sin\\theta}{\\lambda}, \\quad \\text{Minima: } e\\sin\\theta = n\\lambda',
          symbols: [
            { symbol: 'e', meaning: 'Slit width', unit: 'm' },
            { symbol: '\\beta', meaning: 'Half-phase difference across the slit', unit: 'rad' },
          ],
          calculates: 'Intensity at angle $\\theta$ or angular width of central maximum ($2\\theta = 2\\lambda/e$).',
          whenToUse: 'Use for single slit diffraction problems.',
          questionCue: 'Keywords: "single slit", "central maximum", "first/second order maxima intensity", "width of slit".',
        },
        {
          id: 'f4-6',
          name: 'Diffraction Grating, Resolving Power & Bragg X-Ray Law',
          latex: 'd\\sin\\theta = m\\lambda, \\quad \\text{Resolving Power } R = \\frac{\\lambda}{\\Delta\\lambda} = m N, \\quad \\text{Bragg: } 2d_{\\text{hkl}}\\sin\\theta = n\\lambda',
          symbols: [
            { symbol: 'd', meaning: 'Grating element (1 / lines per meter) OR crystal interplanar spacing', unit: 'm' },
            { symbol: 'm', meaning: 'Diffraction order (1, 2, 3...)', unit: 'integer' },
            { symbol: 'N', meaning: 'Total number of rulings illuminated on grating', unit: 'integer' },
          ],
          calculates: 'Angular separation, minimum resolvable $\\Delta\\lambda$, or crystal spacing $d$.',
          whenToUse: 'Use $d\\sin\\theta = m\\lambda$ for optical gratings, $R = mN$ for resolving sodium D-lines ($589, 589.6\\text{ nm}$), and $2d\\sin\\theta = n\\lambda$ for X-rays.',
          questionCue: 'Watch out in Bragg\'s law: $\\theta$ is the GLANCING angle (from crystal plane), NOT angle from the normal! If incident angle $i$ from normal is given, $\\theta = 90^\\circ - i$.',
        },
      ],
      ioeExample: {
        question: '(IOE 2083 Baishakh Q.5 / 2076 Ashwin Q.6) A plane transmission grating of width $6\\text{ cm}$ has $5000\\text{ lines/cm}$. Find the resolving power of the grating for second order spectrum and the smallest wavelength difference that can be resolved for light of wavelength $5000\\text{ Å}$.',
        given: ['Width $W = 6\\text{ cm}$', 'Lines per cm $= 5000\\text{ cm}^{-1}$', 'Order $m = 2$', '$\\lambda = 5000\\text{ Å}$'],
        toFind: 'Resolving power $R$ and smallest resolvable $\\Delta\\lambda$',
        formulaUsed: '$N = W \\times (\\text{lines/cm})$, $R = mN$, and $R = \\frac{\\lambda}{\\Delta\\lambda}$',
        steps: [
          'Total number of rulings $N = 6\\text{ cm} \\times 5000\\text{ lines/cm} = 30,000$.',
          'Resolving power $R = mN = 2 \\times 30,000 = 60,000$.',
          'Smallest resolvable wavelength difference: $\\Delta\\lambda = \\frac{\\lambda}{R} = \\frac{5000\\text{ Å}}{60000} = 0.0833\\text{ Å}$ ($8.33\\times 10^{-12}\\text{ m}$).',
        ],
        finalAnswer: 'Resolving power $R = 60,000$, $\\Delta\\lambda_{\\min} = 0.0833\\text{ Å}$',
      },
      examPoints: [
        'X-ray material testing: Used in XRD crystal structure identification, residual stress measurement in welded metals, alloy phase analysis, and medical/industrial radiography for internal cracks.',
      ],
    },
    {
      id: 'ch4-polarization',
      code: '4.4.1 – 4.4.3',
      title: 'Polarization, Double Refraction, Nicol Prism, Wave Plates & Optical Activity',
      basicUnderstanding:
        'Unpolarized sunlight vibrates in every perpendicular direction at once. Polarization filters out all vibration planes except one—proving light is a transverse wave! Certain crystals like Calcite split a single beam into two polarized beams (O-ray and E-ray). By gluing two cut Calcite halves with Canada balsam (Nicol prism), we trap one ray and get pure plane-polarized light. Quarter-wave and half-wave plates introduce exact phase delays ($\\pi/2$ or $\\pi$) to twist linear light into circular or elliptical spirals.',
      realLifeExample:
        'Polarized sunglasses block horizontal road glare, 3D cinema glasses separate left/right eye images with circular polarization, and polarimeters measure sugar purity in factories.',
      examDefinition:
        'Polarization is the phenomenon of restricting transverse electric field vibrations of light to a single plane or well-defined state. Double refraction (birefringence) is the splitting of an unpolarized light ray into an ordinary (O) ray obeying Snell\'s law and an extraordinary (E) ray upon entering an anisotropic crystal like calcite or quartz.',
      physicalMeaning:
        'Inside a birefringent crystal, O-ray and E-ray travel at different speeds ($v_o \\ne v_e$, indices $\\mu_o \\ne \\mu_e$). After thickness $t$, they emerge with phase difference $\\delta = \\frac{2\\pi}{\\lambda}|\\mu_o - \\mu_e|t$. If incident linear light at $45^\\circ$ passes a quarter-wave plate ($\\delta = \\pi/2$), $E_x = E_0\\sin\\omega t$ and $E_y = E_0\\cos\\omega t$ trace a circle ($x^2 + y^2 = E_0^2$): circular polarization!',
      diagramIds: ['ch4-nicol-prism'],
      formulas: [
        {
          id: 'f4-7',
          name: 'Quarter-Wave & Half-Wave Plate Thickness',
          latex: 't_{\\lambda/4} = \\frac{\\lambda}{4|\\mu_o - \\mu_e|}, \\qquad t_{\\lambda/2} = \\frac{\\lambda}{2|\\mu_o - \\mu_e|}',
          symbols: [
            { symbol: 't_{\\lambda/4}, t_{\\lambda/2}', meaning: 'Minimum thickness of quarter-wave / half-wave plate', unit: 'm' },
            { symbol: '\\mu_o, \\mu_e', meaning: 'Principal refractive indices for O-ray and E-ray', unit: 'unitless' },
          ],
          calculates: 'Crystal thickness needed to produce circularly polarized ($\\lambda/4$ at $45^\\circ$) or rotated linear ($\\lambda/2$) light.',
          whenToUse: 'Use for calcite or quartz retardation plate thickness problems.',
          questionCue: 'Keywords: "quarter wave plate", "half wave plate", "calcite crystal", "circularly polarized".',
        },
        {
          id: 'f4-8',
          name: 'Specific Rotation (Optical Activity)',
          latex: 'S = \\frac{\\theta}{l \\cdot c} = \\frac{\\theta}{l \\cdot (m/V)}',
          symbols: [
            { symbol: 'S', meaning: 'Specific rotation of optically active solution', unit: 'deg·dm⁻¹·(g/cm³)⁻¹' },
            { symbol: '\\theta', meaning: 'Angle of rotation of polarization plane', unit: 'degrees (°)' },
            { symbol: 'l', meaning: 'Length of solution tube in DECIMETERS (1 dm = 10 cm = 100 mm!)', unit: 'dm' },
            { symbol: 'c', meaning: 'Concentration of solution in g/cm³ (g/mL)', unit: 'g/cm³' },
          ],
          calculates: 'Specific rotation $S$ or mass of dissolved sugar $m = c \\cdot V$.',
          whenToUse: 'Use for polarimeter / saccharimeter sugar-solution problems.',
          questionCue: 'CRITICAL UNIT RULE: In $S = \\theta/(lc)$, length $l$ MUST be in decimeters ($200\\text{ mm} = 20\\text{ cm} = 2\\text{ dm}$) and $c$ in $\\text{g/cm}^3$!',
        },
      ],
      simpleExample: {
        question: '(IOE 2081 Bhadra Q.6) A $200\\text{ mm}$ long glass tube is filled with a solution containing $15\\text{ g}$ of sugar in $100\\text{ mL}$ of water. Plane of polarized light is rotated through $20^\\circ$. Find the specific rotation of sugar.',
        given: ['$l = 200\\text{ mm} = 20\\text{ cm} = 2.0\\text{ dm}$', '$c = \\frac{15\\text{ g}}{100\\text{ cm}^3} = 0.15\\text{ g/cm}^3$', '$\\theta = 20^\\circ$'],
        toFind: 'Specific rotation $S$',
        formulaUsed: '$S = \\frac{\\theta}{l \\cdot c}$',
        steps: [
          'Substitute $l$ in decimeters and $c$ in $\\text{g/cm}^3$:',
          '$S = \\frac{20^\\circ}{2.0 \\times 0.15} = \\frac{20}{0.30} = 66.67^\\circ\\text{ dm}^{-1}(\\text{g/cm}^3)^{-1}$',
        ],
        finalAnswer: '$S = 66.67^\\circ\\text{ dm}^{-1}(\\text{g/cm}^3)^{-1}$',
      },
      examPoints: [
        'Negative crystal (e.g. Calcite): $\\mu_o > \\mu_e$ ($v_e > v_o$). Positive crystal (e.g. Quartz): $\\mu_e > \\mu_o$ ($v_o > v_e$).',
        'Malus\'s law: $I = I_0 \\cos^2\\theta$ when plane-polarized light passes an analyzer rotated by $\\theta$.',
      ],
    },
    {
      id: 'ch4-laser',
      code: '4.5.1 – 4.5.5',
      title: 'Laser Physics, Population Inversion, Pumping, He-Ne & Semiconductor Laser',
      basicUnderstanding:
        'An ordinary bulb sprays photons randomly in all directions and colors—like a noisy crowd. A LASER (Light Amplification by Stimulated Emission of Radiation) forces atoms to emit identical photons marching in lockstep: exact same color, phase, and razor-thin beam. To make stimulated emission outrun absorption, we pump more atoms into a long-lived "metastable" excited shelf than remain at the bottom (population inversion).',
      realLifeExample:
        'Fiber-optic internet transmitters (semiconductor diode lasers), barcode scanners, LASIK eye surgery, and precision metal cutting.',
      examDefinition:
        'Stimulated emission is the process in which an incident photon of energy $h\\nu = E_2 - E_1$ triggers an excited atom in level $E_2$ to drop to $E_1$, emitting a second photon identical in frequency, phase, direction, and polarization. Population inversion is the non-equilibrium state where higher energy state $E_2$ has more atoms than lower state $E_1$ ($N_2 > N_1$).',
      physicalMeaning:
        'Normally $N_1 \\gg N_2$ (Boltzmann distribution), so absorption dominates. By pumping energy (optical, electrical discharge, chemical, or thermal) into an active medium containing a metastable state (lifetime $\\sim 10^{-3}\\text{ s}$ vs $10^{-8}\\text{ s}$), atoms pile up at $E_2$. Two parallel mirrors form an optical resonator that bounces photons back and forth, triggering a coherent avalanche.',
      diagramIds: ['ch4-hene-laser'],
      formulas: [
        {
          id: 'f4-9',
          name: 'Boltzmann Ratio & Laser Wavelength',
          latex: '\\frac{N_2}{N_1} = e^{-(E_2 - E_1)/(k_B T)}, \\qquad \\lambda = \\frac{hc}{E_2 - E_1}',
          symbols: [
            { symbol: 'N_2/N_1', meaning: 'Thermal equilibrium population ratio', unit: 'unitless' },
            { symbol: 'h\\nu', meaning: 'Emitted photon energy (E₂ - E₁)', unit: 'J (or eV)' },
          ],
          calculates: 'Equilibrium population ratio or laser wavelength from energy gap.',
          whenToUse: 'Use for transition wavelength calculations (e.g., He-Ne $632.8\\text{ nm}$, GaAs semiconductor laser $\\sim 850\\text{ nm}$).',
          questionCue: 'Keywords: "population inversion", "metastable state", "He-Ne laser", "semiconductor laser", "pumping".',
        },
      ],
      examPoints: [
        'In a He-Ne laser (10:1 He:Ne mixture), Helium is NOT the lasing atom—electrical discharge excites He to $2^1S$ and $2^3S$ metastable levels, which transfer energy via resonant collision to Neon $5s$ and $4s$ levels; Neon emits the $632.8\\text{ nm}$ red laser beam!',
        'Semiconductor (GaAs) Laser: Forward-biased heavily doped $p\\text{–}n$ junction; electrons & holes recombine across bandgap $E_g$, with cleaved crystal faces acting as mirrors. Compact, low-power, directly modulated for fiber communications.',
        'Four key properties of Laser: Monochromaticity, Spatial & Temporal Coherence, High Directionality, Extreme Intensity.',
      ],
    },
    {
      id: 'ch4-fiber-optics',
      code: '4.6.1 – 4.6.4',
      title: 'Fiber Optics: Step/Graded Index, Self-Focusing, Acceptance Angle & Numerical Aperture',
      basicUnderstanding:
        'An optical fiber is a hair-thin glass thread with a dense glass core ($\\mu_1$) wrapped in slightly less dense glass cladding ($\\mu_2 < \\mu_1$). Light trapped inside bounces endlessly via Total Internal Reflection—even around gentle bends—carrying gigabits of internet data across oceans at the speed of light in glass.',
      realLifeExample:
        'FTTH broadband internet cables, submarine transoceanic data links, and medical endoscopes.',
      examDefinition:
        'Acceptance angle ($\\theta_a$) is the maximum angle with the fiber axis at which an incident ray in air/external medium enters the core and still undergoes Total Internal Reflection at the core-cladding interface. Numerical Aperture ($\\text{NA} = \\mu_0 \\sin\\theta_a$) measures the light-gathering power of the fiber.',
      physicalMeaning:
        'In step-index multimode fibers, rays entering at different angles travel different zig-zag path lengths, causing pulse spreading (modal dispersion). Graded-index (GRIN) fibers taper core refractive index parabolically from center outward, continuously bending rays inward ("self-focusing"). Outer rays travel through lower-$\\mu$ glass faster, arriving simultaneously with axial rays and slashing dispersion!',
      diagramIds: ['ch4-optical-fiber'],
      formulas: [
        {
          id: 'f4-10',
          name: 'Acceptance Angle, Numerical Aperture & Fractional Index Change',
          latex: '\\text{NA} = \\mu_0 \\sin\\theta_a = \\sqrt{\\mu_1^2 - \\mu_2^2} \\approx \\mu_1\\sqrt{2\\Delta}, \\quad \\Delta = \\frac{\\mu_1 - \\mu_2}{\\mu_1}, \\quad \\sin\\theta_c = \\frac{\\mu_2}{\\mu_1}',
          symbols: [
            { symbol: '\\mu_1, \\mu_2', meaning: 'Core and cladding refractive indices (μ₁ > μ₂)', unit: 'unitless' },
            { symbol: '\\mu_0', meaning: 'External medium index (1 for air, 1.33 for water)', unit: 'unitless' },
            { symbol: '\\theta_a', meaning: 'Acceptance half-angle', unit: 'degrees/rad' },
            { symbol: '\\Delta', meaning: 'Fractional refractive index difference', unit: 'unitless' },
          ],
          calculates: 'Light-gathering NA, acceptance cone angle, critical angle $\\theta_c$, or core/cladding indices.',
          whenToUse: 'Use for any optical fiber numerical.',
          questionCue: 'Check carefully if the fiber is immersed in water/liquid ($\\mu_0 \\ne 1$) — then $\\sin\\theta_a = \\text{NA}/\\mu_0$!',
        },
      ],
      ioeExample: {
        question: '(IOE 2078 Bhadra Q.8) An optical fiber has numerical aperture $0.22$ and refractive index change $\\Delta = 0.012$. What are the values of refractive index of core and cladding?',
        given: ['$\\text{NA} = 0.22$', '$\\Delta = 0.012$'],
        toFind: 'Core index $\\mu_1$ and cladding index $\\mu_2$',
        formulaUsed: '$\\text{NA} = \\mu_1\\sqrt{2\\Delta}$ and $\\Delta = \\frac{\\mu_1 - \\mu_2}{\\mu_1}$',
        steps: [
          'Solve for core index $\\mu_1$: $\\mu_1 = \\frac{\\text{NA}}{\\sqrt{2\\Delta}} = \\frac{0.22}{\\sqrt{2 \\times 0.012}} = \\frac{0.22}{\\sqrt{0.024}} = \\frac{0.22}{0.1549} = 1.420$',
          'Compute cladding index $\\mu_2$: $\\mu_2 = \\mu_1(1 - \\Delta) = 1.420(1 - 0.012) = 1.403$',
        ],
        finalAnswer: 'Core $\\mu_1 = 1.420$, Cladding $\\mu_2 = 1.403$',
      },
      examPoints: [
        'Single-mode fiber has tiny core ($5\\text{–}10\\,\\mu\\text{m}$), supports only 1 propagation mode, zero modal dispersion, ideal for long-haul telecom.',
        'Multimode fiber has larger core ($50\\text{–}100\\,\\mu\\text{m}$), easier LED coupling, used for short LAN links.',
      ],
    },
  ],
  derivations: [
    {
      id: 'd4-lens-separation',
      title: 'Equivalent Focal Length & Principal Points of Two Separated Thin Lenses',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2082 Baishakh, 2080 Bhadra, 2075 Ashwin, 2069 Chaitra',
      goal: 'Derive $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$ and locate principal points $H_1, H_2$.',
      diagramId: 'ch4-lens-separation',
      basicPrinciple: 'Small-angle paraxial deviation $\\delta = \\frac{h}{f}$ for each thin lens.',
      assumptions: ['Lenses are thin, coaxial, in air, and rays are paraxial.'],
      steps: [
        {
          explanation: 'A parallel ray enters lens $L_1$ at height $h_1$. $L_1$ deviates it toward its focus $f_1$ by angle $\\delta_1 = \\frac{h_1}{f_1}$.',
          math: '\\delta_1 = \\frac{h_1}{f_1}',
        },
        {
          explanation: 'After traveling distance $d$, the ray strikes lens $L_2$ at height $h_2$:',
          math: 'h_2 = h_1 - d\\,\\delta_1 = h_1\\left(1 - \\frac{d}{f_1}\\right)',
        },
        {
          explanation: 'Lens $L_2$ produces an additional deviation $\\delta_2 = \\frac{h_2}{f_2}$. The total deviation $\\delta = \\delta_1 + \\delta_2$ defines equivalent focal length $F = \\frac{h_1}{\\delta}$:',
          math: '\\frac{h_1}{F} = \\frac{h_1}{f_1} + \\frac{h_1(1 - d/f_1)}{f_2} \\implies \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}',
        },
        {
          explanation: 'Extending the final ray back to height $h_1$ locates second principal point $H_2$ to the left of $L_2$ by distance $L_2 H_2 = F - L_2 F_2$. From geometry, $\\frac{L_2 F_2}{F} = \\frac{h_2}{h_1} = 1 - \\frac{d}{f_1}$:',
          math: '\\beta = L_2 H_2 = -\\frac{d F}{f_1}, \\quad \\text{and symmetrically } \\alpha = L_1 H_1 = +\\frac{d F}{f_2}',
        },
      ],
      finalEquation: '\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}, \\quad \\alpha = \\frac{dF}{f_2}, \\quad \\beta = -\\frac{dF}{f_1}',
    },
    {
      id: 'd4-newtons-rings',
      title: "Newton's Rings Theory: Radius of Dark/Bright Rings & Wavelength",
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2082 Shrawan, 2082 Baishakh, 2081 Bhadra, 2080 Bhadra, 2079 Bhadra',
      goal: 'Prove $D_n \\propto \\sqrt{n}$ for dark rings in reflected light and derive $\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}$.',
      diagramId: 'ch4-newtons-rings',
      basicPrinciple: 'Thin-film interference at normal incidence ($\\cos r = 1$) in a plano-convex air gap.',
      assumptions: ['Normal incidence ($r \\approx 0$), air film ($\\mu = 1$), and $t \\ll R$.'],
      steps: [
        {
          explanation: 'By intersecting-chord property of a circle of radius $R$, a ring of radius $r$ has air gap thickness $t$ satisfying $r^2 = t(2R - t) \\approx 2Rt$ (since $t \\ll 2R$):',
          math: 't = \\frac{r^2}{2R} = \\frac{D^2}{8R}',
        },
        {
          explanation: 'Optical path difference in reflected light (including $\\lambda/2$ phase reversal at the lower glass plate) is $\\Delta = 2\\mu t + \\frac{\\lambda}{2}$. For dark rings ($\\Delta = (2n+1)\\frac{\\lambda}{2}$):',
          math: '2\\mu t = n\\lambda \\quad (n = 0, 1, 2, \\dots)',
        },
        {
          explanation: 'Substitute $t = \\frac{D_n^2}{8R}$ (with $\\mu = 1$ for air):',
          math: '2\\left(\\frac{D_n^2}{8R}\\right) = n\\lambda \\implies D_n^2 = 4n\\lambda R \\implies D_n = 2\\sqrt{n\\lambda R} \\propto \\sqrt{n}',
        },
        {
          explanation: 'For the $(n+p)$-th dark ring, $D_{n+p}^2 = 4(n+p)\\lambda R$. Subtracting $D_n^2$ eliminates $n$ and zero-error:',
          math: 'D_{n+p}^2 - D_n^2 = 4p\\lambda R \\implies \\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}',
        },
      ],
      finalEquation: 'D_n^2 = 4n\\lambda R, \\qquad \\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}',
    },
    {
      id: 'd4-single-slit',
      title: 'Fraunhofer Single-Slit Diffraction Intensity & Secondary Maxima Ratios',
      marks: 5,
      examFrequencyNote: 'MOST FREQUENT OPTICS DERIVATION: IOE 2082 Shrawan, 2082 Baishakh, 2080 Bhadra, 2079 Bhadra, 2076 Chaitra',
      goal: 'Derive $I = I_0\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2$ and show that 1st and 2nd maxima are $4.54\\%$ and $1.62\\%$ of $I_0$.',
      diagramId: 'ch4-single-slit',
      basicPrinciple: 'Vector phasor / integral addition of infinitesimal Huygens secondary wavelets across slit width $e$.',
      assumptions: ['Plane wavefront incident normally on narrow slit $e$.'],
      steps: [
        {
          explanation: 'Divide slit of width $e$ into $N$ tiny strips $dy$. Phase difference between top and bottom edges at angle $\\theta$ is $\\phi = \\frac{2\\pi}{\\lambda}e\\sin\\theta = 2\\beta$. Summing amplitudes by vector polygon (or integrating $e^{i k y\\sin\\theta}$ from $-e/2$ to $+e/2$):',
          math: 'E(\\theta) = E_0 \\frac{\\sin\\beta}{\\beta}, \\quad \\text{where } \\beta = \\frac{\\pi e\\sin\\theta}{\\lambda}',
        },
        {
          explanation: 'Intensity $I \\propto E^2$ gives the diffraction intensity formula:',
          math: 'I = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2',
        },
        {
          explanation: 'Minima occur at $\\sin\\beta = 0$ ($\\beta = \\pm n\\pi, n \\neq 0$). Maxima satisfy $\\frac{dI}{d\\beta} = 0 \\implies \\tan\\beta = \\beta$, whose approximate roots are $\\beta_1 \\approx \\frac{3\\pi}{2}$ and $\\beta_2 \\approx \\frac{5\\pi}{2}$:',
          math: '\\frac{I_1}{I_0} \\approx \\left(\\frac{\\sin(3\\pi/2)}{3\\pi/2}\\right)^2 = \\left(\\frac{2}{3\\pi}\\right)^2 = \\frac{4}{9\\pi^2} \\approx 0.0450 = 4.5\\%',
        },
        {
          explanation: 'For the second-order secondary maximum ($\\beta_2 \\approx 5\\pi/2$):',
          math: '\\frac{I_2}{I_0} \\approx \\left(\\frac{\\sin(5\\pi/2)}{5\\pi/2}\\right)^2 = \\left(\\frac{2}{5\\pi}\\right)^2 = \\frac{4}{25\\pi^2} \\approx 0.0162 = 1.62\\%',
        },
      ],
      finalEquation: 'I = I_0\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2, \\quad \\frac{I_1}{I_0} = \\left(\\frac{2}{3\\pi}\\right)^2 \\approx 4.5\\%, \\quad \\frac{I_2}{I_0} = \\left(\\frac{2}{5\\pi}\\right)^2 \\approx 1.62\\%',
    },
    {
      id: 'd4-optical-fiber',
      title: 'Acceptance Angle & Numerical Aperture of Step-Index Optical Fiber',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2083 Baishakh, 2082 Baishakh, 2081 Bhadra, 2080 Bhadra, 2076 Chaitra',
      goal: 'Derive $\\text{NA} = \\mu_0\\sin\\theta_a = \\sqrt{\\mu_1^2 - \\mu_2^2} \\approx \\mu_1\\sqrt{2\\Delta}$.',
      diagramId: 'ch4-optical-fiber',
      basicPrinciple: 'Snell\'s law at air-core entrance face + Critical angle condition for Total Internal Reflection at core-cladding boundary.',
      assumptions: ['Meridional ray entering fiber axis at angle $\\theta_a$, core index $\\mu_1 > \\mu_2$.'],
      steps: [
        {
          explanation: 'Apply Snell\'s law at the entry face from medium $\\mu_0$ into core $\\mu_1$ (refracted angle $r$):',
          math: '\\mu_0\\sin\\theta_a = \\mu_1\\sin r \\quad \\text{--- (1)}',
        },
        {
          explanation: 'Inside the core, the ray hits the core-cladding wall at angle $\\phi = 90^\\circ - r$. For grazing Total Internal Reflection, $\\phi = \\theta_c$ where $\\sin\\theta_c = \\frac{\\mu_2}{\\mu_1}$:',
          math: '\\sin(90^\\circ - r) = \\cos r = \\frac{\\mu_2}{\\mu_1}',
        },
        {
          explanation: 'Use $\\sin r = \\sqrt{1 - \\cos^2 r} = \\sqrt{1 - \\frac{\\mu_2^2}{\\mu_1^2}} = \\frac{\\sqrt{\\mu_1^2 - \\mu_2^2}}{\\mu_1}$ and substitute into (1):',
          math: '\\text{NA} = \\mu_0\\sin\\theta_a = \\mu_1\\left(\\frac{\\sqrt{\\mu_1^2 - \\mu_2^2}}{\\mu_1}\\right) = \\sqrt{\\mu_1^2 - \\mu_2^2}',
        },
        {
          explanation: 'Factor $\\mu_1^2 - \\mu_2^2 = (\\mu_1 - \\mu_2)(\\mu_1 + \\mu_2)$. Since $\\mu_1 \\approx \\mu_2$, write $\\mu_1 + \\mu_2 \\approx 2\\mu_1$ and $\\Delta = \\frac{\\mu_1 - \\mu_2}{\\mu_1}$:',
          math: '\\text{NA} = \\sqrt{(\\mu_1\\Delta)(2\\mu_1)} = \\mu_1\\sqrt{2\\Delta}',
        },
      ],
      finalEquation: '\\text{NA} = \\sqrt{\\mu_1^2 - \\mu_2^2} \\approx \\mu_1\\sqrt{2\\Delta}, \\qquad \\theta_a = \\sin^{-1}\\left(\\frac{\\text{NA}}{\\mu_0}\\right)',
    },
  ],
  numericals: [
    {
      id: 'n4-1',
      title: 'Newton\'s Rings Coinciding Wavelengths (IOE Exam Level)',
      level: 'IOE Exam Level',
      sourceNote: 'IOE 2080 Baishakh Q.7 / 2073 Shrawan Q.5 / 2067 Ashadh Q.5',
      question: 'In a Newton\'s rings arrangement, a source emitting two wavelengths $\\lambda_1 = 6000\\text{ Å}$ and $\\lambda_2 = 5900\\text{ Å}$ is used. It is found that the $n^{\\text{th}}$ dark ring due to $\\lambda_1$ coincides with the $(n+1)^{\\text{th}}$ dark ring due to $\\lambda_2$. Find the diameter of the $n^{\\text{th}}$ dark ring if radius of curvature of lens is $90\\text{ cm}$.',
      whatQuestionAsks: 'Find $n$ first from coincidence, then calculate diameter $D_n$ of the $n^{\\text{th}}$ dark ring.',
      givenValues: [
        { label: '$\\lambda_1$', original: '6000 Å', siValue: '$6.0 \\times 10^{-7}\\text{ m}$' },
        { label: '$\\lambda_2$', original: '5900 Å', siValue: '$5.9 \\times 10^{-7}\\text{ m}$' },
        { label: 'Radius of curvature $R$', original: '90 cm', siValue: '0.90 m' },
      ],
      siConversionNote: 'Convert Angstroms ($1\\text{ Å} = 10^{-10}\\text{ m}$) and cm $\\to$ m.',
      toCalculate: 'Diameter $D_n$ in meters (and cm).',
      selectedFormula: '$D_n^2 = 4n\\lambda R$',
      whyThisFormula: 'Coinciding rings have the exact same physical diameter $D_n(\\lambda_1) = D_{n+1}(\\lambda_2)$.',
      steps: [
        { description: 'Equate diameters: $4n\\lambda_1 R = 4(n+1)\\lambda_2 R$:', math: 'n\\lambda_1 = (n+1)\\lambda_2 \\implies n(6000) = (n+1)(5900)' },
        { description: 'Solve for $n$:', math: '100n = 5900 \\implies n = 59' },
        { description: 'Calculate $D_n^2 = 4n\\lambda_1 R$:', math: 'D_{59}^2 = 4 \\times 59 \\times (6.0\\times 10^{-7}) \\times 0.90 = 1.2744 \\times 10^{-4}\\text{ m}^2' },
        { description: 'Take square root:', math: 'D_{59} = \\sqrt{1.2744 \\times 10^{-4}} = 0.01129\\text{ m} = 1.13\\text{ cm}' },
      ],
      finalAnswer: '$D_n = 1.13\\text{ cm}$ ($0.0113\\text{ m}$)',
      commonMistakes: ['Using radius formula $r_n^2 = n\\lambda R$ and forgetting to multiply by 2 for diameter!'],
      patternRecognition: 'Coincidence of $n^{\\text{th}}$ and $(n+1)^{\\text{th}}$ rings always gives $n = \\frac{\\lambda_2}{\\lambda_1 - \\lambda_2}$.',
    },
    {
      id: 'n4-2',
      title: 'Diffraction Grating Angular Separation of Sodium D-Lines (IOE Exam Level)',
      level: 'IOE Exam Level',
      sourceNote: 'IOE 2082 Shrawan Q.5 / 2075 Chaitra Q.5',
      question: 'A plane transmission grating having $5000\\text{ lines/cm}$ is used to obtain a spectrum of light from a sodium lamp in the second order. Calculate the angular separation between the two sodium lines whose wavelengths are $589\\text{ nm}$ and $589.6\\text{ nm}$.',
      whatQuestionAsks: 'Find $\\Delta\\theta = \\theta_2 - \\theta_1$ in degrees/minutes for $m = 2$.',
      givenValues: [
        { label: 'Lines per cm', original: '5000 lines/cm', siValue: '$5\\times 10^5\\text{ lines/m} \\implies d = 2\\times 10^{-6}\\text{ m}$' },
        { label: 'Order $m$', original: '2', siValue: '2' },
        { label: '$\\lambda_1, \\lambda_2$', original: '589 nm, 589.6 nm', siValue: '$5.89\\times 10^{-7}\\text{ m},\\; 5.896\\times 10^{-7}\\text{ m}$' },
      ],
      siConversionNote: 'Convert lines/cm to grating element $d$ in meters ($d = \\frac{1\\text{ cm}}{5000} = 2\\times 10^{-4}\\text{ cm} = 2\\times 10^{-6}\\text{ m}$).',
      toCalculate: 'Angular separation $\\Delta\\theta = \\theta_2 - \\theta_1$.',
      selectedFormula: '$d\\sin\\theta = m\\lambda$ (exact) or $\\Delta\\theta = \\frac{m\\Delta\\lambda}{d\\cos\\theta}$',
      whyThisFormula: 'Direct grating equation gives $\\theta_1$ and $\\theta_2$ to high accuracy.',
      steps: [
        { description: 'Compute $\\sin\\theta_1$:', math: '\\sin\\theta_1 = \\frac{2 \\times 5.89\\times 10^{-7}}{2\\times 10^{-6}} = 0.5890 \\implies \\theta_1 = 36.086^\\circ' },
        { description: 'Compute $\\sin\\theta_2$:', math: '\\sin\\theta_2 = \\frac{2 \\times 5.896\\times 10^{-7}}{2\\times 10^{-6}} = 0.5896 \\implies \\theta_2 = 36.129^\\circ' },
        { description: 'Subtract to find angular separation:', math: '\\Delta\\theta = 36.129^\\circ - 36.086^\\circ = 0.043^\\circ \\approx 2.58\\text{ arcminutes} \\; (7.43\\times 10^{-4}\\text{ rad})' },
      ],
      finalAnswer: '$\\Delta\\theta = 0.043^\\circ$ ($2.58\'$ or $7.43\\times 10^{-4}\\text{ rad}$)',
      commonMistakes: ['Rounding $\\sin\\theta$ to 2 decimal places too early (which wipes out the $0.0006$ difference!). Keep at least 4–5 significant digits.'],
      patternRecognition: 'For very close lines, $\\Delta\\theta \\approx \\frac{m\\Delta\\lambda}{\\sqrt{d^2 - m^2\\lambda^2}}$ works as an instant check.',
    },
    {
      id: 'n4-3',
      title: 'Calcite Retardation Plate Thickness for Circular Polarization (IOE Exam Level)',
      level: 'IOE Exam Level',
      sourceNote: 'IOE 2082 Shrawan Q.6 / 2082 Baishakh Q.6 / 2075 Ashwin Q.6',
      question: 'Light of wavelength $580\\text{ nm}$ falls on a calcite crystal of certain thickness ($\\mu_o = 1.658, \\mu_e = 1.486$). The emerging light is circularly polarized. What must be the minimum thickness of such crystal?',
      whatQuestionAsks: 'Find thickness $t$ of a quarter-wave plate ($\\lambda/4$ path difference).',
      givenValues: [
        { label: '$\\lambda$', original: '580 nm', siValue: '$5.80\\times 10^{-7}\\text{ m}$' },
        { label: '$\\mu_o, \\mu_e$', original: '1.658, 1.486', siValue: '1.658, 1.486' },
      ],
      siConversionNote: 'Convert nm to meters ($10^{-9}\\text{ m}$).',
      toCalculate: 'Minimum crystal thickness $t_{\\lambda/4}$.',
      selectedFormula: '$t = \\frac{\\lambda}{4(\\mu_o - \\mu_e)}$',
      whyThisFormula: 'Circular polarization requires a phase difference of $\\pi/2$ (path difference $\\lambda/4$) between O-ray and E-ray.',
      steps: [
        { description: 'Find birefringence $|\\mu_o - \\mu_e|$:', math: '|\\mu_o - \\mu_e| = 1.658 - 1.486 = 0.172' },
        { description: 'Compute $t$:', math: 't = \\frac{5.80\\times 10^{-7}}{4 \\times 0.172} = \\frac{5.80\\times 10^{-7}}{0.688} = 8.43 \\times 10^{-7}\\text{ m} = 0.843\\,\\mu\\text{m}' },
      ],
      finalAnswer: '$t = 8.43\\times 10^{-7}\\text{ m}$ ($0.843\\,\\mu\\text{m}$)',
      commonMistakes: ['Using $\\lambda/2$ instead of $\\lambda/4$ for circular polarization.'],
      patternRecognition: 'Plane polarized emergence $\\implies$ half-wave plate ($\\lambda/2$); Circularly polarized $\\implies$ quarter-wave plate ($\\lambda/4$).',
    },
  ],
  theoryQuestions: [
    {
      id: 't4-1',
      category: 'Difference Between',
      marks: 4,
      question: 'Differentiate between Fresnel diffraction and Fraunhofer diffraction, and between Laser light and Ordinary light.',
      answer: ['Two high-frequency IOE comparison tables:'],
      comparisonTable: {
        leftHeader: 'Fresnel Diffraction / Ordinary Light',
        rightHeader: 'Fraunhofer Diffraction / Laser Light',
        rows: [
          ['Fresnel: Source and screen are at finite distances; wavefronts are spherical/cylindrical; no lenses required.', 'Fraunhofer: Source and screen are effectively at infinity; plane wavefronts; convex lenses used.'],
          ['Ordinary light: Incoherent, polychromatic, diverges rapidly, produced by spontaneous emission.', 'Laser light: Highly coherent, monochromatic, highly directional, produced by stimulated emission.'],
        ],
      },
    },
    {
      id: 't4-2',
      category: 'Short Answer',
      marks: 3,
      question: "In Newton's rings experiment, explain why (i) the central spot is dark in reflected system, (ii) fringes get closer as order increases, and (iii) how the central spot can be made bright in reflected system.",
      answer: [
        '(i) At the center of contact, air thickness $t = 0$. The ray reflected from the lower flat glass plate suffers an abrupt $\\pi$ phase change (equivalent to $\\lambda/2$ path difference) because it reflects off a denser medium, while the top glass-to-air reflection suffers zero phase change. Net $\\Delta = \\lambda/2$ produces destructive interference (dark center).',
        '(ii) Since $r_n \\propto \\sqrt{n}$, the radial spacing $r_{n+1} - r_n \\propto (\\sqrt{n+1} - \\sqrt{n})$ decreases steadily with increasing $n$, packing outer rings closer together.',
        '(iii) To make the central spot bright in reflected light, introduce a transparent oil/liquid whose refractive index $\\mu_L$ lies between lens and plate ($\\mu_{\\text{lens}} > \\mu_L > \\mu_{\\text{plate}}$). Then BOTH reflections (or neither) undergo $\\pi$ phase shift, making $\\Delta = 0$ (constructive).',
      ],
    },
  ],
};
