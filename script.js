// console.log("hey")


let todoDataSection = document.getElementById("todo-data");
let todoDataList = document.getElementById("todo-data-list");
let saveButton = document.getElementById('save-todo')
let inputBar = document.getElementById('todo-inputBar');
let getPendingTools = document.getElementById("get-todos");


let todos=[];







getPendingTools.addEventListener('click',() =>{
    todos.filter((todo) => todo.status !== "finished");
} )






// function editTodo(event){

// let editButtonPress = event.target;
// let indexToEdit = Number(editButtonPress.getAttribute("todo-idx"));
// // let todoItem = event.target.parentElement.parentElement
//  let detailDiv = document.querySelector(`div[todo-idx = "${indexToEdit}"]`);
//  let input = document.querySelector(`input[todo-idx= "${indexToEdit}"]`);
//   detailDiv.style.display="none";
//   input.type='text'
//    input.value =  detailDiv.textContent;

// }


function editTodo(event) {
    let editButtonPress = event.target;
    let indexToEdit = Number(editButtonPress.getAttribute("todo-idx"));
    let detailDiv = document.querySelector(`div[todo-idx="${indexToEdit}"]`);
    let input = document.querySelector(`input[todo-idx="${indexToEdit}"]`);
    
    // Hide the detail text
    detailDiv.style.display = "none";
    
    // Show and position the input
    input.type = 'text';
    input.style.display = 'block';
    input.style.flexBasis = '55%';
    input.style.width = '100%';    
    input.value = detailDiv.textContent;
    
    
    detailDiv.parentNode.insertBefore(input, detailDiv.nextSibling);
}



function saveEditTodo(event){
    let input = event.target;
    if(event.keyCode != 13) return; // Only proceed on Enter key
    
    let indexToEdit = Number(input.getAttribute("todo-idx"));
    let detailDiv = document.querySelector(`div[todo-idx="${indexToEdit}"]`);
    
    detailDiv.textContent = input.value;
    detailDiv.style.display = "block";
    input.style.display = "none";
    input.type = 'hidden';
}


function addTodo(todo, todoCount){

    let rowDiv = document.createElement('div');
    let todoItem = document.createElement('div');
    let todoNumber = document.createElement('div');
    let todoDetail = document.createElement('div');
    let todoStatus = document.createElement('div');
    let todoActions = document.createElement('div');
    let deleteButton = document.createElement('button');
    let finishButton = document.createElement('button');
    let editButton = document.createElement('button');
    let hiddenInput = document.createElement("input");


    let hr = document.createElement('hr');

    hiddenInput.type='hidden'
    rowDiv.classList.add("row")
 
    todoItem.classList.add("todo-items","d-flex" ,"flex-row", "justify-content-between" ,"align-items-center")
    todoNumber.classList.add("todo-no")
    todoDetail.classList.add("todo-detail" , "text-muted");
    todoStatus.classList.add("todo-status" , "text-muted");
    todoActions.classList.add("todo-actions", "d-flex" , "gap-2");
    deleteButton.classList.add("btn", "btn-danger")
    finishButton.classList.add("btn", "btn-success" , "finish-todo")
    editButton.classList.add("btn" , "btn-warning", "edit-todo");
    hiddenInput.classList.add("form-control", "todo-detail")

    editButton.textContent ="Edit"
    todoNumber.textContent= `${todoCount}`; 
    todoDetail.textContent = todo.text;
    todoStatus.textContent=todo.status;
    deleteButton.textContent='Delete'
    finishButton.textContent=todo.finishButtontext
    todoActions.appendChild(deleteButton);
    todoActions.appendChild(finishButton);
    todoActions.appendChild(editButton);
    todoItem.appendChild(todoNumber);
    todoItem.appendChild(todoDetail);
    todoItem.appendChild(todoStatus);
    todoItem.appendChild(todoActions);
    todoItem.appendChild(hiddenInput);
    
    deleteButton.setAttribute('todo-idx' , todoCount-1);
    editButton.setAttribute('todo-idx', todoCount-1);
    todoDetail.setAttribute('todo-idx', todoCount-1);
     finishButton.setAttribute('todo-idx',todoCount-1)
    hiddenInput.setAttribute('todo-idx', todoCount-1);
    rowDiv.appendChild(todoItem);
    rowDiv.appendChild(hr);

    todoDataList.appendChild(rowDiv);

editButton.onclick= editTodo;
deleteButton.onclick= removeTodo;
finishButton.onclick = finishTodo

hiddenInput.addEventListener('keypress', saveEditTodo)
}
 

function reRenderTodos(){
    todoDataList.innerHTML = ''
    todos.forEach((ele, idx) =>{
        addTodo(ele, idx+1);
    })
}
function finishTodo(event) {
    let finishButtonPress = event.target;
    let indexToFinish = Number(finishButtonPress.getAttribute('todo-idx'));
    
    if(todos[indexToFinish].status == "Finished") {
        // Use single = for assignment
        todos[indexToFinish].status = 'In Progress';
        todos[indexToFinish].finishButtontext = 'Finished';
    } else {
        todos[indexToFinish].status = "Finished";
        todos[indexToFinish].finishButtontext = 'Undo';
    }
   
    // Sort todos with unfinished first
    todos.sort((a,b) => {
        if(a.status == 'Finished') return 1;
        return -1;
    });
    
    reRenderTodos();
}
inputBar.addEventListener('keyup', function toggleSaveButton(){
    let todoText = inputBar.value;
    if(todoText.length == 0) {
    if(saveButton.classList.contains('disabled')) return;
    saveButton.classList.add('disabled');
    }
    else{
    if(saveButton.classList.contains('disabled')){
    saveButton.classList.remove('disabled');
    }
}
})

saveButton.addEventListener("click", function BarHandler(){
    let todoText = inputBar.value;
    if(todoText.length ==0) return;
    let todo={
        text:todoText,
        status:"In Progress",
        finishButtontext:"Finished"
    }

    todos.push(todo);
    addTodo(todo,todos.length);
    inputBar.value="";

})


function removeTodo (event){
   let delButtonPress = event.target;
   let indexToRem = Number(delButtonPress.getAttribute('todo-idx'))
   todos.splice(indexToRem, 1);

   reRenderTodos()
    
    // event.target.parentElement.parentElement.parentElement.remove()
}