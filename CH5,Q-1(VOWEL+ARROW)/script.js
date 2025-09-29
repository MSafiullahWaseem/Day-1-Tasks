//With Function reserv word

function vowel(str){
 for(let vow of str){
  if(vow=='a' ||vow=='e' ||vow=='i' ||vow=='o' || vow=='u' ){
    console.log(vow)
  }
 }
}
vowel('safiullah waseem')

//With arrow function

vowel = (str) =>{ 
 for(let vow of str){
  if(vow=='a' ||vow=='e' ||vow=='i' ||vow=='o' || vow=='u' ){
    console.log(vow)
  }
 }
}
vowel('abdullah')