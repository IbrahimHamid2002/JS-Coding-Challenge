import {tasks} from "./data.js";

const updateStatus = (taskArray, taskId, newStatus) => {
  const foundTask = taskArray.find(task => task.id === taskId);
  
  if (!foundTask) return null;

  return {
    ...foundTask,
    status: newStatus
  };
};


// const updateStatus = (taskArray, taskId, newStatus) => {
//   return taskArray
//     .filter(task => task.id === taskId)
//     .map(task => ({
//       ...task,
//       status: newStatus
//     }));
// };



const result = updateStatus(tasks, 1, "In-Progress");
console.log(result);