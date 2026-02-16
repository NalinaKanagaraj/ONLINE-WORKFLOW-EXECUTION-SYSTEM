import { useState, useMemo } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Trophy, Clock, ArrowRight, Sparkles, Star, Zap, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

type Difficulty = 'basic' | 'intermediate' | 'advanced';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
}

interface QuizModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  moduleTitle: string;
  courseTitle?: string;
  onComplete: (score: number, total: number) => void;
}

const difficultyConfig: Record<Difficulty, { label: string; color: string; icon: React.ReactNode; bgClass: string }> = {
  basic: { label: 'Basic', color: 'text-success', icon: <Star className="w-4 h-4" />, bgClass: 'bg-success/20 text-success border-success/40' },
  intermediate: { label: 'Intermediate', color: 'text-warning', icon: <Zap className="w-4 h-4" />, bgClass: 'bg-warning/20 text-warning border-warning/40' },
  advanced: { label: 'Advanced', color: 'text-destructive', icon: <Flame className="w-4 h-4" />, bgClass: 'bg-destructive/20 text-destructive border-destructive/40' },
};

// Leveled question banks per module
const questionBanks: Record<string, Question[]> = {
  'Introduction to ES6': [
    // Basic
    { id: 1, question: 'What does ES6 stand for?', options: ['EcmaScript 6', 'EuroScript 6', 'EditScript 6', 'ExtraScript 6'], correctAnswer: 0, difficulty: 'basic' },
    { id: 2, question: 'What keyword is used to declare a block-scoped variable in ES6?', options: ['var', 'let', 'define', 'variable'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'What year was ES6 officially released?', options: ['2012', '2014', '2015', '2017'], correctAnswer: 2, difficulty: 'basic' },
    // Intermediate
    { id: 4, question: 'What is the difference between let and const?', options: ['No difference', 'let can be reassigned, const cannot', 'const can be reassigned, let cannot', 'let is global, const is local'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'Which ES6 feature allows you to assign default values to function parameters?', options: ['Rest parameters', 'Default parameters', 'Spread operator', 'Destructuring'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'Which ES6 feature prevents variable hoisting issues?', options: ['Arrow functions', 'Template literals', 'Block scoping with let/const', 'Modules'], correctAnswer: 2, difficulty: 'intermediate' },
    // Advanced
    { id: 7, question: 'What is the temporal dead zone (TDZ) in ES6?', options: ['A memory leak issue', 'Time between variable declaration and initialization where access throws ReferenceError', 'A garbage collection phase', 'A deprecated feature'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'How does const behave with objects and arrays?', options: ['Makes them fully immutable', 'Prevents reassignment but properties/elements can still be modified', 'Freezes the object completely', 'Only works with primitives'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'What is the output of: const a = {}; a.x = 1; console.log(a.x)?', options: ['TypeError', '1', 'undefined', 'ReferenceError'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Arrow Functions & Destructuring': [
    { id: 1, question: 'What symbol is used in arrow functions?', options: ['->', '=>', '::', '>>'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'What is the correct syntax for an arrow function?', options: ['function => {}', '() => {}', '=> function()', 'function() =>'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'What does destructuring allow you to do?', options: ['Delete variables', 'Extract values into variables', 'Merge variables', 'Sort variables'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'Arrow functions do NOT have their own:', options: ['return statement', 'parameters', 'this binding', 'function body'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 5, question: 'Which syntax correctly destructures an object?', options: ['const [a, b] = obj', 'const {a, b} = obj', 'const a, b = obj', 'const (a, b) = obj'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'Can arrow functions be used as constructors?', options: ['Yes, always', 'No, never', 'Only with new keyword', 'Only in classes'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What happens when you use "arguments" inside an arrow function?', options: ['Works normally', 'References the enclosing scope\'s arguments', 'Throws an error', 'Returns undefined'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'How do you destructure with default values and rename?', options: ['const {a: x = 5} = obj', 'const {a = x(5)} = obj', 'const [a as x = 5] = obj', 'const {rename(a, x, 5)} = obj'], correctAnswer: 0, difficulty: 'advanced' },
    { id: 9, question: 'What is the result of: const [a, ...rest] = [1,2,3,4]? What is rest?', options: ['[2,3,4]', '[1,2,3]', '4', 'undefined'], correctAnswer: 0, difficulty: 'advanced' },
  ],
  'Template Literals': [
    { id: 1, question: 'What characters are used to define template literals?', options: ['Single quotes', 'Double quotes', 'Backticks', 'Parentheses'], correctAnswer: 2, difficulty: 'basic' },
    { id: 2, question: 'Template literals were introduced in which version?', options: ['ES5', 'ES6', 'ES7', 'ES8'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Template literals support multi-line strings. True or False?', options: ['True', 'False', 'Only with \\n', 'Only in strict mode'], correctAnswer: 0, difficulty: 'basic' },
    { id: 4, question: 'How do you embed expressions in template literals?', options: ['#{expression}', '${expression}', '@{expression}', '&{expression}'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'Can you call functions inside template literal expressions?', options: ['No', 'Yes', 'Only arrow functions', 'Only named functions'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'What is a tagged template literal?', options: ['A template with HTML tags', 'A function that processes template literals', 'A labeled template', 'A template with CSS'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'In tagged templates, what does the first parameter (strings array) contain?', options: ['Raw expressions', 'String portions split by expressions', 'All template content', 'Only variables'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What does String.raw do with template literals?', options: ['Minifies strings', 'Returns string without processing escape sequences', 'Encrypts the string', 'Removes whitespace'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'Can template literals be nested inside other template literals?', options: ['No, syntax error', 'Yes, with ${`nested`}', 'Only one level deep', 'Only with variables'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Promises Basics': [
    { id: 1, question: 'What is a Promise in JavaScript?', options: ['A loop construct', 'An object representing eventual completion of an async operation', 'A variable type', 'A CSS feature'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'What are the three states of a Promise?', options: ['start, middle, end', 'pending, fulfilled, rejected', 'open, closed, error', 'waiting, done, failed'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Which method handles a successful Promise?', options: ['.catch()', '.then()', '.finally()', '.resolve()'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'What does Promise.all() do?', options: ['Runs promises sequentially', 'Waits for all promises to resolve', 'Returns the first resolved promise', 'Cancels all promises'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'What does Promise.race() return?', options: ['All results', 'The first settled promise result', 'The last promise result', 'An error'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'Which method runs after a Promise settles regardless of outcome?', options: ['.then()', '.catch()', '.finally()', '.done()'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 7, question: 'What happens if Promise.all() has one rejection?', options: ['Ignores it', 'The entire Promise.all rejects immediately', 'Waits for others', 'Returns partial results'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What does Promise.allSettled() return compared to Promise.all()?', options: ['Same behavior', 'Returns results for all promises regardless of rejection', 'Only returns rejected ones', 'Returns a single value'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'Can you convert a callback-based function to Promise using new Promise()? What pattern is this?', options: ['Callbackification', 'Promisification', 'Asyncification', 'Wrapping'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Async/Await Deep Dive': [
    { id: 1, question: 'What keyword makes a function asynchronous?', options: ['promise', 'await', 'async', 'return'], correctAnswer: 2, difficulty: 'basic' },
    { id: 2, question: 'What does an async function always return?', options: ['undefined', 'A Promise', 'A callback', 'An object'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'The await keyword pauses execution until:', options: ['Timer expires', 'Promise resolves', 'Function ends', 'Loop completes'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'The await keyword can only be used inside:', options: ['Any function', 'Arrow functions', 'Async functions', 'Class methods'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 5, question: 'How do you handle errors with async/await?', options: ['.catch() only', 'try/catch block', '.then() only', 'Error callback'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'Async/await is syntactic sugar for:', options: ['Callbacks', 'Promises', 'Generators', 'Iterators'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'How do you run multiple async operations in parallel with await?', options: ['Multiple await statements', 'await Promise.all([...])', 'async.parallel()', 'Use callbacks instead'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What is the problem with sequential awaits in a loop?', options: ['No problem', 'Each iteration waits for the previous, causing slow execution', 'It crashes', 'Memory leak'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'Can you use await at the top level of an ES module?', options: ['No, never', 'Yes, with top-level await in ES2022+', 'Only in Node.js', 'Only with a wrapper'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'React Introduction': [
    { id: 1, question: 'React is a JavaScript library for building:', options: ['Databases', 'User interfaces', 'APIs', 'Servers'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'React was developed by:', options: ['Google', 'Microsoft', 'Facebook (Meta)', 'Amazon'], correctAnswer: 2, difficulty: 'basic' },
    { id: 3, question: 'What file extension is commonly used for React components?', options: ['.html', '.jsx or .tsx', '.vue', '.react'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'What is the virtual DOM?', options: ['A copy of the real DOM in memory', 'A CSS framework', 'A database', 'A testing tool'], correctAnswer: 0, difficulty: 'intermediate' },
    { id: 5, question: 'React uses which programming paradigm?', options: ['Procedural', 'Object-oriented only', 'Declarative', 'Imperative only'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 6, question: 'What is JSX?', options: ['A database query language', 'A syntax extension for JavaScript that looks like HTML', 'A CSS preprocessor', 'A build tool'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'How does React reconciliation work?', options: ['Replaces entire DOM', 'Diffs virtual DOM trees and patches minimal changes', 'Uses Web Workers', 'Direct DOM manipulation'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What is React Fiber?', options: ['A CSS framework', 'React\'s internal reconciliation algorithm rewrite for incremental rendering', 'A state management library', 'A routing solution'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'What is the significance of the key prop in lists?', options: ['Styling purposes', 'Helps React identify which items changed for efficient re-rendering', 'Required for all elements', 'Only for forms'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Components & Props': [
    { id: 1, question: 'What are props in React?', options: ['State variables', 'Read-only data passed to components', 'CSS styles', 'Event handlers'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'What is a functional component?', options: ['A class with render method', 'A function that returns JSX', 'An HTML template', 'A CSS module'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Props are:', options: ['Mutable', 'Immutable (read-only)', 'Only for classes', 'Only for functions'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'How do you pass a prop to a child component?', options: ['child.prop = value', '<Child prop={value} />', 'Child(prop: value)', 'setChild(prop)'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'Which is the correct way to access props in a functional component?', options: ['this.props.name', 'props.name', 'getProps().name', 'state.name'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'What is the children prop?', options: ['A special prop for child components nested between opening and closing tags', 'A state variable', 'An event handler', 'A lifecycle method'], correctAnswer: 0, difficulty: 'intermediate' },
    { id: 7, question: 'What is prop drilling and how do you solve it?', options: ['A testing technique', 'Passing props through many levels; solved with Context API', 'A performance optimization', 'A debugging method'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What is the render props pattern?', options: ['A CSS technique', 'Passing a function as prop that returns JSX for flexible rendering', 'A routing mechanism', 'A state pattern'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'How does React.memo() relate to props?', options: ['Stores props in memory', 'Memoizes component to skip re-render when props haven\'t changed', 'Deletes old props', 'Encrypts props'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Hooks Introduction': [
    { id: 1, question: 'What hook is used to add state to functional components?', options: ['useEffect', 'useState', 'useContext', 'useReducer'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'Hooks were introduced in React version:', options: ['15.0', '16.0', '16.8', '17.0'], correctAnswer: 2, difficulty: 'basic' },
    { id: 3, question: 'What does useState return?', options: ['Only the state value', 'Only the setter function', 'An array with state and setter', 'An object'], correctAnswer: 2, difficulty: 'basic' },
    { id: 4, question: 'Hooks can only be called:', options: ['Inside loops', 'At the top level of components', 'Inside conditions', 'In class components'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'Which hook replaces componentDidMount?', options: ['useState', 'useEffect', 'useMemo', 'useCallback'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'What is the dependency array in useEffect?', options: ['A list of side effects', 'An array that controls when the effect re-runs', 'Component children', 'Props list'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What is the difference between useMemo and useCallback?', options: ['No difference', 'useMemo memoizes values, useCallback memoizes functions', 'useCallback memoizes values', 'useMemo is for side effects'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What are the Rules of Hooks?', options: ['Style guidelines', 'Only call at top level, only call from React functions', 'Performance rules', 'Naming conventions only'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'When would you use useReducer over useState?', options: ['Never', 'When state logic is complex with multiple sub-values or next state depends on previous', 'Only for forms', 'Only for async operations'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Node.js Basics': [
    { id: 1, question: 'Node.js runs JavaScript on:', options: ['Browser only', 'Server-side', 'Mobile only', 'Desktop only'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'What command runs a Node.js file?', options: ['run file.js', 'node file.js', 'start file.js', 'execute file.js'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Node.js is:', options: ['Single-threaded', 'Multi-threaded by default', 'Not a runtime', 'A browser'], correctAnswer: 0, difficulty: 'basic' },
    { id: 4, question: 'Node.js uses which JavaScript engine?', options: ['SpiderMonkey', 'Chakra', 'V8', 'JavaScriptCore'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 5, question: 'Node.js uses which module system by default?', options: ['AMD', 'CommonJS', 'ES Modules only', 'UMD'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'What is the event loop in Node.js?', options: ['A for loop', 'A mechanism that handles async operations in a non-blocking way', 'A UI rendering loop', 'A database connection pool'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What are Node.js streams used for?', options: ['Video playback', 'Processing data in chunks without loading everything into memory', 'CSS animations', 'Database queries'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What is the difference between process.nextTick() and setImmediate()?', options: ['Same thing', 'nextTick executes before I/O callbacks, setImmediate after', 'setImmediate is faster', 'nextTick is deprecated'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'How does the Node.js cluster module work?', options: ['Creates threads', 'Forks multiple processes sharing the same port for load balancing', 'Connects to cloud clusters', 'Manages databases'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Express Framework': [
    { id: 1, question: 'Express is a:', options: ['Database', 'Web application framework', 'Testing library', 'Build tool'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'How do you create an Express application?', options: ['new Express()', 'express()', 'Express.create()', 'createExpress()'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Which method handles GET requests?', options: ['app.post()', 'app.get()', 'app.fetch()', 'app.request()'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'What is middleware in Express?', options: ['A database connector', 'Functions that access request/response objects', 'A template engine', 'A CSS preprocessor'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'Which method starts the Express server?', options: ['app.start()', 'app.run()', 'app.listen()', 'app.begin()'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 6, question: 'What does app.use() do?', options: ['Imports a module', 'Mounts middleware functions', 'Creates a route', 'Starts the server'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What is the difference between app.route() and express.Router()?', options: ['No difference', 'Router creates modular route handlers, app.route chains methods on a path', 'app.route is deprecated', 'Router is slower'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'How does error-handling middleware differ from regular middleware?', options: ['No difference', 'It has 4 parameters: (err, req, res, next)', 'It runs first', 'It only catches 404s'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'What security risks does Express face and how to mitigate them?', options: ['None', 'XSS, CSRF, injection; use helmet, CORS, input validation', 'Only SQL injection', 'Only in production'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Database Fundamentals': [
    { id: 1, question: 'What does DBMS stand for?', options: ['Data Basic Management System', 'Database Management System', 'Digital Base Management System', 'Data Backup Management System'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'Which is a relational database?', options: ['MongoDB', 'Redis', 'PostgreSQL', 'Cassandra'], correctAnswer: 2, difficulty: 'basic' },
    { id: 3, question: 'What is a table in a database?', options: ['A function', 'A collection of related data in rows and columns', 'A variable', 'An index'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'What is a primary key?', options: ['A foreign key reference', 'A unique identifier for each row', 'An index', 'A table name'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'ACID stands for:', options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Integration, Data', 'Automatic, Consistent, Integrated, Durable', 'All Correct Indexed Data'], correctAnswer: 0, difficulty: 'intermediate' },
    { id: 6, question: 'What is normalization?', options: ['Encrypting data', 'Organizing data to reduce redundancy', 'Backing up data', 'Deleting duplicate data'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What is the difference between 2NF and 3NF?', options: ['No difference', '3NF removes transitive dependencies, 2NF removes partial dependencies', '2NF is stricter', '3NF is only for NoSQL'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What is a database transaction and why is it important?', options: ['A query type', 'A unit of work that is atomic, ensuring data integrity even on failure', 'A backup method', 'A connection type'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'What is the CAP theorem?', options: ['A sorting algorithm', 'States distributed systems can only guarantee 2 of 3: Consistency, Availability, Partition tolerance', 'A database type', 'A caching strategy'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'SQL Basics': [
    { id: 1, question: 'Which SQL statement retrieves data?', options: ['GET', 'SELECT', 'FETCH', 'RETRIEVE'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'Which statement adds new records?', options: ['ADD', 'INSERT', 'CREATE', 'APPEND'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Which statement removes records?', options: ['REMOVE', 'DELETE', 'DROP', 'TRUNCATE'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'Which clause filters records in SQL?', options: ['FILTER', 'WHERE', 'HAVING', 'LIMIT'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'How do you update existing records?', options: ['MODIFY', 'CHANGE', 'UPDATE', 'ALTER'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 6, question: 'What is the difference between WHERE and HAVING?', options: ['Same thing', 'WHERE filters rows, HAVING filters groups after GROUP BY', 'HAVING is faster', 'WHERE works with aggregates'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What is a correlated subquery?', options: ['A cached query', 'A subquery that references the outer query and runs per row', 'A stored procedure', 'A view'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What is the difference between INNER JOIN and LEFT JOIN?', options: ['No difference', 'INNER returns matching rows only; LEFT returns all left table rows plus matches', 'LEFT is faster', 'INNER returns all rows'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'What are window functions in SQL?', options: ['GUI functions', 'Functions that perform calculations across a set of rows related to current row without grouping', 'Stored procedures', 'Triggers'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Arrays Basics': [
    { id: 1, question: 'What is an array?', options: ['A function', 'A collection of elements stored in contiguous memory', 'A loop', 'A class'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'What is the index of the first element?', options: ['1', '0', '-1', 'null'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Arrays store elements in:', options: ['Random locations', 'Contiguous memory', 'Linked nodes', 'Hash tables'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'What is the time complexity of accessing an element by index?', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 5, question: 'Inserting at the beginning of an array is:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 6, question: 'What is a dynamic array?', options: ['An array that cannot resize', 'An array that can grow/shrink automatically', 'A linked list', 'A hash table'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What is the amortized time complexity of appending to a dynamic array?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'When would you choose an array over a linked list?', options: ['Frequent insertions at head', 'Random access is needed and insertions are rare', 'Unknown size data', 'Memory is limited'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'What is a circular buffer and how does it relate to arrays?', options: ['A sorted array', 'A fixed-size array that wraps around, reusing space for FIFO operations', 'A 2D array', 'A hash table'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Linked Lists': [
    { id: 1, question: 'What does each node in a linked list contain?', options: ['Only data', 'Data and pointer to next node', 'Only pointer', 'Index and data'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'The last node in a singly linked list points to:', options: ['First node', 'null', 'Itself', 'Previous node'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'What is the head of a linked list?', options: ['Last node', 'First node', 'Middle node', 'Null node'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'What is the time complexity of inserting at the head?', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], correctAnswer: 2, difficulty: 'intermediate' },
    { id: 5, question: 'In a doubly linked list, each node has:', options: ['One pointer', 'Two pointers (prev and next)', 'Three pointers', 'No pointers'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'What is the main disadvantage of linked lists vs arrays?', options: ['More memory usage', 'No random access', 'Slower insertion', 'Both A and B'], correctAnswer: 3, difficulty: 'intermediate' },
    { id: 7, question: 'How do you detect a cycle in a linked list efficiently?', options: ['Use an array', 'Floyd\'s tortoise and hare algorithm with two pointers', 'Sort the list', 'Use a hash set only'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What is a skip list?', options: ['A shorter linked list', 'A layered linked list with express lanes for O(log n) search', 'A sorted array', 'A type of tree'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'How do you reverse a singly linked list in O(1) space?', options: ['Use recursion', 'Iteratively change pointers using three pointers (prev, curr, next)', 'Copy to array and reverse', 'Use a stack'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Binary Trees': [
    { id: 1, question: 'A binary tree has at most how many children per node?', options: ['1', '2', '3', 'Unlimited'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'What is the root of a tree?', options: ['The last node', 'The topmost node', 'A leaf node', 'Any node'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'What is a leaf node?', options: ['Root node', 'Node with no children', 'Node with one child', 'Any internal node'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'In-order traversal of a BST gives elements in:', options: ['Random order', 'Sorted order', 'Reverse order', 'Level order'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'The height of a balanced binary tree with n nodes is:', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'What are the three depth-first traversal methods?', options: ['BFS, DFS, Level', 'Pre-order, In-order, Post-order', 'Left, Right, Root', 'Top, Bottom, Middle'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What is the worst-case time complexity of searching in an unbalanced BST?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 2, difficulty: 'advanced' },
    { id: 8, question: 'How do self-balancing trees (AVL, Red-Black) maintain O(log n) operations?', options: ['By limiting size', 'By performing rotations during insertions/deletions to keep height balanced', 'By sorting elements', 'By using hash tables'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'What is the difference between AVL trees and Red-Black trees?', options: ['Same thing', 'AVL is more strictly balanced (faster lookups); Red-Black has faster insertions/deletions', 'Red-Black is always better', 'AVL is deprecated'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Python Installation': [
    { id: 1, question: 'What command checks the Python version?', options: ['python version', 'python --version', 'version python', 'check python'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'Python files have which extension?', options: ['.python', '.py', '.pyt', '.p'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Python is:', options: ['Compiled only', 'Interpreted', 'Assembly language', 'Machine code'], correctAnswer: 1, difficulty: 'basic' },
    { id: 4, question: 'What is pip in Python?', options: ['An IDE', 'A package manager', 'A debugger', 'A compiler'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'Which command runs a Python file?', options: ['run file.py', 'python file.py', 'execute file.py', 'start file.py'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'What is a virtual environment in Python?', options: ['A VM', 'An isolated Python environment for project-specific dependencies', 'A cloud service', 'A testing framework'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 7, question: 'What is the difference between Python 2 and Python 3 print?', options: ['No difference', 'Python 3 requires print() as a function, Python 2 allows print as statement', 'Python 2 is faster', 'Python 3 removed print'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What does __pycache__ contain?', options: ['Source code', 'Compiled bytecode (.pyc files) for faster loading', 'Logs', 'Configuration'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'How does Python\'s GIL affect multi-threading?', options: ['No effect', 'Allows only one thread to execute Python bytecode at a time, limiting CPU-bound parallelism', 'Makes Python faster', 'Prevents deadlocks'], correctAnswer: 1, difficulty: 'advanced' },
  ],
  'Variables & Data Types': [
    { id: 1, question: 'Python is dynamically typed, meaning:', options: ['Types declared explicitly', 'Types are inferred at runtime', 'Only integers allowed', 'Variables cannot change type'], correctAnswer: 1, difficulty: 'basic' },
    { id: 2, question: 'How do you create a string in Python?', options: ['string s = "hello"', 's = "hello"', 'var s = "hello"', 'let s = "hello"'], correctAnswer: 1, difficulty: 'basic' },
    { id: 3, question: 'Which is NOT a Python data type?', options: ['int', 'str', 'char', 'list'], correctAnswer: 2, difficulty: 'basic' },
    { id: 4, question: 'What is a tuple in Python?', options: ['Mutable sequence', 'Immutable sequence', 'Dictionary', 'Set'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 5, question: 'How do you check the type of a variable?', options: ['typeof(x)', 'type(x)', 'x.type()', 'getType(x)'], correctAnswer: 1, difficulty: 'intermediate' },
    { id: 6, question: 'What is the difference between a list and a tuple?', options: ['No difference', 'Lists are mutable, tuples are immutable', 'Tuples are faster to create', 'Both B and C'], correctAnswer: 3, difficulty: 'intermediate' },
    { id: 7, question: 'What is duck typing in Python?', options: ['A sorting method', 'An object\'s suitability is determined by presence of methods/properties, not its type', 'A data type', 'An error type'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 8, question: 'What are Python type hints and are they enforced at runtime?', options: ['Strict types like Java', 'Optional annotations for readability/tooling, NOT enforced at runtime', 'Required in Python 3', 'Same as TypeScript'], correctAnswer: 1, difficulty: 'advanced' },
    { id: 9, question: 'What is the difference between is and == in Python?', options: ['Same thing', '== checks value equality, is checks identity (same object in memory)', 'is is faster', '== only works with strings'], correctAnswer: 1, difficulty: 'advanced' },
  ],
};

// Generic fallback questions with difficulty levels
const getGenericQuestions = (moduleTitle: string): Question[] => [
  { id: 1, question: `What is the main topic covered in ${moduleTitle}?`, options: ['Advanced algorithms', 'The fundamentals of the subject', 'Testing frameworks', 'Deployment'], correctAnswer: 1, difficulty: 'basic' },
  { id: 2, question: `Why is ${moduleTitle} important to learn?`, options: ['It\'s not important', 'It builds foundational knowledge for advanced topics', 'Only for certifications', 'Historical purposes'], correctAnswer: 1, difficulty: 'basic' },
  { id: 3, question: `What prerequisite is most helpful for ${moduleTitle}?`, options: ['No prerequisites', 'Basic programming knowledge', 'PhD in Computer Science', 'Hardware expertise'], correctAnswer: 1, difficulty: 'basic' },
  { id: 4, question: `How would you best apply ${moduleTitle} concepts in practice?`, options: ['Memorization only', 'Building hands-on projects', 'Reading documentation only', 'Watching videos only'], correctAnswer: 1, difficulty: 'intermediate' },
  { id: 5, question: `What common mistakes should be avoided when learning ${moduleTitle}?`, options: ['Practicing too much', 'Skipping fundamentals and jumping to advanced topics', 'Reading source code', 'Taking notes'], correctAnswer: 1, difficulty: 'intermediate' },
  { id: 6, question: `Which learning approach works best for ${moduleTitle}?`, options: ['Theory only', 'Practice only', 'Balanced mix of theory and hands-on practice', 'Group study only'], correctAnswer: 2, difficulty: 'intermediate' },
  { id: 7, question: `What advanced concept extends from ${moduleTitle}?`, options: ['Nothing', 'Design patterns and architectural decisions', 'Only syntax', 'Only theory'], correctAnswer: 1, difficulty: 'advanced' },
  { id: 8, question: `How does ${moduleTitle} relate to real-world production systems?`, options: ['It doesn\'t', 'Concepts are directly applicable to building scalable, maintainable systems', 'Only in startups', 'Only for backend'], correctAnswer: 1, difficulty: 'advanced' },
  { id: 9, question: `What would be a challenging project to test mastery of ${moduleTitle}?`, options: ['Hello World', 'A full-featured application incorporating all key concepts', 'Copying code', 'No project needed'], correctAnswer: 1, difficulty: 'advanced' },
];

const getQuestionsForModule = (moduleTitle: string): Question[] => {
  if (questionBanks[moduleTitle]) return questionBanks[moduleTitle];
  for (const key of Object.keys(questionBanks)) {
    if (moduleTitle.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(moduleTitle.toLowerCase())) {
      return questionBanks[key];
    }
  }
  return getGenericQuestions(moduleTitle);
};

const getQuestionsByDifficulty = (questions: Question[], difficulty: Difficulty): Question[] => {
  return questions.filter(q => q.difficulty === difficulty);
};

export function QuizModal({ open, onOpenChange, moduleTitle, onComplete }: QuizModalProps) {
  const allQuestions = useMemo(() => getQuestionsForModule(moduleTitle), [moduleTitle]);
  const [currentLevel, setCurrentLevel] = useState<Difficulty>('basic');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ answer: number; correct: boolean; difficulty: Difficulty }[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [showLevelTransition, setShowLevelTransition] = useState(false);
  const [levelResults, setLevelResults] = useState<Record<Difficulty, { correct: number; total: number }>>({
    basic: { correct: 0, total: 0 },
    intermediate: { correct: 0, total: 0 },
    advanced: { correct: 0, total: 0 },
  });

  const currentLevelQuestions = useMemo(() => getQuestionsByDifficulty(allQuestions, currentLevel), [allQuestions, currentLevel]);
  const totalQuestions = allQuestions.length;
  const answeredCount = answers.length;
  const progress = (answeredCount / totalQuestions) * 100;

  const handleSelectAnswer = (index: number) => setSelectedAnswer(index);

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const question = currentLevelQuestions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;
    const newAnswers = [...answers, { answer: selectedAnswer, correct: isCorrect, difficulty: currentLevel }];
    setAnswers(newAnswers);

    const newLevelResults = { ...levelResults };
    newLevelResults[currentLevel] = {
      correct: newLevelResults[currentLevel].correct + (isCorrect ? 1 : 0),
      total: newLevelResults[currentLevel].total + 1,
    };
    setLevelResults(newLevelResults);

    if (currentQuestion < currentLevelQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      // Level complete — advance or finish
      const nextLevel = currentLevel === 'basic' ? 'intermediate' : currentLevel === 'intermediate' ? 'advanced' : null;
      if (nextLevel) {
        const nextLevelQuestions = getQuestionsByDifficulty(allQuestions, nextLevel);
        if (nextLevelQuestions.length > 0) {
          setShowLevelTransition(true);
          setTimeout(() => {
            setCurrentLevel(nextLevel);
            setCurrentQuestion(0);
            setSelectedAnswer(null);
            setShowLevelTransition(false);
          }, 2000);
          return;
        }
      }
      // Quiz done
      const totalCorrect = newAnswers.filter(a => a.correct).length;
      setShowResult(true);
      onComplete(totalCorrect, newAnswers.length);
    }
  };

  const handleClose = () => {
    setCurrentLevel('basic');
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowResult(false);
    setShowLevelTransition(false);
    setLevelResults({ basic: { correct: 0, total: 0 }, intermediate: { correct: 0, total: 0 }, advanced: { correct: 0, total: 0 } });
    onOpenChange(false);
  };

  const totalCorrect = answers.filter(a => a.correct).length;
  const percentage = answeredCount > 0 ? Math.round((totalCorrect / answeredCount) * 100) : 0;

  // Level transition screen
  if (showLevelTransition) {
    const nextLevel = currentLevel === 'basic' ? 'intermediate' : 'advanced';
    const config = difficultyConfig[nextLevel];
    const currentConfig = difficultyConfig[currentLevel];
    const levelScore = levelResults[currentLevel];
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="glass-card border-border max-w-md">
          <div className="text-center py-8">
            <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center bg-primary/20 animate-pulse">
              {config.icon}
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Level Up! 🚀</h2>
            <p className="text-muted-foreground mb-4">
              {currentConfig.label}: {levelScore.correct}/{levelScore.total} correct
            </p>
            <div className={cn('inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold', config.bgClass)}>
              {config.icon}
              Moving to {config.label} Level
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Results screen
  if (showResult) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="glass-card border-border max-w-md">
          <div className="text-center py-6">
            <div className={cn(
              'w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center',
              percentage >= 80 ? 'bg-success/20' : percentage >= 60 ? 'bg-warning/20' : 'bg-destructive/20'
            )}>
              {percentage >= 80 ? (
                <Trophy className="w-10 h-10 text-success" />
              ) : percentage >= 60 ? (
                <CheckCircle2 className="w-10 h-10 text-warning" />
              ) : (
                <XCircle className="w-10 h-10 text-destructive" />
              )}
            </div>
            
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {percentage >= 80 ? 'Excellent!' : percentage >= 60 ? 'Good Job!' : 'Keep Learning!'}
            </h2>
            
            <p className="text-muted-foreground mb-4">
              You scored {totalCorrect} out of {answeredCount} questions correctly
            </p>

            {/* Per-level breakdown */}
            <div className="space-y-2 mb-6 text-left">
              {(['basic', 'intermediate', 'advanced'] as Difficulty[]).map(level => {
                const result = levelResults[level];
                if (result.total === 0) return null;
                const config = difficultyConfig[level];
                const pct = Math.round((result.correct / result.total) * 100);
                return (
                  <div key={level} className="flex items-center justify-between p-3 rounded-xl border border-border bg-muted/30">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={cn('gap-1', config.bgClass)}>
                        {config.icon}
                        {config.label}
                      </Badge>
                    </div>
                    <span className="font-semibold text-foreground">{result.correct}/{result.total} ({pct}%)</span>
                  </div>
                );
              })}
            </div>

            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="hsl(var(--muted))" strokeWidth="12" fill="none" />
                <circle
                  cx="80" cy="80" r="70"
                  stroke={percentage >= 80 ? 'hsl(var(--success))' : percentage >= 60 ? 'hsl(var(--warning))' : 'hsl(var(--destructive))'}
                  strokeWidth="12" fill="none"
                  strokeDasharray={`${(percentage / 100) * 440} 440`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-foreground">{percentage}%</span>
              </div>
            </div>

            <div className="space-y-3">
              {percentage >= 80 && (
                <div className="flex items-center justify-center gap-2 text-success">
                  <Sparkles className="w-5 h-5" />
                  <span>Module Mastered!</span>
                </div>
              )}
              <Button onClick={handleClose} className="w-full gradient-primary text-primary-foreground">
                Continue Learning
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (currentLevelQuestions.length === 0) return null;
  const question = currentLevelQuestions[currentQuestion];
  const config = difficultyConfig[currentLevel];

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="glass-card border-border max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between mb-2">
            <DialogTitle className="text-lg">Module Quiz</DialogTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Q {answeredCount + 1}/{totalQuestions}</span>
            </div>
          </div>
          <DialogDescription className="flex items-center justify-between">
            <span>{moduleTitle}</span>
            <Badge variant="outline" className={cn('gap-1', config.bgClass)}>
              {config.icon}
              {config.label}
            </Badge>
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          {/* Difficulty progress indicators */}
          <div className="flex items-center gap-2 mb-4">
            {(['basic', 'intermediate', 'advanced'] as Difficulty[]).map((level) => {
              const levelConfig = difficultyConfig[level];
              const isActive = level === currentLevel;
              const isPast = (['basic', 'intermediate', 'advanced'].indexOf(level)) < (['basic', 'intermediate', 'advanced'].indexOf(currentLevel));
              return (
                <div key={level} className={cn(
                  'flex-1 h-2 rounded-full transition-all',
                  isActive ? 'bg-primary' : isPast ? 'bg-success' : 'bg-muted'
                )} />
              );
            })}
          </div>

          <Progress value={progress} className="h-2 mb-6" />

          <h3 className="text-xl font-semibold text-foreground mb-6">
            {question.question}
          </h3>

          <div className="space-y-3 mb-6">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectAnswer(idx)}
                className={cn(
                  'w-full p-4 rounded-xl border text-left transition-all',
                  selectedAnswer === idx
                    ? 'border-primary bg-primary/10 ring-2 ring-primary/20'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                    selectedAnswer === idx
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  )}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="text-foreground">{option}</span>
                </div>
              </button>
            ))}
          </div>

          <Button
            onClick={handleNextQuestion}
            disabled={selectedAnswer === null}
            className="w-full gradient-primary text-primary-foreground gap-2"
          >
            {currentQuestion < currentLevelQuestions.length - 1
              ? 'Next Question'
              : currentLevel === 'advanced'
                ? 'Finish Quiz'
                : `Next: ${difficultyConfig[currentLevel === 'basic' ? 'intermediate' : 'advanced'].label} Level`}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
