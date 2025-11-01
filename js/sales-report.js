// Load sales report
const loadSalesReport = () => {
    const transactions = JSON.parse(localStorage.getItem('restaurant_transactions')) || [];
    
    // Get date filters
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;

    let filteredTransactions = transactions;

    // Filter by date range if provided
    if (startDate || endDate) {
        filteredTransactions = transactions.filter(transaction => {
            const transDate = new Date(transaction.date);
            const start = startDate ? new Date(startDate) : new Date(0);
            const end = endDate ? new Date(endDate + 'T23:59:59') : new Date();
            return transDate >= start && transDate <= end;
        });
    }

    // Calculate totals
    const totalRevenue = filteredTransactions.reduce((sum, t) => sum + t.total, 0);
    const totalTransactions = filteredTransactions.length;

    // Update summary
    document.getElementById('total-revenue').textContent = totalRevenue.toFixed(2);
    document.getElementById('total-transactions').textContent = totalTransactions;

    // Calculate item-wise sales
    const itemSales = {};
    filteredTransactions.forEach(transaction => {
        transaction.items.forEach(item => {
            if (!itemSales[item.name]) {
                itemSales[item.name] = {
                    quantity: 0,
                    revenue: 0
                };
            }
            itemSales[item.name].quantity += item.quantity;
            itemSales[item.name].revenue += item.price * item.quantity;
        });
    });

    // Display item-wise sales
    displayItemSales(itemSales);

    // Display transaction list
    displayTransactions(filteredTransactions);
};

// Display item-wise sales
const displayItemSales = (itemSales) => {
    const tableBody = document.getElementById('item-sales-body');
    tableBody.innerHTML = '';

    const sortedItems = Object.entries(itemSales).sort((a, b) => b[1].quantity - a[1].quantity);

    if (sortedItems.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="3" style="text-align: center; color: #888;">No sales data available</td></tr>';
        return;
    }

    sortedItems.forEach(([itemName, data]) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${itemName}</td>
            <td>${data.quantity}</td>
            <td>₹${data.revenue.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });
};

// Display transactions
const displayTransactions = (transactions) => {
    const tableBody = document.getElementById('transactions-body');
    tableBody.innerHTML = '';

    if (transactions.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #888;">No transactions found</td></tr>';
        return;
    }

    // Sort by date (newest first)
    const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedTransactions.forEach(transaction => {
        const date = new Date(transaction.date);
        const itemsList = transaction.items.map(item => `${item.name} (${item.quantity})`).join(', ');

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${transaction.billNumber || 'N/A'}</td>
            <td>${date.toLocaleString()}</td>
            <td>${itemsList}</td>
            <td>₹${transaction.total.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });
};

// Filter button
const filterReport = () => {
    loadSalesReport();
};

// Reset filter
const resetFilter = () => {
    document.getElementById('start-date').value = '';
    document.getElementById('end-date').value = '';
    loadSalesReport();
};

// Print report
const printReport = () => {
    window.print();
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set default date range to current month
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    document.getElementById('start-date').value = firstDay.toISOString().split('T')[0];
    document.getElementById('end-date').value = lastDay.toISOString().split('T')[0];

    loadSalesReport();

    document.getElementById('filter-btn').addEventListener('click', filterReport);
    document.getElementById('reset-filter-btn').addEventListener('click', resetFilter);
    document.getElementById('print-report-btn').addEventListener('click', printReport);
});

