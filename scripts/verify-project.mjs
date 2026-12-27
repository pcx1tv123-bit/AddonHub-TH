import fs from 'node:fs';
import vm from 'node:vm';

const jsPath = new URL('../assets/js/app.js', import.meta.url);
const htmlPath = new URL('../index.html', import.meta.url);
const js = fs.readFileSync(jsPath, 'utf8');
const html = fs.readFileSync(htmlPath, 'utf8');

// Parse the application without executing browser-dependent code.
new vm.Script(js, { filename: 'assets/js/app.js' });

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
if (duplicateIds.length) throw new Error(`Duplicate HTML IDs: ${duplicateIds.join(', ')}`);

const handlers = new Set([...`${html}\n${js}`.matchAll(/on(?:click|change|submit|input|keyup|keydown)=["'](?:return\s+)?([A-Za-z_$][\w$]*)\s*\(/g)].map(m => m[1]));
const functions = new Set([...js.matchAll(/(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g)].map(m => m[1]));
const missingHandlers = [...handlers].filter(name => !functions.has(name));
if (missingHandlers.length) throw new Error(`Inline handlers without functions: ${missingHandlers.join(', ')}`);

const requiredIds = [
  'header-auth-area', 'admin-kpi-grid', 'admin-cat-chart', 'admin-top5-list',
  'admin-addons-tbody', 'admin-users-tbody', 'admin-reports-list',
  'admin-logs-list', 'admin-login-logs-tbody'
];
const missingIds = requiredIds.filter(id => !ids.includes(id));
if (missingIds.length) throw new Error(`Required UI elements missing: ${missingIds.join(', ')}`);

for (const token of ['mergeSharedChanges', 'transaction(', 'loginWithGoogle', 'renderAdminDashboard', 'renderAdminLoginLogs']) {
  if (!js.includes(token)) throw new Error(`Expected implementation not found: ${token}`);
}

// Exercise the conflict-merge helper with a concurrent remote change.
const context = {
  window: {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  console, URLSearchParams, Intl, Date, Math, JSON, Set, Map, Array, Object,
  String, Number, Boolean, Promise, setTimeout, clearTimeout
};
vm.runInNewContext(js, context);
const mergeResult = JSON.parse(vm.runInContext(`JSON.stringify(mergeSharedChanges(
  { users: [{ email: 'remote@example.com', name: 'Remote' }, { email: 'local@example.com', name: 'Old' }], addons: [{ id: 'a1', title: 'Remote addon' }] },
  { users: [{ email: 'local@example.com', name: 'Old' }], addons: [{ id: 'a1', title: 'Old addon' }] },
  { users: [{ email: 'local@example.com', name: 'Old' }], addons: [{ id: 'a1', title: 'Edited addon' }] }
))`, context));
if (!mergeResult.users.some(user => user.email === 'remote@example.com')) throw new Error('Concurrent remote user was lost during merge');
if (mergeResult.addons.find(addon => addon.id === 'a1')?.title !== 'Edited addon') throw new Error('Local addon update was not applied');

console.log('AddonHub TH verification passed');
console.log(`- JavaScript parses successfully`);
console.log(`- ${ids.length} HTML IDs checked; no duplicates`);
console.log(`- ${handlers.size} inline handler names checked; all functions exist`);
console.log(`- ${requiredIds.length} critical dashboard/header elements found`);
console.log(`- Concurrent record merge scenario passed`);
