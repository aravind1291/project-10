const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countlabel = document.getElementById("countlabel");
let count = 0;

increaseBtn.onclick = function()
{
    count++;
countlabel.textContent = count;
}
decreaseBtn.onclick = function()
{
    count--;
    countlabel.textContent = count;
}
resetBtn.onclick = function()
{
    count = 0;
    countlabel.textContent = count;
}

let students = 30;

students = students * 2;


console.log(students);


let username
document.getElementById("mybtn").onclick = function(){
   username = document.getElementById("text").value;
   password = document.getElementById("password").value;
   if (username && password) {
    document.getElementById("myH1").textContent = `Hello ${username}! Your login was successful.`;
} else {
    document.getElementById("myH1").textContent = "Please enter both username and password.";
}
};

