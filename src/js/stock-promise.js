/**
Promise повідомляє про успішне завершення через resolve, а про помилку — через reject.

• Створіть функцію checkStock(product, requestedQuantity).
• Вона повертає проміс і через 1 секунду перевіряє залишок товару.
• Якщо товару достатньо, виконайте проміс із текстом
• «Замовлення можна оформити». Інакше відхиліть проміс із помилкою
• «Недостатньо товару».
*/

// Створіть функцію та обробник натискання.

const product = {
name: 'Бездротові навушники',
quantity: 3,
};

const stockButtonEl = document.querySelector('.js-stock-button');
const stockResultEl = document.querySelector('.js-stock-result');

function checkStock(product, requestedQuantity) {
    console.log(product);
    console.log(requestedQuantity);
    return new Promise((resolve, regect) => {
        setTimeout(() => {
            if (product.quantity >= requestedQuantity) {
                resolve('Замовлення можна оформити');
            } else {
                regect(new Error('Недостатньо товару'));
            }
     
        }, 1000);
    });
}

stockButtonEl.addEventListener('click', () => {
    stockResultEl.textContent = '';
    stockButtonEl.disabled = true;
    checkStock(product, 6)

        .then(result => {
          stockResultEl.textContent = result;
        })
       .catch(error => {
           stockResultEl.textContent = error.message;
           console.log(error);
       })
        .finally(() => {
            stockButtonEl.disabled = false;
        });

});

//function resHandler(res) {
 //   console.log(res);
//}



/*Если бы создали просто промис, то менять уже ничего нельзя было бы. А если мы создали функцию, которая возвращает промис, это называтся промисификация(promisification). Теперь мы можем в параметры функции подставлять разные обьекты, значения и тд.

Синим в js фаcatchтя функции.

Если ошибку не обработать в catch, то код буквально падает. Будет красная ошибка в консоли.

finally значит, что кнопка будет разблокирована в любом случае и для then и для catch. Иначе нужно было бы разблокировку кнопки ставить и после then и после catch.
*/
