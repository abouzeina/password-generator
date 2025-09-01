var input_first_password =document.getElementById("first-password")
var input_second_password =document.getElementById("second-password")

const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P",
    "Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j",
    "k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", 
    "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")"
    ,"_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


function generatePassword(length = 12){
    let password1 =""
    let password2 =""
    for (let i =0;i<length;i++ ){
        let index1 = Math.floor(Math.random()*characters.length)
        let index2 = Math.floor(Math.random()*characters.length)
        password1 += characters[index1]
        password2 += characters[index2]
    }
    input_first_password.value=password1
    input_second_password.value=password2
}

function copyToClipboard(inputElement) {
    inputElement.select();
    document.execCommand("copy");


    let msg = document.createElement("div");
    msg.innerText = "Copied!";
    msg.className = "copy-msg";


    inputElement.parentElement.appendChild(msg);


    setTimeout(() => {
        msg.remove();
    }, 1000);
}

input_first_password.addEventListener("click", function () {
    copyToClipboard(input_first_password);
});
input_second_password.addEventListener("click", function () {
    copyToClipboard(input_second_password);
});

       
