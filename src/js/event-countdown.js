// Date.now() повертає поточний час у мілісекундах.
// setInterval повторює функцію, доки його не зупинити через clearInterval.
/**
 * Після натискання запустіть п’ятисекундний відлік до початку події.
 * Збережіть час завершення через Date.now(). Щосекунди обчислюйте, скільки
 * секунд залишилося, та оновлюйте текст. На нулі зупиніть інтервал і покажіть
 * «Подія почалася!». Під час відліку кнопка має бути неактивною.
**/

// Додайте обробник, створіть час завершення та керуйте інтервалом.

const countdownButtonEl = document.querySelector('.js-countdown-button');
const countdownEl = document.querySelector('.js-countdown');

//let intervalId;

countdownButtonEl.addEventListener('click', () => {
    const endTime = Date.now() + 5000;
    //clearInterval(intervalId);
    //console.log(intervalId);
  countdownButtonEl.disabled = true;
    
   intervalId = setInterval(() => {
        
        const timeLeft =Math.ceil((endTime - Date.now()) / 1000);
        
       countdownEl.textContent = timeLeft;
       
        if (timeLeft <= 0) {
            clearInterval(intervalId);
            countdownEl.textContent = 'Подія почалася!';
            
          countdownButtonEl.disabled = false;
            return;
        }
        
    }, 1000);   
   
});

// Если обьявить глобальную переменную с интервалом let intervalId, убрать стороки с disabled, то есть не блокировать и разблокировать кнопку и добавить clearInterval(intervalId) в начало обработчика, то 
// setInterval(() будет возвращать айди по каждому клику.