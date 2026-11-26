import React from 'react';
import { CHAPTER_1_TO_4_DIAGRAMS, DiagramCard } from './PhysicsDiagrams';
import { CHAPTER_5_TO_8_AND_LAB_DIAGRAMS } from './PhysicsDiagramsPart2';

export const ALL_DIAGRAMS = {
  ...CHAPTER_1_TO_4_DIAGRAMS,
  ...CHAPTER_5_TO_8_AND_LAB_DIAGRAMS,
};

export const PhysicsDiagram: React.FC<{ id: string }> = ({ id }) => {
  const spec = ALL_DIAGRAMS[id];
  if (!spec) return null;
  return <DiagramCard spec={spec} />;
};
