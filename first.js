// Artimetic operations

// let a= 7;
// let b=9;
// console.log("a",a, "& b= ",b);
// console.log("a+b=" ,a+b);
// console.log("a-b=",a-b  );
// console.log("a**b=",a**b  );
// Unary operator
// a++;
// console.log(a);
// b--;
// console.log(b);

// Assignment Operators
// let a=8;
// let b=6;
// a+=4;
// console.log("a= ",a);

// Comparison Operators
// let a=9;
// let b="3";
// console.log("a= ",a, "& b = ",b);
// console.log("a==b",a===b);
// console.log("b==a",b!==a);
// console.log("a!=",a!=b);

// Logical Operatiors
// let a= 7;
// let b =6;
// let cond1= a>b;
// let cond2 =a===7;
// console.log("cond1 && cond2", cond1 && cond2);

// Conditional Stetements
// let age= 17;
// if (age>18){
//     console.log("YOu can vote");
// }
// if(age<18){
//     console.log("You CANNOT vote");
// }
// let age= 18;
// let mode = "drak";
// let color;
// if(mode==="drak"){
//     color ="black";
// }
// if(mode==='light'){
//     color="white";
// }
// console.log(color);
// let age= 17;
// let num= 1;
// if(num%2===0){
//     console.log(num," is even");
// }else{
//     console.log(num ,"is odd");
// }

// else-if Statement
// let age=
// let mode= "pink";
// let color;
// if(mode==="dark"){
//     color="black";
// }else if(mode==="blue"){
//     color="blue";
// }else if(mode=== "pink"){
//     color= "pink";
// }else{
//     color="white";
// }
// console.log(color);

// Ternary Operators
// let age= 17;
// let result =age>=18? "adult":"not adult";
// console.log(result);
// alert("Enter you name");
// let name= prompt("Enter you name");
// console.log(name);
// let num = prompt("Enter a number");
// if (num%5 ===0){
//     console.log(num,"is multiple of 5");
// }else{
//     console.log(num, "Is not multiple or 5")
// }
// let num= prompt("Enter a number")
// if(num )
// let score=prompt("Enter the numnber") ;
// if (score>= 90 && score<= 100){
//     console.log(score, "YOu are A position")
// }else if(score>=80 && score<= 90){
//     console.log(score, " You are B Postion")
// }

// Practice Qno2

// let score =prompt("Enter you score('0-100')");
// let  grade;
// if(score >=90 && score <= 100){
//     grade= "A";
// }else if(score >=70 && score <=89){
//     grade= "B";
// }else if (score>= 60 && score <=69){
//     grade= "C";
// }else if(score>= 50 && score <=59){
//     grade= "D";
// }else if(score >=0 && score <=49){
//     grade="F";
// }
// console.log("According to your scores, your grade was",grade)
// console.log("Thank you for using our service");
// for (let i = 1; i <= 10; i++) {
//   console.log("Ajab khan", i);
// }
// console.log("This is the end of the program");
// let sum = 0;
// for (let i = 1; i <= 5; i++) {
//   sum += i;
// }
// console.log("The sum of the first 10 natural numbers is:", sum);
// let sum = 0;
// for (let i = 1; i <= 100; i++) {
//   sum = sum + i;
// }
// console.log("The loop has ended", sum);
// for (let i = 1; i <= 5; i++) {
//   console.log("i=", i);
// }
// console.log("This is the end of the program");
// let i = 1;
// while (i <= 5) {
//   console.log("ajab khan", i);
//   i++;
// }
// let i = 20;
// do {
//   console.log("Ajab khan");
//   i++;
// } while (i <= 10);
// ======for-of loop
// let str = "pakistan Loralai";
// let size = 0;
// for (let i of str) {
//   console.log("str=", i);
//   size++;
// }
// console.log("seize", size);
// for-in loop
// let student = {
//   name: "Ajab khan",
//   age: 21,
//   cgpa: 2.9,
//   isPass: true,
// };
// for (let i in student) {
//   console.log("key=", i, "value=", student[i]);
// }
// console.log(student);

// let's practice
// Qon1 : print all even number from 1 to 100
// let i = 0;
// for (let i = 0; i <= 100; i++) {
//   console.log(i);
//   i++;
// }

