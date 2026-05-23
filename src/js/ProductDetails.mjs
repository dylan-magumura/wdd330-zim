import { setLocalStorage } from './utils.mjs';

export default class ProductDetails {
  constructor(productId, dataSource) {
    this.productId = productId;
    this.product = {};
    this.dataSource = dataSource;
  }

  async init() {
    // get product data
    this.product = await this.dataSource.findProductById(this.productId);

    // render product HTML
    this.renderProductDetails();

    // add button listener
    document
      .getElementById('addToCart')
      .addEventListener('click', this.addProductToCart.bind(this));
  }

  addProductToCart() {
    let cart = [];

    const existingCart = localStorage.getItem('so-cart');

    if (existingCart) {
      cart = JSON.parse(existingCart);
    }

    cart.push(this.product);

    setLocalStorage('so-cart', cart);
  }

  renderProductDetails() {
    const product = this.product;

    document.querySelector('.product-detail').innerHTML = `
      <h3>${product.Brand.Name}</h3>

      <h2 class="divider">${product.NameWithoutBrand}</h2>

      <img
        class="divider"
        src="${product.Image}"
        alt="${product.Name}"
      />

      <p class="product-card__price">$${product.FinalPrice}</p>

      <p class="product__color">${product.Colors[0].ColorName}</p>

      <p class="product__description">
        ${product.DescriptionHtmlSimple}
      </p>

      <div class="product-detail__add">
        <button id="addToCart">Add to Cart</button>
      </div>
    `;
  }
}