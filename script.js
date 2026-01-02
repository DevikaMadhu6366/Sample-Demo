/*console.log("hello devu...")
console.error("world")
console.warn("hii")
alert("danger")
document.write("welcome to javascript")*/

//console.log("hello")

const pi=3.14
const a=4

console.log(typeof(pi))
console.log(typeof(a))
console.log(pi)

/*pi=5.45
const pi=3.242 both not possible*/

var myname
myname="Devika"
console.log(myname)

myname="madhu"
console.log(myname)

let profession="trainer"
console.log(profession)

profession="doctor"
//let profession

let b=10;
b*=5;
console.log(b);

let flag1=true;
let flag2=false;
console.log(flag1 || flag2) 
console.log(flag1 && flag2)
console.log(!flag1) 

console.log(flag1 == flag2)
let c=10
let d="10"
console.log( c == d)//value comparison
console.log( c === d)//value and type comparison

console.log(c >= d)
console.log(c>d)
console.log((flag1!=flag2) || (2==3))

let x=10
let y=20
if(x>y)
{
    console.log(`${x} is greater than ${y}`)
}
else if(x<y){
    console.log(`${x} is less than ${y}`)
}

else{
  console.log(`${x} is equal to ${y}`)
}
//only if ,only if else,if-elseif-else everycase possible

let time=new Date().getHours()
//time=17
console.log(time)
if(time<12)
    console.log("Goodmng")
else if(time>12 && time<16)
    console.log("gd afternoon")
else if (time>16 && time<18)
{
    console.log("gd evening")
}

else {
    console.log("gdnight")
}

//for loop
let sum=0
for(let i=0;i<=10;i+=2){
     sum+=i;
}
console.log(sum)

//objects
let student={
    name:"Hari",
    age:22,
    hobby:"Singing"
}
console.log(student)
console.log(student.name)

    
// arrays in javascript(list in python)
let seasons=['winter','summer','rainy','autumn']
for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}
console.log(seasons)
console.log(seasons.length)
console.log(seasons[1])

/*function SumOfeven(){
    let sum=0
for(let i=0;i<=n;i+=2){
     sum+=i;
}
//console.log(sum)
  return sum
}

//SumOfeven()
let n=50
SumOfeven(n)

n=30
const output=SumOfeven(n)
console.log(output)*/

function vote()
{
    if(age<18)
    {
        console.log("Not eligible")
    }
    else if(age>=18)
    {
        console.log("eligible")
    }
}
let age=20
vote()

//array of objects
const employees =[
    {name:"Jake",age:28},
    {name:"Ali",age:25},
    {name:"Helen",age:23}
]

//forEach operator works on array instead of for loop each iteration 
employees.forEach(display)

function display(val)
{
    console.log(val)
}

let numbers=[10,20,30,40,50]

numbers.forEach(numdisplay)
function numdisplay(val)
 {
    console.log(val+5)
 }

 //arrow functions
 /*function add(a,b){
   return a+b
 }*/
 
 const add=(a,b)=> a+b
 console.log(add(5,10))

let n=10
 let evensum=(n)=>{
    let result=0
    for(let i=0;i<n;i=i+2){
         result+=i
    }
    return result
   
}
console.log(evensum(n))


    document.getElementById("demo").innerText ="Hello World!";
    document.getElementById("demo").innerHTML ="Hello World!";
    document.getElementById("demo").textcontent ="Hello World!";

    const z=document.getElementsByClassName("intro");
    document.getElementById("demo").innerHTML='The first paragraph(index 0) with class="intro" is: ' +z[0].innerHTML;


const output = document.querySelector("#output")
output.textContent="hello RIT"

function displayDate(){
    document.getElementById("demo").innerHTML =Date()
}