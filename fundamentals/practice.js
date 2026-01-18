let currentValue = "", previousValue ="", operator;

const buttonSelector =  document.querySelector(".keys");
const display = document.querySelector(".display");

buttonSelector.addEventListener("click",function(e){

    const target = e.target.dataset;

    if(target.type){
        if(target.type === "operator")
            operatorHandler(target.value);

        else {
            numberHandler(target.value);
        }
    }

    else if(target.action){
        if(target.action === "calculate"){
            calculateHandler();
        }

        else {
            clearHandler();
        }
    }
 
});


const operatorHandler = (value)=>{


    if(!currentValue && previousValue)
        {
            operator =value;
            return;
        }

if(previousValue && currentValue)    
{
    let p =Number(previousValue);
    let c= Number(currentValue);
    switch(operator){
            case "+": p = p+c;
            break;
            case "-": p -=c;
            break;
            case "*": p*= c;
            break;
            case "/":p/=c;
        }

        previousValue = String(p);
}

else previousValue = currentValue;

operator = value;
currentValue = "";
display.value = previousValue;

}

const numberHandler = (value)=>{

   currentValue = currentValue + value;
   display.value = currentValue;
    
}

const calculateHandler= ()=>{


    let p =Number(previousValue);
    let c= Number(currentValue);
    switch(operator){
            case "+": p = p+c;
            break;
            case "-": p -=c;
            break;
            case "*": p*= c;
            break;
            case "/":p/=c;
        }

previousValue = p;        

operator = null;
currentValue = "";
display.value = previousValue;   

}

const clearHandler = ()=>{

  operator = null;
  currentValue = "";
  previousValue= "";
  display.value ="0";
}
