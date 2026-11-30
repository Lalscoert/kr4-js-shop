(() => {
  const formatPrice = price => `${price.toLocaleString('ru-RU')} руб.`;
  const popularContainer = document.querySelector('#popular-products');

  if (popularContainer) {
    products.slice(0, 3).forEach(product => {
      const card = document.createElement('article');
      card.classList.add('product-card');

      if (product.image) {
        const image = document.createElement('img');
        image.classList.add('product-card__image');
        image.src = product.image;
        image.alt = product.title;
        image.loading = 'lazy';
        card.append(image);
      }

      const title = document.createElement('h3');
      title.classList.add('product-card__title');
      title.textContent = product.title;

      const description = document.createElement('p');
      description.classList.add('product-card__description');
      description.textContent = product.description;

      const price = document.createElement('p');
      price.classList.add('product-card__price');
      price.textContent = formatPrice(product.price);

      const actions = document.createElement('div');
      actions.classList.add('product-card__actions');

      const details = document.createElement('a');
      details.classList.add('button', 'button--primary');
      details.href = `product.html?id=${product.id}`;
      details.textContent = 'Подробнее';

      const order = document.createElement('button');
      order.classList.add('button', 'button--primary', 'product-card__button');
      order.type = 'button';
      order.dataset.product = product.title;
      order.textContent = product.isAvailable ? 'Заказать' : 'Недоступно';
      order.disabled = !product.isAvailable;

      actions.append(details, order);
      card.append(title, description, price, actions);
      popularContainer.append(card);
    });
  }

  const productDetails = document.querySelector('#product-details');

  if (productDetails) {
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get('id') ?? '1');
    const product = products.find(item => item.id === productId);

    if (!product) {
      document.querySelector('#product-not-found').hidden = false;
      document.querySelector('#product-breadcrumb').textContent = 'Товар не найден';
      document.title = 'Товар не найден — ShopProject';
      return;
    }

    const categories = {
      electronics: 'Электроника',
      home: 'Дом',
      kitchen: 'Кухня'
    };

    const status = product.isAvailable ? 'В наличии' : 'Нет в наличии';

    document.title = `${product.title} — ShopProject`;

    document.querySelector('#product-breadcrumb').textContent = product.title;
    document.querySelector('#detail-title').textContent = product.title;
    document.querySelector('#detail-description').textContent = product.description;
    document.querySelector('#detail-price').textContent = formatPrice(product.price);
    document.querySelector('#detail-rating').textContent = `★ ${product.rating} из 5`;
    document.querySelector('#detail-status').textContent = status;
    document.querySelector('#detail-category').textContent = categories[product.category] || product.category;
    document.querySelector('#detail-table-price').textContent = formatPrice(product.price);
    document.querySelector('#detail-table-rating').textContent = product.rating;
    document.querySelector('#detail-discount').textContent = `${product.discountPercent}%`;
    document.querySelector('#detail-table-status').textContent = status;

    const image = document.querySelector('#detail-image');

    if (product.image) {
      image.src = product.image;
      image.alt = product.title;
      image.hidden = false;
    }

    const order = document.querySelector('#detail-order');

    if (product.isAvailable) {
      order.href = `order.html?id=${product.id}`;
    } else {
      order.hidden = true;
    }

    productDetails.hidden = false;
  }
})();