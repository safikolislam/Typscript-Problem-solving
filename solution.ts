//Problem 1

const filterEvenNumbers = (numbers:number[]) => {
const allEvenNumbers:number[] = []
  for (const num of numbers){
    if(num % 2 === 0 ){
        allEvenNumbers.push(num)
    }
}
return allEvenNumbers
}





//Problem 2

  const reverseString = (text:string) =>{
  const splittedWords = text.split("");
  const singleWords = splittedWords.reverse();
  const allwords = singleWords.join("" );
  return allwords ;
  
}




//Problem 3

type StringOrNumber = string | number;
const checkType = (result:StringOrNumber):string =>{
if(typeof result === "string"){
  return "String";
}

else{
  return "Number";
}
}



//Problem 4

const getProperty=<T, K extends keyof T  >(obj:T,key: K): T[K] =>{
 
 return obj[key]
}
  

//Problem 5


interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus= (book:Book)=>{
  const read ={
  ...book,
    isRead:true
  }
  return read
}




//Problem 6 

class Person {
  name:string;
  age:number;
  constructor(name:string,age:number){
   this.name  = name;
     this.age = age
  }
}

class Student extends Person{
  grade:string;
  constructor(name:string,age:number,grade:string){
    super(name , age);
    this.grade = grade
  }
  getDetails(){
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
  }
}

//Problem 7


const getIntersection = (num1:number[],num2:number[]) =>{
const result:number[] = []
for(let num of num1){

  const common = num2.includes(num);
  if(common === true ){
     result.push(num);
    
  }

}
return result ;

}




