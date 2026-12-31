import {tasks} from "./data.js";

const loadTasks = () => {
    return new Promise((resolve, reject) => {
        console.log('Wait for it...');
        setTimeout(() => {
            const success = true;
            if(success){ 
                resolve(tasks); 
            } else {
                reject(new Error("Failed to load tasks!"));
            }
        },1000);
    });
}

const getTasks = async () => {
    try{
        const loadedTasks = await loadTasks();
        console.log(loadedTasks);
        console.log('Tasks loaded successfully!');
    }catch(err){
        console.log('Something went wrong: ', err.message);
    }
}

getTasks();