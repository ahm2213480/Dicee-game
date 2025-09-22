var x1 = Math.floor(Math.random() * 6 + 1);
var x2 = Math.floor(Math.random() * 6 + 1);
document.querySelector(".img1").setAttribute("src", "images/dice" + x1 + ".png");
document.querySelector(".img2").setAttribute("src", "images/dice" + x2 + ".png");
if (x1 > x2) {
    document.querySelector("h1").innerHTML = "Player 1 wins";
} else if (x2 > x1) {
    document.querySelector("h1").innerHTML = "Player 2 wins";


} else {
    document.querySelector("h1").innerHTML = "Draw";


}