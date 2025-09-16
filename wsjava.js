// let userCh = prompt("Enter the values:---");
// switch (userCh) {
//   case "red":
//     console.log("Stop!  The light is red");
//     break;
//   case "yellow":
//     console.log("Get reay ot stop! the light is yellow");
//     break;
//   case "gree":
//     console.log("Get ready to go ");
//     break;
//   default:
//     console.log("That is a worng number");
// }
// let num1 = Number(prompt("Enter the first number"));
// let opt = prompt("Enter ther opt");
// let num2 = Number(prompt("enter the second number"));
// if (opt == "+") {
//   console.log(num1 + num2);
// } else if (opt == "-") {
//   console.log(num1 - num2);
// }
//
// for (let s = 1; s <= 10; s++) {
//   console.log(s, "Ajab khan");
// }
//  tables print prgramming
// for (let i = 1; i <= 10; i++) {
//   console.log("2", "=", i, "x", i * 2);
// }
// for (let n = 10; n >= 1; n--) {
//   if (n == 6) {
//     break;
//   }
//   console.log(n);
// }
// for (let n = 1; n <= 50; n++) {
//   if (n % 5 == 0) {
//     continue;
//   }
//   console.log(n);
// }
// for (let i = 1; i <= 5; i++) {
//   document.write("*");
// }
// for (let row = 1; row <= 5; row++) {
//   for (let r = 1; r <= 5; r++) {
//     document.write("*");
//   }
//   document.write("<br/>");
// }
// for (let r = 5; r >= 1; r--) {
//   for (let i = 1; i <= r; i++) {
//     document.write("*");
//   }
//   document.write("<br/>");
// }

// for (let ra = 1; ra <= 5; ra++) {
//   for (let i = 1; i <= ra; i++) {
//     document.write(i);
//   }
//   document.write("<br/>");
// }

// let w = 1;
// while (w <= 10) {
//   console.log(w, "Ajab khan ");
//   document.write(w, "Yasoo");

//   w++;
// }
// let r = 1;
// while (r <= 10) {
//   console.log(r, "*");
//   document.write(r, "*");
//   r++;
// }
// let i = 1;
// do {
//   console.log(i);
//   document.write(i);
//   i++;
// } while (i <= 10);
// array
// let l = [1, 2, 3, 4, 3, 33, 5, 7, 53, 90];
// console.log(l);
// console.log(l[1]);

// let n = Array("Ajab", 89, 9, 87, "Yas");
// console.log(n[4]);
// let ml = [10, 22, 30, 21, [40, 50, 98, 70]];
// console.log(ml[(4)[1]]);
// document.write(ml[(4)[1]]);

// let t = p.length;
// console.log(t);
// for (let i = 0; i < t; i++) {
//   console.log(i, p[2]);
// }
// let p = [1, 2, 3, 4, 5, 6, 3, 43, 45];
// for (let v of p) {
//   console.log(v, p[v]);
// }

// let l = [10, 20, 30, 40, 50];
// l.push(99);
// console.log(l);
// let m = [...l];
// m.push(100);
// console.log(l);
// console.log(m);

