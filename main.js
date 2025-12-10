<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Program Kasir Sederhana</title>
    <style>
        * {
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f5f5f5;
            margin: 0;
            padding: 20px;
        }
        
        .container {
            max-width: 1000px;
            margin: 0 auto;
            background-color: white;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            padding: 20px;
        }
        
        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 30px;
        }
        
        .section {
            margin-bottom: 30px;
            padding: 15px;
            border: 1px solid #ddd;
            border-radius: 5px;
        }
        
        .section-title {
            font-size: 1.2em;
            margin-top: 0;
            color: #444;
            border-bottom: 1px solid #eee;
            padding-bottom: 10px;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
        }
        
        input, select, button {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 1em;
        }
        
        button {
            background-color: #4CAF50;
            color: white;
            border: none;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        button:hover {
            background-color: #45a049;
        }
        
        .btn-danger {
            background-color: #f44336;
        }
        
        .btn-danger:hover {
            background-color: #d32f2f;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        
        th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
        }
        
        th {
            background-color: #f2f2f2;
        }
        
        .total-section {
            background-color: #f9f9f9;
            padding: 15px;
            border-radius: 5px;
            margin-top: 20px;
        }
        
        .total-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            font-size: 1.1em;
        }
        
        .total-amount {
            font-weight: bold;
            font-size: 1.3em;
            color: #e74c3c;
        }
        
        .payment-section {
            display: flex;
            gap: 10px;
            margin-top: 10px;
        }
        
        .payment-section input {
            flex: 1;
        }
        
        .payment-section button {
            width: auto;
        }
        
        .change-section {
            margin-top: 15px;
            padding: 10px;
            background-color: #e8f5e9;
            border-radius: 5px;
            display: none;
        }
        
        .receipt {
            margin-top: 30px;
            padding: 20px;
            border: 1px dashed #ccc;
            border-radius: 5px;
            background-color: #f9f9f9;
            display: none;
        }
        
        .receipt-header {
            text-align: center;
            margin-bottom: 20px;
        }
        
        .receipt-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }
        
        .receipt-total {
            border-top: 1px solid #ccc;
            padding-top: 10px;
            margin-top: 10px;
            font-weight: bold;
        }
        
        @media (min-width: 768px) {
            .form-row {
                display: flex;
                gap: 15px;
            }
            
            .form-row .form-group {
                flex: 1;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Program Kasir Sederhana</h1>
        
        <div class="section">
            <h2 class="section-title">Tambah Produk</h2>
            <div class="form-row">
                <div class="form-group">
                    <label for="productName">Nama Produk</label>
                    <input type="text" id="productName" placeholder="Masukkan nama produk">
                </div>
                <div class="form-group">
                    <label for="productPrice">Harga (Rp)</label>
                    <input type="number" id="productPrice" placeholder="Masukkan harga">
                </div>
                <div class="form-group">
                    <label for="productQuantity">Jumlah</label>
                    <input type="number" id="productQuantity" value="1" min="1">
                </div>
            </div>
            <button id="addProductBtn">Tambah ke Daftar Belanja</button>
        </div>
        
        <div class="section">
            <h2 class="section-title">Daftar Belanja</h2>
            <table id="cartTable">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Nama Produk</th>
                        <th>Harga</th>
                        <th>Jumlah</th>
                        <th>Subtotal</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody id="cartBody">
                    <!-- Daftar produk akan ditampilkan di sini -->
                </tbody>
            </table>
            
            <div class="total-section">
                <div class="total-row">
                    <span>Subtotal:</span>
                    <span id="subtotal">Rp 0</span>
                </div>
                <div class="form-group">
                    <label for="discount">Diskon (%)</label>
                    <input type="number" id="discount" min="0" max="100" value="0">
                </div>
                <div class="total-row">
                    <span>Total Diskon:</span>
                    <span id="discountAmount">Rp 0</span>
                </div>
                <div class="total-row total-amount">
                    <span>Total:</span>
                    <span id="totalAmount">Rp 0</span>
                </div>
            </div>
        </div>
        
        <div class="section">
            <h2 class="section-title">Pembayaran</h2>
            <div class="payment-section">
                <div class="form-group">
                    <label for="paymentAmount">Jumlah Bayar (Rp)</label>
                    <input type="number" id="paymentAmount" placeholder="Masukkan jumlah bayar">
                </div>
                <button id="processPaymentBtn">Proses Pembayaran</button>
            </div>
            <div class="change-section" id="changeSection">
                <div class="total-row">
                    <span>Kembalian:</span>
                    <span id="changeAmount">Rp 0</span>
                </div>
            </div>
        </div>
        
        <div class="receipt" id="receipt">
            <div class="receipt-header">
                <h2>STRUK PEMBAYARAN</h2>
                <p>TOKO ABC</p>
                <p>Jl. Contoh No. 123, Jakarta</p>
                <p>Tanggal: <span id="receiptDate"></span></p>
            </div>
            <div id="receiptItems">
                <!-- Item struk akan ditampilkan di sini -->
            </div>
            <div class="receipt-total">
                <div class="receipt-item">
                    <span>Total:</span>
                    <span id="receiptTotal">Rp 0</span>
                </div>
                <div class="receipt-item">
                    <span>Bayar:</span>
                    <span id="receiptPayment">Rp 0</span>
                </div>
                <div class="receipt-item">
                    <span>Kembali:</span>
                    <span id="receiptChange">Rp 0</span>
                </div>
            </div>
            <p style="text-align: center; margin-top: 20px;">Terima kasih atas kunjungan Anda!</p>
        </div>
        
        <div style="text-align: center; margin-top: 20px;">
            <button id="resetBtn" class="btn-danger">Reset Transaksi</button>
        </div>
    </div>

    <script>
        // Data produk
        let cart = [];
        let total = 0;
        
        // Elemen DOM
        const productNameInput = document.getElementById('productName');
        const productPriceInput = document.getElementById('productPrice');
        const productQuantityInput = document.getElementById('productQuantity');
        const addProductBtn = document.getElementById('addProductBtn');
        const cartBody = document.getElementById('cartBody');
        const subtotalElement = document.getElementById('subtotal');
        const discountInput = document.getElementById('discount');
        const discountAmountElement = document.getElementById('discountAmount');
        const totalAmountElement = document.getElementById('totalAmount');
        const paymentAmountInput = document.getElementById('paymentAmount');
        const processPaymentBtn = document.getElementById('processPaymentBtn');
        const changeSection = document.getElementById('changeSection');
        const changeAmountElement = document.getElementById('changeAmount');
        const receipt = document.getElementById('receipt');
        const receiptDate = document.getElementById('receiptDate');
        const receiptItems = document.getElementById('receiptItems');
        const receiptTotal = document.getElementById('receiptTotal');
        const receiptPayment = document.getElementById('receiptPayment');
        const receiptChange = document.getElementById('receiptChange');
        const resetBtn = document.getElementById('resetBtn');
        
        // Format angka ke Rupiah
        function formatRupiah(amount) {
            return new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0
            }).format(amount);
        }
        
        // Update tampilan keranjang
        function updateCart() {
            cartBody.innerHTML = '';
            let subtotal = 0;
            
            cart.forEach((item, index) => {
                const row = document.createElement('tr');
                const subtotalItem = item.price * item.quantity;
                subtotal += subtotalItem;
                
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${item.name}</td>
                    <td>${formatRupiah(item.price)}</td>
                    <td>${item.quantity}</td>
                    <td>${formatRupiah(subtotalItem)}</td>
                    <td>
                        <button class="btn-danger" onclick="removeProduct(${index})">Hapus</button>
                    </td>
                `;
                
                cartBody.appendChild(row);
            });
            
            // Update total
            const discount = parseFloat(discountInput.value) || 0;
            const discountAmount = subtotal * (discount / 100);
            total = subtotal - discountAmount;
            
            subtotalElement.textContent = formatRupiah(subtotal);
            discountAmountElement.textContent = formatRupiah(discountAmount);
            totalAmountElement.textContent = formatRupiah(total);
        }
        
        // Tambah produk ke keranjang
        function addProduct() {
            const name = productNameInput.value.trim();
            const price = parseFloat(productPriceInput.value);
            const quantity = parseInt(productQuantityInput.value);
            
            if (!name || isNaN(price) || price <= 0 || isNaN(quantity) || quantity <= 0) {
                alert('Harap isi semua field dengan benar!');
                return;
            }
            
            cart.push({
                name: name,
                price: price,
                quantity: quantity
            });
            
            // Reset form
            productNameInput.value = '';
            productPriceInput.value = '';
            productQuantityInput.value = '1';
            
            updateCart();
        }
        
        // Hapus produk dari keranjang
        function removeProduct(index) {
            cart.splice(index, 1);
            updateCart();
        }
        
        // Proses pembayaran
        function processPayment() {
            const paymentAmount = parseFloat(paymentAmountInput.value);
            
            if (isNaN(paymentAmount) || paymentAmount <= 0) {
                alert('Harap masukkan jumlah pembayaran yang valid!');
                return;
            }
            
            if (paymentAmount < total) {
                alert('Jumlah pembayaran kurang!');
                return;
            }
            
            const change = paymentAmount - total;
            
            // Tampilkan kembalian
            changeAmountElement.textContent = formatRupiah(change);
            changeSection.style.display = 'block';
            
            // Tampilkan struk
            generateReceipt(paymentAmount, change);
        }
        
        // Generate struk
        function generateReceipt(paymentAmount, change) {
            const now = new Date();
            receiptDate.textContent = now.toLocaleString('id-ID');
            
            receiptItems.innerHTML = '';
            
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.className = 'receipt-item';
                itemElement.innerHTML = `
                    <span>${item.name} (${item.quantity}x)</span>
                    <span>${formatRupiah(item.price * item.quantity)}</span>
                `;
                receiptItems.appendChild(itemElement);
            });
            
            receiptTotal.textContent = formatRupiah(total);
            receiptPayment.textContent = formatRupiah(paymentAmount);
            receiptChange.textContent = formatRupiah(change);
            
            receipt.style.display = 'block';
        }
        
        // Reset transaksi
        function resetTransaction() {
            cart = [];
            total = 0;
            productNameInput.value = '';
            productPriceInput.value = '';
            productQuantityInput.value = '1';
            discountInput.value = '0';
            paymentAmountInput.value = '';
            changeSection.style.display = 'none';
            receipt.style.display = 'none';
            
            updateCart();
        }
        
        // Event listeners
        addProductBtn.addEventListener('click', addProduct);
        discountInput.addEventListener('input', updateCart);
        processPaymentBtn.addEventListener('click', processPayment);
        resetBtn.addEventListener('click', resetTransaction);
        
        // Inisialisasi
        updateCart();
    </script>
</body>
</html>
