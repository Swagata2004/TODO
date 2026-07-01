let todo=[];
let req=prompt("pleaase enter your request");
while(true)
{
    if(req=="quit"){
        console.log("quitting app");
        break; 
    }
    if(req=="list"){
        console.log("--------");
        for(let i=0;i<todo.length;i++){//for(task of todo){console.log(task)}
        console.log(i,todo[i]);
        }
        console.log("---------");
    }else if(req=="add"){
      let task=  prompt("please enter the task you want to add");
      todo.push(task);
      console.log("task added");
    }else if
        (req =="del"){
           let idx= prompt("please enter the task index you want to delete");
            todo.splice(idx,i);
            console.log("task deleted");
        }
        else{
            warning.log("wrong request.please try again!");
        }
    req =prompt("please enter your request");
    }