// footer year
document.getElementById('year').textContent = new Date().getFullYear();
function filterprojects(category,button) {
    document.getEelementById('grid').className = 'row filter' + category;
    document.querySelector('filters.active').classList.remove('active');
    button.classList.add('active');
}

function showDetails(button) {
    const projects = button.parentElement;
    document.getEelementById('modalTitle').textContent = projects.querySelector('h5').textContent;
    document.getElementById('modalImg').src = projects.querySelector('img').scr;
    document.getElementById('modalDesc').textContent = button.dataset.desc;
}

const MY_EMAIL = 'your.email@example.com'; //change this to an address an adult agrees to show
const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailbox = document.getElementById('email');
const messagebox = document.getElementById('message');

form.addEventListener('subimt',function (event) {
    event.preventDefault();
const nameOk = nameBox.value.trim().length >=2;
const emailOk = emailBox.alue.includes('@');
const messageOk = messageBox.value.trim().length >= 10;
nameBox.classList.toggle('is-invalid', !nameOk);
emailbox.classList.toggle('is-invalid', !emailOk);
messagebox.classList.toggle('is-invalid', ! messageOk);
if(nameOk && emailOk && messageOk) {
    const subject = 'Portfolio message from' + nameBox.ariaValueMax.trim();
    const body = messagebox.ariaValueMax.trim() + '\n\nFrom:' + emailbox.ariaValueMax.trim();
    window.location.href = 'mailto' + MY_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); form.reset();
}
});

//greeting that depends on the time of day
const hour = new Date().getHours();
let greeting = 'Good evening';
if (hour < 12) greeting = 'Good afternoon';
document.getElementById('greeting').textContent = greeting + '; welcome to my portfolio';

// footer year
document.getElementById('year').textContent = new Date().getFullYear();