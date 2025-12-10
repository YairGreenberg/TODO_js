import { createtask } from "./utils/createTaske.js";
import { getAllTasks,deleteById } from "./server/CRUD-functions.js";
import raedlaine from "readline-sync";



// console.log(Date.now()/1000);
// // console.log(Date.now().);
// // console.log(Date.getHours());
// // console.log(Date.call());
// const d =new Date();
// let hour = d.getHours();
// // let hour1 = d.();
// console.log(d);



function main()
{
    createtask("create","by yair","new")
    let input = raedlaine.question("do you want to create a new task? y/n ")
    createtask("create","by yair","new")
    console.log(getAllTasks());
    deleteById("hg")
    console.log(getAllTasks());

}
main()