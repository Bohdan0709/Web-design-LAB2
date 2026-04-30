class Controller {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.init();
    }

    init() {
    const user = this.model.currentUser;
    this.view.renderNav(user);

    // Логіка для сторінки КАБІНЕТУ
    if (window.location.pathname.includes('cabinet.html')) {
        if (!user) {
            // Якщо не залогінений 
            window.location.href = 'login.html';
        } else {
            this.view.renderProfile(user);
        }
    }

   
    if (window.location.pathname.includes('main.html')) {
    if (user) {
        this.view.renderLinks(this.model.getLinksForUser());
    } else {
        if (this.view.mainWorkArea) this.view.mainWorkArea.style.display = 'none';
        window.location.href = 'login.html';
    }
}
    this.setupListeners();
}

    setupListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.id === 'logoutBtn') this.model.logout();
        });

        this.view.regForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const res = this.model.register(fd.get('email'), fd.get('login'), fd.get('password'), fd.get('gender'), fd.get('birthday'));
            if (res.success) {
                this.view.showAlert('Успіх! Увійдіть.', 'success');
                setTimeout(() => window.location.href = 'login.html', 1500);
            } else this.view.showAlert(res.message);
        });

        this.view.loginForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const res = this.model.login(fd.get('login'), fd.get('password'));
            if (res.success) window.location.href = 'main.html';
            else this.view.showAlert(res.message);
        });

        // Додавання посилання
        this.view.linkForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const res = this.model.addLink(fd.get('long_url'), fd.get('short_url'));
            if (res.success) {
                this.view.renderLinks(this.model.getLinksForUser());
                e.target.reset();
            } else this.view.showAlert(res.message);
        });

        // Видалення посилання
        this.view.linksContainer?.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                this.model.deleteLink(Number(e.target.dataset.id));
                this.view.renderLinks(this.model.getLinksForUser());
            }
        });
    }
}

const app = new Controller(new Model(), new View());
