let tasks=
JSON.parse(
localStorage.getItem("tasks")
)||[];

let current="all";

function save(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function addTask(){

let text=

taskInput.value.trim();

if(!text){

alert(
"Enter Task"
);

return;

}

tasks.push({

text,

date:date.value,

priority:
priority.value,

done:false

});

taskInput.value="";

date.value="";

save();

render();

}

function render(){

taskList.innerHTML="";

let search=

document
.getElementById(
"search"
)
.value
.toLowerCase();

let filtered=

tasks.filter(task=>{

if(

current==="completed"

)

return task.done;

if(

current==="pending"

)

return !task.done;

return true;

});

filtered

.filter(task=>

task.text
.toLowerCase()
.includes(search)

)

.forEach((task,index)=>{

let li=

document
.createElement(
"li"
);

li.classList.add(

task.priority
.toLowerCase()

);

if(task.done)

li.classList.add(
"completed"
);

const formattedDate=

task.date

?

new Date(task.date)

.toLocaleString(

'en-US',

{

day:'2-digit',

month:'short',

year:'numeric',

hour:'numeric',

minute:'2-digit',

hour12:true

}

)

:

"No Date";

const overdue=

task.date

&&

!task.done

&&

new Date(task.date)

<

new Date()

?

"⚠️"

:

"";

li.innerHTML=

`

<div>

<h3>

${task.text}

${overdue}

</h3>

<p>

${formattedDate}

</p>

</div>

<div class="taskButtons">

<button
onclick=
toggle(${index})
>

✓

</button>

<button
onclick=
editTask(${index})
>

Edit

</button>

<button
onclick=
removeTask(${index})
>

X

</button>

</div>

`;

taskList.append(li);

});

updateProgress();

}

function toggle(index){

tasks[index].done=

!tasks[index].done;

save();

render();

}

function removeTask(index){

tasks.splice(index,1);

save();

render();

}

function editTask(index){

let updated=

prompt(

"Edit Task",

tasks[index].text

);

if(updated){

tasks[index].text=

updated;

save();

render();

}

}

function filterTasks(type){

current=type;

render();

}

function updateProgress(){

const done=

tasks.filter(

x=>x.done

).length;

const total=

tasks.length;

const percent=

total

?

(done/total)*100

:

0;

progress.style.width=

percent+"%";

percent.innerText=

Math.round(percent)

+

"% Completed";

}

theme.onclick=()=>{

document.body
.classList
.toggle("light");

}

search.oninput=

render;

render();