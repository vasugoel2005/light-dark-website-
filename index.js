const heading = document.getElementById("heading");
const btn = document.getElementById("btn");

btn.onclick = function () {
    btn.innerText = "Please wait...";
    btn.disabled = true;
    document.body.style.backgroundColor = "black";
    heading.style.color = "pink";
};