const aa21 = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const aa22 = [...aa21, 'wcag22a', 'wcag22aa'];

export const scanProfiles = new Map([
  ['WCAG 2.1 Level AA', aa21],
  ['WCAG 2.2 Level AA', aa22],
  ['WCAG 2.2 Level AAA', [...aa22, 'wcag2aaa', 'wcag21aaa', 'wcag22aaa']],
]);
