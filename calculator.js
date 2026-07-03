let string = '';
let buttons = document.querySelectorAll('.button');

Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        // 1. If user clicks '=', evaluate the string
        if (e.target.innerHTML == '=') {
            try {
                string = eval(string);
                document.querySelector('input').value = string; // Fixed: querySelectorAll changed to querySelector
            } catch (error) {
                document.querySelector('input').value = "Error";
                string = "";
            }
        } 
        // 2. If user clicks 'C', clear everything
        else if (e.target.innerHTML == 'C') { // Fixed: Changed from an independent 'if' to 'else if'
            string = ''; // Fixed: Corrected spelling from 'stirng' to 'string'
            document.querySelector('input').value = string;
        } 
        // 3. For any other button, append the value
        else {
            console.log(e.target);
            string = string + e.target.innerHTML;
            document.querySelector('input').value = string;
        }
    });
});

window.addEventListener('keydown',e => {
    const allowedKeys = ['0','1','2','3','4','5','6','7','8','9','=','-','+','*','/','%'];
    if (allowedKeys.includes(e.keys)){
        e.preventDefault();

        if(e.key === 'enter'){
            handleInput('=');
        }
        else if(e.key ==='Escape'|| e.key === 'Backspace'){
            handleInput('C');
        }
        else{
            handleInput(e.key);
        }
    }
});