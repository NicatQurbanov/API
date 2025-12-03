let container = document.querySelector('.card-container')
let objArr = [];
const nameRegEx = /[a-z]+$/i;
const form = document.getElementById('form')
const inputImg = document.getElementById('files')
const arr = document.getElementsByClassName('form-control');

// CONSTRUCTOR

class NewItem {
    constructor(url, name, category, price, count, inStock) {
        this.url = url;
        this.name = name;
        this.category = category;
        this.price = price;
        this.count = count;
        this.inStock = inStock;
    }
        discountPrice(percent) {
         return this.price - (this.price * percent / 100);
        }
    }


 const addCard = (imgUrl) => {
        const item = new NewItem(imgUrl, arr[1].value,arr[2].value,arr[3].value,arr[4].value,arr[5].value);
         fetch('https://jsonplaceholder.typicode.com/posts',
    {
        method: "POST",
        headers: {
            "Content-Type" : 'application/json',
        },
        body: JSON.stringify(item)})
          .then(res => res.json())
          .then(data => {
             objArr.push(item)
             render()
             form.reset()})}


// INPUT
form.addEventListener('input', () => {
    for (let i = 0; i < arr.length; i++) {
        if((nameRegEx.test(arr[3].value)) || (nameRegEx.test(arr[4].value)))  {
           alert('Letters are not allowed!')
           form.reset()
        }}})


form.addEventListener('submit', e => {
    e.preventDefault()
    if ((arr[5].value != 'Yes') && (arr[5].value != 'No')) {
            alert('You should write only "Yes" or "No"!')
            form.reset()
        } else {
             const file = arr[0].files[0];
             
             if (!file) {
                 alert('Please select an image!');
                 return;
             }
             
             const reader = new FileReader();
             reader.onload = function(e) {
             const img = e.target.result;
             addCard(img)
             };
             reader.readAsDataURL(file);
            }
        })

// RENDER

function render() {
    let li = '';
    for (let i = 0; i < objArr.length; i++) {
        li += ` <li class="card">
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
                <p  class="category">${objArr[i].category}</p>
                </li>
                <li class="card-info-container">
                <p>Price:</p>
                <p class="price">${objArr[i].price}$</p>
                </li>
                <li class="card-info-container">
                <p>Count:</p>
                <p class="count">${objArr[i].count}</p>
                </li>
                <li class="card-info-container">
                <p>in Stock:</p>
                <p class="inStock">${objArr[i].inStock}</p>
                </li>
                <li class="card-info-container buyBtnContainer">
                <button class="buy btn-card">Buy</button>
                <button class="discount btn-card">Add 20% discount</button>
                </li>
        </ul>
        </li>`;
        
        let currentCount = Number(objArr[i].count);

        document.addEventListener('click', e => {
            if(e.target === document.getElementsByTagName('i')[i]) {
                document.getElementsByClassName('card')[i].remove()
            }
            if(e.target === document.getElementsByClassName('buy')[i]) {
                currentCount <= 0 ? console.log('The product is out of stock!') : currentCount--;
                document.getElementsByClassName('count')[i].textContent = currentCount;
                if (currentCount === 0) {
                    document.getElementsByClassName('inStock')[i].textContent = "Anbarda yoxdur";
                    document.getElementsByClassName('inStock')[i].style.color = "red";
                    document.getElementsByClassName('buy')[i].disabled = "true";
                }
            }
            if(e.target === document.getElementsByClassName('discount')[i]) {
                document.getElementsByClassName('price')[i].textContent = `${objArr[i].discountPrice(20)}$` ;
            }
        })
    }
    container.innerHTML = li;
}


const item = new NewItem("Images/download.jfif", "Iphone 45Plus","phone","1099","12","Yes");
         fetch('https://jsonplaceholder.typicode.com/posts',
    {
        method: "POST",
        headers: {
            "Content-Type" : 'application/json',
        },
        body: JSON.stringify(item)})
          .then(res => res.json())
          .then(() => {
             objArr.push(item)
             render()})