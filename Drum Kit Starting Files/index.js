for(var i = 0;i<document.querySelectorAll(".drum").length ;i++){ // yaha i<7 bhi use kr skte hai
    document.querySelectorAll(".drum")[i].addEventListener("click" , function clicked(){
        var songbutton = this.innerHTML;
        makesound(songbutton);
        animation(songbutton);
    }
)}
// detecting keyboard keys
document.addEventListener("keydown",function(event){
    makesound(event.key);
    animation(event.key);
});

function makesound(key){
    switch(key){
            case "w":
                var tom1 = new Audio("sounds/tom-1.mp3");
                tom1.play();
            break;
                        case "a":
                var tom1 = new Audio("sounds/tom-2.mp3");
                tom1.play();
            break;
                        case "s":
                var tom1 = new Audio("sounds/tom-3.mp3");
                tom1.play();
            break;
                        case "d":
                var tom1 = new Audio("sounds/tom-4.mp3");
                tom1.play();
            break;
                        case "j":
                var tom1 = new Audio("sounds/crash.mp3");
                tom1.play();
            break;
                        case "k":
                var tom1 = new Audio("sounds/kick-bass.mp3");
                tom1.play();
            break;
                        case "l":
                var tom1 = new Audio("sounds/snare.mp3");
                tom1.play();
            break;

            default : console.log(songbutton);
        }
}
function animation(currentKey){
    var activebutton = document.querySelector("."+currentKey);
    activebutton.classList.add("pressed");
    setTimeout(function() {
        activebutton.classList.remove("pressed")
    }, 100);
}