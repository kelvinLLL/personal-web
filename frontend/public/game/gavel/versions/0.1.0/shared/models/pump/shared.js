/** What the bubble and the three themed goods have in common: they inflate, strain and break the same way. */
export const inflatableParams = {
  inflate: { name: '大小', min: 0, max: 1, step: 0.01, default: 0.7 },
  strain: { name: '压力', min: 0, max: 1, step: 0.01, default: 0 },
  phase: { name: '波纹相位', min: 0, max: 20, step: 0.1, default: 0 },
};

export const inflatableClips = [
  { id: 'popIn', bake: true }, { id: 'inflateTo', given: { inflate: 0.1 } }, { id: 'strainWobble', given: { strain: 0.8 } }, { id: 'shudder', bake: true }, { id: 'squashAndStretch', bake: true },
  { id: 'burst', given: { strain: 1 } }, { id: 'idleBreathe' }, { id: 'flyTo', options: { to: { x: 0.6, y: 0.6, z: 0 } } },
];
