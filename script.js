const display = document.getElementById("display")

function appendtodisplay(input){
  display.value += input


}
function cleardisplay(input){
  display.value = " "

}

function calculate(input){

    try{
      display.value = eval(display.value)

    }catch(error){

        display.value = "FUCK YOU :)))"
    }
    
 

}

function log(){

    display.value = Math.log(display.value)
}


function scientific(input){
  
    display.value = Math.sin(display.value)
    display.value = Math.cos(display.value)
    display.value = Math.tan(display.value)

}

