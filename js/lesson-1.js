// Завдання 1:

// // Запропонуйте користувачу ввести число за допомогою prompt().
// // Збережіть введене значення у змінну number.
// // Перевірте, чи дорівнює змінна number числу 10:
// //    Якщо так - виведіть повідомлення 'Вірно' у alert().
// //    Якщо ні - виведіть 'Невірно'.

// // Підказка: prompt завжди повертає рядок (String), тому перед перевіркою
// // перетворіть значення на число за допомогою Number().

// const number = Number(prompt('Введіть число'));

// alert(number === 10 ? 'Вірно' : 'Невірно');

// Завдання 2:

// // У змінній min лежить випадкове число від 0 до 59.
// // Визначте, в яку чверть години потрапляє
// // це число (у першу, другу, третю чи четверту).
// // Виведіть в alert відповідне повідомлення, наприклад:
// // "10 входить в першу чверть"

// const min = Math.floor(Math.random() * (59 - 0) + 0);
// if (min < 15) {
//     alert(`${min} входить в першу чверть`)
// } else if (min < 30) {
//     alert(`${min} входить в другу чверть`)
// } else if (min < 45) {
//     alert(`${min} входить в третю чверть`)
// } else {
//     alert(`${min} входить в четверту чверть`)
// }

// Завдання 3:

// // Змінна num може набувати 4 значення: '1', '2', '3' або '4'
// // (запитуй це значення у користувача через prompt).
// // Якщо вона має значення '1', то у змінну result запишіть 'зима',
// // якщо має значення '2' - 'весна' і так далі.
// // Розв'яжіть завдання через switch-case.
// // Не забудьте про дефолтне значення, на випадок, якщо користувач
// // введе в prompt щось інше. В такому випадку result має набувати значення:
// // "Вибачте, але ви маєте ввести значення від 1 до 4 включно".
// // Значення змінної result виведіть в консоль.

// let num = Number(prompt('Введіть число від 1 до 4 включно'));
// let result = ""
// switch (num) {
//     case 1:
//         alert('Зима');
//         result = 'Зима';
//         break;
//     case 2:
//         alert('Весна');
//         result = 'Весна';
//         break;
//     case 3:
//         alert('Літо');
//         result = 'Літо';
//         break;
//     case 4:
//         alert('Осінь');
//         result = 'Осінь';
//         break;
//     default:
//         alert('Вибачте, але ви маєте ввести значення від 1 до 4 включно');
//         result = 'Вибачте, але ви маєте ввести значення від 1 до 4 включно';
// }
// console.log(result);


// Завдання 4:

// // Отримуйте від користувача число (кількість хвилин) через prompt
// // і виводьте у консоль рядок у форматі годин та хвилин.
// // Приклад: користувач вводить в prompt '70' -> в консолі відобразиться '01:10'.
// // Корисне посилання для відображення годин та хвилин у потрібному форматі ('01' замість '1'):
// // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart#examples

// const num = prompt(`Введіть числом кількість хвилин`);
// const hours = Math.floor(num / 60).toString().padStart(2, "0");
// const min = (num % 60).toString().padStart(2, "0");
// console.log(`${hours}:${min}`);


// Завдання 5:

// // Напишіть код, який запитуватиме у користувача
// // логін за допомогою prompt і виводить результат в консоль браузера


// // Після цього додайте перевірку введеного користувачем значення:
// // Якщо відвідувач вводить "Адмін",
// // то prompt запитує пароль (не забудьте зберігти його у змінну для подальшої перевірки).
// // Якщо нічого не ввели або натиснули Cancel,
// // Вивести в alert строку "Скасовано"
// // В іншому випадку вивести в alert рядок "Я вас не знаю"

// const login = prompt(`Enter your login`);
// console.log(login);
// let password;
// if (login === "Адмін") {
//     password = prompt(`Enter your password`);
//     if (password === "Я головний") {
//         alert("Добрий день!");
//     } else {
//         alert("Невірний пароль!");
//     }
// } else if (login === "" || login === null) {
//     alert("Скасовано");
// } else {
//     alert("Я вас не знаю");
// }

// // Пароль перевіряти так:
// // Якщо введено пароль "Я головний",
// // то вивести в alert рядок "Добрий день!",
// // в іншому випадку вивести в alert рядок "Невірний пароль!"


// Завдання 6:

// // Використайте цикл while, щоб вивести в console всі числа від 0 до 20 включно.

// let num = 0;
// while (num <= 20) {
//     console.log(num);
//     num += 1;
// }

// Завдання 7:

