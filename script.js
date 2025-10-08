fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(data => {
    const productsContainer = document.getElementById('products');

    data.forEach(product => {
      const productElement = document.createElement('div');

      productElement.innerHTML = `
        <h3>${product.title}</h3>
        <img src="${product.image}" alt="${product.title}" width="100">
        <p>Price: $${product.price}</p>
        <p>${product.description}</p>
        <hr>
      `;

      productsContainer.appendChild(productElement);
    });
  })
  .catch(error => console.error('Error fetching data:', error));
