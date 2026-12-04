import test from 'node:test';
import assert from 'node:assert/strict';
import { toFrontendReport } from '../src/transformers/toFrontendFormat.js';

test('level pass rates count evaluated rules and preserve unassessed levels', () => {
  const nodes = [{ target: ['main'] }, { target: ['article'] }];
  const report = toFrontendReport({
    passes: [{ tags: ['wcag2a'], nodes }, { tags: ['best-practice'], nodes }],
    violations: [{ tags: ['wcag2a'], nodes }, { tags: ['wcag21aa'], nodes }],
    incomplete: [{ tags: ['wcag2aaa'], nodes: [{ target: ['aside'] }] }],
  });
  assert.equal(report.violations.length, 4);
  assert.equal(report.metadata.domNodesAudited, 3);
  assert.deepEqual(report.summary.wcagCompliance, {
    levelA: { passed: 1, total: 2, percentage: 50 },
    levelAA: { passed: 0, total: 1, percentage: 0 },
    levelAAA: { passed: 0, total: 0, percentage: null },
  });
});
