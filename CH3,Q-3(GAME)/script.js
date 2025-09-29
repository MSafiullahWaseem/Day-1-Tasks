 guess = prompt("Guess a number from 1 to 10");
 let secret= (Math.floor(Math.random() * 10) +1 );
while(secret != guess){
    
 guess=prompt(`Nope...Try agin , the number was ${secret}`)
 console.log("luck is not your thing ")
 secret= (Math.floor(Math.random() * 10) +1 );
}
console.log("You arr a witchhh...")
