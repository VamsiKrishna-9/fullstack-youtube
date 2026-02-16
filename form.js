let username;
document.getElementById('mysubmit').onclick = function(){
    username = document.getElementById('mytext').value ;
    console.log(username);
    document.getElementById('h2'). textContent = (`Successfully Submited by ${username}`);
}