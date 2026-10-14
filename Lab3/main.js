const list = document.getElementById('list');
const greet = document.getElementById('welcome');
const input = document.getElementById('input');
const template = document.getElementById('div');

list.addEventListener('click', (e) => {
        greet.textContent = 'Goodbye, ' + e.target.textContent + '!';
        e.target.remove();
    });

document.getElementById('btn').addEventListener('click', () => {
    greet.textContent = 'Hello, ' + input.value + '!';
    let item = template.content.cloneNode(true);
    item.querySelector('div').textContent = input.value;
    list.appendChild(item);
});