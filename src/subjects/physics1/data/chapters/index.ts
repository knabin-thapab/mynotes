import { ch1Oscillation } from './ch1_oscillation';
import { ch2Acoustics } from './ch2_acoustics';
import { ch3Thermodynamics } from './ch3_thermodynamics';
import { ch4Optics } from './ch4_optics';
import { ch5Electrostatics } from './ch5_electrostatics';
import { ch6Electromagnetism } from './ch6_electromagnetism';
import { ch7EmWaves } from './ch7_emwaves';
import { ch8Quantum } from './ch8_quantum';
import { ChapterData } from '../../types/textbook';

export const CHAPTERS: ChapterData[] = [
  ch1Oscillation,
  ch2Acoustics,
  ch3Thermodynamics,
  ch4Optics,
  ch5Electrostatics,
  ch6Electromagnetism,
  ch7EmWaves,
  ch8Quantum,
];

export const getChapterById = (id: number): ChapterData | undefined =>
  CHAPTERS.find((c) => c.id === id);
