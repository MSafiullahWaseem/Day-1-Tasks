num =prompt("Enter a number :");
if(num>100 || num <0){
    console.log('Invalid Entry');
} else if(num<=100 && num >=80){
    console.log('congratulation you got an : A ')
} else if (num>=70){
    console.log('congratulation you got an : B');
} else if (num>=60){
    console.log('congratulation you got an : C');
} else if (num>=50){
    console.log('congratulation you got an : D');
} else if (num<=49 && num>=0){
    console.log('Fail .. Better luck next time ')
}
else {
    console.log("Plz Enter a Number");
}