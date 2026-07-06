function calculate(){

let p=document.getElementById("principal").value;

let r=document.getElementById("rate").value;

let n=document.getElementById("time").value;

let si=(p*r*n)/100;

document.getElementById("result").innerHTML="Simple Interest = "+si;

}