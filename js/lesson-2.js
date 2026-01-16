// Завдання 1:

// // Створіть масив styles з елементами 'jazz' і 'blues'
// // Додайте до кінця масиву елемент 'rock-n-roll' за допомогою відповідного методу масивів
// // Знайдіть елемент 'blues' у масиві та замініть його на 'classic', використовуючи JavaScript-код

// // Напишіть функцію logItems(array), яка приймає масив як аргумент
// // і виводить у консоль кожен його елемент у форматі:
// // "<номер елемента> - <значення елемента>".
// // Використайте цикл for для перебору елементів масиву.
// // Нумерація елементів повинна починатися з 1 (а не з 0).

// let styles = ['jazz', 'blues'];
// styles.push('rock-n-roll');
// styles = styles.map(style => {
//     if (style === 'blues') {
//         return 'classic';
//     } return style;
// });
// console.log(styles);

// function logItems(array) {
//     for (let i = 0; i < array.length; i++) {
//         console.log(`${i+1} - ${array[i]}`);
//     }
// }
// console.log(logItems(styles));

// Завдання 2:

// // Напишіть функцію checkLogin(array), яка:
// // Приймає масив логінів як аргумент.
// // Запитує ім'я користувача через prompt.
// // Перевіряє, чи є введене ім'я у переданому масиві.
// // Якщо ім'я є в масиві - виводить повідомлення через alert: "Welcome, <name>!"
// // Якщо ім'я відсутнє - виводить повідомлення: "User not found".

// const logins = ["Peter", "John", "Igor", "Sasha"];

// function checkLogin(array) {
//     const name = prompt('Як тебе звати?');
//     if (array.includes(name)) {
//         alert(`Welcome, ${name}!`);
//     } else {
//         alert("User not found");
//     }
// };

// console.log(checkLogin(logins));

// Завдання 3:

// // Напишіть функцію caclculateAverage(),
// // яка приймає довільну кількість
// // аргументів і повертає їхнє середнє значення.
// // Додайте перевірку, що аргументи - це числа.

// function calculateAverage() {
//     let sum = 0;
//     let count = 0;
//     for (let i = 0; i < arguments.length; i++) {
//         if (typeof arguments[i] === `number` && !isNaN(arguments[i])) {
//             sum += arguments[i];
//             count++;
//         }
//     }
//     let avg = sum / count;
//     return avg;
// };
// console.log(calculateAverage(1, 2, 3, 4, 5, 6, 7, 8, 9));


// Завдання 4:

// // Напишіть функцію, яка сумуватиме сусідні числа
// // і пушитиме їх в новий масив.

// const someArr = [22, 11, 34, 5, 12, 13, 14, 15];

// function neighbours(array) {
//     let newArr = [];
//     for (let i = 0; i < array.length - 1; i++) {
//         newArr.push(array[i] + array[i + 1]);
//     }
//     return newArr;
// }
// console.log(neighbours(someArr));


// // уточнення: складати необхідно перше число з другим, потім друге - з третім,
// // третє - з четвертим і так до кінця.
// // В результаті функція має повертати масив [33, 45, 39, 17, 25, 27, 29].

// Завдання 5:

// // Напишіть функцію findSmallestNumber(numbers),
// // яка шукає найменше число в масиві.
// // Додайте перевірку, що функція отримує саме масив, і
// // якщо функція отримує масив - поверніть з функції найменше число,
// // в іншому випадку - поверніть 'Sory, it is not an array!'.

// const numbers = [2, 5, 35, 56, 12, 24, 7, 80, 3];

// function findSmallestNumber(arr) {
//     if (!Array.isArray(arr)) {
//         return 'Sorry, it is not an array!';
//     } else {
//         return Math.min(...arr);
//     }
// };

// console.log(findSmallestNumber(numbers));


// Завдання 6:

// // Напишіть функцію findLongestWord(string), яка
// // приймає довільний рядок, що складається лише зі слів, розділених
// // пробілами (параметр string), і повертатиме найдовше слово у реченні.

// // Скористайтесь цим прикладом виклику функції для перевірки її роботи:

// function findLongestWord(string) {
//     const split = string.split(" ");
//     let biggest = "";
//     for (let i = 0; i < split.length; i++) {
//         let word = split[i];
//         if (split[i].length > biggest.length) {
//             biggest = split[i];
//         }
//     }
//     return biggest;
// }

// console.log(findLongestWord("London is the capital of Great Britain")); // 'capital'

// Завдання 7:

