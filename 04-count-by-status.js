import {tasks} from "./data.js"


// const countStatus = (taskArray) => {
//     const stCount = {};
//     for (let i = 0; i < taskArray.length; i++){
//         const status = taskArray[i].status;
//         if(stCount[status]){
//             stCount[status]++;
//         }else{
//             stCount[status] = 1;
//         }
//     }
//     return stCount;
// }

// const countStatus = (taskArray) => {
// 	const statusCount = {};
// 	taskArray.forEach((task) => {
// 		const status = task.status;
// 		statusCount[status] = (statusCount[status] || 0) + 1;
// 	})
// 	return statusCount;
// }

const countStatus = (taskArray) => {
	const statusCount = taskArray.reduce((acc, task) => {
		const status = task.status;
		acc[status] = (acc[status] || 0) + 1;
        return acc;
	}, {});
    return statusCount;
}

console.log(countStatus(tasks));