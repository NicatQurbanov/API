import { products } from './data.js'

let container = document.querySelector('.card-container')

// function addCard(arr) {
//     const retrievedObject = JSON.parse(localStorage.getItem('object'))
//     if (retrievedObject) {
//            let object = {
//             url: `${localStorage.getItem('img')}`,
//             name: `${retrievedObject.name}`,
//             surname: `${retrievedObject.surname}`,
//             activity: `${retrievedObject.activity}`,
//             "birth-year": `${retrievedObject['birth-year']}`,
//         }
//         arr.push(object);
//     } else return;
 
// }



function render(arr) {
for (let i = 0; i < arr.length; i++) {
    let li = document.createElement('li');
    li.classList.add('card');
    li.innerHTML = `
    <div class="close-btn"><i class="fa-solid fa-xmark"></i></div>   
    <ul>
        <li class="image-container card-info-container">
        <img src="${arr[i].url}" alt="" class="image">
        </li>
        <li class="card-info-container">
        <p>Name:</p>
        <p  class="name">${arr[i].name}</p>
        </li>
        <li class="card-info-container">
        <p>Category:</p>
        <p  class="surname">${arr[i].category}</p>
        </li>
        <li class="card-info-container">
        <p>Activity:</p>
        <p class="activity">${arr[i].price}</p>
        </li>
        <li class="card-info-container">
        <p>Birth Year:</p>
        <p class="birth-year">${arr[i].count}</p>
        </li>
        <li class="card-info-container">
        <button>Buy</button>
        </li>
    </ul>`
    container.appendChild(li);
    document.addEventListener('click', e => {
    if(e.target === document.getElementsByTagName('i')[i]) {
        document.getElementsByClassName('card')[i].remove()
    }
    if(e.target === document.getElementsByTagName('button')[i]) {
         if (arr[i].count === 0) {
           arr[i].inStock = false;
           console.log('sold out!')
         } else {
            arr[i].count--;   
         }
    } 
})}}
// addCard(users)
render(products)


