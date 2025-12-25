//..... Chapter 39 and 40 :switch statements: How to start and complete them......///
var marks = prompt("Ener Your Roll NO: " + " Please enter Roll Number 101 to 106");

switch (marks) {
  case "101":
    grade = alert(' Name = Alisha Iqbal  \n Your grade is = A+  \n Roll No = 101');
    break;

  case "106":
    grade = alert(' Name = Iqbal  \n Your grade is = A+  \n Roll No = 106');
    break;

  case "102":
    grade = alert(' Name = Akash Ansari  \n Your grade is = A  \n Roll No = 102');
    break;

  case "103":
    grade = alert(' Name = Mehak Maheem   \n Your grade is = B  \n Roll No = 103');
    break;

  case "104":
    grade = alert(' Name = Ali  \n Your grade is = C   \n Roll No = 104');
    break;

  case "105":
    grade = alert(' Name =  Arshad Ali  \n Your grade is = D   \n Roll No = 105');
    break;

  default:
    grade = alert("Not Found Result.");
    break;
}

console.log(marks);

console.log("_______while Loop_________")

//......Chapter 41 :while loops.....//

let number = 1;

while (number <= 5) {
  console.log(number);
  number++;
}




let password = "";

while (password !== "12345") {
  password = prompt("Enter the password:");
}

console.log("Correct Password.");
password = alert('Correct Password');


console.log("________do while loops________")


//......Chapter 42 :do while loops.....//

let numbers = 1;

do {
  console.log(numbers);
  numbers++;
} while (numbers <= 10);



let text = "";
let i = 0;
do {
  text += i + "<br>";
  i++;
  console.log(i)
  console.log(text)
} while (i < 5);
console.log("It is text over a; = ", text);











