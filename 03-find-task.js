import {tasks} from "./data.js"

// const findTask = (taskArray, taskId) => {
//     const task = taskArray.find(task => task.id === taskId);
//     return task ?? null;
// }


const findTask = (taskArray, taskId) => {
    for(let i = 0; i < taskArray.length; i++){
        if(taskArray[i].id === taskId) return taskArray[i];
    }
    return null;
}

console.log('Task is:', findTask(tasks, 1));
// console.log('Task is:', findTask(tasks, 2));
// console.log('Task is:', findTask(tasks, 3));
// console.log('Task is:', findTask(tasks, 4));
console.log('Task is:', findTask(tasks, 6));