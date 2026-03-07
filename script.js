// --- 1. MA'LUMOTLARNI SAQLASH TIZIMI (LocalStorage) ---
        const getData = (key, def) => JSON.parse(localStorage.getItem(key)) || def;
        const saveData = (key, data) => localStorage.setItem(key, JSON.stringify(data));

        let orders = getData('portfolio_orders', [
            { id: 1001, client: "Egamov Anasxon", product: "MacBook Pro 16", amount: 2500, status: "completed" },
            { id: 1002, client: "Rashidov Abubakr", product: "iPhone 13 Pro", amount: 1200, status: "pending" },
            { id: 1003, client: "Karimov Anasxon", product: "Samsung S24 Ultra", amount: 499, status: "completed" },
            { id: 1004, client: "Odilov Abdurahmon", product: "Samsung S23 Ultra", amount: 799, status: "cancelled" },
            { id: 1005, client: "Rasulov Bosithon", product: "MacBook  16", amount: 2500, status: "completed" },
            { id: 1006, client: "Xoliqova Azizhon", product: "iPhone 13 Pro max", amount: 1700, status: "pending" },
            { id: 1007, client: "Turaqulov Ozodbek", product: "Samsung S21 Ultra", amount: 699, status: "completed" }
        ]);

        let clients = getData('portfolio_clients', [
            { id: 1, name: "Tursunov Akramhon", email: "akramhon@gmail.com", phone: "+998901234567" },
            { id: 2, name: "Isaqov Muhammad Masum", email: "isaqovv@mail.ru", phone: "+998931112233" },
            { id: 3, name: "inomiddinov Asilbek", email: "achi@gmail.com", phone: "+998908605452" },
            { id: 4, name: "Rahmonov Asror", email: "asorhon@mail.ru", phone: "+998905663879" },
        ]);

        // --- 2. SIDEBAR TOGGLE (Mobil uchun yangi funksiya) ---
        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('active');
        }

        // --- 3. NAVIGATSIYA ---
        const navItems = document.querySelectorAll('.nav-item');
        const sections = document.querySelectorAll('.page-section');
        const cards = document.querySelectorAll('.card[data-link]');

        function navigateTo(pageId) {
            navItems.forEach(item => item.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));
            
            document.querySelector(`.nav-item[data-page="${pageId}"]`).classList.add('active');
            document.getElementById(`page-${pageId}`).classList.add('active');
            
            // Mobil menyu ochiq bo'lsa, sahifa tanlanganda yopilsin
            if(window.innerWidth <= 900) {
                document.getElementById('sidebar').classList.remove('active');
            }
        }

        navItems.forEach(item => item.addEventListener('click', () => navigateTo(item.dataset.page)));
        cards.forEach(card => card.addEventListener('click', () => navigateTo(card.dataset.link)));

        // --- 4. RENDER FUNKSIYALARI ---
        
        // Sanani ko'rsatish
        document.getElementById('current-date').innerText = new Date().toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

        function updateStats() {
            const revenue = orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.amount, 0);
            const completed = orders.filter(o => o.status === 'completed').length;
            
            document.getElementById('stat-orders').innerText = orders.length;
            document.getElementById('stat-clients').innerText = clients.length;
            document.getElementById('stat-revenue').innerText = '$' + revenue.toLocaleString();
            document.getElementById('stat-completed').innerText = orders.length > 0 ? Math.round((completed / orders.length) * 100) + '%' : '0%';
        }

        function renderHomeTable() {
            const tbody = document.getElementById('home-table');
            tbody.innerHTML = '';
            orders.slice(-5).reverse().forEach(o => {
                const badgeClass = o.status === 'completed' ? 'success' : o.status === 'pending' ? 'warning' : 'danger';
                tbody.innerHTML += `
                    <tr onclick="editOrder(${o.id})">
                        <td><span style="color:var(--primary); font-weight:600;">#${o.id}</span></td>
                        <td>${o.client}</td>
                        <td>${o.product}</td>
                        <td><span class="badge badge-${badgeClass}">${o.status}</span></td>
                    </tr>
                `;
            });
        }

        function renderOrdersTable() {
            const tbody = document.getElementById('orders-table');
            tbody.innerHTML = '';
            orders.forEach(o => {
                const badgeClass = o.status === 'completed' ? 'success' : o.status === 'pending' ? 'warning' : 'danger';
                tbody.innerHTML += `
                    <tr onclick="editOrder(${o.id})">
                        <td><span style="color:var(--primary); font-weight:600;">#${o.id}</span></td>
                        <td>${o.client}</td>
                        <td>${o.product}</td>
                        <td>$${o.amount.toLocaleString()}</td>
                        <td><span class="badge badge-${badgeClass}">${o.status}</span></td>
                    </tr>
                `;
            });
        }

        function renderClientsTable() {
            const tbody = document.getElementById('clients-table');
            tbody.innerHTML = '';
            clients.forEach(c => {
                tbody.innerHTML += `
                    <tr onclick="editClient(${c.id})">
                        <td><strong>${c.name}</strong></td>
                        <td>${c.email}</td>
                        <td>${c.phone}</td>
                    </tr>
                `;
            });
        }

        function renderAll() {
            updateStats();
            renderHomeTable();
            renderOrdersTable();
            renderClientsTable();
        }

        // --- 5. CRUD AMALLARI ---

        // Order Logic
        function openOrderModal() {
            document.getElementById('orderId').value = '';
            document.getElementById('orderClient').value = '';
            document.getElementById('orderProduct').value = '';
            document.getElementById('orderAmount').value = '';
            document.getElementById('orderStatus').value = 'pending';
            document.getElementById('orderModalTitle').innerText = "Yangi Buyurtma";
            document.getElementById('btnDeleteOrder').style.display = 'none';
            document.getElementById('orderModal').classList.add('active');
        }

        function editOrder(id) {
            const order = orders.find(o => o.id === id);
            document.getElementById('orderId').value = order.id;
            document.getElementById('orderClient').value = order.client;
            document.getElementById('orderProduct').value = order.product;
            document.getElementById('orderAmount').value = order.amount;
            document.getElementById('orderStatus').value = order.status;
            document.getElementById('orderModalTitle').innerText = "Buyurtmani Tahrirlash";
            document.getElementById('btnDeleteOrder').style.display = 'block';
            document.getElementById('orderModal').classList.add('active');
        }

        function saveOrder() {
            const id = document.getElementById('orderId').value;
            const newOrder = {
                id: id || Date.now(),
                client: document.getElementById('orderClient').value,
                product: document.getElementById('orderProduct').value,
                amount: Number(document.getElementById('orderAmount').value),
                status: document.getElementById('orderStatus').value
            };

            if (!newOrder.client || !newOrder.product) return alert("Ma'lumotlar to'liq emas!");

            if (id) {
                const idx = orders.findIndex(o => o.id == id);
                orders[idx] = newOrder;
            } else {
                orders.push(newOrder);
            }

            saveData('portfolio_orders', orders);
            renderAll();
            closeModal('orderModal');
        }

        function deleteOrder() {
            if(confirm("O'chirishni tasdiqlaysizmi?")) {
                orders = orders.filter(o => o.id != document.getElementById('orderId').value);
                saveData('portfolio_orders', orders);
                renderAll();
                closeModal('orderModal');
            }
        }

        // Client Logic
        function openClientModal() {
            document.getElementById('clientId').value = '';
            document.getElementById('clientName').value = '';
            document.getElementById('clientEmail').value = '';
            document.getElementById('clientPhone').value = '';
            document.getElementById('clientModalTitle').innerText = "Yangi Mijoz";
            document.getElementById('btnDeleteClient').style.display = 'none';
            document.getElementById('clientModal').classList.add('active');
        }

        function editClient(id) {
            const client = clients.find(c => c.id === id);
            document.getElementById('clientId').value = client.id;
            document.getElementById('clientName').value = client.name;
            document.getElementById('clientEmail').value = client.email;
            document.getElementById('clientPhone').value = client.phone;
            document.getElementById('clientModalTitle').innerText = "Mijozni Tahrirlash";
            document.getElementById('btnDeleteClient').style.display = 'block';
            document.getElementById('clientModal').classList.add('active');
        }

        function saveClient() {
            const id = document.getElementById('clientId').value;
            const newClient = {
                id: id || Date.now(),
                name: document.getElementById('clientName').value,
                email: document.getElementById('clientEmail').value,
                phone: document.getElementById('clientPhone').value
            };

            if (!newClient.name) return alert("Ism kiritilmadi!");

            if (id) {
                const idx = clients.findIndex(c => c.id == id);
                clients[idx] = newClient;
            } else {
                clients.push(newClient);
            }

            saveData('portfolio_clients', clients);
            renderAll();
            closeModal('clientModal');
        }

        function deleteClient() {
            if(confirm("O'chirishni tasdiqlaysizmi?")) {
                clients = clients.filter(c => c.id != document.getElementById('clientId').value);
                saveData('portfolio_clients', clients);
                renderAll();
                closeModal('clientModal');
            }
        }

        function closeModal(id) { document.getElementById(id).classList.remove('active'); }

        // Search Logic
        document.getElementById('globalSearch').addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            // Oddiy qidiruv 
            const filtered = orders.filter(o => 
                o.client.toLowerCase().includes(term) || 
                o.product.toLowerCase().includes(term) || 
                o.id.toString().includes(term)
            );
            
            const tbody = document.getElementById('orders-table');
            tbody.innerHTML = '';
            filtered.forEach(o => {
                const badgeClass = o.status === 'completed' ? 'success' : o.status === 'pending' ? 'warning' : 'danger';
                tbody.innerHTML += `
                    <tr onclick="editOrder(${o.id})">
                        <td><span style="color:var(--primary); font-weight:600;">#${o.id}</span></td>
                        <td>${o.client}</td>
                        <td>${o.product}</td>
                        <td>$${o.amount.toLocaleString()}</td>
                        <td><span class="badge badge-${badgeClass}">${o.status}</span></td>
                    </tr>
                `;
            });
            navigateTo('orders');
        });

        // --- 6. CHARTS (Statistika) ---
        const ctx1 = document.getElementById('revenueChart').getContext('2d');
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen'],
                datasets: [{
                    label: 'Daromad',
                    data: [1200, 1900, 3000, 2500, 2800, 3200, 4100, 3800, 4600],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#6366f1',
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, grid: { borderDash: [5, 5] } }, x: { grid: { display: false } } }
            }
        });

        const ctx2 = document.getElementById('sourcesChart').getContext('2d');
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['To\'g\'ri kirish', 'Qidiruv', 'Ijtimoiy tarmoq'],
                datasets: [{
                    data: [40, 35, 25],
                    backgroundColor: ['#6366f1', '#22c55e', '#f59e0b'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                cutout: '70%',
                plugins: { legend: { position: 'bottom', labels: { usePointStyle: true } } }
            }
        });

        // --- INITIALIZATION ---
        renderAll();