const list = document.getElementById('list');
const input = document.getElementById('input');
const template = document.getElementById('div');
const count = document.getElementById('count');
const clear = document.getElementById('clear');
const clearAll = document.getElementById('clearAll');
const all = document.getElementById('all');
const active = document.getElementById('active');
const completed = document.getElementById('completed');

const observer = new MutationObserver(() => {
    const totalItems = list.querySelectorAll('div').length;
    const completedItems = list.querySelectorAll('div input:checked').length;
    const remainingItems = totalItems - completedItems;
    count.textContent = `${remainingItems} items left`;
});

observer.observe(list, { childList: true, subtree: true });

list.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
        e.target.closest('div').remove();
    }
});

function addItem() {
    if (input.value.trim() === '') return;
    let item = template.content.cloneNode(true);
    item.querySelector('.name').textContent = input.value;
    list.appendChild(item);
    input.value = '';
}

document.getElementById('btn').addEventListener('click', addItem);

all.addEventListener('click', () => {
    list.querySelectorAll('div').forEach((item) => {
        item.style.display = '';
    });
});

active.addEventListener('click', () => {
    list.querySelectorAll('div').forEach((item) => {
        if (item.querySelector('.check').checked) {
            item.style.display = 'none';
        } else {
            item.style.display = '';
        }
    });
});

completed.addEventListener('click', () => {
    list.querySelectorAll('div').forEach((item) => {
        if (!item.querySelector('.check').checked) {
            item.style.display = 'none';
        } else {
            item.style.display = '';
        }
    });
});

clear.addEventListener('click', () => {
    list.querySelectorAll('div').forEach((item) => {
        if (item.querySelector('.check').checked) {
            item.remove();
        }
    });
});

clearAll.addEventListener('click', () => {
    list.querySelectorAll('div').forEach((item) => {
        item.remove();
    });
});