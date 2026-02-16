const minnum = 0;
const maxnum = 100;
const answer = Math.floor(Math.random() * (maxnum - minnum + 1)) + minnum;

let attempts = 0;
let guess;
let running = true;

while(running){
    guess = window.prompt(`enter number between ${minnum} : ${maxnum}`);
    guess = Number(guess);

    if(isNaN(guess)){
        window.alert('enter a integer');

    }
    else if (guess < minnum || guess > maxnum){
        window.alert(`enter number between ${minnum} : ${maxnum}`)
    }
    else{
        attempts++;
        if(guess < answer){
            window.alert('your guess is less than answer');
        }
        else if(guess > answer){
            window.alert('your guess is more than answer');
        }
        else{
            window.alert(`CORRECT!!! your entered ${guess} answer is ${answer} in ${attempts} attempts.`)
        }
    }
}