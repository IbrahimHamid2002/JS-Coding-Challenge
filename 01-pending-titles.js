import { tasks } from "./data.js";


const titles = (tasksArray) => {
    const pending = tasksArray.filter(task => task.status === "pending");
    return pending.map(task => task.title);
}

// const titles = (tasksArray) => {
//     const pending = tasksArray.filter(task => task.status === "pending").map(task => task.title);
//     return pending;
// }

// const titles = (tasksArray) => {
//     return tasksArray.filter(task => task.status === "pending").map(task => task.title);
// }

console.log(titles(tasks));