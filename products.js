const products = [
    {
        id: 1,
        name: "Sofa Modern Luxury",
        price: 7200000,
        oldPrice: 8500000,
        category: "sofa",
        image: "https://modern1furniture.com/wp-content/uploads/2023/04/infinity-italian-contemporary-sofa-collection-formenti-1.jpg",
        rating: 4.5,
        badge: "Baru",
        description: "Sofa modern dengan desain elegan dan bahan berkualitas tinggi. Nyaman untuk ruang keluarga Anda dengan padding yang empuk dan frame yang kokoh.",
        images: [
            "https://modern1furniture.com/wp-content/uploads/2023/04/infinity-italian-contemporary-sofa-collection-formenti-1.jpg",
            "https://modern1furniture.com/wp-content/uploads/2023/04/infinity-italian-contemporary-sofa-collection-formenti-2.jpg",
            "https://modern1furniture.com/wp-content/uploads/2023/04/infinity-italian-contemporary-sofa-collection-formenti-3.jpg"
        ],
        fullDescription: "Sofa ini terbuat dari bahan fabric premium dengan frame kayu jati solid. Dilengkapi dengan bantal empuk yang dapat dilepas untuk mudah dibersihkan. Cocok untuk ruang tamu modern dengan kapasitas 3-4 orang. Desainnya menggabungkan estetika kontemporer dengan kenyamanan maksimal, membuatnya ideal untuk keluarga yang aktif.",
        specifications: {
            "Material": "Fabric Premium + Kayu Jati",
            "Dimensi": "200 x 90 x 85 cm",
            "Berat": "45 kg",
            "Warna": "Abu-abu, Coklat",
            "Garansi": "2 Tahun"
        },
        reviews: [
            { author: "Budi Santoso", rating: 5, text: "Sangat nyaman dan elegan! Cocok sekali untuk ruang tamu saya.", date: "2025-11-01" },
            { author: "Siti Aminah", rating: 4, text: "Bagus, tapi pengiriman agak lama. Kualitas bahan sangat baik.", date: "2025-10-15" }
        ]
    },
    {
        id: 2,
        name: "Meja Makan Minimalis",
        price: 5500000,
        category: "meja",
        image: "https://m.media-amazon.com/images/I/71oPP6dRj1L._AC_UF894,1000_QL80_.jpg",
        rating: 4.0,
        description: "Meja makan dengan desain minimalis, cocok untuk ruang makan modern. Terbuat dari kayu solid dengan finishing yang tahan lama.",
        images: [
            "https://m.media-amazon.com/images/I/71oPP6dRj1L._AC_UF894,1000_QL80_.jpg",
            "https://m.media-amazon.com/images/I/71oPP6dRj1L._AC_UF894,1000_QL80_.jpg",
            "https://m.media-amazon.com/images/I/71oPP6dRj1L._AC_UF894,1000_QL80_.jpg"
        ],
        fullDescription: "Meja makan ini dirancang untuk 6 orang dengan permukaan anti-gores. Mudah dirakit dan tahan lama untuk penggunaan sehari-hari. Desain minimalisnya memungkinkan integrasi mudah dengan berbagai gaya interior, dari skandinavia hingga kontemporer.",
        specifications: {
            "Material": "Kayu Solid",
            "Dimensi": "150 x 90 x 75 cm",
            "Berat": "30 kg",
            "Warna": "Natural Kayu",
            "Garansi": "1 Tahun"
        },
        reviews: [
            { author: "Andi Pratama", rating: 4, text: "Cocok untuk keluarga kecil. Mudah dibersihkan.", date: "2025-10-20" },
            { author: "Rina Dewi", rating: 4.5, text: "Desain sederhana tapi elegan. Puas sekali!", date: "2025-09-05" }
        ]
    },
    {
        id: 3,
        name: "Tempat Tidur King Size",
        price: 12000000,
        category: "tempat-tidur",
        image: "https://linqcdn.avbportal.com/images/7af10572-298a-4d41-b04b-8b18493ff795.jpg",
        rating: 5.0,
        badge: "Populer",
        description: "Tempat tidur king size yang nyaman dengan bahan premium. Headboard yang empuk dan frame yang kokoh memberikan kenyamanan maksimal.",
        images: [
            "https://linqcdn.avbportal.com/images/7af10572-298a-4d41-b04b-8b18493ff795.jpg",
            "https://linqcdn.avbportal.com/images/7af10572-298a-4d41-b04b-8b18493ff795.jpg",
            "https://linqcdn.avbportal.com/images/7af10572-298a-4d41-b04b-8b18493ff795.jpg"
        ],
        fullDescription: "Tempat tidur ini menawarkan ruang tidur luas dengan headboard empuk untuk membaca atau bersandar. Frame kayu solid memastikan durabilitas tinggi, sementara desainnya yang mewah cocok untuk kamar master modern.",
        specifications: {
            "Material": "Kayu Mahoni + Fabric",
            "Dimensi": "200 x 200 x 120 cm",
            "Berat": "80 kg",
            "Warna": "Putih, Hitam",
            "Garansi": "5 Tahun"
        },
        reviews: [
            { author: "Joko Widodo", rating: 5, text: "Sangat nyaman, tidur lebih lelap sekarang.", date: "2025-11-10" },
            { author: "Maria Ulfa", rating: 5, text: "Kualitas premium, worth the price!", date: "2025-10-25" }
        ]
    },
    {
        id: 4,
        name: "Kursi Kantor Ergonomis",
        price: 2750000,
        oldPrice: 3200000,
        category: "kursi",
        image: "https://images.monoprice.com/productlargeimages/427621.jpg",
        rating: 3.5,
        description: "Kursi kantor ergonomis yang mendukung postur tubuh yang baik. Dilengkapi dengan adjustable height dan lumbar support.",
        images: [
            "https://images.monoprice.com/productlargeimages/427621.jpg",
            "https://images.monoprice.com/productlargeimages/427621.jpg",
            "https://images.monoprice.com/productlargeimages/427621.jpg"
        ],
        fullDescription: "Kursi ini dirancang untuk penggunaan jangka panjang dengan fitur penyesuaian lengkap. Lumbar support membantu mengurangi nyeri punggung, ideal untuk pekerja remote atau office.",
        specifications: {
            "Material": "Mesh + Logam",
            "Dimensi": "60 x 60 x 110-120 cm",
            "Berat": "15 kg",
            "Warna": "Hitam",
            "Garansi": "1 Tahun"
        },
        reviews: [
            { author: "Ahmad Yani", rating: 4, text: "Ergonomis sekali, punggung tidak sakit lagi.", date: "2025-09-15" }
        ]
    },
    {
        id: 5,
        name: "Lemari Pakaian 3 Pintu",
        price: 6800000,
        category: "lemari",
        image: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/0b3b4876-54f2-406f-b4be-5cdb5f27015c.__CR0,0,970,600_PT0_SX970_V1___.jpg",
        rating: 4.2,
        description: "Lemari pakaian 3 pintu dengan desain modern. Dilengkapi dengan rak yang dapat disesuaikan dan laci yang luas.",
        images: [
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/0b3b4876-54f2-406f-b4be-5cdb5f27015c.__CR0,0,970,600_PT0_SX970_V1___.jpg",
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/0b3b4876-54f2-406f-b4be-5cdb5f27015c.__CR0,0,970,600_PT0_SX970_V1___.jpg",
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/0b3b4876-54f2-406f-b4be-5cdb5f27015c.__CR0,0,970,600_PT0_SX970_V1___.jpg"
        ],
        fullDescription: "Lemari ini menawarkan penyimpanan luas dengan partisi yang fleksibel. Pintu dengan cermin opsional menambah fungsionalitas untuk ruang ganti.",
        specifications: {
            "Material": "Particle Board + Melamin",
            "Dimensi": "180 x 60 x 200 cm",
            "Berat": "90 kg",
            "Warna": "Putih, Coklat",
            "Garansi": "2 Tahun"
        },
        reviews: [
            { author: "Dewi Sartika", rating: 4, text: "Ruang penyimpanan banyak, desain modern.", date: "2025-08-20" },
            { author: "Raden Adjeng", rating: 4.5, text: "Mudah dirakit, kualitas bagus.", date: "2025-07-10" }
        ]
    },
    {
        id: 6,
        name: "Meja Kerja Modern",
        price: 3200000,
        category: "meja",
        image: "https://modern1furniture.com/wp-content/uploads/2022/08/vega-modern-office-computer-desk-table-cattelan-italia-1.jpg",
        rating: 4.3,
        badge: "Baru",
        description: "Meja kerja modern dengan storage yang praktis. Cocok untuk home office dengan desain yang minimalis dan fungsional.",
        images: [
            "https://modern1furniture.com/wp-content/uploads/2022/08/vega-modern-office-computer-desk-table-cattelan-italia-1.jpg",
            "https://modern1furniture.com/wp-content/uploads/2022/08/vega-modern-office-computer-desk-table-cattelan-italia-1.jpg",
            "https://modern1furniture.com/wp-content/uploads/2022/08/vega-modern-office-computer-desk-table-cattelan-italia-1.jpg"
        ],
        fullDescription: "Meja ini dilengkapi laci dan rak untuk organisasi yang baik. Permukaan luas untuk monitor dan aksesoris kerja.",
        specifications: {
            "Material": "Kayu Laminasi",
            "Dimensi": "140 x 70 x 75 cm",
            "Berat": "25 kg",
            "Warna": "Hitam, Putih",
            "Garansi": "1 Tahun"
        },
        reviews: [
            { author: "Surya Kusuma", rating: 4.5, text: "Praktis untuk WFH.", date: "2025-11-05" }
        ]
    },
    {
        id: 7,
        name: "Sofa Bed Multifungsi",
        price: 4500000,
        category: "sofa",
        image: "https://jubileefurniturelv.com/cdn/shop/files/M008_Secha_1-R_1400x.jpg?v=1713563418",
        rating: 4.2,
        description: "Sofa yang dapat diubah menjadi tempat tidur, sangat multifungsi untuk ruang tamu atau ruang guest.",
        images: [
            "https://jubileefurniturelv.com/cdn/shop/files/M008_Secha_1-R_1400x.jpg?v=1713563418",
            "https://jubileefurniturelv.com/cdn/shop/files/M008_Secha_1-R_1400x.jpg?v=1713563418",
            "https://jubileefurniturelv.com/cdn/shop/files/M008_Secha_1-R_1400x.jpg?v=1713563418"
        ],
        fullDescription: "Mekanisme lipat mudah dengan storage di bawah. Ideal untuk apartemen kecil dengan ruang terbatas.",
        specifications: {
            "Material": "Fabric + Logam",
            "Dimensi": "190 x 90 x 85 cm (sofa), 190 x 120 x 40 cm (bed)",
            "Berat": "50 kg",
            "Warna": "Biru, Abu-abu",
            "Garansi": "2 Tahun"
        },
        reviews: [
            { author: "Larasati Putri", rating: 4, text: "Multifungsi dan nyaman.", date: "2025-10-10" },
            { author: "Rama Aditya", rating: 4.5, text: "Bagus untuk tamu menginap.", date: "2025-09-20" }
        ]
    },
    {
        id: 8,
        name: "Kursi Makan Minimalis",
        price: 1200000,
        category: "kursi",
        image: "https://m.media-amazon.com/images/I/71a4infU9CL._AC_UF894,1000_QL80_.jpg",
        rating: 4.0,
        badge: "Terlaris",
        description: "Kursi makan dengan desain minimalis, cocok untuk berbagai konsep ruang makan. Nyaman dan mudah dibersihkan.",
        images: [
            "https://m.media-amazon.com/images/I/71a4infU9CL._AC_UF894,1000_QL80_.jpg",
            "https://m.media-amazon.com/images/I/71a4infU9CL._AC_UF894,1000_QL80_.jpg",
            "https://m.media-amazon.com/images/I/71a4infU9CL._AC_UF894,1000_QL80_.jpg"
        ],
        fullDescription: "Kursi dengan jok empuk dan kaki kokoh. Dijual per unit atau set, mudah dipadukan dengan meja apa saja.",
        specifications: {
            "Material": "Kayu + Jok Fabric",
            "Dimensi": "45 x 45 x 90 cm",
            "Berat": "8 kg",
            "Warna": "Coklat, Hitam",
            "Garansi": "1 Tahun"
        },
        reviews: [
            { author: "Indah Permata", rating: 4, text: "Nyaman untuk makan sehari-hari.", date: "2025-08-15" }
        ]
    },
    {
        id: 9,
        name: "Lemari TV Modern",
        price: 4800000,
        category: "lemari",
        image: "https://www.centuryply.com/blogimage/3-01-24/blog2-9.jpeg",
        rating: 4.1,
        description: "Lemari TV dengan desain modern, dilengkapi storage untuk perangkat elektronik.",
        images: [
            "https://www.centuryply.com/blogimage/3-01-24/blog2-9.jpeg",
            "https://www.centuryply.com/blogimage/3-01-24/blog2-9.jpeg",
            "https://www.centuryply.com/blogimage/3-01-24/blog2-9.jpeg"
        ],
        fullDescription: "Lemari dengan rak terbuka dan tertutup untuk TV hingga 55 inch. Desain floating opsional untuk tampilan modern.",
        specifications: {
            "Material": "Particle Board",
            "Dimensi": "160 x 40 x 50 cm",
            "Berat": "35 kg",
            "Warna": "Hitam Glossy",
            "Garansi": "2 Tahun"
        },
        reviews: [
            { author: "Fajar Nugroho", rating: 4, text: "Pas untuk ruang keluarga.", date: "2025-11-15" },
            { author: "Lina Marlina", rating: 4.2, text: "Storage banyak, rapi.", date: "2025-10-05" }
        ]
    },
    {
        id: 10,
        name: "Tempat Tidur Single",
        price: 3500000,
        category: "tempat-tidur",
        image: "https://imageresizer.furnituredealer.net/img/remote/images.furnituredealer.net/b/p/a1e18853-5f6b-4575-b42b-6c376b416583/assets/952ef238b3cf493b88ac5e491a56ec1b.jpg?format=webp&quality=85",
        rating: 4.6,
        description: "Tempat tidur single untuk kamar anak atau guest room, nyaman dan durable.",
        images: [
            "https://imageresizer.furnituredealer.net/img/remote/images.furnituredealer.net/b/p/a1e18853-5f6b-4575-b42b-6c376b416583/assets/952ef238b3cf493b88ac5e491a56ec1b.jpg?format=webp&quality=85",
            "https://imageresizer.furnituredealer.net/img/remote/images.furnituredealer.net/b/p/a1e18853-5f6b-4575-b42b-6c376b416583/assets/952ef238b3cf493b88ac5e491a56ec1b.jpg?format=webp&quality=85",
            "https://imageresizer.furnituredealer.net/img/remote/images.furnituredealer.net/b/p/a1e18853-5f6b-4575-b42b-6c376b416583/assets/952ef238b3cf493b88ac5e491a56ec1b.jpg?format=webp&quality=85"
        ],
        fullDescription: "Tempat tidur dengan frame kuat dan matras support yang baik. Cocok untuk remaja atau ruang tamu cadangan.",
        specifications: {
            "Material": "Kayu + Spring Bed",
            "Dimensi": "100 x 200 x 100 cm",
            "Berat": "40 kg",
            "Warna": "Biru, Putih",
            "Garansi": "3 Tahun"
        },
        reviews: [
            { author: "Tono Susanto", rating: 5, text: "Anak saya suka sekali.", date: "2025-09-25" }
        ]
    },
    {
        id: 11,
        name: "Sofa L-Shape",
        price: 9500000,
        category: "sofa",
        image: "https://m.media-amazon.com/images/I/81K40F1lhvL.jpg",
        rating: 4.7,
        badge: "Premium",
        description: "Sofa L-shape untuk ruang keluarga besar, dengan bahan kulit sintetis berkualitas.",
        images: [
            "https://m.media-amazon.com/images/I/81K40F1lhvL.jpg",
            "https://m.media-amazon.com/images/I/81K40F1lhvL.jpg",
            "https://m.media-amazon.com/images/I/81K40F1lhvL.jpg"
        ],
        fullDescription: "Sofa modular yang dapat disesuaikan posisi. Bahan tahan noda dan mudah dibersihkan, ideal untuk rumah dengan anak-anak.",
        specifications: {
            "Material": "Kulit Sintetis + Foam",
            "Dimensi": "250 x 180 x 85 cm",
            "Berat": "70 kg",
            "Warna": "Hitam, Coklat",
            "Garansi": "3 Tahun"
        },
        reviews: [
            { author: "Vina Panduwinata", rating: 5, text: "Luas dan nyaman untuk keluarga.", date: "2025-11-20" },
            { author: "Bambang Pamungkas", rating: 4.5, text: "Desain bagus, kualitas premium.", date: "2025-10-30" }
        ]
    },
    {
        id: 12,
        name: "Meja Kopi Kayu",
        price: 1800000,
        category: "meja",
        image: "https://i.ebayimg.com/images/g/sFMAAOSwnJ9lhZry/s-l1200.jpg",
        rating: 4.4,
        description: "Meja kopi dari kayu solid, desain rustic yang elegan.",
        images: [
            "https://i.ebayimg.com/images/g/sFMAAOSwnJ9lhZry/s-l1200.jpg",
            "https://i.ebayimg.com/images/g/sFMAAOSwnJ9lhZry/s-l1200.jpg",
            "https://i.ebayimg.com/images/g/sFMAAOSwnJ9lhZry/s-l1200.jpg"
        ],
        fullDescription: "Meja dengan finishing natural yang menonjolkan serat kayu. Cocok sebagai pusat ruang tamu dengan storage bawah.",
        specifications: {
            "Material": "Kayu Jati",
            "Dimensi": "100 x 50 x 45 cm",
            "Berat": "15 kg",
            "Warna": "Natural",
            "Garansi": "1 Tahun"
        },
        reviews: [
            { author: "Surya Bintang", rating: 4.5, text: "Rustic dan kuat.", date: "2025-08-10" }
        ]
    },
    {
        id: 13,
        name: "Kursi Bar Tinggi",
        price: 1500000,
        category: "kursi",
        image: "https://m.media-amazon.com/images/I/616RFg4ZCCL.jpg",
        rating: 4.3,
        description: "Kursi bar tinggi untuk kitchen island atau bar rumah.",
        images: [
            "https://m.media-amazon.com/images/I/616RFg4ZCCL.jpg",
            "https://m.media-amazon.com/images/I/616RFg4ZCCL.jpg",
            "https://m.media-amazon.com/images/I/616RFg4ZCCL.jpg"
        ],
        fullDescription: "Kursi dengan footrest dan swivel 360 derajat. Tinggi adjustable untuk kenyamanan optimal.",
        specifications: {
            "Material": "Logam + Kulit",
            "Dimensi": "40 x 40 x 90-110 cm",
            "Berat": "10 kg",
            "Warna": "Hitam, Silver",
            "Garansi": "1 Tahun"
        },
        reviews: [
            { author: "Rina Sari", rating: 4, text: "Nyaman untuk bar counter.", date: "2025-07-15" },
            { author: "Doni Tata", rating: 4.5, text: "Desain modern, mudah disesuaikan.", date: "2025-06-20" }
        ]
    },
    {
        id: 14,
        name: "Lemari Buku Rak",
        price: 2900000,
        category: "lemari",
        image: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/95f0b090-5e3d-411d-bf6e-19cc16b69fd3.__CR1219,0,2667,2000_PT0_SX600_V1___.jpg",
        rating: 4.5,
        description: "Lemari buku dengan rak adjustable, cocok untuk home library.",
        images: [
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/95f0b090-5e3d-411d-bf6e-19cc16b69fd3.__CR1219,0,2667,2000_PT0_SX600_V1___.jpg",
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/95f0b090-5e3d-411d-bf6e-19cc16b69fd3.__CR1219,0,2667,2000_PT0_SX600_V1___.jpg",
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/95f0b090-5e3d-411d-bf6e-19cc16b69fd3.__CR1219,0,2667,2000_PT0_SX600_V1___.jpg"
        ],
        fullDescription: "Rak dengan kapasitas hingga 100 buku. Desain open shelf untuk display mudah.",
        specifications: {
            "Material": "Kayu Laminasi",
            "Dimensi": "80 x 30 x 180 cm",
            "Berat": "40 kg",
            "Warna": "Coklat Muda",
            "Garansi": "2 Tahun"
        },
        reviews: [
            { author: "Eka Putri", rating: 5, text: "Banyak ruang untuk buku koleksi.", date: "2025-11-25" }
        ]
    },
    {
        id: 15,
        name: "Tempat Tidur Queen",
        price: 8500000,
        category: "tempat-tidur",
        image: "https://blog.woodenstreet.com/images/data/image_upload/17148268921710741118bed-banner.jpg",
        rating: 4.8,
        description: "Tempat tidur queen size dengan storage di bawah.",
        images: [
            "https://blog.woodenstreet.com/images/data/image_upload/17148268921710741118bed-banner.jpg",
            "https://blog.woodenstreet.com/images/data/image_upload/17148268921710741118bed-banner.jpg",
            "https://blog.woodenstreet.com/images/data/image_upload/17148268921710741118bed-banner.jpg"
        ],
        fullDescription: "Dilengkapi laci penyimpanan untuk selimut dan pakaian. Headboard dengan rak kecil untuk buku atau lampu.",
        specifications: {
            "Material": "Kayu + Storage",
            "Dimensi": "160 x 200 x 110 cm",
            "Berat": "70 kg",
            "Warna": "Coklat Tua",
            "Garansi": "4 Tahun"
        },
        reviews: [
            { author: "Hadi Pranoto", rating: 5, text: "Storage berguna sekali.", date: "2025-10-15" },
            { author: "Nadia Lestari", rating: 4.5, text: "Nyaman dan fungsional.", date: "2025-09-30" }
        ]
    },
    {
        id: 16,
        name: "Sofa Recliner",
        price: 6500000,
        category: "sofa",
        image: "http://www.regencyfurniture.com/cdn/shop/files/U250-GREY-RS-CRLS-set-1.jpg?v=1744391226",
        rating: 4.9,
        badge: "Luxury",
        description: "Sofa recliner dengan fitur pijat dan adjustable position.",
        images: [
            "http://www.regencyfurniture.com/cdn/shop/files/U250-GREY-RS-CRLS-set-1.jpg?v=1744391226",
            "http://www.regencyfurniture.com/cdn/shop/files/U250-GREY-RS-CRLS-set-1.jpg?v=1744391226",
            "http://www.regencyfurniture.com/cdn/shop/files/U250-GREY-RS-CRLS-set-1.jpg?v=1744391226"
        ],
        fullDescription: "Sofa dengan mekanisme recliner elektrik dan fungsi pijat built-in. Ideal untuk relaksasi setelah hari panjang.",
        specifications: {
            "Material": "Kulit Asli + Elektrik",
            "Dimensi": "180 x 90 x 100 cm",
            "Berat": "60 kg",
            "Warna": "Hitam",
            "Garansi": "3 Tahun"
        },
        reviews: [
            { author: "Agus Salim", rating: 5, text: "Fitur pijatnya luar biasa.", date: "2025-11-05" }
        ]
    },
    {
        id: 17,
        name: "Meja Belajar Anak",
        price: 2200000,
        category: "meja",
        image: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/23a47c88-26b4-4b54-b422-eb9ef8e60dc9.__CR0,0,800,600_PT0_SX800_V1___.jpg",
        rating: 4.2,
        description: "Meja belajar anak dengan desain colorful dan storage.",
        images: [
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/23a47c88-26b4-4b54-b422-eb9ef8e60dc9.__CR0,0,800,600_PT0_SX800_V1___.jpg",
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/23a47c88-26b4-4b54-b422-eb9ef8e60dc9.__CR0,0,800,600_PT0_SX800_V1___.jpg",
            "https://m.media-amazon.com/images/S/aplus-media-library-service-media/23a47c88-26b4-4b54-b422-eb9ef8e60dc9.__CR0,0,800,600_PT0_SX800_V1___.jpg"
        ],
        fullDescription: "Meja dengan tinggi adjustable dan laci untuk alat tulis. Warna cerah untuk menarik minat belajar anak.",
        specifications: {
            "Material": "Plastik + Kayu",
            "Dimensi": "80 x 50 x 60-70 cm",
            "Berat": "12 kg",
            "Warna": "Merah, Biru",
            "Garansi": "1 Tahun"
        },
        reviews: [
            { author: "Putri Ayu", rating: 4, text: "Anak senang belajar sekarang.", date: "2025-10-10" },
            { author: "Rudi Hartono", rating: 4.5, text: "Adjustable dan kuat.", date: "2025-09-15" }
        ]
    },
    {
        id: 18,
        name: "Kursi Santai Outdoor",
        price: 1800000,
        category: "kursi",
        image: "https://shop.thedpages.com/cdn/shop/products/Pacha_Outdoor_Lounge_Chair_Lifestyle5_DSHOP_1800x.jpg?v=1752659090",
        rating: 4.0,
        description: "Kursi santai untuk outdoor, tahan cuaca dan nyaman.",
        images: [
            "https://shop.thedpages.com/cdn/shop/products/Pacha_Outdoor_Lounge_Chair_Lifestyle5_DSHOP_1800x.jpg?v=1752659090",
            "https://shop.thedpages.com/cdn/shop/products/Pacha_Outdoor_Lounge_Chair_Lifestyle5_DSHOP_1800x.jpg?v=1752659090",
            "https://shop.thedpages.com/cdn/shop/products/Pacha_Outdoor_Lounge_Chair_Lifestyle5_DSHOP_1800x.jpg?v=1752659090"
        ],
        fullDescription: "Kursi dengan bahan rotan sintetis tahan UV dan air. Cocok untuk teras atau taman.",
        specifications: {
            "Material": "Rotan Sintetis",
            "Dimensi": "70 x 70 x 80 cm",
            "Berat": "10 kg",
            "Warna": "Coklat, Hitam",
            "Garansi": "2 Tahun"
        },
        reviews: [
            { author: "Sinta Dewi", rating: 4, text: "Tahan hujan, nyaman duduk.", date: "2025-08-05" }
        ]
    },
    {
        id: 19,
        name: "Lemari Dapur Modular",
        price: 7500000,
        category: "lemari",
        image: "https://www.oppeinhome.com/upload/images/ueditor/20240708/light-blue-modular-kitchen-cabinets.webp",
        rating: 4.6,
        description: "Lemari dapur modular yang mudah disesuaikan.",
        images: [
            "https://www.oppeinhome.com/upload/images/ueditor/20240708/light-blue-modular-kitchen-cabinets.webp",
            "https://www.oppeinhome.com/upload/images/ueditor/20240708/light-blue-modular-kitchen-cabinets.webp",
            "https://www.oppeinhome.com/upload/images/ueditor/20240708/light-blue-modular-kitchen-cabinets.webp"
        ],
        fullDescription: "Sistem modular dengan rak dan laci yang bisa diatur ulang. Tahan lembab untuk dapur basah.",
        specifications: {
            "Material": "Laminasi Anti Air",
            "Dimensi": "200 x 60 x 220 cm",
            "Berat": "100 kg",
            "Warna": "Putih, Biru",
            "Garansi": "3 Tahun"
        },
        reviews: [
            { author: "Bima Sakti", rating: 5, text: "Modular dan praktis.", date: "2025-11-15" },
            { author: "Cinta Laura", rating: 4.5, text: "Mudah disesuaikan dengan kebutuhan.", date: "2025-10-20" }
        ]
    },
    {
        id: 20,
        name: "Tempat Tidur Bayi",
        price: 3200000,
        category: "tempat-tidur",
        image: "https://www.newtonbaby.com/cdn/shop/files/BabylettoM23701HYHC-800x552TopSlider_1.jpg?v=1759162117&width=1445",
        rating: 4.7,
        description: "Tempat tidur bayi aman dengan pagar adjustable.",
        images: [
            "https://www.newtonbaby.com/cdn/shop/files/BabylettoM23701HYHC-800x552TopSlider_1.jpg?v=1759162117&width=1445",
            "https://www.newtonbaby.com/cdn/shop/files/BabylettoM23701HYHC-800x552TopSlider_1.jpg?v=1759162117&width=1445",
            "https://www.newtonbaby.com/cdn/shop/files/BabylettoM23701HYHC-800x552TopSlider_1.jpg?v=1759162117&width=1445"
        ],
        fullDescription: "Desain aman dengan pagar tinggi dan bahan non-toksik. Bisa diubah menjadi toddler bed saat anak besar.",
        specifications: {
            "Material": "Kayu Aman Bayi",
            "Dimensi": "120 x 60 x 90 cm",
            "Berat": "15 kg",
            "Warna": "Putih",
            "Garansi": "3 Tahun"
        },
        reviews: [
            { author: "Maya Sari", rating: 5, text: "Sangat aman untuk bayi saya.", date: "2025-11-10" },
            { author: "Rio Dewanto", rating: 4.5, text: "Kualitas bagus, mudah dirakit.", date: "2025-10-05" }
        ]
    }
];