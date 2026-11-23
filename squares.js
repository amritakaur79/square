let squareArea = document.querySelector("#squarearea");
let squareCount = parseInt(Math.random()*21)+30; 
let topZ = 0; 

window.onload = function(){
    document.querySelector('#add').onclick = addSquare;
    document.querySelector('#colors').onclick = changeColors;
    for(let i = 0; i < squareCount; i++){
        addSquare();
    }
};


function addSquare(){
    let square = document.createElement("div");
    square.className = "square";
    let size = parseInt(Math.random()*(11))+45;
    square.style.width = size+"px";
    square.style.height = size+"px";
    square.style.backgroundColor=getRandomColor();
    square.style.top = parseInt(Math.random()*(300-size))+"px";
    square.style.left = parseInt(Math.random()*(700-size))+"px";
    topZ++;
    square.style.zIndex = topZ; 
    square.onclick = squareClick;
    squareArea.append(square);
}


function changeColors(){
    let allSquares = document.querySelectorAll(".square");
    for (let i = 0; i < allSquares.length; i++) {
        allSquares[i].style.backgroundColor = getRandomColor();
    }
}

function squareClick(){
    if (this.style.zIndex == topZ) {
        this.parentNode.removeChild(this);
    } else {
        topZ++;
        this.style.zIndex = topZ;
    }
}

function getRandomColor(){
    let possibleLetters = "0123456789ABCDEF";
    let color="#";
    for(let i = 0;i <6;i++){
        let position = parseInt(Math.random()*
        possibleLetters.length)
        color+=possibleLetters.charAt(position);
    }
    return color;
}