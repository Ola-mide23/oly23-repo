const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navigation-bar');

//this will show or hide the menu wheen you click the toggle button

navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
})
