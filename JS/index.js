let container = document.querySelector('.card-container')
let objArr = [];



class NewItem {
    constructor(url, name, category, price, count, inStock) {
        this.url = url;
        this.name = name;
        this.category = category;
        this.price = price;
        this.count = count;
        this.inStock = inStock;
    }
}


function render() {
  for (let i = 0; i < objArr.length; i++) {
  let li = document.createElement('li');
    li.classList.add('card');
    li.innerHTML = `
    <div class="close-btn"><i class="fa-solid fa-xmark"></i></div>   
    <ul>
        <li class="image-container card-info-container">
        <img src="${objArr[i].url}" alt="" class="image">
        </li>
        <li class="card-info-container">
        <p>Name:</p>
        <p  class="name">${objArr[i].name}</p>
        </li>
        <li class="card-info-container">
        <p>Category:</p>
        <p  class="surname">${objArr[i].category}</p>
        </li>
        <li class="card-info-container">
        <p>Price:</p>
        <p class="activity">${objArr[i].price}$</p>
        </li>
        <li class="card-info-container">
        <p>Count:</p>
        <p class="birth-year">${objArr[i].count}</p>
        </li>
        <li class="card-info-container">
        <p>Count:</p>
        <p class="birth-year">${objArr[i].inStock}</p>
        </li>
        <li class="card-info-container buyBtnContainer">
        <button class="buy">Buy</button>
        </li>
    </ul>`
    container.appendChild(li);
    document.addEventListener('click', e => {
    if(e.target === document.getElementsByTagName('i')[i]) {
        document.getElementsByClassName('card')[i].remove()
    }})
     let currentCount = Number(objArr[i].count);
     document.addEventListener('click', e => {
    if(e.target === document.getElementsByTagName('button')[i]) {
        currentCount <= 0 ?  console.log('The product is out of stock!') : currentCount--;
        document.getElementsByClassName('birth-year')[i].textContent = currentCount;
    }})
}}

fetch('https://jsonplaceholder.typicode.com/posts',
    {
        method: "POST",
        headers: {
            "Content-Type" : 'application/json',
        },
        body: JSON.stringify(
           new NewItem('not found', 'Iphone', 'phone', '399', '2', 'in stock'),
        )})
.then(res => res.json())
.then(data => {
    objArr.push(data)
render()})



  