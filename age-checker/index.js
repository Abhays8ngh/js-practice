const input=document.querySelector("input")
const display=document.querySelector("p");
input.addEventListener("input",(e)=>{
    age=e.target.value;

    if(age<19 && age>13){
        display.textContent="you are teenager"
    }
    else if(age >18 && age<100){
        display.textContent="you are adult"
    }
    else if(age<13){
        display.textContent="you are child"
    }
    else {
        display.textContent="invaild age"
    }
    
})