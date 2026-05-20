// let sum = document.querySelector(".sum");
// let number1 = 32;
// let number2 = 450;
// function getSum(number1, number2) {
//   console.log(number1 + number2);
// }
// let sum1 = number1 + number2;
// // getSum(number1, number2);

// sum.textContent = sum1;

// let age1 = 10;
// let age2 = 19;
// if (age1 > 18) {
//   console.log("srulwlovani");
// } else {
//   console.log("arasrulwlovani");
// }
// let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// function isEven(num) {
//   return num % 2 === 0;
// }

// for (let i = 0; i < arr.length; i++) {
//   if (isEven(arr[i])) {
//     console.log(arr[i]);
//   }
// }
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }
// const button = document.querySelector(".btn");

// button.addEventListener("click", (e) => {
//   e.preventDefault();
//     console.log("hi click me");
//     alert(4444)
//     prompt(5555)
//     confirm(6666)
// });
const nameInput = document.querySelector(".nameInput");
// nameInput.addEventListener("input", () => {
//     console.log(nameInput.value);
// });

// const arr = [
//   "ana",
//   "nika",
//   "elene",
//   "diana",
//   "avtandili",
//   "nini",
//   "levani",
//   "nugzari",
//   "qetevani",
//   "zura",
//   "teona",
// ];
// let newArr = [];
// for (let i = 0; i <= arr.length; i++) {
//   if (arr[i].length > 5) {
//     console.log(arr[i]);
// newArr.push(arr[i])
//   }
// }
// console.log(newArr)

// arr.push('natia')
// console.log(arr)
// arr.unshift("natia");
// console.log(arr);

// arrOfAges = [15, 12, 25, 18, 20, 19, 34, 45, 17];
// arrOfAges.forEach((item) => {
//   if (item > 18) {
//     console.log(item);
//   }
// });
// const newAges = arrOfAges.filter((item) => item > 18);
// console.log(newAges);

// const arr1 = [-2, 0, 5, 9, 1];
// const arr2 = [6, 3, -4, 10, 7];
// const arr3 = [...arr1, ...arr2];
// console.log(arr3);

// arr3.sort((a, b) => a - b);
// console.log(arr3);

// let currentTime = new Date();
// console.log(currentTime);
// const day = currentTime.getDate();
// console.log(day);
// const month = currentTime.getMonth() + 1;
// console.log(month);
// const year = currentTime.getFullYear();
// console.log(year)

// const name = "gocha";

// console.log(name.toUpperCase());

// window.addEventListener("load", () => {
//   console.log("loaded");
// });

const interval = setInterval(() => {
  for (i = 1; i <= 10; i++) {
    console.log(i);
    clearInterval(interval);
  }
}, 1000);

const timeOut = setTimeout(() => {
  console.log("hi");
}, 5000);

const container = document.getElementById("container");
// console.log(container);
// const circle = document.querySelector(".circle");
// console.log(circle);
// const select = document.querySelectorAll(".select");
// console.log(select);
// select.forEach((element) => {
//   console.log(element.innerHTML);
// });
// container.style.backgroundColor = "grey";
// select.forEach((span) => {
//   span.style.fontSize = "30px";
// });
// circle.classList.add("round");
// circle.setAttribute("class", "round");

const paragraph = document.createElement("p");
console.log(paragraph);
paragraph.textContent = "this is paragraph";
paragraph.style.color = "red";
container.append(paragraph);

paragraph.addEventListener("click", () => {
  console.log("success");
});

nameInput.addEventListener("blur", () => {
  console.log("it is blur");
});
const post = {
  userId: 36,
  id: 100,
  title: "this is title",
  body: "jghdfiuyfukyfvkjhv yufuyfuy",
};

async function userPost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(post),
    });

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
userPost();



async function getPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", {
      
    });

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
getPosts();
