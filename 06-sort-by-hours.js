import {tasks} from "./data.js";

const sortTasks = (taskArray) => {
	const sortedTasks = [...taskArray].sort((a, b) => b.hours - a.hours);
	return sortedTasks.map((task) => ({ id: task.id, title: task.title, hours: task.hours }));
}

// const sortTasks = (taskArray) => {
// 	const sortedTasks = taskArray.toSort((a, b) => b.hours - a.hours);
// 	return sortedTasks.map((task) => ({ id: task.id, title: task.title, hours: task.hours }));
// }

console.log(sortTasks(tasks));