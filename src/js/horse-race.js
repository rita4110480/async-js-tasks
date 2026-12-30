const horses = [
  { id: 1, name: 'Блискавка' },
  { id: 2, name: 'Комета' },
  { id: 3, name: 'Вітер' },
  { id: 5, name: 'Speed' },
  { id: 6, name: 'Wind' },
];
const betSelectEl = document.querySelector('.js-bet-select');
const raceButtonEl = document.querySelector('.js-race-button');
const raceStatusEl = document.querySelector('.js-race-status');
const raceResultEl = document.querySelector('.js-race-result');


function createOptions(items) {
      betSelectEl.innerHTML = items.map((item) => `<option value=${item.id}>${item.name}</option>`).join('');
  
}
createOptions(horses);


function runHorse(horse) {
    return new Promise((res) => {
        const delay = Math.random()
            * 3000 + 1000;
        setTimeout(() => {
            res(horse);
        }, delay);
    });
   
}

///runHorse(horses[4]).then(console.log);
//sconsole.log(runHorse(horses[0]));

raceButtonEl.addEventListener('click', () => {
    raceButtonEl.disabled = true;
    const allPromises = horses.map((horse) => runHorse(horse));
    //console.log(allPromises);
//делаем из массива массив промисов
    Promise.race(allPromises).then(winner => {
        const bet = betSelectEl.value;
        const betWon = Number(bet) === winner.id;
      //  console.log(bet);
       // console.log(winner);
        raceStatusEl.textContent = betWon
          ? `Переміг кінь ${winner.name}, Ваша ставка зіграла! `
          : `Переміг кінь ${winner.name}, Ваша ставка не зіграла! `;       
   
        console.log(winner);
  
        Promise.all(allPromises).then(() => {
            raceResultEl.textContent = 'Заїзд завершено';
            raceButtonEl.disabled = false;
        })
    });
});





/**
    const h1 = new Promise((res, rej) => {
        setTimeout(() => {
            res('h1');
        }, 5000);
    });
    
     const h2 = new Promise((res, rej) => {
        setTimeout(() => {
            res('h2');
        }, 2000);
    });
    
     const h3 = new Promise((res, rej) => {
        setTimeout(() => {
            rej('h3');
        }, 3000);
    });
    
    Promise.race([h1, h2, h3]).then((res) => console.log(res));
Promise.all([h1, h2, h3]).then(res => console.log(res))
    .catch((error) => console.log(error.message));
     Promise.allSettled([h1, h2, h3]).then(res => console.log(res));      



Створіть прості кінні перегони.
Заповніть select варіантами з масиву horses.
Створіть runHorse(horse), яка повертає проміс. Кінь має фінішувати
через випадковий час від 1 до 4 секунд, а проміс — виконатися з horse.
Після натискання кнопки запустіть усіх коней одночасно.
Через Promise.race() визначте переможця та порівняйте його id зі ставкою.
Покажіть ім'я переможця й повідомте, чи зіграла ставка.
Через Promise.all() дочекайтеся всіх коней, покажіть «Заїзд завершено»
та знову зробіть кнопку активною.

Promise.race() возвращает, тот промис что обрабатывается первым, с самым маленьким значением delay.
Promise.all() возвращает весь массив промисов.



*/
// Створіть варіанти select і додайте обробник запуску перегонів.
