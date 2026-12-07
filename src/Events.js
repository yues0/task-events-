/**
 * 1. Создание кнопки, которая удаляет сама себя
 */
export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';

    button.addEventListener('click', () => {
        button.remove();
    });

    document.body.append(button);
}

/**
 * 2. Создание списка из массива строк с атрибутом title при наведении
 */
export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;

        // Атрибут title добавляем ТОЛЬКО при наведении
        li.addEventListener('mouseover', () => {
            li.title = text;
        });

        ul.append(li);
    });

    document.body.append(ul);
}

/**
 * 3. Создание ссылки с логикой изменения текста при первом клике
 */
export function createLink() {
    const a = document.createElement('a');
    a.href = 'https://tensor.ru/';
    a.textContent = 'tensor';

    a.addEventListener('click', function handler(e) {
        e.preventDefault();
        a.textContent = `${a.textContent} ${a.href}`;
        a.removeEventListener('click', handler);
    });

    document.body.append(a);
}

/**
 * 4. Создание списка с кнопкой добавления и обработчиками
 */
export function createList() {
    const ul = document.createElement('ul');
    const li = document.createElement('li');
    li.textContent = 'Пункт';
    ul.append(li);

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    const addExclamation = (e) => {
        e.target.textContent += '!';
    };

    li.addEventListener('click', addExclamation);

    button.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        newLi.addEventListener('click', addExclamation);
        ul.append(newLi);
    });

    document.body.append(ul);
    document.body.append(button);
}
