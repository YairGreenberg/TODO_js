import { tasks } from "../db/dataTaske.js"
import { nanoid } from "nanoid"

export function createtask(name,details,status)
{
    let task = {
    id: nanoid(4),
    courentTime: new Date(),
    name:name,
    details:details,
    status: status
    }
    tasks.push(task);    

}

