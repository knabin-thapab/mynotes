import { FlowchartId } from '../types/textbook';

interface FlowchartDiagramProps {
  id: FlowchartId;
}

interface FlowchartSpec {
  title: string;
  caption: string;
  render: () => React.ReactNode;
}

function Box({
  x,
  y,
  w,
  h,
  text,
  subtext,
  shape = 'rect',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  subtext?: string;
  shape?: 'oval' | 'rect' | 'io' | 'diamond';
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;

  return (
    <g>
      {shape === 'oval' && (
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={h / 2}
          ry={h / 2}
          className="fill-blue-50 stroke-blue-700 dark:fill-blue-950/70 dark:stroke-blue-400"
          strokeWidth={1.8}
        />
      )}
      {shape === 'rect' && (
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={6}
          className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
          strokeWidth={1.7}
        />
      )}
      {shape === 'io' && (
        <polygon
          points={`${x + 14},${y} ${x + w},${y} ${x + w - 14},${y + h} ${x},${y + h}`}
          className="fill-emerald-50/70 stroke-emerald-800 dark:fill-emerald-950/40 dark:stroke-emerald-400"
          strokeWidth={1.7}
        />
      )}
      {shape === 'diamond' && (
        <polygon
          points={`${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}`}
          className="fill-amber-50 stroke-amber-700 dark:fill-amber-950/60 dark:stroke-amber-400"
          strokeWidth={1.8}
        />
      )}
      <text
        x={cx}
        y={subtext ? cy - 5 : cy + 4.5}
        textAnchor="middle"
        className="fill-slate-950 dark:fill-slate-100 font-mono text-[12px] font-semibold"
      >
        {text}
      </text>
      {subtext && (
        <text
          x={cx}
          y={cy + 12}
          textAnchor="middle"
          className="fill-slate-700 dark:fill-slate-300 font-mono text-[11px]"
        >
          {subtext}
        </text>
      )}
    </g>
  );
}

function Arrow({
  d,
  markerId,
  label,
  lx,
  ly,
}: {
  d: string;
  markerId: string;
  label?: 'YES' | 'NO';
  lx?: number;
  ly?: number;
}) {
  const isYes = label === 'YES';
  return (
    <g>
      <path
        d={d}
        fill="none"
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth={1.65}
        markerEnd={`url(#${markerId})`}
      />
      {label && lx !== undefined && ly !== undefined && (
        <g>
          <rect
            x={lx - 17}
            y={ly - 11}
            width={34}
            height={16}
            rx={4}
            className={
              isYes
                ? 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950 dark:stroke-emerald-700'
                : 'fill-rose-100 stroke-rose-400 dark:fill-rose-950 dark:stroke-rose-700'
            }
            strokeWidth={0.9}
          />
          <text
            x={lx}
            y={ly + 1}
            textAnchor="middle"
            className={
              isYes
                ? 'fill-emerald-900 dark:fill-emerald-300 font-sans text-[10px] font-bold'
                : 'fill-rose-900 dark:fill-rose-300 font-sans text-[10px] font-bold'
            }
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

function MarkerDef({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" className="fill-slate-600 dark:fill-slate-400" />
      </marker>
    </defs>
  );
}

const FLOWCHARTS: Record<FlowchartId, FlowchartSpec> = {
  factorial: {
    title: 'Flowchart: Factorial of a Positive Integer (n!)',
    caption: 'ENCT 101: 2082 Kartik Q1 & 2081 Baishakh Q1 · CT 401: 2081 Bhadra Q2',
    render: () => {
      const m = 'arr-factorial';
      return (
        <svg viewBox="0 0 360 460" className="w-full max-w-[360px] h-auto mx-auto block">
          <MarkerDef id={m} />
          <Box x={115} y={10} w={130} h={36} text="START" shape="oval" />
          <Arrow d="M180,46 L180,70" markerId={m} />
          <Box x={95} y={72} w={170} h={40} text="Read integer n" shape="io" />
          <Arrow d="M180,112 L180,136" markerId={m} />
          <Box x={90} y={138} w={180} h={42} text="fact = 1, i = 1" shape="rect" />
          <Arrow d="M180,180 L180,206" markerId={m} />
          <Box x={95} y={208} w={170} h={64} text="Is i <= n ?" shape="diamond" />
          <Arrow d="M180,272 L180,308" markerId={m} label="YES" lx={206} ly={292} />
          <Box x={80} y={310} w={200} h={48} text="fact = fact * i" subtext="i = i + 1" shape="rect" />
          {/* Loop back on left */}
          <Arrow d="M80,334 L28,334 L28,240 L93,240" markerId={m} />
          {/* Exit NO on right down to Print */}
          <Arrow d="M265,240 L328,240 L328,388 L268,388" markerId={m} label="NO" lx={296} ly={226} />
          <Box x={95} y={368} w={170} h={40} text="Print fact" shape="io" />
          <Arrow d="M180,408 L180,422" markerId={m} />
          <Box x={115} y={424} w={130} h={32} text="STOP" shape="oval" />
        </svg>
      );
    },
  },
  'largest-of-three': {
    title: 'Flowchart: Largest Among Three Numbers (a, b, c)',
    caption: 'Ch. 1 Topic 1.3.2 · Conditional Branching Example',
    render: () => {
      const m = 'arr-largest3';
      return (
        <svg viewBox="0 0 360 470" className="w-full max-w-[360px] h-auto mx-auto block">
          <MarkerDef id={m} />
          <Box x={115} y={10} w={130} h={34} text="START" shape="oval" />
          <Arrow d="M180,44 L180,66" markerId={m} />
          <Box x={85} y={68} w={190} h={38} text="Read a, b, c" shape="io" />
          <Arrow d="M180,106 L180,130" markerId={m} />
          <Box x={65} y={132} w={230} h={66} text="Is a >= b &&" subtext="a >= c ?" shape="diamond" />
          {/* YES -> Print a */}
          <Arrow d="M295,165 L322,165 L322,226" markerId={m} label="YES" lx={314} ly={150} />
          <Box x={238} y={228} w={112} h={38} text="Print a" shape="io" />
          {/* NO -> Check b */}
          <Arrow d="M65,165 L36,165 L36,248 L52,248" markerId={m} label="NO" lx={48} ly={150} />
          <Box x={54} y={214} w={170} h={68} text="Is b >= a &&" subtext="b >= c ?" shape="diamond" />
          {/* b YES -> Print b */}
          <Arrow d="M54,248 L22,248 L22,334 L48,334" markerId={m} label="YES" lx={36} ly={296} />
          <Box x={50} y={316} w={116} h={38} text="Print b" shape="io" />
          {/* b NO -> Print c */}
          <Arrow d="M139,282 L139,302 L222,302 L222,314" markerId={m} label="NO" lx={182} ly={296} />
          <Box x={176} y={316} w={116} h={38} text="Print c" shape="io" />
          {/* Join all 3 Print boxes into STOP */}
          <Arrow d="M294,266 L328,266 L328,400 L248,400" markerId={m} />
          <Arrow d="M108,354 L108,400 L146,400" markerId={m} />
          <Arrow d="M234,354 L234,380 L196,380 L196,396" markerId={m} />
          <Box x={115} y={402} w={130} h={34} text="STOP" shape="oval" />
        </svg>
      );
    },
  },
  'prime-composite': {
    title: 'Flowchart: Check Prime or Composite Number',
    caption: 'ENCT 101: 2082 Kartik Q5 & 2081 Kartik Q5a · CT 401: 2082 Shrawan Q3b',
    render: () => {
      const m = 'arr-prime-comp';
      return (
        <svg viewBox="0 0 370 610" className="w-full max-w-[370px] h-auto mx-auto block">
          <MarkerDef id={m} />
          <Box x={110} y={8} w={130} h={34} text="START" shape="oval" />
          <Arrow d="M175,42 L175,62" markerId={m} />
          <Box x={85} y={64} w={180} h={38} text="Read n" shape="io" />
          <Arrow d="M175,102 L175,124" markerId={m} />
          <Box x={90} y={126} w={170} h={60} text="Is n <= 1 ?" shape="diamond" />
          {/* YES -> Neither */}
          <Arrow d="M260,156 L300,156 L300,204" markerId={m} label="YES" lx={284} ly={142} />
          <Box x={228} y={206} w={134} h={42} text="Print Neither" subtext="Prime nor Comp" shape="io" />
          <Arrow d="M300,248 L300,564 L245,564" markerId={m} />
          {/* NO -> Init */}
          <Arrow d="M175,186 L175,214" markerId={m} label="NO" lx={150} ly={200} />
          <Box x={72} y={216} w={144} h={40} text="flag = 1, i = 2" shape="rect" />
          <Arrow d="M144,256 L144,276" markerId={m} />
          <Box x={64} y={278} w={160} h={58} text="Is i <= n / 2 ?" shape="diamond" />
          {/* Inner YES -> Check divisible */}
          <Arrow d="M144,336 L144,362" markerId={m} label="YES" lx={170} ly={348} />
          <Box x={56} y={364} w={176} h={58} text="Is n % i == 0 ?" shape="diamond" />
          {/* Divisible YES -> flag = 0 & break */}
          <Arrow d="M232,393 L268,393 L268,434" markerId={m} label="YES" lx={254} ly={379} />
          <Box x={212} y={436} w={112} h={38} text="flag = 0" shape="rect" />
          <Arrow d="M268,474 L268,494 L218,494" markerId={m} />
          {/* Divisible NO -> i = i + 1 loop back */}
          <Arrow d="M56,393 L22,393 L22,455 L46,455" markerId={m} label="NO" lx={36} ly={379} />
          <Box x={48} y={436} w={110} h={38} text="i = i + 1" shape="rect" />
          <Arrow d="M103,436 L103,415 L14,415 L14,307 L62,307" markerId={m} />
          {/* Outer loop NO -> check flag */}
          <Arrow d="M224,307 L345,307 L345,494 L220,494" markerId={m} label="NO" lx={286} ly={294} />
          <Box x={68} y={468} w={150} h={54} text="flag == 1 ?" shape="diamond" />
          <Arrow d="M68,495 L22,495 L22,534" markerId={m} label="YES" lx={40} ly={480} />
          <Box x={10} y={536} w={112} h={36} text="Print Prime" shape="io" />
          <Arrow d="M143,522 L143,534" markerId={m} label="NO" lx={168} ly={528} />
          <Box x={128} y={536} w={116} h={36} text="Print Composite" shape="io" />
          <Arrow d="M66,572 L66,584 L120,584" markerId={m} />
          <Arrow d="M186,572 L186,584 L235,584" markerId={m} />
          <Box x={238} y={554} w={112} h={34} text="STOP" shape="oval" />
        </svg>
      );
    },
  },
  'prime-1-1000': {
    title: 'Flowchart: Prime Numbers from 1 to 1000',
    caption: 'ENCT 101: 2082 Chaitra Regular Q1 (5 Marks)',
    render: () => {
      const m = 'arr-prime-1000';
      return (
        <svg viewBox="0 0 370 640" className="w-full max-w-[370px] h-auto mx-auto block">
          <MarkerDef id={m} />
          <Box x={115} y={8} w={130} h={34} text="START" shape="oval" />
          <Arrow d="M180,42 L180,62" markerId={m} />
          <Box x={100} y={64} w={160} h={36} text="n = 2" shape="rect" />
          <Arrow d="M180,100 L180,122" markerId={m} />
          <Box x={90} y={124} w={180} h={58} text="Is n <= 1000 ?" shape="diamond" />
          {/* NO -> STOP */}
          <Arrow d="M270,153 L318,153 L318,46" markerId={m} label="NO" lx={298} ly={139} />
          <Box x={265} y={10} w={95} h={34} text="STOP" shape="oval" />
          {/* YES -> init inner */}
          <Arrow d="M180,182 L180,208" markerId={m} label="YES" lx={206} ly={194} />
          <Box x={85} y={210} w={190} h={38} text="flag = 1, j = 2" shape="rect" />
          <Arrow d="M180,248 L180,270" markerId={m} />
          <Box x={90} y={272} w={180} h={58} text="Is j <= n / 2 ?" shape="diamond" />
          {/* Inner YES -> test divisor */}
          <Arrow d="M180,330 L180,356" markerId={m} label="YES" lx={206} ly={342} />
          <Box x={85} y={358} w={190} h={58} text="Is n % j == 0 ?" shape="diamond" />
          {/* Divisible YES -> flag = 0 -> exit inner */}
          <Arrow d="M275,387 L306,387 L306,432" markerId={m} label="YES" lx={294} ly={373} />
          <Box x={252} y={434} w={108} h={36} text="flag = 0" shape="rect" />
          <Arrow d="M306,470 L306,496 L268,496" markerId={m} />
          {/* Divisible NO -> j++ -> loop inner */}
          <Arrow d="M85,387 L48,387 L48,432" markerId={m} label="NO" lx={66} ly={373} />
          <Box x={18} y={434} w={108} h={36} text="j = j + 1" shape="rect" />
          <Arrow d="M18,452 L8,452 L8,301 L88,301" markerId={m} />
          {/* Inner NO -> check flag */}
          <Arrow d="M270,301 L348,301 L348,496 L268,496" markerId={m} label="NO" lx={306} ly={287} />
          <Box x={96} y={472} w={170} h={54} text="Is flag == 1 ?" shape="diamond" />
          <Arrow d="M266,499 L290,499 L290,534" markerId={m} label="YES" lx={282} ly={484} />
          <Box x={238} y={536} w={114} h={36} text="Print n" shape="io" />
          <Arrow d="M96,499 L62,499 L62,592 L106,592" markerId={m} label="NO" lx={76} ly={484} />
          <Arrow d="M295,572 L295,592 L254,592" markerId={m} />
          <Box x={108} y={574} w={144} h={38} text="n = n + 1" shape="rect" />
          {/* Outer loop back */}
          <Arrow d="M108,593 L14,593 L14,153 L88,153" markerId={m} />
        </svg>
      );
    },
  },
  'sum-odd-digits': {
    title: 'Flowchart: Sum of Odd Digits of a Number',
    caption: 'CT 101: 2081 Kartik Q1 (4 Marks)',
    render: () => {
      const m = 'arr-odd-digits';
      return (
        <svg viewBox="0 0 360 540" className="w-full max-w-[360px] h-auto mx-auto block">
          <MarkerDef id={m} />
          <Box x={115} y={8} w={130} h={34} text="START" shape="oval" />
          <Arrow d="M180,42 L180,62" markerId={m} />
          <Box x={95} y={64} w={170} h={36} text="Read n" shape="io" />
          <Arrow d="M180,100 L180,120" markerId={m} />
          <Box x={100} y={122} w={160} h={36} text="sum = 0" shape="rect" />
          <Arrow d="M180,158 L180,180" markerId={m} />
          <Box x={100} y={182} w={160} h={56} text="Is n > 0 ?" shape="diamond" />
          {/* YES -> extract digit */}
          <Arrow d="M180,238 L180,264" markerId={m} label="YES" lx={206} ly={250} />
          <Box x={95} y={266} w={170} h={38} text="d = n % 10" shape="rect" />
          <Arrow d="M180,304 L180,326" markerId={m} />
          <Box x={88} y={328} w={184} h={58} text="Is d % 2 != 0 ?" shape="diamond" />
          {/* Odd YES -> add d */}
          <Arrow d="M272,357 L300,357 L300,398" markerId={m} label="YES" lx={290} ly={343} />
          <Box x={228} y={400} w={122} h={38} text="sum = sum + d" shape="rect" />
          <Arrow d="M289,438 L289,456 L248,456" markerId={m} />
          {/* Odd NO -> skip add */}
          <Arrow d="M88,357 L58,357 L58,456 L114,456" markerId={m} label="NO" lx={70} ly={343} />
          <Box x={116} y={438} w={130} h={38} text="n = n / 10" shape="rect" />
          {/* Loop back */}
          <Arrow d="M116,457 L24,457 L24,210 L98,210" markerId={m} />
          {/* Main loop NO -> Print & STOP */}
          <Arrow d="M260,210 L338,210 L338,506 L254,506" markerId={m} label="NO" lx={298} ly={196} />
          <Box x={116} y={488} w={136} h={38} text="Print sum" shape="io" />
          <Arrow d="M116,507 L92,507" markerId={m} />
          <Box x={12} y={490} w={78} h={34} text="STOP" shape="oval" />
        </svg>
      );
    },
  },
  'sum-even-1-to-n': {
    title: 'Flowchart: Sum of Even Numbers from 1 to N',
    caption: 'ENCT 101: 2081 Chaitra Regular Q5 (5 Marks)',
    render: () => {
      const m = 'arr-even-1-n';
      return (
        <svg viewBox="0 0 360 540" className="w-full max-w-[360px] h-auto mx-auto block">
          <MarkerDef id={m} />
          <Box x={115} y={8} w={130} h={34} text="START" shape="oval" />
          <Arrow d="M180,42 L180,62" markerId={m} />
          <Box x={95} y={64} w={170} h={36} text="Read N" shape="io" />
          <Arrow d="M180,100 L180,120" markerId={m} />
          <Box x={85} y={122} w={190} h={36} text="sum = 0, i = 1" shape="rect" />
          <Arrow d="M180,158 L180,180" markerId={m} />
          <Box x={95} y={182} w={170} h={56} text="Is i <= N ?" shape="diamond" />
          {/* YES -> Read num */}
          <Arrow d="M180,238 L180,264" markerId={m} label="YES" lx={206} ly={250} />
          <Box x={95} y={266} w={170} h={36} text="Read num" shape="io" />
          <Arrow d="M180,302 L180,322" markerId={m} />
          <Box x={72} y={324} w={216} h={64} text="1 <= num <= N" subtext="&& num % 2 == 0 ?" shape="diamond" />
          {/* Condition YES -> sum += num */}
          <Arrow d="M288,356 L308,356 L308,398" markerId={m} label="YES" lx={302} ly={341} />
          <Box x={222} y={400} w={128} h={38} text="sum = sum + num" shape="rect" />
          <Arrow d="M286,438 L286,456 L246,456" markerId={m} />
          {/* Condition NO -> skip */}
          <Arrow d="M72,356 L50,356 L50,456 L112,456" markerId={m} label="NO" lx={58} ly={341} />
          <Box x={114} y={438} w={130} h={38} text="i = i + 1" shape="rect" />
          {/* Loop back */}
          <Arrow d="M114,457 L20,457 L20,210 L93,210" markerId={m} />
          {/* Outer NO -> Print sum -> STOP */}
          <Arrow d="M265,210 L344,210 L344,506 L254,506" markerId={m} label="NO" lx={304} ly={196} />
          <Box x={116} y={488} w={136} h={38} text="Print sum" shape="io" />
          <Arrow d="M116,507 L92,507" markerId={m} />
          <Box x={12} y={490} w={78} h={34} text="STOP" shape="oval" />
        </svg>
      );
    },
  },
  'reverse-number': {
    title: 'Flowchart: Reverse of an Integer Number',
    caption: 'CT 401: 2076 Chaitra Q2 & 2069 Chaitra Q1(b)',
    render: () => {
      const m = 'arr-reverse';
      return (
        <svg viewBox="0 0 360 450" className="w-full max-w-[360px] h-auto mx-auto block">
          <MarkerDef id={m} />
          <Box x={115} y={8} w={130} h={34} text="START" shape="oval" />
          <Arrow d="M180,42 L180,62" markerId={m} />
          <Box x={95} y={64} w={170} h={36} text="Read n" shape="io" />
          <Arrow d="M180,100 L180,120" markerId={m} />
          <Box x={100} y={122} w={160} h={36} text="rev = 0" shape="rect" />
          <Arrow d="M180,158 L180,180" markerId={m} />
          <Box x={100} y={182} w={160} h={56} text="Is n > 0 ?" shape="diamond" />
          <Arrow d="M180,238 L180,268" markerId={m} label="YES" lx={206} ly={252} />
          <Box x={70} y={270} w={220} h={60} text="rem = n % 10" subtext="rev = rev*10 + rem; n = n/10" shape="rect" />
          <Arrow d="M70,300 L26,300 L26,210 L98,210" markerId={m} />
          <Arrow d="M260,210 L328,210 L328,372 L268,372" markerId={m} label="NO" lx={294} ly={196} />
          <Box x={95} y={354} w={170} h={38} text="Print rev" shape="io" />
          <Arrow d="M180,392 L180,408" markerId={m} />
          <Box x={115} y={410} w={130} h={32} text="STOP" shape="oval" />
        </svg>
      );
    },
  },
  'greenhouse-control': {
    title: 'Flowchart: Greenhouse Climate Control Loop',
    caption: 'ENCT 101: 2081 Chaitra Regular Q4 (6 Marks) — Broken Into Step-by-Step Modules',
    render: () => {
      const m = 'arr-greenhouse';
      return (
        <svg viewBox="0 0 370 670" className="w-full max-w-[370px] h-auto mx-auto block">
          <MarkerDef id={m} />
          <Box x={120} y={8} w={130} h={32} text="START" shape="oval" />
          <Arrow d="M185,40 L185,56" markerId={m} />
          <Box x={80} y={58} w={210} h={34} text="heater = 0, fan = 0" shape="rect" />
          <Arrow d="M185,92 L185,110" markerId={m} />
          <Box x={78} y={112} w={214} h={36} text="Read temp, hum" shape="io" />
          <Arrow d="M185,148 L185,166" markerId={m} />

          {/* Module 1: Heater */}
          <Box x={92} y={168} w={186} h={46} text="temp < 18 ?" shape="diamond" />
          <Arrow d="M278,191 L312,191 L312,216" markerId={m} label="YES" lx={298} ly={178} />
          <Box x={262} y={218} w={100} h={30} text="heater=1" shape="rect" />
          <Arrow d="M92,191 L58,191 L58,216" markerId={m} label="NO" lx={72} ly={178} />
          <Box x={12} y={218} w={156} h={42} text="temp >= 22 ?" subtext="Yes: heater=0" shape="diamond" />
          <Arrow d="M312,248 L312,272 L185,272" markerId={m} />
          <Arrow d="M90,260 L90,272 L185,272 L185,282" markerId={m} />

          {/* Module 2: Fan */}
          <Box x={92} y={284} w={186} h={46} text="temp > 30 ?" shape="diamond" />
          <Arrow d="M278,307 L312,307 L312,332" markerId={m} label="YES" lx={298} ly={294} />
          <Box x={262} y={334} w={100} h={30} text="fan = 1" shape="rect" />
          <Arrow d="M92,307 L58,307 L58,332" markerId={m} label="NO" lx={72} ly={294} />
          <Box x={12} y={334} w={156} h={42} text="temp < 25 ?" subtext="Yes: fan = 0" shape="diamond" />
          <Arrow d="M312,364 L312,388 L185,388" markerId={m} />
          <Arrow d="M90,376 L90,388 L185,388 L185,398" markerId={m} />

          {/* Module 3: Ventilation + Humidity */}
          <Box x={50} y={400} w={270} h={44} text="Ventilation: 20 <= temp <= 28" subtext="True -> OPEN, else CLOSED" shape="rect" />
          <Arrow d="M185,444 L185,460" markerId={m} />
          <Box x={40} y={462} w={290} h={44} text="Humidifier: hum < 40 -> ON" subtext="Dehumidifier: hum > 70 -> ON" shape="rect" />
          <Arrow d="M185,506 L185,522" markerId={m} />
          <Box x={72} y={524} w={226} h={36} text="Print all 5 statuses" shape="io" />
          <Arrow d="M185,560 L185,576" markerId={m} />
          <Box x={95} y={578} w={180} h={48} text="Continue (y) ?" shape="diamond" />
          {/* Loop back YES */}
          <Arrow d="M95,602 L14,602 L14,130 L76,130" markerId={m} label="YES" lx={48} ly={588} />
          {/* NO -> STOP */}
          <Arrow d="M185,626 L185,638" markerId={m} label="NO" lx={210} ly={631} />
          <Box x={120} y={638} w={130} h={28} text="STOP" shape="oval" />
        </svg>
      );
    },
  },
};

export function FlowchartDiagram({ id }: FlowchartDiagramProps) {
  const spec = FLOWCHARTS[id];
  if (!spec) return null;

  return (
    <figure className="my-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
          {spec.title}
        </span>
        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
          {spec.caption}
        </span>
      </div>
      <div className="w-full py-1">{spec.render()}</div>
      <figcaption className="mt-2.5 text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
        Standard IOE Symbols: Oval = Start/Stop · Parallelogram = Input/Output · Rectangle = Process · Diamond = Decision (YES / NO)
      </figcaption>
    </figure>
  );
}
