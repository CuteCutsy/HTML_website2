// Ждем, пока страница полностью загрузится
document.addEventListener('DOMContentLoaded', function() {
    
    // Пустой блок на странице (id="about-content"), чтобы потом его заполнить
    const container = document.getElementById('about-content');

    // Данные из файла student.json
    fetch('data/student.json')
        .then(response => {
            // Проверка, что файл успешно загрузился
            if (!response.ok) {
                throw new Error('Ошибка загрузки JSON');
            }
            // Ответ в объект, с которым может работать JS
            return response.json(); 
        })
        .then(data => {
            // Если данные загрузились, создается большой HTML-код и вставляется в блок
            container.innerHTML = `
                <section>
                    <h2>Студент</h2>
                    <div class="person-card">
                        <!-- Берем фото из data.student.photo -->
                        <img src="${data.student.photo}" alt="Фото студента">
                        <!-- Берем имя из data.student.name -->
                        <h3>${data.student.name}</h3>
                        <!-- Берем email и делаем ссылку, чтобы можно было написать -->
                        <p>Email: <a href="mailto:${data.student.email}">${data.student.email}</a></p>
                        <!-- Перебираем массив с контрольными (map - это цикл) -->
                        <p>Мои работы: 
                            ${data.student.works.map(w => `<a href="${w.url}">${w.title}</a>`).join(' | ')}
                        </p>
                    </div>
                </section>

                <section>
                    <h2>Образовательная программа</h2>
                    <p><strong>${data.program.name}</strong></p>
                    <p>${data.program.description}</p>
                    <p><a href="${data.program.url}" target="_blank">Сайт программы</a></p>
                </section>

                <section>
                    <h2>Руководитель программы</h2>
                    <div class="person-card">
                        <img src="${data.director.photo}" alt="Фото руководителя">
                        <h3>${data.director.name}</h3>
                        <p>Email: <a href="mailto:${data.director.email}">${data.director.email}</a></p>
                        <p><a href="${data.director.url}" target="_blank">Страница руководителя</a></p>
                    </div>
                </section>

                <section>
                    <h2>Менеджер программы</h2>
                    <div class="person-card">
                        <img src="${data.manager.photo}" alt="Фото менеджера">
                        <h3>${data.manager.name}</h3>
                        <p>Email: <a href="mailto:${data.manager.email}">${data.manager.email}</a></p>
                        <p><a href="${data.manager.url}" target="_blank">Страница менеджера</a></p>
                    </div>
                </section>
            `;
        })
        .catch(error => {
            // Красная ошибка
            container.innerHTML = '<p style="color: red; text-align: center;">Ошибка загрузки данных. Проверьте файл data/student.json.</p>';
            console.error(error);
        });
});