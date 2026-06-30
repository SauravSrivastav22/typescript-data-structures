export { Stack } from './Stack.js';
export { LinkedList } from './LinkedList.js';

// Quick demo (run after `npm run build` with: node dist/index.js)
import { Stack } from './Stack.js';
import { LinkedList } from './LinkedList.js';

const s = new Stack<number>();
s.push(1); s.push(2); s.push(3);
console.log('Stack pop:', s.pop(), '| size:', s.size);

const list = new LinkedList<string>();
list.add('a'); list.add('b'); list.add('c');
list.remove('b');
console.log('List:', list.toArray());
