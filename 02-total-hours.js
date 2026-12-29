import {tasks} from "./data.js";

const totalHours = (taskArray) => {
    const total = taskArray.reduce( ( total , taskHour ) => {return total + taskHour.hours}, 0);
    return total; 
}

// const totalHours = (taskArray) => {
//     const total = taskArray.reduce( ( total , taskHour ) => total + taskHour.hours, 0);
//     return total; 
// }

// const totalHours = (taskArray) => {
//     return taskArray.reduce( ( total , taskHour ) => {return total + taskHour.hours}, 0);
// }

console.log(`Total hours: ${totalHours(tasks)}`);