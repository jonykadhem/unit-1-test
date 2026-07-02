let add1Cooke = 0

const addCookeBtn = document.querySelector('#addCookeBtn')
const winCookieH2 = document.querySelector('#winCookieH2')


addCookeBtn.addEventListener('click', function () {
    add1Cooke ++ 
    winCookieH2.textContent = `You won ${add1Cooke} cookis` 
    // console.log(add1Cooke)
})
