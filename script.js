const todoInput = document.getElementById('todoInput');

const addBtn = document.getElementById('addBtn');

const todoList = document.getElementById('todoList');

addBtn.addEventListener('click', function(){

    const task = todoInput.value;  //todoInput ?? value ?? task ? ??? ??????

    if(task === ''){

        alert('Please enter a task!');

        return;
    }

    const li = document.createElement('li');

    li.innerHTML = `${task}   <button class='delete-btn'>Delete</button>`;

    todoList.appendChild(li);

    todoInput.value = ''; // li ? todoInput ?? value ?????? ???? todoInput 
    
    // ?? ????? value ???? ??????? ??? ???? ????? todoInput ?? value ???? ???? ?????

    const deleteBtn = li.querySelector('.delete-btn');

    deleteBtn.addEventListener('click', function(){

        li.remove();

    })

});

