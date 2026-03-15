
// typing animation

const text = ["Web Developer","Designer","Programmer"]

let count = 0
let index = 0
let currentText = ""
let letter = ""

function type(){

if(count === text.length){

count = 0

}

currentText = text[count]
letter = currentText.slice(0,++index)

document.getElementById("typing").textContent = letter

if(letter.length === currentText.length){

count++
index = 0

}

setTimeout(type,150)

}

type()



// scroll reveal animation

window.addEventListener("scroll",function(){

let reveals = document.querySelectorAll(".reveal")

for(let i=0;i<reveals.length;i++){

let windowHeight = window.innerHeight
let elementTop = reveals[i].getBoundingClientRect().top
let elementVisible = 100

if(elementTop < windowHeight - elementVisible){

reveals[i].classList.add("active")

}

}

})