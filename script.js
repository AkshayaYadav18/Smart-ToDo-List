const form=document.querySelector('#form'), input=document.querySelector('#task'), list=document.querySelector('#list');
let tasks=JSON.parse(localStorage.getItem('tasks')||'[]');
function save(){localStorage.setItem('tasks',JSON.stringify(tasks));render()}
function render(){list.innerHTML='';tasks.forEach((t,i)=>{const li=document.createElement('li');const check=document.createElement('input');check.type='checkbox';check.checked=t.done;check.onchange=()=>{tasks[i].done=check.checked;save()};const span=document.createElement('span');span.textContent=t.text;if(t.done)span.className='done';const del=document.createElement('button');del.textContent='Delete';del.className='remove';del.onclick=()=>{tasks.splice(i,1);save()};li.append(check,span,del);list.append(li)})}
form.onsubmit=e=>{e.preventDefault();tasks.push({text:input.value.trim(),done:false});input.value='';save()};render();
