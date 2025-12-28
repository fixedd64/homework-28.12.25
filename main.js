// 1
/*
    Выведите модальное окно с сообщением - "Hello World"
    Выведите модальное окно с сообщением - "Hi World"
*/

// alert("Hello, World!");

// alert("hi World");





// 2
//     Создайте переменные с соответсвующими именами и запросите у пользователя подтверждение с помощью модального окна  

// let isAge = confirm("Are you 18 years old?");
// let isDekivery = confirm("Do you want delivery?");
// let isCar = confirm("Do you have a car?");

// console.log(isAge);
// console.log(isDekivery);
// console.log(isCar);





// 3
// Запросите у пользователя ввод следующей информации, сохранив в соответствующие переменные:

// prompt  ("What is your name?");

// prompt  ("How old are you?");

// prompt  ("Where do you live?");


// 4 
//  Создайте переменную "email", запросите у пользователя ввод почты, значение по умолчанию "test@example.com". 
//  Выведите в консоль значение переменной и тип переменной.
//  При отмене переменная "email" будет содержать значение null

// let email = prompt("Enter your email:", "test@example.com");
// console.log("Your email:", email);





// 5
/*
    Создайте переменную "x", Запросите у пользователя ввод числа, значение по умолчанию 0. 
    Выведите в консоль значение переменной и тип переменной.
*/

// let x = prompt("Enter the number:", 0);
// console.log("The number entered is:", x);
// console.log("The type of the entered value is:", typeof +x);






// // 6
/*
    Создайте переменную "x", Запросите у пользователя ввод числа, значение по умолчанию 0. 
    Выведите в консоль значение переменной и тип переменной.
    !!! Убедитесь, что значение переменной является числом относится к типу данных - number.
*/

// let x = +prompt("Enter the first number:", 0);
// console.log("First number:", x,  "Type:", typeof x);






// 7
/*
    Создайте переменные "x" и "y", запросите у пользователя ввод чисел, значение по умолчанию 0. 
    Выведите в консоль результаты арифметисеких операция (+, -, *, /) по отдельности

    Пример:
        Введенные значения: 5, 4

    Результаты: 
    5 + 4 = 54
    5 - 4 = 1
    5 * 4 = 20
    5 / 4 = 1.25
*/

// let x = prompt("Enter the first number:", 0);
// let y = prompt("Enter the second number:", 0);

// // let x = "5";
// // let y = "4";

// let sum = x + y;
// let sub = x - y;
// let mul = x * y;
// let div = x / y;

// console.log(x + " + " + y + " = " + sum);
// console.log(x + " - " + y + " = " + sub);
// console.log(x + " * " + y + " = " + mul);
// console.log(x + " / " + y + " = " + div);
// // debugger;

// console.log(`${x} + ${y} = ${sum}`);
// console.log(`${x} - ${y} = ${sub}`);
// console.log(`${x} * ${y} = ${mul}`);
// console.log(`${x} / ${y} = ${div}`);

// let x = +prompt("Enter the first number:", 0);
// let y = Number(prompt("Enter the second number:", 0));

// console.log(x, typeof x);
// console.log(y, typeof y);

// // let x = "5";
// // let y = "4";

// let sum = x + y;
// let sub = x - y;
// let mul = x * y;
// let div = x / y;

// console.log(x + " + " + y + " = " + sum);
// console.log(x + " - " + y + " = " + sub);
// console.log(x + " * " + y + " = " + mul);
// console.log(x + " / " + y + " = " + div);
// // debugger;

// console.log(`${x} + ${y} = ${sum}`);
// console.log(`${x} - ${y} = ${sub}`);
// console.log(`${x} * ${y} = ${mul}`);
// console.log(`${x} / ${y} = ${div}`);





