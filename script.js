// ==========================================
// 1. Google Translate Widget Initialization
// ==========================================
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en', 
        includedLanguages: 'id,zh-CN,ja,ko,de,nl', 
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    }, 'google_translate_element');
}

// ==========================================
// 2. Tab Navigation
// ==========================================
function switchTab(tabId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('text-primary');
        b.classList.add('text-slate-400');
    });
    document.getElementById('nav-' + tabId).classList.add('text-primary');
    document.getElementById('nav-' + tabId).classList.remove('text-slate-400');
    window.scrollTo(0, 0);
}

// ==========================================
// 3. Search Bar Logic (NEW)
// ==========================================
function searchDestination() {
    // Ambil nilai teks yang diketik user
    let input = document.getElementById('searchInput').value.toLowerCase();
    
    // Ambil semua card destinasi yang ada di halaman Home
    let cards = document.querySelectorAll('.dest-card');

    cards.forEach(card => {
        // Ambil judul tempat dari masing-masing card
        let title = card.querySelector('.dest-title').innerText.toLowerCase();
        
        // Cocokkan, jika ada teks yang sama, tampilkan. Jika tidak, sembunyikan.
        if (title.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// ==========================================
// 4. Culture Filter
// ==========================================
function filterCulture(kategori, btnElement) {
    document.querySelectorAll('.culture-btn').forEach(btn => {
        btn.className = "culture-btn bg-white border border-slate-200 text-slate-500 px-5 py-2 rounded-full text-xs font-bold transition";
    });
    btnElement.className = "culture-btn bg-primary text-white px-5 py-2 rounded-full text-xs font-bold transition";

    document.querySelectorAll('.culture-card').forEach(card => {
        if (kategori === 'all' || card.getAttribute('data-kategori') === kategori) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ==========================================
// 5. Detail Page Logic & Database
// ==========================================
const destinationDB = {
    'bunaken': {
        nama: 'Bunaken Marine Park',
        foto: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Bunaken_Island.jpg/800px-Bunaken_Island.jpg',
        deskripsi: 'A world-class marine park famous for its giant coral walls and immense diversity of marine life. It is highly recommended for diving and snorkeling enthusiasts.',
        rating: '⭐ 4.8 / 5.0 (2,500 Reviews)',
        rute: 'https://www.google.com/maps/search/Bunaken+National+Marine+Park/' 
    },
    'siladen': {
        nama: 'Siladen Island',
        foto: 'https://images.unsplash.com/photo-1626202133282-f75a27e76ee7?w=800',
        deskripsi: 'A small, tranquil island located east of Bunaken, featuring soft white sand beaches. The waters are shallower and calmer, making it perfect for relaxing.',
        rating: '⭐ 4.7 / 5.0 (950 Reviews)',
        rute: 'https://www.google.com/maps/search/Siladen+Island+Manado/'
    },
    'lokon': {
        nama: 'Mount Lokon',
        foto: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=800',
        deskripsi: 'An active twin volcano situated in Tomohon. It offers a challenging hiking trail with breathtaking views of the smoking crater at the summit.',
        rating: '⭐ 4.6 / 5.0 (1,120 Reviews)',
        rute: 'https://www.google.com/maps/search/Mount+Lokon+Tomohon/'
    },
    'linow': {
        nama: 'Lake Linow',
        foto: 'https://images.unsplash.com/photo-1542640244-7e672d6cb466?w=800',
        deskripsi: 'A unique highly sulfuric volcanic lake in Tomohon that magically changes colors between green, blue, and brownish depending on the light and temperature.',
        rating: '⭐ 4.5 / 5.0 (3,400 Reviews)',
        rute: 'https://www.google.com/maps/search/Lake+Linow+Tomohon/'
    },
    'moraya': {
        nama: 'Moraya Fortress',
        foto: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800',
        deskripsi: 'A historic fortress located in Tondano. It stands as a proud symbol of the heroic resistance of the Minahasan people against Dutch colonization.',
        rating: '⭐ 4.5 / 5.0 (820 Reviews)',
        rute: 'https://www.google.com/maps/search/Benteng+Moraya+Tondano/'
    }
};

function openDetail(id) {
    const data = destinationDB[id];
    document.getElementById('dt-nama').innerText = data.nama;
    document.getElementById('dt-foto').src = data.foto;
    document.getElementById('dt-desk').innerText = data.deskripsi;
    document.getElementById('dt-rating').innerText = data.rating;
    document.getElementById('dt-rute').href = data.rute; 

    document.querySelector('nav').style.display = 'none';
    document.getElementById('detail-page').classList.add('active');
    window.scrollTo(0, 0);
}

function closeDetail() {
    document.getElementById('detail-page').classList.remove('active');
    document.querySelector('nav').style.display = 'block';
}