// script.js

const images = [
  {
    id: "misty-forest",
    category: "monochrome",
    title: "Misty Forest",
    description: "Black and white forest shrouded in morning fog",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "modern-geometry",
    category: "architecture",
    title: "Modern Geometry",
    description: "Contemporary building with clean lines",
    url: "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "mountain-range",
    category: "landscapes",
    title: "Mountain Range",
    description: "Snow-capped peaks under dramatic skies",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "city-reflections",
    category: "urban",
    title: "City Reflections",
    description: "Urban landscape reflected in rain puddles",
    url: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "portrait-study",
    category: "monochrome",
    title: "Portrait Study",
    description: "Classic black and white portrait",
    url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "historic-arches",
    category: "architecture",
    title: "Historic Arches",
    description: "Beautiful stone archway in old architecture",
    url: "https://images.unsplash.com/photo-1529429617124-95b109e86bb8?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "coastal-cliffs",
    category: "landscapes",
    title: "Coastal Cliffs",
    description: "Dramatic ocean meeting rocky shore",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "metropolis",
    category: "urban",
    title: "Metropolis",
    description: "Skyscrapers piercing the evening sky",
    url: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "desert-dunes",
    category: "monochrome",
    title: "Desert Dunes",
    description: "Sands shaped by wind and time",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "glass-facade",
    category: "architecture",
    title: "Glass Facade",
    description: "Reflective modern architecture",
    url: "https://images.unsplash.com/photo-1491557345352-5929e343eb89?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "alpine-lake",
    category: "landscapes",
    title: "Alpine Lake",
    description: "Crystal clear mountain waters",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "neon-streets",
    category: "urban",
    title: "Neon Streets",
    description: "Urban nightscape with vibrant neon signs",
    url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=600&h=400&q=80"
  },
  {
    id: "futuristic-design",
    category: "architecture",
    title: "Futuristic Design",
    description: "Innovative building with unique modern structure",
    url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=600&h=400&q=80"
  }
];

// ==========================
// Gallery Rendering
// ==========================
const gallery = document.querySelector('.gallery');

function displayImages(filter) {
    gallery.innerHTML = '';
    const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

    filteredImages.forEach((img, index) => {
        const item = document.createElement('div');
        item.classList.add('gallery-item');
        item.setAttribute('data-index', index);

        item.innerHTML = `
            <img src="${img.url}" alt="${img.title}">
            <div class="overlay">
                <h3>${img.title}</h3>
                <p>${img.description}</p>
            </div>
        `;

        gallery.appendChild(item);
    });
}

displayImages('all');

// ==========================
// Filter Buttons
// ==========================
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        displayImages(btn.getAttribute('data-filter'));
    });
});

// ==========================
// Lightbox
// ==========================
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentIndex = 0;

function openLightbox(index) {
    const img = images[index];
    lightboxImg.src = img.url;
    lightboxCaption.textContent = img.title + " — " + img.description;
    lightbox.classList.add('active');
    currentIndex = index;
}

gallery.addEventListener('click', e => {
    if (e.target.closest('.gallery-item')) {
        const index = e.target.closest('.gallery-item').getAttribute('data-index');
        openLightbox(parseInt(index));
    }
});

closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    openLightbox(currentIndex);
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    openLightbox(currentIndex);
});

lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});
