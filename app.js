let btns = document.querySelectorAll('button');
for(btn of btns){
    btn.addEventListener("click", sayname);
    btn.addEventListener("click", sayHello);
}


function sayname(){
    console.log("hello");
}

function sayHello(){
    console.log("Sam");
}
