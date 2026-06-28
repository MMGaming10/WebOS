const follower = document.getElementById("follower");

let mouseX = 0;
let mouseY = 0;
let x = 0;
let y = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    x += (mouseX - x) * 0.9;
    y += (mouseY - y) * 0.9;

    follower.style.left = x + "px";
    follower.style.top = y  + "px";

    requestAnimationFrame(animate);
}

animate();

document.documentElement.style.cursor = "none";

const box = document.getElementById("box");

let isDragging = false;
let offsetX, offsetY;

box.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - box.offsetLeft;
    offsetY = e.clientY - box.offsetTop;
    box.style.cursor = "grabbing";
});

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    box.style.left = (e.clientX - offsetX) + "px";
    box.style.top = (e.clientY - offsetY) + "px";
});

document.addEventListener("mouseup", () => {
    isDragging = false;
    box.style.cursor = "grab";
});

function hide() {
  var x = document.getElementById("box");
  if (x.style.display === "none") {
    x.style.display = "block";
  } else {
    x.style.display = "none";
  }
} 

function show() {
     var x = document.getElementById("box");
  if (x.style.display === "none") {
    x.style.display = "none";
  } else {
    x.style.display = "block";
  }

}