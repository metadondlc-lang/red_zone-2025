document.addEventListener("DOMContentLoaded", async () => {
    
    // ===================================================================
    //  МОЗГ АНИМАЦИИ ФОНА
    // ===================================================================
    await tsParticles.load("particles-js", {
        fpsLimit: 60,
        particles: {
            number: { value: 50, density: { enable: true, value_area: 800 } },
            color: { value: "#ff0000" },
            shape: { type: "square" },
            opacity: {
                value: {min: 0.1, max: 0.5},
                animation: { enable: true, speed: 1, startValue: "random", destroy: "none" }
            },
            size: {
                value: {min: 1, max: 4},
                animation: { enable: true, speed: 4, startValue: "random", destroy: "none" }
            },
            links: {
                enable: true,
                distance: 150,
                color: "#ff0000",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                straight: false,
                outModes: "out"
            }
        },
        interactivity: {
            events: {
                onHover: { enable: true, mode: "repulse" },
                onClick: { enable: true, mode: "push" }
            },
            modes: {
                repulse: { distance: 100, duration: 0.4 },
                push: { quantity: 4 }
            }
        },
        detectRetina: true
    });


    // ===================================================================
    //  ВАШИ ИГРЫ НАХОДЯТСЯ ЗДЕСЬ!
    // ===================================================================
    const games = [
        {
            id: 1,
            title: "Cyberpunk 2077",
            poster: "https://image.api.playstation.com/vulcan/ap/rnd/202111/3013/cKZ4f_6_K_2Sj-k-K_1Sj-k-K.png",
            rating: 8.7,
            views: "125,834",
            description: "Приключенческая ролевая игра, действие которой происходит в мегаполисе Найт-Сити, где власть, роскошь и модификации тела ценятся выше всего. Вы играете за V, наёмника в поисках устройства, позволяющего обрести бессмертие.",
            tags: ["Ролевая игра", "Открытый мир", "Киберпанк"],
            torrentLink: "https://www.dropbox.com/scl/fi/efk8vct78tapatgq22s9d/index.html?rlkey=gjxv5pwyzq91kaff9b11svs3e&st=xat10zz1&dl=1"
        },
        {
            id: 2,
            title: "The Witcher 3: Wild Hunt",
            poster: "https://image.api.playstation.com/vulcan/ap/rnd/202211/0711/kh4MUIuMmHlktOHar3lVl6rY.png",
            rating: 9.8,
            views: "215,480",
            description: "Ролевая игра нового поколения с глубоким сюжетом, действие которой происходит в огромном открытом фэнтезийном мире. Вам предстоит играть за ведьмака Геральта из Ривии и найти Дитя Предназначения.",
            tags: ["Ролевая игра", "Фэнтези", "Открытый мир"],
            torrentLink: "#"
        },
        {
            id: 3,
            title: "Red Dead Redemption 2",
            poster: "https://image.api.playstation.com/vulcan/img/rnd/202010/2618/Y02ljdBodKFBiziorYgqftLE.png",
            rating: 9.7,
            views: "189,102",
            description: "Эпическая история о жизни в Америке на заре современной эпохи. После неудачного ограбления банде Артура Моргана приходится пуститься в бега. Им предстоит грабить, сражаться и выживать в самом сердце Америки.",
            tags: ["Экшен", "Вестерн", "Открытый мир"],
            torrentLink: "#"
        },
        {
            id: 4,
            title: "Doom Eternal",
            poster: "https://upload.wikimedia.org/wikipedia/ru/a/a9/Doom_Eternal_cover_art.jpg",
            rating: 9.1,
            views: "98,550",
            description: "Станьте Палачом Рока и спасите Землю от демонов в этом динамичном шутере от первого лица. Вас ждут новые способности, оружие и невиданные ранее враги.",
            tags: ["Шутер", "Экшен", "Хоррор"],
            torrentLink: "#"
        }
    ];

    // --- Код ниже лучше не трогать, он отвечает за работу сайта ---

    const gallery = document.getElementById('game-gallery');
    const modal = document.getElementById('game-modal');
    const modalClose = document.querySelector('.modal-close');
    const searchInput = document.getElementById('search-input');
    const preloader = document.getElementById('preloader');

    // --- ЛОГИКА ЭКРАНА ЗАГРУЗКИ ---
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);

    // --- ЛОГИКА ПОИСКА И ОТОБРАЖЕНИЯ ИГР ---
    function renderGames(gamesToRender) {
        gallery.innerHTML = '';
        gamesToRender.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.dataset.id = game.id;
            // --- УБРАН СТАРЫЙ ЗНАЧОК ВЕРИФИКАЦИИ ---
            card.innerHTML = `
                <img src="${game.poster}" alt="${game.title}">
                <div class="game-title">${game.title}</div>
            `;
            gallery.appendChild(card);
        });
    }

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredGames = games.filter(game => 
            game.title.toLowerCase().includes(searchTerm)
        );
        renderGames(filteredGames);
    });

    renderGames(games);

    // --- ЛОГИКА МОДАЛЬНОГО ОКНА ---
    function generateStars(rating) {
        let starsHTML = '';
        const score = Math.round(rating) / 2;
        for (let i = 1; i <= 5; i++) {
            starsHTML += (i <= score) ? '★' : '☆';
        }
        return `<span>${rating} / 10</span> ${starsHTML}`;
    }

    gallery.addEventListener('click', (event) => {
        const card = event.target.closest('.game-card');
        if (card) {
            const gameId = parseInt(card.dataset.id);
            const gameData = games.find(g => g.id === gameId);
            openModal(gameData);
        }
    });

    function openModal(game) {
        document.getElementById('modal-img').src = game.poster;
        document.getElementById('modal-title').innerText = game.title;
        document.getElementById('modal-views').innerText = `👁️ ${game.views}`;
        document.getElementById('modal-rating').innerHTML = generateStars(game.rating);
        document.getElementById('modal-description').innerText = game.description;
        document.getElementById('modal-download').href = game.torrentLink;

        const tagsContainer = document.getElementById('modal-tags');
        tagsContainer.innerHTML = '';
        game.tags.forEach(tag => {
            tagsContainer.innerHTML += `<span class="tag">${tag}</span>`;
        });
        
        modal.classList.remove('hidden');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.add('hidden');
        document.body.classList.remove('modal-open');
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
});