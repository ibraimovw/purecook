import fs from 'fs';
import vm from 'vm';

const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);

if (!match) {
  throw new Error('Inline <script> not found in index.html');
}

new vm.Script(match[1], { filename: 'index.html' });
console.log('Syntax check passed for index.html inline script.');
