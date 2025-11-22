const firebaseConfig = {
  apiKey: "AIzaSyAgZ-c0rOAXBeiKKzCi84vekio6_G99hsg",
  authDomain: "to-do-list-df24a.firebaseapp.com",
  databaseURL: "https://to-do-list-df24a-default-rtdb.firebaseio.com",
  projectId: "to-do-list-df24a",
  storageBucket: "to-do-list-df24a.firebasestorage.app",
  messagingSenderId: "408392780173",
  appId: "1:408392780173:web:e33cbdbb7c629e642b15c4"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

//Add task--it helps to add the task in the database
function addTask() {
    const taskInput = document.getElementById('taskInput').value;
    const dateInput = document.getElementById('dateInput').value;
    db.ref('tasks').push({
        //Adds info into database
        task: taskInput,
        date: dateInput,
        completed: false
    }).then(() => {
        //Calls get task function
        console.log('Task added');
        getTasks();
    });
}

function getTasks() {
    //Tells program to look inside 'tasks' then order by date then look for a change in value
    //The entire keys together = snapshot
    //Each particular key is called childSnapshot
    db.ref("tasks").orderByChild('date').on('value', (snapshot) => {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';
        snapshot.forEach((childSnapshot) => {
            const taskItem = document.createElement('li');
            taskItem.textContent = `${childSnapshot.val().task} - ${childSnapshot.val().date}`;
            taskItem.className = childSnapshot.val().completed ? 'completed' : '';
            taskItem.onclick = () => toggleComplete(childSnapshot.key, childSnapshot.val().completed);
            taskList.appendChild(taskItem);


        });



    });
}

//Toggle Class completion 
function toggleComplete(taskId, currentStatus){
    db.ref('tasks/'+taskId).update({
        completed : !currentStatus
    }).then(() => {
        console.log('Task status updated');
        getTasks();
    });
}

window.onload = getTasks;