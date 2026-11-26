const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  });
});

const whatsappNumber = '918709180943';
const collections = {
  everyday: {
    title: 'The Everyday Edit',
    note: 'Easy, pretty sets for all the little everyday moments.',
    products: [
      { name: 'Petal Picnic', image: 'everyday-florals.jpg', price: '₹600', alt: 'Sheer white floral press-on nails' },
      { name: 'Pearl Play', image: 'everyday-pearl.jpg', price: '₹600', alt: 'Blush nails with pearl and silver details' },
      { name: 'White Bloom', image: 'everyday-white-bloom.jpg', price: '₹600', alt: 'White floral press-on nail set' },
    ],
  },
  workwear: {
    title: 'The Workwear Edit',
    note: 'Polished, wearable designs. Shared prices range from ₹600 to ₹800.',
    products: [
      { name: 'Blush & Silver', image: 'workwear-blush.jpg', price: '₹800', alt: 'Blush nails with silver detailing' },
    ],
  },
  statement: {
    title: 'The Statement Edit',
    note: 'A little drama, a little shimmer. Shared designs are ₹600–₹800.',
    products: [
      { name: 'Midnight Galaxy', image: 'statement-galaxy.jpg', price: '₹600', alt: 'Black nails with purple galaxy shimmer' },
      { name: 'Black Star', image: 'statement-black.jpg', price: '₹600', alt: 'Black and plum galaxy press-on nails' },
      { name: 'Burgundy Marble', image: 'statement-marble.jpg', price: '₹800', alt: 'Burgundy and blush marble press-on nails' },
    ],
  },
  luxe: {
    title: 'The Lux Atelier',
    note: 'Hand-finished bows, pearls, chrome, and special details.',
    products: [
      { name: 'Bow & Pearl', image: 'luxe-bows.jpg', price: '₹800', alt: 'Blush pink nails with sculpted bows and pearls' },
      { name: 'Burgundy Marble', image: 'luxe-burgundy-marble.jpg', price: '₹800', alt: 'Burgundy and blush marble press-on nails' },
      { name: 'Silver Charms', image: 'luxe-silver-charms.jpg', price: '₹800', alt: 'Blush nails with sculpted silver jewelry details' },
      { name: 'Petal Citrus', image: 'luxe-petal-citrus.jpg', price: '₹800', alt: 'White and pink floral citrus press-on nails' },
      { name: 'Peach Petal Box', image: 'workwear-soft-pink.jpg', price: '₹1,200', alt: 'Peach pink press-on set with playful white accents in its case' },
      { name: 'Blush Stripe Set', image: 'workwear-stripes.jpg', price: '₹1,200', alt: 'Blush and ivory striped press-on nails' },
      { name: 'Luxe Edit', image: 'luxe-edit-1499.jpg', price: '₹1,499', alt: 'Blush press-on nails with silver sculpted jewelry details' },
    ],
  },
  wild: {
    title: 'The Wild Side',
    note: 'Playful tortoiseshell and animal-inspired details.',
    products: [
      { name: 'Wild Thing', image: 'wild-side-caramel.jpg', price: '₹800', alt: 'Caramel, tortoiseshell and animal-print nails' },
      { name: 'Midnight Web', image: 'wild-spiderweb-1800.jpg', price: '₹1,800', alt: 'Blue, red and silver web-pattern press-on nails' },
    ],
  },
};

const detailSection = document.querySelector('#design-details');
const detailTitle = document.querySelector('#design-title');
const detailNote = document.querySelector('#design-note');
const detailGrid = document.querySelector('#design-grid');

