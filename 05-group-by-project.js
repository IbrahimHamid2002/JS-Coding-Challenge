import {tasks} from "./data.js";

const groupByProjectId = (taskArray) => {
 const groupedProjects = taskArray.reduce((acc, task) => {
    const pId = task.projectId;
    acc[pId] ||= [];
    acc[pId].push(task.title);
    return acc;
 }, {});
 return groupedProjects;   
}

console.log(groupByProjectId(tasks));


// const groupByProjectId = (taskArray) => {
//  const groupedProjects = Object.groupBy(taskArray, task => task.projectId);
//  return groupedProjects;   
// }

// const result = groupByProjectId(tasks);

// Object.entries(result).forEach(([projectId, pTasks]) => {
//     console.log(`Project ID: ${projectId}`);
//     pTasks.forEach((task) => { console.log(`ID: ${task.id} Title: ${task.title}`) });
//     console.log('-------------------');
// })
