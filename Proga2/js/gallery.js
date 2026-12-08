// Ждем, пока страница полностью загрузится
document.addEventListener('DOMContentLoaded', function() {
    
    // Находим элемент на странице, куда будем складывать карточки
    const container = document.getElementById('gallery-container');

    // Данные из файла из items.json
    fetch('data/items.json')
        .then(response => {
            // Проверка, что файл успешно загрузился
            if (!response.ok) {
                throw new Error('Ошибка загрузки JSON');
            }
            // Ответ в объект, с которым может работать JS
            return response.json(); 
        })
        .then(data => {
            // Перебираем каждый элемент массива
            data.forEach(item => {
                // Новый div для карточки
                const card = document.createElement('div');
                // Класс для стилей
                card.className = 'card';
                
                // Заполняет карточку HTML-кодом
                card.innerHTML = `
                    <img src="${item.img}" alt="Котик"> <!-- Картинка из JSON -->
                    <h3 style="font-size: 1.2rem; margin-bottom: 5px;">${item.title}</h3> <!-- Название -->
                    <p style="color: #666; margin-bottom: 10px;">${item.desc}</p> <!-- Описание -->
                    <div>
                        <span>Ваша оценка: </span> <!-- Текст -->
                        <input type="number" value="0" min="0" max="10"> <!-- Поле ввода с числом 0 по умолчанию -->
                    </div>
                `;
                
                // Готовая карточка на странице в контейнер
                container.appendChild(card);
            });
        })
        .catch(error => {
            // Если произошла ошибка
            container.innerHTML = '<p style="color: red;">Не удалось загрузить данные.</p>';
            console.error(error);
        });
});