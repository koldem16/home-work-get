    async function fetchProducts() {
            try {
                const res = await fetch('https://fakestoreapi.com/products');
                const data = await res.json();
                console.log('Продукты:', data);
                
                const container = document.getElementById('products');
                container.innerHTML = '<h2>Продукты</h2>' + data.map(p => 
                    `<div class="item">ID: ${p.id}, Название: ${p.title}, Цена: $${p.price}</div>`
                ).join('');
            } catch (error) {
                console.error('Ошибка продуктов:', error);
            }
        }

        async function fetchFilms() {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
                const data = await res.json();
                console.log('Фильмы (посты):', data);
                
                const container = document.getElementById('films');
                container.innerHTML = '<h2>Фильмы</h2>' + data.map(f => 
                    `<div class="item">ID: ${f.id}, Название: ${f.title}</div>`
                ).join('');
            } catch (error) {
                console.error('Ошибка фильмов:', error);
            }
        }

        async function fetchBooks() {
            try {
                const res = await fetch('https://openlibrary.org/search.json?q=javascript&limit=5');
                const data = await res.json();
                console.log('Книги:', data.docs);
                
                const container = document.getElementById('books');
                container.innerHTML = '<h2>Книги</h2>' + data.docs.map(b => 
                    `<div class="item">Название: ${b.title}, Автор: ${b.author_name?.[0] || 'Неизвестен'}</div>`
                ).join('');
            } catch (error) {
                console.error('Ошибка книг:', error);
            }
        }