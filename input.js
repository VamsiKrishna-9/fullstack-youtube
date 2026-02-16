// let username;
// username = window.prompt("enter your name");

// console.log(username);

let username;

document.getElementById("mysubmit").onclick = function(){
    username = document.getElementById('text').value ;
    console.log(username);
    document.getElementById('mytext').textContent = `hello ${username}`;
}