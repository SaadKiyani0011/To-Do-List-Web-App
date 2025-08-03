const taskInput = document.getElementById('taskInput');
        const addTaskBtn = document.getElementById('addTaskBtn');
        const taskList = document.getElementById('taskList');
        const clearAllBtn = document.getElementById('clearAllBtn');
        addTaskBtn.addEventListener('click', () => {
            const taskText = taskInput.value.trim();
            if (taskText !== '') {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span>${taskText}</span>
                    <div class="task-actions">
                        <button class="complete-btn">✔</button>
                        <button class="delete-btn">✘</button>
                    </div>
                `;
                taskList.appendChild(li);
                taskInput.value = '';
                addTaskListeners(li);
            }
        });
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addTaskBtn.click();
            }
        });
        function addTaskListeners(li) {
            const completeBtn = li.querySelector('.complete-btn');
            const deleteBtn = li.querySelector('.delete-btn');

            completeBtn.addEventListener('click', () => {
                li.classList.toggle('completed');
            });

            deleteBtn.addEventListener('click', () => {
                li.remove();
            });
        }
        clearAllBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all tasks?')) {
                taskList.innerHTML = '';
            }
        });