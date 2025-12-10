import { tasks } from "../db/dataTaske.js"
import { nanoid } from "nanoid"

export function createtask(name,details,status)
{
    let task = {
    id: nanoid(4),
    courentTime: new Date().toISOString().replace(/T/, ' ').replace(/..+/, ''),
    name:name,
    details:details,
    status: status
    }
    tasks.push(task)
    console.log(tasks);
    

}