function whatsappLink(category, product) {
  const message = `Hi Neha, I would like to order ${product.name} from ${category.title}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll('.category-option').forEach((option) => {
  option.addEventListener('click', () => {
    const category = collections[option.dataset.category];
    if (!category) return;

    document.querySelectorAll('.category-option').forEach((card) => {
      card.setAttribute('aria-pressed', String(card === option));
    });

    detailTitle.innerHTML = `${category.title.split(' ').slice(0, -1).join(' ')} <em>${category.title.split(' ').at(-1)}.</em>`;
    detailNote.textContent = category.note;
    const groupedProducts = category.products.reduce((groups, product) => {
      (groups[product.price] ??= []).push(product);
      return groups;
    }, {});
    const priceOrder = Object.keys(groupedProducts).sort((a, b) => {
      const valueA = Number(a.replace(/[^0-9]/g, '')) || Number.POSITIVE_INFINITY;
      const valueB = Number(b.replace(/[^0-9]/g, '')) || Number.POSITIVE_INFINITY;
      return valueA - valueB;
    });
    detailGrid.innerHTML = priceOrder.map((price) => `
      <section class="design-price-group" data-price="${price}">
        <div class="price-group-heading"><h3>${price}</h3><span>${groupedProducts[price].length} ${groupedProducts[price].length === 1 ? 'design' : 'designs'}</span></div>
        <div class="design-group-grid">${groupedProducts[price].map((product) => `
          <article class="design-card">
            <img src="${product.image}" alt="${product.alt}" loading="lazy">
            <div class="design-info"><div><h3>${product.name}</h3><p>Handmade press-on nails</p></div><span class="design-price">${product.price}</span></div>
            <a class="design-order" href="${whatsappLink(category, product)}" target="_blank" rel="noreferrer">Order this set <span>↗</span></a>
          </article>
        `).join('')}</div>
      </section>
    `).join('');

    detailSection.hidden = false;
    detailSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const reviewStorageKey = 'nailedByNehaReviewsV1';
const reviewForm = document.querySelector('#review-form');
const reviewList = document.querySelector('#review-list');
const reviewCount = document.querySelector('#review-count');
const reviewFeedback = document.querySelector('#review-feedback');
const reviewPhotoInput = document.querySelector('#review-photo-upload');
const reviewPhotoPreview = document.querySelector('#review-upload-preview');
const featuredReview = {
  name: 'Customer review',
  rating: 10,
  scale: 10,
  text: '10/10',
  image: 'review-10-out-of-10.jpg',
  featured: true,
};

function loadReviews() {
  try {
    const storedReviews = JSON.parse(localStorage.getItem(reviewStorageKey) || '[]');
    return Array.isArray(storedReviews) ? storedReviews : [];
  } catch {
    return [];
  }
}

function renderReviews() {
  const reviews = [...loadReviews(), featuredReview];
  reviewCount.textContent = String(reviews.length);
  reviewList.replaceChildren();

  if (reviews.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'review-empty';
    empty.textContent = 'No reviews yet. Be the first to leave a little love note.';
    reviewList.append(empty);
    return;
  }

  reviews.forEach((review) => {
    const card = document.createElement('article');
    card.className = review.featured ? 'review-card featured-review' : 'review-card';

    const top = document.createElement('div');
    top.className = 'review-card-top';
    const name = document.createElement('span');
    name.className = 'review-card-name';
    name.textContent = review.name;
    const stars = document.createElement('span');
    stars.className = 'review-card-stars';
    const scale = Number(review.scale) || 5;
    const rating = Math.max(1, Math.min(scale, Number(review.rating) || scale));
    const starRating = Math.round((rating / scale) * 5);
    stars.textContent = `${'★'.repeat(starRating)}${'☆'.repeat(5 - starRating)}`;
    const ratingGroup = document.createElement('span');
    ratingGroup.className = 'review-card-rating';
    const score = document.createElement('span');
    score.className = 'review-card-score';
    score.textContent = `${rating}/${scale}`;
    ratingGroup.append(stars, score);
    top.append(name, ratingGroup);

    if (review.createdAt) {
      const date = document.createElement('div');
      date.className = 'review-card-date';
      date.textContent = new Date(review.createdAt).toLocaleDateString();
      card.append(top, date);
    } else {
      card.append(top);
    }

    if (review.image) {
      const image = document.createElement('img');
      image.className = 'review-photo';
      image.src = review.image;
      image.alt = 'Customer photo of a handmade nail set';
      image.loading = 'lazy';
      card.append(image);
    }

    const body = document.createElement('p');
    body.className = 'review-card-text';
    body.textContent = review.text;
    card.append(body);
    reviewList.append(card);
  });
}

reviewPhotoInput.addEventListener('change', () => {
  const file = reviewPhotoInput.files?.[0];
  reviewPhotoPreview.hidden = !file;
  reviewPhotoPreview.removeAttribute('src');
  if (file) reviewPhotoPreview.src = URL.createObjectURL(file);
});

async function compressReviewPhoto(file) {
  const bitmap = await createImageBitmap(file);
  const maxEdge = 1100;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const compressed = await new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not process this image.')), 'image/jpeg', 0.78);
  });
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read this image.'));
    reader.readAsDataURL(compressed);
  });
}

reviewForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(reviewForm);
  const photoFile = reviewPhotoInput.files?.[0];
  if (photoFile && (!photoFile.type.startsWith('image/') || photoFile.size > 12 * 1024 * 1024)) {
    reviewFeedback.textContent = 'Choose an image smaller than 12 MB.';
    return;
  }

  const submitButton = reviewForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  reviewFeedback.textContent = photoFile ? 'Preparing your photo…' : '';
  const review = {
    name: String(formData.get('name') || '').trim(),
    rating: Number(formData.get('rating')),
    text: String(formData.get('review') || '').trim(),
    createdAt: new Date().toISOString(),
  };
  if (!review.name || !review.rating || !review.text) {
    submitButton.disabled = false;
    return;
  }

  try {
    if (photoFile) review.image = await compressReviewPhoto(photoFile);
    const reviews = loadReviews();
    reviews.unshift(review);
    localStorage.setItem(reviewStorageKey, JSON.stringify(reviews));
    reviewForm.reset();
    reviewPhotoPreview.hidden = true;
    reviewPhotoPreview.removeAttribute('src');
    reviewFeedback.textContent = 'Review saved on this device. Thank you!';
    renderReviews();
  } catch {
    reviewFeedback.textContent = 'Could not save this review/photo here. Try a smaller photo or another browser.';
  } finally {
    submitButton.disabled = false;
  }
});

renderReviews();









