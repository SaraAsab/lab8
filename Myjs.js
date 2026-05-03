

function changeColor(){
document.getElementById("change").style.color= "blue";
}
function changeFont(){
document.getElementById("change").style.fontSize= "35px";
}
function changeFontBack(){
document.getElementById("change").style.fontSize= "16px";
}

function turnOnLight(){
document.getElementById("light").src="light_on.png"
}

function turnOffLight(){
document.getElementById("light").src="light_off.png"
}
function changeImage() {
  var image = document.getElementById('myImage');
  if (image.src.match("pic_bulbon")) {
    image.src = "pic_bulboff.gif";
  } else {
    image.src = "pic_bulbon.gif";
  }
}

