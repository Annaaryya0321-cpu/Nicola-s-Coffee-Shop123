body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    color: #333;
    background-color: #f4f4f4;
}

header {
    background-color: #8B4513;
    color: white;
    padding: 1rem;
    position: fixed;
    width: 100%;
    top: 0;
    z-index: 100;
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav-links {
    list-style: none;
    display: flex;
    gap: 1rem;
}

.nav-links a {
    color: white;
    text-decoration: none;
}

.menu-toggle {
    display: none;
    cursor: pointer;
}

.hero, .menu-section, .about-section, .contact-section, .gallery {
    padding: 5rem 2rem 2rem;
    text-align: center;
}

.hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #FFF8DC;
}

.hero-content {
    max-width: 50%;
}

.btn {
    background-color: #8B4513;
    color: white;
    padding: 0.5rem 1rem;
    text-decoration: none;
    border-radius: 5px;
}

.hero-image, .about-image {
    max-width: 40%;
    border-radius: 10px;
}

.gallery-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
}

.gallery-grid img {
    width: 100%;
    border-radius: 10px;
}

.menu-items {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
}

.item {
    max-width: 250px;
    margin: 1rem;
    background: white;
    padding: 1rem;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
}

.item img {
    width: 100%;
    border-radius: 10px;
}

footer {
    background-color: #8B4513;
    color: white;
    text-align: center;
    padding: 1rem;
}

/* Mobile responsiveness */
@media (max-width: 768px) {
    .nav-links {
        display: none;
        flex-direction: column;
        position: absolute;
        top: 100%;
        right: 0;
        background-color: #8B4513;
        width: 100%;
    }
    .nav-links.active {
        display: flex;
    }
    .menu-toggle {
        display: block;
    }
    .hero {
        flex-direction: column;
    }
    .hero-content {
        max-width: 100%;
    }
    .hero-image, .about-image {
        max-width: 80%;
    }
}