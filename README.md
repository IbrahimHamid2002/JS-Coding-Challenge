# JS-Coding-Challenge
Solutions to 9 JavaScript challenges covering array methods, immutability, async/await and string handling. Plain JavaScript, runs on Node.js.

## Overview

Most problems work on a small list of project tasks. Each task looks like this:

```js
{ id: 1, title: "Design login page", status: "done", hours: 5, projectId: 1 }
```

The challenge covers array methods, objects, immutability, asynchronous JavaScript and string handling.

## Problems

| # | Problem | Key concept |
|---|---------|-------------|
| 1 | Get the titles of all pending tasks | `filter`, `map` |
| 2 | Calculate the total hours of all tasks | `reduce` |
| 3 | Find a task by ID, or return `null` | `find`, `??` |
| 4 | Count the tasks in each status | `reduce` into an object |
| 5 | Group tasks by `projectId` | `reduce` into grouped arrays |
| 6 | Sort tasks by hours (highest first) without changing the original | spread, `sort` |
| 7 | Update a task's status and return a new array | `map`, spread |
| 8 | Load tasks after a one-second delay | `Promise`, `async/await`, `try/catch` |
| 9 | Check for a palindrome, ignoring case and spaces | string methods |

## Project Structure

```
JS-Coding-Challenge/
├── data.js
├── 01-pending-titles.js
├── 02-total-hours.js
├── 03-find-task.js
├── 04-count-by-status.js
├── 05-group-by-project.js
├── 06-sort-by-hours.js
├── 07-update-status.js
├── 08-load-tasks.js
└── 09-palindrome.js
```

## Getting Started
 
**Requirement:** [Node.js](https://nodejs.org/) installed on your machine.
 
1. Clone the repository:
 
   ```bash
   git clone https://github.com/IbrahimHamid2002/JS-Coding-Challenge.git
   ```
 
2. Run any solution:
 
   ```bash
   node <file-name>.js
   ```
   e.g. (For first file)

   ```bash
   node 01-pending-titles.js
   ```
 
Each file prints its result to the console using `console.log`.
