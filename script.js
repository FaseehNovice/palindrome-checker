const input = document.getElementById("input");

function reverseString(str){
    return str.split("").reverse().join("");
}

function check(){
    const value = input.value;
    const reversedVal = reverseString(value);

    if(value === reversedVal){
        alert("PALINDROME");
    }
    else{
        alert("NOT PALINDROME")
    }

}