// let l = [11, 22, 33, 44, 55, 66, 77];
// console.log(l.includes(99));
// let l = [99, 33, 22, 11, 77];
// let l1 = [99, 88, 89, "Yasoo", "ABC"];
// let newArray = l1.concat(l);
// console.log(newArray);
// document.write(newArray);
// let l = [11, 22, 33, 44, 54, 65, 43];
// let newArray = l.slice(0, 2);
// console.log(newArray);
// let l = [10, 20, 30, [40, 50, 60], 10, 23, 43, [40, 59, 70]];
// let newArray = l.flat();
// console.log(newArray);
// document.write(newArray);
// let a = [10, 20, 304, 40, 56];
// console.log(a);
// a[2] = 30;
// console.log(a);
// ###########----------:   Function in JAvaScrip ####3-----
// what is a function
// function disname() {
//   console.log("Welcome to WS");
// }
// disname();
// function adddata(a, b) {
//   console.log(a + b);
// }
// adddata(10, 20);
// adddata(20, 40);
// function addData(a, b) {
//   return a + b;
//   //   console.log(a + b);
// }
// let output = addData(20, 30);
// console.log(output);
// let n = Number(22.4);
// console.log(n);
// let add = () => console.log("Welcome");
// add();
// let number = (a, b) => a * b;
// let c = number(99, 34);
// console.log(c);
// let obj = {
//   cname: "AY",
//   name: "PAk",
//   cinfo: function () {
//     console.log(this);
//   },
// };
// obj.cinfo();
// let displayData = (res) => {
//   return res;
// };
// let sumData = (num1, num2, result) => {
//   return result(num1 + num2);
// };
// let output = sumData(20, 40, displayData);
// console.log(output);
// document.write(output);
// let l = [10, 20, 30, 40, 50];
// let finalAns = l.map((v, i) => v + 10);
// console.log(finalAns);
// let l = [2, 4, 5, 3, 8, 6, 9, 10, 12, 11, 14, 13, 15];
// let filterData = l.filter((v, i) => v % 2 == 0);
// console.log(filterData);
// console.log(l.length);
// let l = [2, 4, 5, 3, 8, 6, 9, 10, 12, 11, 14, 13, 15];
// let finalAns = l.reduce((total, v, i) => total + v);
// console.log(finalAns);
// #$#$$##$#$#$#$$$$$$$$$$###########$$$$$$$$$$$$$$###########
// Document Object Model        --===:  DOM
// let heading = document.getElementById("heading");
// let par = document.getElementById("output");
// console.log(heading.innerText);
// console.log(heading.innerHTML);
// par.innerText = heading.innerText;
// let password = document.getElementById("pass");
// let btn = document.getElementById("btn");
// function showHidePassworf() {}
// if (btn.innerHTML == "show") {
//   password.type = "text";
//   btn.innerHTML = "hide";
// } else {
//   password.type = "password";
//   btn.innerHTML = "hide";
// }
// let btn = document.querySelector("button");
// let allInput = document.querySelectorAll(".input");
// btn.addEventListener("click", () => {
//   let input1Value = allInput[0].value;
//   let input2Value = allInput[1].value;
//   console.log(input1Value, input2Value);
// });
// let btn = document.querySelector("button");
// let allBoxes = document.getElementsByClassName("main");
// btn.addEventListener("click", function () {
//   for (let items of allBoxes) {
//     items.style.background = "red";
//     console.log(items.innerHTML);
//   }
// allBoxes[0].style.backgroundColor = "yellow";
// allBoxes[1].style.backgroundColor = "red";
// allBoxes[2].style.backgroundColor = "green";
// allBoxes[3].style.backgroundColor = "pink";
// });
// let btn = document.querySelector("button");
// let modal = document.querySelector(".modal");
// let closeIcon = document.querySelector(".modal h2 span");
// btn.addEventListener("click", () => {
//   modal.classList.add("showModal");
// });
// closeIcon.addEventListener("click", () => {
//   modal.classList.remove("showModal");
// });
// console.log(window.document);
// let headingElement = document.getElementById("heading");
// let resElement = document.getElementById("res");
// console.log(headingElement.innerHTML);
// console.log(headingElement.innerText);
// resElement.innerHTML = headingElement.innerText;
// let pAllTage = document.getElementsByTagName("p");
// console.log(pAllTage[1].innerHTML);
// let pAllTag = document.getElementsByClassName("para");
// console.log(pAllTag[0].innerHTML);
// let headingElement = document.querySelector("h1");
// console.log(headingElement.innerText);
// let heading3 = document.getElementById("heading3");
// console.log(heading3.innerText);
// let heading = document.querySelectorAll("p");
// console.log(heading);
// heading.forEach((item, index) => {
//   console.log(index);
//   console.log(item.innerHTML);
// });
// console.log(heading[0]);
// console.log(heading[2].innerText);
// function showData() {
//   alert("Data saved successfully");
// }
// let btn = document.querySelector("button");
// btn.addEventListener("click", function () {
//   alert("Data saved successfully");
// });
// let btn = document.querySelector("button");
// let input = document.querySelector("input");
// btn.addEventListener("click", function () {
//   if (input.type === "password") {
//     input.type = "text";
//     btn.innerText = "Hide";
//   } else {
//     input.type = "password";
//     btn.innerText = "Show";
//   }
// });
// let btn = document.querySelector("button");
// let input = document.querySelector("input");
// btn.addEventListener("click", () => {
//   if (btn.innerHTML == "show") {
//     input.type = "text";
//     btn.innerHTML = "hide";
//   } else {
//     input.type = "password";
//     btn.innerHTML = "show";
//   }
// });
let btn1 = document.querySelector("#css");
let para = document.querySelector("p");
btn1.addEventListener("click", () => {
  para.style.color = "red";
  para.style.backgroundColor = "yellow";
});
let btn2 = document.querySelector("#addClass");
btn2.addEventListener("click", () => {
  para.classList.add("paramodel");
});
let btne3 = document.querySelector("#removeClass");
btne3.addEventListener("click", () => {
  para.classList.remove("paramodel");
});
let btn4 = document.querySelector("#ToggleClass");
btn4.addEventListener("click", () => {
  para.classList.toggle("paramodel");
});
