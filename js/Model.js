class Model {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.links = JSON.parse(localStorage.getItem('links')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    }

  
    register(email, login, password, gender, birthday) {
        const userExists = this.users.find(u => u.login === login || u.email === email);
        if (userExists) return { success: false, message: 'Користувач вже існує!' };

        const newUser = { id: Date.now(), email, login, password, gender, birthday };
        this.users.push(newUser);
        this.save();
        return { success: true };
    }

    login(login, password) {
        const user = this.users.find(u => u.login === login && u.password === password);
        if (user) {
            this.currentUser = user;
            this.save();
            return { success: true };
        }
        return { success: false, message: 'Невірний логін або пароль!' };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }

    addLink(longUrl, shortUrl) {
        if (!this.currentUser) return { success: false, message: 'Авторизуйтесь!' };
        
        const isDuplicate = this.links.some(l => l.shortUrl === shortUrl);
        if (isDuplicate) return { success: false, message: 'Це коротке ім\'я вже зайняте!' };

        const newLink = {
            id: Date.now(),
            userId: this.currentUser.id,
            longUrl,
            shortUrl
        };

        this.links.push(newLink);
        this.save();
        return { success: true };
    }

    deleteLink(id) {
        this.links = this.links.filter(l => l.id !== id);
        this.save();
    }

    getLinksForUser() {
        if (!this.currentUser) return [];
        return this.links.filter(l => l.userId === this.currentUser.id);
    }

    save() {
        localStorage.setItem('users', JSON.stringify(this.users));
        localStorage.setItem('links', JSON.stringify(this.links));
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }
}