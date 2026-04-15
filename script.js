    const input=document.getElementById("box");
const addButton=document.getElementById('addbut');
const taskList=document.getElementById("taskList");

function addbutton(){
      if (input.value.trim() === "") return;
        taskList.innerHTML +=`
        <li class="tasks">
            <label class="customCheck">
                <input class="checkBox" type="checkbox">
                <span class="checkmark">
            </label>    
            ${input.value}
            <button id="deleteBut" onclick="deleteButton(event)"><img src="delete.webp" hight="30px" width=30px ></button>
        </li>
        `;
        input.value="";
    
}
function deleteButton(event){
    event.target.closest("li").remove();
}