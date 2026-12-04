document.addEventListener('DOMContentLoaded', async () => {
    
    let data = {};
    
    // Используем fetch, который отлично работает с Live Server
    try {
        const response = await fetch('product.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        data = await response.json();
    } catch (e) {
        console.error("Ошибка загрузки JSON:", e);
        // Если файл не найден, выводим сообщение в консоль
        console.error("Проверь, что product.json лежит в той же папке, что и tst.html");
        return;
    }

    // ... дальше весь остальной код без изменений ...
    let selectedBase = null; 
    let selectedExtras = new Set(); 

    function renderCards(containerId, items, isBase = false) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.id = item.id;
            
            card.innerHTML = `
                <div class="card-title">${item.title}</div>
                <div class="card-desc">${item.desc}</div>
                <div class="card-price">от ${item.price.toLocaleString()} ₽</div>
            `;

            card.addEventListener('click', () => toggleItem(card, item, isBase));
            container.appendChild(card);
        });
    }

    function toggleItem(card, item, isBase) {
        if (isBase) {
            document.querySelectorAll('#base-types .card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedBase = item;
        } else {
            if (selectedExtras.has(item)) {
                selectedExtras.delete(item);
                card.classList.remove('active');
            } else {
                selectedExtras.add(item);
                card.classList.add('active');
            }
        }
        updateTotal();
    }

    function updateTotal() {
        let total = 0;
        if (selectedBase) total += selectedBase.price;
        selectedExtras.forEach(extra => total += extra.price);
        const totalEl = document.getElementById('cena');
        if (totalEl) totalEl.textContent = total.toLocaleString();
    }

    renderCards('base-types', data.baseTypes, true);
    renderCards('extras', data.extras, false);
    updateTotal();
});