// 8
/*
    Создайте переменные "x" и "y", запросите у пользователя ввод чисел, значение по умолчанию 0. 
    Выведите в консоль результаты арифметисеких операция (+, -, *, /) по отдельности .

    !!! Убедитесь, что значения переменных явл числами, относяться к типу данных number

    Пример:
        Введенные значения: 5, 4

    Результаты: 
        5 + 4 = 54
        5 - 4 = 1
        5 * 4 = 20
        5 / 4 = 1.25


    Сравните результаты с примером выше

    Дополнительно:
    
    Разбейте код, переменнные которые содержат введеные данные и переменные которые хранят преобразованные данные в число
*/

// let x = +prompt("Enter the first number:", 0);
// let y = +prompt("Enter the second number:", 0);
// let sum = x + y;
// let product = x * y;
// let difference = x - y;
// let quotient = x / y;
// console.log("Sum:", sum);
// console.log("Product:", product);
// console.log("Difference:", difference);
// console.log("Quotient:", quotient);


// 9

/*
    Создайте переменные "product1", "product2", "product3", которые хранят имя продукта: "apple", "banana", "orange"

    Создайте переменные "priceProduct1", "priceProduct2", "priceProduct3", запросите цену продукта за 1 единицу товара.

    Создайте переменные "quantityProduct1", "quantityProduct2", "quantityProduct3", запросите кол-во единиц товара для каждого из продуктов.

    Создайте переменные "totalPriceP1", "totalPriceP2", "totalPriceP3", которые хранят общую сумму для каждого из товаров.

    Создайте переменную "totalPrice", которая хранит общую сумму товаров.

    Выведите информацию о результате каждой операции по отдельности используя шаблонные строки (template literal), 
    - Название товара, кол-во товара, цена товара и общая сумма для каждого из товаров
    - Общая сумма товаров

    Пример:
    - Название товара: "apple",  количество: 3, цена за единицу: 2, общая сумма: 6
    - Название товара: "banana", количество: 2, цена за единицу: 3, общая сумма: 6
    - Название товара: "orange", количество: 1, цена за единицу: 1, общая сумма: 1
    - Общая сумма всех товаров: 13

    Реализуйте вывод, используя конкатенацию строк, и сравните удобство с использованием шаблонных строк.
*/

// Решение:

//------------------------------------------------------------------------------------------------------------



// const product1 = "apple";
// const product2 = "banana";
// const product3 = "orange";

// const priceProduct1 = Number(prompt(`Enter the price ${product1}:`, 0));
// const priceProduct2 = Number(prompt(`Enter the price ${product2}:`, 0));
// const priceProduct3 = Number(prompt(`Enter the price ${product3}:`, 0));

// const quantityProduct1 = Number(prompt(`Enter the quantity for ${product1}:`, 0));
// const quantityProduct2 = Number(prompt(`Enter the quantity for ${product2}:`, 0));
// const quantityProduct3 = Number(prompt(`Enter the quantity for ${product3}:`, 0));

// const totalPriceP1 = priceProduct1 * quantityProduct1;
// const totalPriceP2 = priceProduct2 * quantityProduct2;
// const totalPriceP3 = priceProduct3 * quantityProduct3;

// const totalPrice = totalPriceP1 + totalPriceP2 + totalPriceP3;

// console.log("- Product name: \"" + product1 + "\", quantity: " + quantityProduct1 + ", price per one: " + priceProduct1 + ", total: " + totalPriceP1);
// console.log("- Product name: \"" + product2 + "\", quantity: " + quantityProduct2 + ", price per one: " + priceProduct2 + ", total: " + totalPriceP2);
// console.log("- Product name: \"" + product3 + "\", quantity: " + quantityProduct3 + ", price per one: " + priceProduct3 + ", total: " + totalPriceP3);
// console.log("- total: " + totalPrice);






// 10
/*
    Создайте переменные "str1", "str2", которые хранят строки с текстом - "Hi" и "World".

    Обьедените строки через пробел 
    - с использованием конкатенации строк (объединение строк)
    - с использованием шаблонной строки (template literal).
*/

// let str1 = "Hi"
// let str2 = "Hello"

// console.log(str1 + " " + str2 )
// console.log(`${str1} ${str2}`)
// console.log(`${str1}${str2}`)