// // Напишіть функцію getNumbers(min, max), що приймає 2 параметри -
// // мінімальне і максимальне число відповідно.
// // Напишіть цикл всередині функції, який виводить у консоль
// // всі числа від max до min за спаданням.
// // Окрім цього, підрахуйте суму всіх парних чисел в цьому циклі
// // і поверніть її з функції.

// function getNumbers(min, max) {
//     let sum = 0;
//     for (let i = max; i >= min; i-=1) {
//         console.log(i);
//         if (i % 2 === 0) {
//             sum += i;
//         }
//     }
//     return sum;
// }

// console.log(getNumbers(1, 10));


// Завдання 8:

// // Напишіть функцію min(a, b), яка приймає 2 числа і повертає меньше з них.
// // Потрібно додати перевірку, що функція отримує саме числа, в іншому випадку
// // повертати з функції рядок - 'Not a number!'.

// function min(a, b) {
//     if (typeof a !== 'number' || typeof b !== 'number') {
//         return 'Not a number!';
//     }
//     if (a > b) {
//         return b;
//     } else {
//         return a;
//     }
// }
// console.log(min(7, 5));

// Завдання 9:

// // Напишіть функцію isAdult(age), яка  приймає число - вік користувача і повертає true,
// // якщо параметр age більше чи дорівнює 18.
// // В іншому випадку вона запитує підтвердження через confirm
// // і повертає його результат (true/false).

// function isAdult(age) {
//     if (typeof age !== 'number') {
//         return 'NaN';
//     }
//     if (age >= 18) {
//         return true;
//     } else {
//         return confirm('Підтвердіть що ви повнолітні');
//     }
// }
// console.log(isAdult(17));


// Завдання 10:

// // Напишіть функцію fizzBuzz(num), яка приймає число і перевіряє кожне число від 1 до num:
// // Якщо число ділитися  без остачі на 3 - виводить в консоль 'fizz',
// // якщо ділиться  без остачі на 5 - виводить в консоль 'buzz',
// // якщо ділиться  без остачі і на 3, і на 5 - виводить в консоль 'fizzbuzz'.

// function fizzBuzz(num) {
//     for (let i = 1; i <= num; i++) {
//         if (i % 3 === 0 && i % 5 === 0) {
//             console.log(i, `fizzbuzz`);
//         } else if (i % 3 === 0) {
//             console.log(i, `fizz`);
//         } else if (i % 5 === 0) {
//             console.log(i, `buzz`);
//         } 
//     }
// }

// fizzBuzz(30);
































// function makePizza(pizzaName, callback) {
//   console.log(`Pizza ${pizzaName} is being prepared, please wait...`);
//   callback(pizzaName);
// }

// makePizza("Royal Grand", function deliverPizza(pizzaName) {
//   console.log(`Delivering pizza ${pizzaName}`);
// });

// makePizza("Ultracheese", function eatPizza(pizzaName) {
//   console.log(`Eating pizza ${pizzaName}`);
// });


// function changeEven(numbers, value) {
//   const newArray = Array.from(numbers);
//   for (let i = 0; i < newArray.length; i += 1) {
//     if (newArray[i] % 2 === 0) {
//      newArray[i] = newArray[i] + value;
//     }
//     }
//     console.log(numbers);
//   return newArray;
// }
// console.log(changeEven([1, 2, 3, 4, 5], 10));




// const players = [
//   { name: "Mango", playtime: 1270, gamesPlayed: 4 },
//   { name: "Poly", playtime: 469, gamesPlayed: 2 },
//   { name: "Ajax", playtime: 690, gamesPlayed: 3 },
//   { name: "Kiwi", playtime: 241, gamesPlayed: 1 },
// ];
// const totalAveragePlaytimePerGame = players.reduce((prev, element) => {
//   return element.playtime / element.gamesPlayed + prev;
// }, 0);

// console.log(totalAveragePlaytimePerGame);

// const books = [
//   {
//     title: "The Last Kingdom",
//     author: "Bernard Cornwell",
//     rating: 8.38,
//   },
//   {
//     title: "Beside Still Waters",
//     author: "Robert Sheckley",
//     rating: 8.51,
//   },
//   {
//     title: "The Tell-Tale Heart",
//     author: "Edgar Allan Poe",
//     rating: 7.75,
//   },
//   { title: "Redder Than Blood", author: "Tanith Lee", rating: 7.94 },
//   {
//     title: "The Dreams in the Witch House",
//     author: "Howard Lovecraft",
//     rating: 8.67,
//   },
// ];
// const MIN_BOOK_RATING = 8;

// const names = books
//     .filter(book => book.rating > MIN_BOOK_RATING)
//     .map(book => book.author)
//     .toSorted((a, b) => a.localeCompare(b));

// console.log(names);