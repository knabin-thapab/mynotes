import { ChapterData } from '@/src/types/textbook';
import { chapter1Data } from './chapter1';
import { chapter2Data } from './chapter2';
import { chapter3Data } from './chapter3';
import { chapter4Data } from './chapter4';
import { chapter5Data } from './chapter5';
import { chapter6Data } from './chapter6';

export const ALL_CHAPTERS: ChapterData[] = [
  chapter1Data,
  chapter2Data,
  chapter3Data,
  chapter4Data,
  chapter5Data,
  chapter6Data,
];

export const OFFICIAL_REFERENCES = [
  'Robert Boylestad and Louis Nashelsky, "Electronic Device and Circuit Theory", PHI, 9th Edition, 2007',
  'Thomas L. Floyd, "Electronic Devices", 8th Edition, Pearson Education Inc., 2007',
  'A.S. Sedra and K.C. Smith, "Microelectronic Circuits", 6th Edition, Oxford University Press, 2006',
  'J. R. Cogdell, "Foundation of Electrical Engineering", Prentice Hall, Englewood Cliffs, New Jersey, 1990',
];