// for (let num = 0; num <= 100; num++) {
//   if (num % 2 !== 0) {
//     console.log("num= ", num);
//   }
// }

// Paractice Qno2 ====
// let gameNum = 33;
// let userNum = prompt("Guess the game number");
// while (userNum != gameNum) {
//   userNum = prompt("You entered wrong number , Guess again:");
// }
// console.log("Congratulations ,your entered the rights numbers");

// let str = "Ajab khan 70901";
// let sentence = `Ho this is a template literal in which we used in the code ${
//   1 + 4 + 6
// } `;
// console.log(sentence);
// console.log(typeof sentence);
// console.log("ajab khan \t 70901");
// let fullName = prompt("Enter your fullname without spaces");
// let userNum = "@" + fullName + fullName.length;
// console.log(userNum);
// ............Arrays  in JSON.........
// let marks = [98, 97, 99, 90, 89, 91];
// console.log(marks);
// console.log(marks.length);
// let heroes = ["Ajab ", " Akber", " nasar", "satter", "najeeb "];
// for (let heroes = 0; heroes <= heroes.length; heroes++);
// console.log(heroes);
// let cities = ["lorlai", "pathankot", "dukey", "bawer", "new bawer", " nasier"];
// for (let city of cities) {
//   //   console.log(city.toUpperCase());
//   console.log(city.toLowerCase());
// }
// let marks = [85, 97, 44, 37, 76, 60];
// let sum = 0;
// for (let val of marks) {
//   sum += val;
// }
// let avg = sum / marks.length;
// console.log(`avg marks of the class= ${avg}`);
// let items = async (params) => {
//   [250, 645, 300, 900, 50];
//   let i = 0;
// };
// for (let val of items) {
//   console.log(`value at index ${i}= ${val}`);
//   let offer = val / 10;
//   items[i] = items[i] - offer;
//   console.log(`value after offer= ${items[i]}`);
//   i++;
// }
// for (let i = 0; i < items.length; i++) {
//   let offer = items[i] / 10;
//   items[i] -= offer;
// }
// console.log(items);
// let name = ["aj/istan", "india", "chine", "iran", "turkey", "afghantane");
// name.pop();
// name.toString();
// console.log(name + push);
// let city = ["lorlai", "quetta", "killysafeullah"];
// let areas = ["pathankot", "bawer", "tatey"];
// let max = city.concat(areas);
// console.log(max);
// let compaines = ["bloomberg", "Microsoft", " Uber", "google", "IBM", "Netflex"];
// compaines.shift();
// compaines.splice(2, 1, "Ajab");
// compaines.push("amazon");
// let a = 6;
// let b = 9;
// let c = a + b;
// console.log(c);
// function myFunction() {
//   console.log("Welcome to apan work");
//   console.log("welcome to new world's");
// }
// myFunction();
// function myFunction(msg) {
//   console.log(msg);
// }
// myFunction("I love Yas");
// function sum(x, y) {
//   console.log(x + y);
// }

// function sum(x, y) {
//   s = x + y;
//   return s;
// }
// let val = sum(7, 9);
// console.log(val);
// function sum(a, b) {
//   return a + b;
// }
// const arrowSum = (a, b) => {
//   console.log(a + b);
// };
// const arrowMul = (a, b) => {
//   console.log(a * b);
// };
// function countVowels(str) {
//   let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   return count;
// }

// const coutnVow = (str) => {
//   let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   return count;
// };
// function abc() {
//   console.log("Hello world");
// }
// function myFunc(abc) {
//   return abc;
// }
// let arr= [1,2,3,4,5,6,7];
// arr.forEach(Function printVal(val){
//   console.log(val);
// });
// let arr = [1, 2, 3, 4, 5, 6, 7];
// arr.forEach(function printVal(val) {
//   console.log(val);
// });
// let arr = ["lorlai", "zarate", "karachi", "quatte"];
// arr.forEach((val, idx, arr) => {
//   console.log(val.toUpperCase(), idx, arr);
// });