// // Напишіть скрипт, який для об'єкту user, послідовно:
// // 1 - додасть поле mood зі значенням 'happy',
// // 2 - замінить hobby на 'skydiving',
// // 3 - замінить значення premium на false,
// // 4 - виведе зміст об'єкта user у форматі
// // '<ключ>:<значення>' використовуя Object.keys() та for...of

// const user = {
//     name: "John",
//     age: 20,
//     hobby: "tenis",
//     premium: true,
// };
  
// user.mood = "happy";
// user.hobby = "skydiving";
// user.premium = false;
// for (const element of Object.keys(user)) {
//     console.log(`${element}: ${user[element]}`);
// };


// Завдання 8:

// // Є об'єкт, в якому зберігаються зарплати команди
// // Напишіть код для додавання усіх зарплат та
// // збережіть його результат в змінній sum.
// // Якщо об'єкт salaries пустий, то результат має бути 0

// const salaries = {
//     Mango: 100,
//     Poly: 160,
//     Ajax: 1470,
//   };

// let sum = 0;

// for (const element of Object.values(salaries)) {
//     sum += element;
// }

// console.log(sum);


// Завдання 9:

// // Створіть об'єкт calculator з наступними методами:
// // read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// // sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// // mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// // винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// // Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// // методи sum і mult мають повертати рядок 'No such propeties'

// const calculator = {
//     read(a, b) {
//         this.a = a;
//         this.b = b;
//         return this;
//     },
//     exist() {
//         return this.hasOwnProperty('a') && this.hasOwnProperty('b')
//     },
//     sum() {
//         if (this.exist()) {
//             const sum = `${this.a} + ${this.b} = ${this.a + this.b}`;
//             let sumEl = document.querySelector(`#sum`);
//             sumEl.innerHTML = sum;
//             return `${this.a} + ${this.b} = ${this.a + this.b}`;
//         } else {
//             return 'No such propeties';
//         }
//     },
//     min() {
//         if (this.exist()) {
//             const min = `${this.a} - ${this.b} = ${this.a - this.b}`;
//             let minEl = document.querySelector(`#min`);
//             minEl.innerHTML = min;
//             return `${this.a} - ${this.b} = ${this.a - this.b}`;
//         } else {
//             return 'No such propeties';
//         }
//     },
//     mult() {
//         if (this.exist()) {
//             const mno = `${this.a} * ${this.b} = ${this.a * this.b}`;
//             let mnoEl = document.querySelector(`#mno`);
//             mnoEl.innerHTML = mno;
//             return `${this.a} * ${this.b} = ${this.a * this.b}`;
//         } else {
//             return 'No such propeties';
//         }
//     },
//     div() {
//         if (this.exist()) {
//             const div = `${this.a} / ${this.b} = ${this.a / this.b}`;
//             let divEl = document.querySelector(`#div`);
//             divEl.innerHTML = div;
//             return `${this.a} / ${this.b} = ${this.a / this.b}`;
//         } else {
//             return 'No such propeties';
//         }
//     }
// }

// calculator.read(Number(prompt(`Введіть перше число`)), Number(prompt(`Введіть друге число`)));
// console.log(calculator.sum());
// console.log(calculator.min());
// console.log(calculator.mult());
// console.log(calculator.div());


// Завдання 10:

// // Напишіть функцію calcTotalPrice(fruits, fruitName),
// // яка приймає массив об'єктів (fruits) і рядок з назвою фрукта (fruitName).
// // Функція рахує і повертає загальну вартість фрукта
// // з таким ім'ям, ціною та кількістю з об'єкта.

// // Зверніть увагу, що в масиві може бути кілька обʼєктів з однаковою 
// // назвою фрукта, це також треба урахувати.

// const fruits = [
//     { name: "Яблуко", price: 45, quantity: 7 },
//     { name: "Апельсин", price: 60, quantity: 4 },
//     { name: "Банан", price: 125, quantity: 8 },
//     { name: "Груша", price: 350, quantity: 2 },
//     { name: "Виноград", price: 440, quantity: 3 },
//     { name: "Банан", price: 125, quantity: 3 },
// ];

// function calcTotalPrice(fruits, fruitName) {
//     const filter = fruits.filter(fruit => fruit.name === fruitName);
//     let sum = 0;
//     for (const fruit of fruits) {
//         if (fruitName === fruit.name) {
//             sum += fruit.price * fruit.quantity;
//         };
//     }
//     return `Увесь запас товару '${fruitName}' коштує ${sum}`;
// }
// console.log(calcTotalPrice(fruits, "Банан"));
