window.addEventListener("load",function(){
    document.getElementById("preloader").style.display="none";})

const yellowBtn = document.getElementById('yellowBtn');
const blueBtn = document.getElementById('blueBtn');
const greenBtn = document.getElementById('greenBtn');
const purpleBtn = document.getElementById('purpleBtn');
const orangeBtn = document.getElementById('orangeBtn');
const resetBtn = document.getElementById('resetBtn'); 


function changeBackground(color) {
  document.body.style.backgroundColor = color;
}


yellowBtn.addEventListener('click', () => changeBackground('yellow'));
blueBtn.addEventListener('click', () => changeBackground('blue'));
greenBtn.addEventListener('click', () => changeBackground('green'));
purpleBtn.addEventListener('click', () => changeBackground('purple'));
orangeBtn.addEventListener('click', () => changeBackground('orange'));
resetBtn.addEventListener('click', () => changeBackground(''));