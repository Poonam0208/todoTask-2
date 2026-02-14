let cl = console.log;


let todoArr = [
    {
        todoItem: 'CSS',
        todoId: 'f5d19452-bf3c-446f-910e-15d9419b2b60'

    },
    {
        todoItem: 'JS and Es6',
        todoId: '158d6352-0629-463d-b032-be9dfbd75c94'
    }
]

const todoForm = document.getElementById("todoForm")
const todoItemControl = document.getElementById("todoItem");
const todoUpdateBtn = document.getElementById("todoUpdateBtn");
const todoAddBtn = document.getElementById("todoAddBtn")

function snackerBar(msg, iconValue){
    swal.fire({
        title : msg,
        icon : iconValue,
        timer : 3000
    })

}

function createList (arr){
    let result = `  <ul class="list-group">`
    
    arr.forEach(ele=>{
       result += `
                         <li id = "${ele.todoId}" class="list-group-item d-flex justify-content-between align-item-center">
                                <strong>${ele.todoItem}</strong>

                                <div>
                                    <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                                    <i onclick = "onRemove(this)" class="fa-solid fa-trash-can fa-2 text-danger role-button"></i>
                                </div>
                         </li>
       
       `
    })
    result+= `</ul>`

const todoContainer = document.getElementById('todoContainer');
todoContainer.innerHTML = result;

}
createList( todoArr)


function onTodoSubmite(eve){
    eve.preventDefault();
    // cl("clicked !!!!!!")

    let todoObj = {
        todoItem : todoItemControl.value,
        todoId  : Date.now().toString()
    }
    todoForm.reset();
    // cl(todoObj)
     todoArr.unshift(todoObj);
    //  createList(todoArr);

    let li = document.createElement('li');
    li.id = todoObj.todoId;

    li.className = ` list-group-item d-flex justify-content-between align-item-center`

   li.innerHTML = ` 
                      <strong>${todoObj.todoItem}</strong>
                          <div>
                            <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                            <i onclick = "onRemove(this)" class="fa-solid fa-trash-can fa-2 text-danger role-button"></i>
                          </div>

    `

    let ul = document.querySelector('#todoContainer ul')
    ul.append(li)

   snackerBar(`The TodoItem ${todoObj.todoItem} is Added successfully !!!`, `success`)

  

    
}

function onRemove(ele){
    let REMOVE_ID = ele.closest('li').id
    let getConfirm = confirm(`Are you sure, you want to remove the todoItem with id ${REMOVE_ID} `)
     if(getConfirm){
    //get the Index No of object  
    let getIndex = todoArr.findIndex(li => li.todoId === REMOVE_ID)
    //remove the object from array by using about Index number
    todoArr.splice(getIndex,1);

     //remove li from UI
     ele.closest('li').remove()

     
       snackerBar(`The Item ${REMOVE_ID} Remove Successfully !!!`, `success`);
     }
    
}

 let EDIT_ID
function onEdit(ele){
   EDIT_ID =  ele.closest('li').id

   EDIT_OBJ = todoArr.find(t => t.todoId === EDIT_ID)

  todoItemControl.value = EDIT_OBJ.todoItem;
  todoAddBtn.classList.add('d-none');
  todoUpdateBtn.classList.remove('d-none')
}


function onTodoUpdate(ele){
    //get UPDATED-OBJ FROM FORM-CONTROL
    let UPDATED_TODO = {
        todoItem : todoItemControl.value,
        todoId : EDIT_ID
    }
    // cl(UPDATED_TODO);
    todoForm.reset()

    //GET Index Number of object
    let getIndex = todoArr.findIndex(t=> t.todoId === EDIT_ID)
     //Update the Object in array
    todoArr[getIndex] = UPDATED_TODO;
     //Updated in UI
     todoAddBtn.classList.remove('d-none');
     todoUpdateBtn.classList.add('d-none');

     let li = document.getElementById(EDIT_ID).firstElementChild

     li.innerText = UPDATED_TODO.todoItem

    snackerBar(` Todo item is ${ UPDATED_TODO.todoItem} Updated successfuly !!!`)




}





todoForm.addEventListener("submit", onTodoSubmite)
todoUpdateBtn.addEventListener("click", onTodoUpdate)









