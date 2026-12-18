const container = document.createElement('div');
container.setAttribute('class', 'container');
document.body.appendChild(container);


const title = document.createElement('h1');
title.setAttribute('class', 'title');
title.textContent = 'პროექტები';

const subtitle = document.createElement('h4');
subtitle.setAttribute('class', 'sub-title');
subtitle.textContent = 'იხილეთ ჩვენი პროექტები';

const ul = document.createElement('ul');

for (let i = 0; i <= 5; i++) {
    const li = document.createElement('li');
    li.setAttribute('class', 'item-' + (i + 1));
    ul.appendChild(li);
    const a = document.createElement('a');
    a.setAttribute('href', '#');
    a.textContent = 'პროექტი ' + (i + 1);
    li.appendChild(a);
}
const button = document.createElement('button');
button.textContent = 'ყველა პროექტი';

button.textContent = 'პროექტების ნახვა';


ul.children[2].id = 'unique-project';
container.appendChild(title);
container.appendChild(subtitle);
container.appendChild(ul);
container.appendChild(button);



document.body.appendChild(container);



// const container = document.querySelector('.container');
// container.setAttribute('id', 'my-container');

// const h1 = container.querySelector('h1');
// h1.style.color = 'green';

// const h4 = container.querySelector('h4');
// h4.removeAttribute('class');
// h4.style.fontSize = '50px';














