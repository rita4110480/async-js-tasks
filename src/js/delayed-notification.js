/*-Задача 1. Відкладене збереження
Умова завдання:
Використовуючи setTimeout, реалізуйте функціонал відкладеного збереження даних.
Після натискання кнопки одразу покажіть текст «Зберігаємо дані...».
Через 2 секунди замініть його на «Дані успішно збережено».
Поки очікуємо завершення таймера, кнопка має бути неактивною.*/

const notificationBtn = document.querySelector('.js-notification-button');
const stopBtn = document.querySelector('.js-stop-button');
const notification = document.querySelector('.js-notification');

let timeoutId;
notificationBtn.addEventListener('click', () => {
    notification.textContent = 'Зберігаємо дані...';

    notificationBtn.disabled = true;

     timeoutId = setTimeout(() => {
         notification.textContent = 'Дані успішно збережено'
       notificationBtn.disabled = false;   
    }, 2000);
});

stopBtn.addEventListener('click', () => {
    clearTimeout(timeoutId);
    notification.textContent = 'Збереження зупинено';
})

/*Важный момент
setTimeout() возвращает id, по которому таймер останавливают. Но прямо использовать его из тела setTimeout() нельзя, тк id находиться в локальной области видимости. Поэтому мы записываем то, что возвращает setTimeout() в переменную  timeoutId и обьявляем ее в глобальной области видимости. И потом уже можем использовать id в clearTimeout(timeoutId).*/