const display = document.getElementById("display");

function appendToDisplay(input)
{
    display.value += input;
}
function clearDisplay(){
        display.value = "";
}
function calculate(){
    try{
    display.value = eval(display.value);
    }
    catch(error){
        display.value="Ghalat Input ";
    }
}
document.addEventListener("keydown", function(event) {

    display.blur();
    const allowedKeys = ["0","1","2","3","4","5","6","7","8","9","+","-","*","/","."];

    if(allowedKeys.includes(event.key))
    {
        appendToDisplay(event.key);
    }
    else if(event.key === "=" || event.key === "Enter")
    {
        event.preventDefault();
        calculate();
    }
   
});
