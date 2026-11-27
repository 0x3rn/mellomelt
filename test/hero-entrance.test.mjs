import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {test} from 'node:test';

const html=await fs.readFile(new URL('../dist/index.html',import.meta.url),'utf8');
const css=await fs.readFile(new URL('../dist/styles.css',import.meta.url),'utf8');

test('both headlines read the same after being split into staggered words',()=>{
 const headings=[...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(match=>match[1]);
 assert.equal(headings.length,2);
 for(const heading of headings){
  assert.equal(heading.replace(/<[^>]+>/g,'').trim(),'Every Scoop Feels Like Sunshine.');
  assert.deepEqual([...heading.matchAll(/class="hero-word" style="--word:(\d)"/g)].map(match=>match[1]),['0','1','2','3','4']);
 }
});

test('hero entrance runs only when motion is allowed and never leaves content hidden',()=>{
 const block=css.match(/@media\(prefers-reduced-motion:no-preference\)\{\s*\.hero-word\{animation[\s\S]*?\n\}/)?.[0];
 assert(block,'entrance rules must sit inside the motion preference query');
 assert.equal((block.match(/animation:/g)||[]).length,(css.match(/animation:hero-/g)||[]).length);
 // "backwards" hides only during the delay; the resting style is the normal visible one.
 for(const rule of block.match(/animation:[^}]+/g))assert.match(rule,/ backwards$/);
 for(const selector of ['.n19,.n402','.n20,.n403','.n25,.n386'])assert(block.includes(selector));
 for(const name of ['hero-word','hero-rise','hero-art']){
  assert.match(css,new RegExp(`@keyframes ${name}\\{from\\{`));
 }
});
