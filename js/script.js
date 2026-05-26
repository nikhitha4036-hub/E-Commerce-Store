const products = [

  {
    id:1,
    name:'Headphones',
    price:1999,
    image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop'
  },

  {
    id:2,
    name:'Smart Watch',
    price:2999,
    image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop'
  },

  {
    id:3,
    name:'Shoes',
    price:1499,
    image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop'
  },

  {
    id:4,
    name:'Laptop',
    price:55999,
    image:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop'
  },

  {
    id:5,
    name:'Speaker',
    price:3999,
    image:'https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop'
  }

];

let cart =
JSON.parse(localStorage.getItem('cart')) || [];

/* Cart Count */

const cartCount =
document.getElementById('cart-count');

if(cartCount){

  cartCount.innerText = cart.length;

}

/* Display Products */

const productList =
document.getElementById('product-list');

if(productList){

  displayProducts(products);

}

function displayProducts(items){

  productList.innerHTML = '';

  items.forEach(product => {

    productList.innerHTML += `

      <div class="col-md-4 mb-4">

        <div class="card product-card h-100">

          <img src="${product.image}"
               class="card-img-top">

          <div class="card-body text-center">

            <h4>${product.name}</h4>

            <p class="fw-bold">
              ₹${product.price}
            </p>

            <button class="btn btn-warning"
                    onclick="addToCart(${product.id})">

              Add To Cart

            </button>

          </div>

        </div>

      </div>

    `;

  });

}

/* Add To Cart */

function addToCart(id){

  const product =
  products.find(item => item.id === id);

  cart.push(product);

  localStorage.setItem(
    'cart',
    JSON.stringify(cart)
  );

  alert('Product Added To Cart');

  location.reload();

}

/* Display Cart */

const cartItems =
document.getElementById('cart-items');

if(cartItems){

  displayCart();

}

function displayCart(){

  cartItems.innerHTML = '';

  let total = 0;

  if(cart.length === 0){

    cartItems.innerHTML = `

      <h3 class="text-center">
        Cart Is Empty
      </h3>

    `;

  }

  cart.forEach((item,index)=>{

    total += item.price;

    cartItems.innerHTML += `

      <div class="card product-card mb-4 p-3">

        <div class="row align-items-center">

          <div class="col-md-3">

            <img src="${item.image}"
                 class="img-fluid rounded">

          </div>

          <div class="col-md-6">

            <h4>${item.name}</h4>

            <h5>₹${item.price}</h5>

          </div>

          <div class="col-md-3 text-end">

            <button class="btn btn-danger"
                    onclick="removeItem(${index})">

              Delete

            </button>

          </div>

        </div>

      </div>

    `;

  });

  document.getElementById('total')
  .innerText = total;

}

/* Delete Cart Item */

function removeItem(index){

  cart.splice(index,1);

  localStorage.setItem(
    'cart',
    JSON.stringify(cart)
  );

  location.reload();

}

/* Search */

const search =
document.getElementById('search');

if(search){

  search.addEventListener('keyup',()=>{

    const value =
    search.value.toLowerCase();

    const filtered =
    products.filter(product =>

      product.name
      .toLowerCase()
      .includes(value)

    );

    displayProducts(filtered);

  });

}