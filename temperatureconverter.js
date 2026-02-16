const textbox = document.getElementById('textbox')
const tofaherinheit = document.getElementById('tofaherinheit')
const tocelcius = document.getElementById('tocelcius')
const result = document.getElementById('result')

function convert(){
    if (tofaherinheit.checked){
        temp = Number(textbox.value);
        temp = temp * 9 / 5 +32;
        result.textContent = temp+ 'Fahernheit';

    }
    else if(tocelcius.checked){
        temp = Number(textbox.value);
        temp = (temp  - 32)* (5/9);
        result.textContent = temp + 'Celcius';
    }
    else{
        result.textContent = 'enter units to convert';
    }
}