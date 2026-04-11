const tasksData = {}

const todo = document.querySelector('#to-do');
const inProgress = document.querySelector('#in-progress');
const done = document.querySelector('#done');
const columns = [todo, inProgress, done];
let dragElement = null;


if(localStorage.getItem("tasksData")) {
    const data = JSON.parse(localStorage.getItem('tasksData'));
    // Object.assign(tasksData, JSON.parse(data))

    console.log(data);

    for(const col in data) {
        const column = document.querySelector(`#${col}`);
        

        data[col].forEach(task => {
            const newTask = document.createElement('div');
            newTask.classList.add('task');
            newTask.setAttribute('draggable', 'true');
            newTask.innerHTML = `
                <div class="task-title">${task.title}</div>
                <div class="task-description">${task.description}</div>
                <button class="delete-btn">Delete</button>

            `;

            // Add drag event listener to the new task
            newTask.addEventListener('drag', (e) => {
                dragElement = newTask;
            });

            // Add delete functionality
            const deleteBtn = newTask.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => {
                newTask.remove();

                columns.forEach(col => {
                const count = col.querySelector('.right');
                const taskCount = col.querySelectorAll('.task');

                    if(count)count.innerText = taskCount.length;
                });
                
            
            });

            column.appendChild(newTask);    
        })


        const count = column.querySelector('.right');
        const taskCount = column.querySelectorAll('.task');
        if(count) count.innerText = taskCount.length;
    }
}

const tasks = document.querySelectorAll('.task');

// on drag event listener for each task
tasks.forEach(task => {
    task.addEventListener('drag', (e) => {
        // console.log('Drag started', e);
        dragElement = task;

        // console.log(dragElement)
    })
})


function addDragAndDropEvents(column) {
    column.addEventListener('dragenter', (e) => {
        e.preventDefault();
        column.classList.add('hover-over');
    })

    column.addEventListener('dragleave', (e) => {
        e.preventDefault();
        // console.log('Drag left', column.id, e);
        column.classList.remove('hover-over');
    })


    column.addEventListener('dragover', (e) => {
        e.preventDefault();
    })

    column.addEventListener('drop', (e) => {
        e.preventDefault();
     
        // console.log('Dropped in', column, dragElement);
        column.appendChild(dragElement);
        column.classList.remove('hover-over');

    
    columns.forEach(column => {
        const count = column.querySelector('.right')
        const colTasks = column.querySelectorAll('.task');

        console.log(column.id, colTasks);

        tasksData[column.id] = Array.from(colTasks).map(task => {
            console.log(task.innerHTML);
            return {
                title: task.querySelector('.task-title').innerText,
                description: task.querySelector('.task-description').innerText
            }
        });
        
        localStorage.setItem('tasksData', JSON.stringify(tasksData));
        console.log(tasksData);
        count.innerText = colTasks.length;
    });
    })
}

addDragAndDropEvents(todo);
addDragAndDropEvents(inProgress);
addDragAndDropEvents(done);


const toggleModalBtn = document.querySelector('#toggle-modal');
const modal = document.querySelector('.modal');
const modalBg = document.querySelector('.modal .bg');       
const addTaskBtn = document.querySelector('#add-task-btn');


modalBg.addEventListener('click', () => {
    modal.classList.remove('active');
})


toggleModalBtn.addEventListener('click', () => {
    modal.classList.toggle('active'); 
})

addTaskBtn.addEventListener('click', () => {
    const taskTitle = document.querySelector('#task-title').value;
    const taskDescription = document.querySelector('#task-description').value;

    if(taskTitle.trim() === '') {
        alert('Task title cannot be empty');
        return;
    }

    const newTask = document.createElement('div');
    newTask.classList.add('task');
    newTask.setAttribute('draggable', 'true');
    newTask.innerHTML = `
        <div class="task-title">${taskTitle}</div>
        <div class="task-description">${taskDescription}</div>
        <button class="delete-btn">Delete</button>

    `;
    
    // Add drag event listener to the new task
    newTask.addEventListener('drag', (e) => {
        dragElement = newTask;
    });

    // Add delete functionality
    const deleteBtn = newTask.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        newTask.remove();

        columns.forEach(col => {
        const count = col.querySelector('.right');
        const taskCount = col.querySelectorAll('.task');

            if(count)count.innerText = taskCount.length;
        });
        
      
    });

    todo.appendChild(newTask);

    columns.forEach(column => {
        const count = column.querySelector('.right')
        const colTasks = column.querySelectorAll('.task');

        console.log(column.id, colTasks);

        tasksData[column.id] = Array.from(colTasks).map(task => {
            console.log(task.innerHTML);
            return {
                title: task.querySelector('.task-title').innerText,
                description: task.querySelector('.task-description').innerText
            }
        });
        
        localStorage.setItem('tasksData', JSON.stringify(tasksData));
        console.log(tasksData);
        count.innerText = colTasks.length;
    });



    modal.classList.remove('active');
    document.querySelector('#task-title').value = '';
    document.querySelector('#task-description').value = '';
})

// inProgress.addEventListener('dragenter', (e) => {
//     // e.preventDefault();
//     inProgress.classList.add('hover-over');
// })

// inProgress.addEventListener('dragleave', (e) => {
//     e.preventDefault();
//     inProgress.classList.remove('hover-over');
// })

// inProgress.addEventListener('ondrop', (e) => {
//     e.preventDefault();
//     // console.log('Dropped in in progress', e);
//     e.target.appendChild(document.querySelector('.task'));
// })

// done.addEventListener('dragenter', (e) => {
//     e.preventDefault();
//     console.log('Dragging over done', e);
// })

