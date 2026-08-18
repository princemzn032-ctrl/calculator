let currentInput="0";
let history="";

const display=document.getElementById("display");
const historyDisplay=document.getElementById("history");

function updateDisplay(){
display.innerText=currentInput;
historyDisplay.innerText=history;
}

function appendNumber(num){

if(currentInput==="0" && num!==".")
currentInput=num;

else
currentInput+=num;

updateDisplay();

}

function appendOperator(op){

history+=currentInput+op;
currentInput="0";

updateDisplay();

}

function calculate(){

try{

let exp=history+currentInput;

let result=eval(exp);

history=exp+" =";

currentInput=result.toString();

updateDisplay();

history="";

}catch{

currentInput="Error";

updateDisplay();

}

}

function clearDisplay(){

currentInput="0";

history="";

updateDisplay();

}

function backspace(){

currentInput=currentInput.slice(0,-1);

if(currentInput==="")

currentInput="0";

updateDisplay();

}

function toggleSign(){

currentInput=(-parseFloat(currentInput)).toString();

updateDisplay();

}

function scientific(type){

let num=parseFloat(currentInput);

switch(type){

case "sin":

currentInput=Math.sin(num*Math.PI/180).toString();

break;

case "cos":

currentInput=Math.cos(num*Math.PI/180).toString();

break;

case "tan":

currentInput=Math.tan(num*Math.PI/180).toString();

break;

case "sqrt":

currentInput=Math.sqrt(num).toString();

break;

case "pow2":

currentInput=Math.pow(num,2).toString();

break;

case "pow3":

currentInput=Math.pow(num,3).toString();

break;

case "log":

currentInput=Math.log10(num).toString();

break;

case "ln":

currentInput=Math.log(num).toString();

break;

case "pi":

currentInput=Math.PI.toString();

break;

case "e":

currentInput=Math.E.toString();

break;

case "inverse":

currentInput=(1/num).toString();

break;

case "percent":

currentInput=(num/100).toString();

break;

case "factorial":

currentInput=factorial(num).toString();

break;

}

updateDisplay();

}

function factorial(n){

if(n<0) return "Error";

if(n===0||n===1) return 1;

let ans=1;

for(let i=2;i<=n;i++){

ans*=i;

}

return ans;

}

document.addEventListener("keydown",function(e){

const key=e.key;

if(!isNaN(key))
appendNumber(key);

else if(key===".")
appendNumber(".");

else if(["+","-","*","/","(",")"].includes(key))
appendOperator(key);

else if(key==="Enter")
calculate();

else if(key==="Backspace")
backspace();

else if(key==="Escape")
clearDisplay();

});

updateDisplay();