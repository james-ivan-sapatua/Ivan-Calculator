let display = document.getElementById("display");
let button = document.querySelectorAll("button");

for (i = 0; i < button.length; i++){
    button[i].onclick = function(){
        let text = this.innerText;

        if(text === "AC"){
            display.value = "";
        }
        else if(text === "DEL"){
            display.value = display.value.slice(0, -1);
        }
        else if(text === "="){
            try{
                let expression = display.value.replaceAll("x", "*");
                display.value = math.evaluate(expression);
            } 
            catch(error){
                display.value = "Error";
            }
        }
        else if(text === "%"){
            try{
                display.value = math.evaluate(display.value) / 100;
            }
            catch(error){
                display.value = "Error";
            }
        }
        else {
            display.value += text;
        }
    }
}