const mycheckbox = document.getElementById('mycheckbox')
const myphonepay = document.getElementById('myphonepay')
const mygooglepay = document.getElementById('mygooglepay')
const mypaytm = document.getElementById('mypaytm')
const mysubmit = document.getElementById('mysubmit')
const subresult = document.getElementById('subresult')
const paymentresult = document.getElementById('paymentresult')

mysubmit.onclick = function(){
    if(mycheckbox.checked){
        subresult.textContent = `ThankYou for Subscribing`;
    }
    else{
        subresult.textContent = `You are Not Subscribed`;
    }
    if (myphonepay.checked){
        paymentresult.textContent = `You are paying via PhonePay`;
    }
    else if(mygooglepay.checked){
        paymentresult.textContent = 'You are paying via GooglePay';
    }
    else if(mypaytm.checked){
        paymentresult.textContent = `You are paying via Paytm`;
    }
    else{
        paymentresult.textContent = 'Please select any payment mode';
    }
}