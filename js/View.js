class View {
    constructor() {
        this.navAuth = document.querySelector('#navAuth');
        this.errorDisplay = document.querySelector('#errorAlert');
        
        // Сторінка скорочувача 
        this.linkForm = document.querySelector('#addLinkForm');
        this.linksContainer = document.querySelector('#linksContainer');
        this.mainWorkArea = document.querySelector('#mainWorkArea');

        // Сторінка кабінету
        this.profileData = document.querySelector('#profileData');
        
        // Форми реєстрації/входу
        this.regForm = document.querySelector('#registerForm');
        this.loginForm = document.querySelector('#loginForm');
    }

    renderNav(user) {
        if (!this.navAuth) return;
        this.navAuth.innerHTML = user 
            ? `<a href="cabinet.html" class="btn btn-outline-light btn-nav">Кабінет</a>
               <button id="logoutBtn" class="btn btn-orange btn-nav">Вийти</button>`
            : `<a href="login.html" class="btn btn-outline-light btn-nav">Увійти</a>
               <a href="register.html" class="btn btn-orange btn-nav">Реєстрація</a>`;
    }

    renderLinks(links) {
        if (!this.linksContainer) return;
        if (links.length === 0) {
            this.linksContainer.innerHTML = '<p class="text-center text-muted mt-3">У вас ще немає посилань.</p>';
            return;
        }

        this.linksContainer.innerHTML = links.map(link => `
            <div class="link-item text-dark p-3 mb-3 shadow-sm" style="background: #f1f1f1; border-radius: 10px;">
                <p class="small mb-1 text-truncate"><b>Довга:</b> ${link.longUrl}</p>
                <p class="mb-2"><b>Коротка:</b> 
                    <a href="${link.longUrl}" target="_blank" style="color: #ff5e4d; font-weight: bold;">
                        ${window.location.host}/s/${link.shortUrl}
                    </a>
                </p>
                <button class="btn btn-orange btn-sm delete-btn" data-id="${link.id}">Видалити 🗑</button>
            </div>
        `).join('');
    }

    renderProfile(user) {
        if (!this.profileData || !user) return;
        this.profileData.innerHTML = `
            <h1>Кабінет користувача</h1>
            <p class="fs-4 mt-4">Привіт, <b>${user.login}</b></p>
            <hr>
            <p class="fs-5"><b>Email:</b> ${user.email}</p>
            <p class="fs-5"><b>Стать:</b> ${user.gender === 'male' ? 'Чоловіча' : 'Жіноча'}</p>
            <p class="fs-5"><b>Дата народження:</b> ${user.birthday || 'Не вказана'}</p>
            <hr>
            <a href="main.html" class="btn btn-outline-dark mt-3">До моїх посилань</a>
        `;
    }

    showAlert(message, type = 'danger') {
        if (!this.errorDisplay) return;
        this.errorDisplay.textContent = message;
        this.errorDisplay.className = `alert alert-${type} p-2 small text-center`;
        this.errorDisplay.style.display = 'block';
        setTimeout(() => { this.errorDisplay.style.display = 'none'; }, 4000);
    }
}