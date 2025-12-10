import { tasks } from "../db/dataTaske.js";

export function getAllTasks()
{
    tasks.sort((a,b) => new Date(b.courentTime) - new Date(a.courentTime));
    return tasks;
}


export function sortByOldToNew()
{
    tasks.sort((a,b) => new Date(a.courentTime) - new Date(b.courentTime));
    return tasks;
}

export function sortByStatus(status)
{
    let filteredTasks = tasks.filter(task => task.status === status);
    return filteredTasks;
}

export function serchByName(name)
{
    let filteredTasks = tasks.filter(task => task.name.includes(name));
    return filteredTasks;
}

export function deleteById(id)
{
    try {
        let index = tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            tasks.splice(index, 1);
        }else {
            throw new Error("Task not found");
        }
    } catch (error) {
        console.error("Error deleting task:", error);
    }
}

export function updateTassk(id, updatedFields)
{
    try {
        let index = tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            tasks[index] = { ...tasks[index], ...updatedFields };
        } else {
            throw new Error("Task not found");
        }
    } catch (error) {
        console.error("Error updating task:", error);
    }
}