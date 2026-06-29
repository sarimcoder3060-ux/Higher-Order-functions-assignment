//Q1
//Ans: Wo function jo apne argument ma call back function leta ha

//Q1
//Ans: Yes

//Q2
//Ans: No

//Q3
//Ans: function handler(cb(){   })

//Q4
//Ans: wo function jo dusre function ke argument ma ho

//Q5
//Ans: function handler(cb(){   })

//Q6
//Ans: specific value nikalne ke lye

//Q7
//Ans: quantity ka addition

//Q8
//Ans: find 1 dafa value nikal kr deta ha filter multiple values

//Q9
//Ans: map empty array return krta ha foreach kuch nhi return krta

// Array Higher Order Methods
// map()
// [1,2,3,4] array ke tamam numbers ko double karne ke liye map() use karo.

let nums = [1,2,3,4]

let getNum = nums.map(function(num){
    return num * 2 
})
console.log(getNum);

// Ek array of names ko uppercase me convert karo using map().

let students = ["ali","abdullah","sohaib"]

let uppercaseNames = students.map((student) => { return  student.toUpperCase() })
console.log(uppercaseNames);


// Prices array me har price me 10 add karo using map().

let price = [100,220,180,350]
let updatedPrices = price.map((rs) => {return rs + 10})
console.log(updatedPrices);


// Students names ke sath "Mr." add karo using map().

let updatedStudents = students.map((student) => {return `Mr ${student}`})
console.log(updatedStudents);


// Numbers array ko square me convert karo.

let updatedNum = nums.map(function(num){
    return num * num 
})
console.log(updatedNum);

// filter()
// [1,2,3,4,5,6] me se sirf even numbers filter karo.

let arr = [1,2,3,4,5,6]
let updatedArr = arr.filter((num) => {
  if(num % 2 == 0){
    return num
  }
})
console.log(updatedArr);


// Names array me sirf wo names filter karo jinki length 5 se zyada ho.

let longerNames = students.filter((student) => {
    if(student.length > 5){
        return student
    }
})
console.log(longerNames);



// Ek prices array me sirf prices greater than 100 filter karo.


let HighPrices = price.filter((rs) => {
    if(rs > 100){
        return rs
    }
})
console.log(HighPrices);


// Students me se passed students filter karo.

let AllStudents = [
    {name: "ali" ,status: "passed"},
    {name: "abdullah" ,status: "fail"},
    {name: "sohaib" ,status: "fail"},
    {name: "momin" ,status: "passed"}

]

let passedStudents = AllStudents.filter((student) => {
  if(student.status === "passed"){
    return student
  }
})
console.log(passedStudents);


// Negative numbers ko filter karo.

let numbers = [2,-3,5,-7,88,-89]
let negativeNums = numbers.filter((num) => {
    if(num < 0){
        return num
    }
})
console.log(negativeNums);



// forEach()
// Array ke tamam elements console me print karo using forEach().

let cities = ["karachi","lahore","peshawar"]

cities.forEach((city) =>{
   console.log(city);
   
})


// Ek fruits array ko numbering ke sath print karo.

cities.forEach((city,i) => {
   console.log(`${city} ${i}`);
   
})


// Users array me har user ko welcome message do.

students.forEach((student) => {
    console.log(`Welcome ${student}`);
    
})


// find()
// [10,20,30,40] me se first number greater than 25 find karo.

let arrNum = [10,20,30,40]

let greaterNum = arrNum.find((num) => {
    if(num > 25){
        return num
    }
})
console.log(greaterNum);

// Ek array me first even number find karo.

let evenNum = nums.find((num) => {
    if(num % 2 == 0){
        return num
    }
})
console.log(evenNum);


// reduce()
// [1,2,3,4] ka sum reduce() se nikalo.

let sum = nums.reduce((prevValue,currentValue) => {
    return prevValue + currentValue
})
console.log(sum);


// Prices array ka total calculate karo.

let total = price.reduce((prevValue,currentValue) => {
  return prevValue + currentValue
})
console.log(total);

// findLastIndex()
// [1,2,3,2,4,2] me last 2 ka index find karo.

let array = [1,2,3,2,4,2]





// Last even number ka index find karo.

let returnarray = array.findLastIndex((i) =>{
   if(i % 2 == 0){
    return i
   }
})
console.log(returnarray);

// Ek names array me last "Ali" ka index find karo.

let indexOfAli = students.findLastIndex((i) => {
   if(i == "ali"){
    return i
   }
})
console.log(indexOfAli);