// let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// nums.forEach((nums) => {
//   console.log(nums ** 2);
// // });
// let nums = [67, 52, 39, 60];
// let newArr = nums.map((val) => {
//   return val * val;
// });
// console.log(newArr);
// let arr = [1, 2, 3, 4, 5];
// let evenArr = arr.filter((val) => {
//   return val % 2 === 0;
// });
// console.log(evenArr);
// let arr = [-0.1, , 0.1, 1, 2, 3, 4, 5, 10];
// const output = arr.reduce((res, curr) => {
//   return res < curr ? res : curr;
// });
// console.log(output);
// let marks = [99, 90, 93, 80, 30, 94, 50];
// let toppers = marks.filter((val) => {
//   return val >= 90;
// });
// console.log(toppers);
// let n = prompt("Enter a numbers");
// let arr = [];
// for (let i = 1; i <= n; i++) {
//   arr[i - 1] = i;
// }
// console.log(arr);

// let sum = arr.reduce((res, curr) => {
//   return res + curr;
// });
// console.log(sum);
// console.log(window);
// window.alert("Hello world");
// window.confirm("Are you sure you want to continue?");
// window.prompt("Enter your name");
// console.log(document);
// console.log("helloworld");
// window.console.log("Hello2");
// console.dir(window.document);
// console.dir(document.body);
// console.log(document.body);
// console.dir(document.title);\
// console.log(document.body);
// let heading= document.gettElementById("heading").innerHTML = "Hello World";
// let heading = document.getElementById("heading");
// console.log(heading);
// let elements = document.querySelector("p");
// console.dir(elements);
// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + " from new world student";
// let h2s = document.querySelectorAll("h2");
// let divs = document.querySelectorAll(".box");
// for (div of divs) {
//   console.log(div.innerText);
// }
// console.log(divs[0]);
// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 3";
// let div = document.querySelector("div");
// console.log(div);
// let id = div.getAttribute("id");
// console.log(id);

// let para = document.querySelector("p");
// console.log(para.getAttribute("class")
// let div = document.querySelector("div");
// div.style.backgroundColor = "red";
// div.style.visibility = "hidden";
// div.style.fontSize = "28px";
// div.innerText = "Hello!";
// div.style.visibility = "hiddent";
// let newBtn = document.createElement("button");
// newBtn.innerText = "Click me";
// console.log(newBtn);
// let div = document.querySelector("div");
// div.after(newBtn);
// let newBtn = document.createElement("button");
// newBtn.innerText = "Click me!";
// newBtn.style.color = "white";
// newBtn.style.backgroundColor = "red";
// document.querySelector("body").prepend(newBtn);
// let btn1 = document.querySelector("#Btn1");
// Btn1.onclick = (evt) => {
//   console.log(evt);
//   console.log(evt.type);
//   console.log(evt.target);
//   console.log(evt.clientX, evt.clientY);
// };
// let div = document.querySelector("div");
// div.onmouseover = (evt) => {
//   console.log("your are inside div");
//   console.log(evt);
//   console.log(evt.type);
//   console.log(evt.target);
//   console.log(evt.clientX, evt.clientY);
// };
// let Btn1 = document.querySelector("#Btn1");
// Btn1.addEventListener("click", () => {
//   console.log("button1 was clicked");
// });
// let div = document.querySelector("div");
// Qno 1 ;
// let modeBtn = document.querySelector("#mode");
// let currMode = "light";
// modeBtn.addEventListener("click", () => {
//   if (currMode === "light") {
//     currMode = "dark";
//     document.querySelector("body").style.backgroundColor = "black";
//   } else {
//     currMode = "light";
//     document.querySelector("body").style.backgroundColor = "white";
//   }
//   console.log(currMode);
// });
// console.log("Hello words");
//
//
//
//
//
//
//
//
// ............................
// ......
//  =========gaming apps =======
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgConntainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turn0 = true;
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
const resetGame = () => {
  true0 = true;
  inabledBoxes();
  msgConntainer.classList.add("hide");
};
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turn0) {
      box.innerText = "0";
      (box.innerText = "0"), (turn0 = false);
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});
const disabledBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const inabledBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
    box.innerText = "";
  }
};
const showWinner = (winner) => {
  msg.innerText = "Congratulations, Winner is ${winner}";
  msgConntainer.classList.remove("hide");
  disabledBoxes();
  inabledBoxes();
};
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        console.log("winner", pos1Val);
        showWinner(pos1Val);
      }
    }
  }
};
newGameBtn.addEventListener("click", resetGame);
resGameBtn.addEventListener("click", resetGame);
