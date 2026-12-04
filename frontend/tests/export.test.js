import test from 'node:test';
import assert from 'node:assert/strict';
import { generateHtmlReport } from '../src/utils/exportHelpers.js';

test('report and roadmap display audit strings as text', () => {
  const html = generateHtmlReport({
    metadata: { standard: 'Example <standard>' },
    violations: [{ severity: 'critical', title: 'Check <heading>', elementSelector: '[title="A&B"]' }],
  });
  assert.ok(html.includes('Example &lt;standard&gt;'));
  assert.ok(html.includes('Check &lt;heading&gt;'));
  assert.ok(html.includes('check &lt;heading&gt;'));
  assert.ok(html.includes('[title=&quot;A&amp;B&quot;]'));
  assert.ok(!html.includes('<heading>'));
});
