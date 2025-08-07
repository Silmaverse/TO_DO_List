
let task = document.querySelector('.addtsk');
let error = document.querySelector('.err');
let tasks = document.querySelector('.noftask');
let comp = document.querySelector('.comp');
let tasknum = 0;
let donetask = 0;

const handlebtn = () => {
    if (!task.value) {
        error.innerHTML = "Input cannot  be empty";
        error.style = 'color:#DC2525';

    }
    else {
        //adding the taknum and showing error
        tasknum++;
        error.innerHTML = '';
        tasks.innerHTML = `/${tasknum}`;
        
        //create element div
        let alltodo = document.querySelector(".alltodo")
        let single_to_do = document.createElement('div');
        alltodo.appendChild(single_to_do);
        single_to_do.classList.add('taskadd');
        //create element input
        let input = document.createElement('input');
        single_to_do.appendChild(input);
        input.value = task.value;
        input.setAttribute('readonly', 'readonly');
        task.value = '';
        //create element button
        let allbtn = document.createElement('div');
        single_to_do.appendChild(allbtn);
        allbtn.classList.add('allbtn');

        // edit btn
        let editbtn = document.createElement('button');
        allbtn.appendChild(editbtn);
        editbtn.classList.add('edit');
        editbtn.innerHTML = '<i class="fa-solid fa-file-pen"></i>'
   
   
        // check btn
   
        let done = document.createElement('button');
        allbtn.appendChild(done);
        done.classList.add('check');
        done.innerHTML = '<i class="fa-solid fa-check"></i>';
   
        //delete button
   
        let del = document.createElement('button');
        allbtn.appendChild(del);
        del.classList.add('del');
        del.innerHTML = '<i class="fa-solid fa-trash"></i>'
        //editbtn work
        editbtn.addEventListener('click', () => {
            editbtn.classList.toggle('activeEdit');
            if (editbtn.classList[1] == 'activeEdit') {
                
                editbtn.innerHTML = '<i class="fa-regular fa-floppy-disk"></i>'
                editbtn.style = 'background-color:#205781'
                input.removeAttribute('readonly', 'readonly');
            } else {
                editbtn.innerHTML = '<i class="fa-solid fa-file-pen"></i>'
                editbtn.style = 'background-color:#FFD63A';
                input.setAttribute('readonly', 'readonly');
                
            }

        })
        //deletebtnwork
        del.addEventListener('click', () => {
            alltodo.removeChild(single_to_do);
            tasknum--;
            tasks.innerHTML = tasknum;
            if (single_to_do.classList[1] == 'done') {
                donetask--;
                comp.innerHTML = donetask;
            }
       
        })
        //done btn work;
        done.addEventListener('click', () => {
            donetask++;
            comp.innerHTML = donetask;
            single_to_do.classList.add('done');
            input.style = 'text-decoration:line-through';
        })
        

    }

}
 



    
