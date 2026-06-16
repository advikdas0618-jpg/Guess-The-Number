var game = Math.floor(Math.random() * 10);
function sub(){
    var num2 = Number(document.getElementById("num").value);
    if(game == num2){
        document.getElementById("head2").innerHTML="Correct!";
    }
    else if(game > num2){
        document.getElementById("head2").innerHTML="Low";
    }
    else{
        document.getElementById("head2").innerHTML="High";
    }
}