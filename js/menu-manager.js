// Load and display menu items in table
const loadMenuTable = () => {
    const menu = JSON.parse(localStorage.getItem('restaurant_menu')) || [];
    const tableBody = document.getElementById('menu-table-body');
    tableBody.innerHTML = '';

    menu.forEach(item => {
        const row = document.createElement('tr');
        row.dataset.itemId = item.id;
        row.innerHTML = `
            <td><img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80?text=${encodeURIComponent(item.name)}'"></td>
            <td><span class="editable" data-field="name">${item.name}</span></td>
            <td><span class="editable" data-field="category">${item.category}</span></td>
            <td><span class="editable" data-field="price">₹${item.price.toFixed(2)}</span></td>
            <td><span class="editable" data-field="description">${item.description || ''}</span></td>
            <td>
                <button class="btn-edit" onclick="editItem(${item.id})">Edit</button>
                <button class="btn-delete" onclick="deleteItem(${item.id})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
};

// Add new menu item
const addMenuItem = (e) => {
    e.preventDefault();

    const name = document.getElementById('item-name').value.trim();
    const category = document.getElementById('item-category').value;
    const price = parseFloat(document.getElementById('item-price').value);
    const image = document.getElementById('item-image').value.trim();
    const description = document.getElementById('item-description').value.trim();

    if (!name || !price || !image) {
        alert('Please fill in all required fields');
        return;
    }

    const menu = JSON.parse(localStorage.getItem('restaurant_menu')) || [];
    const newId = menu.length > 0 ? Math.max(...menu.map(m => m.id)) + 1 : 1;

    const newItem = {
        id: newId,
        name: name,
        category: category,
        price: price,
        image: image,
        description: description
    };

    menu.push(newItem);
    localStorage.setItem('restaurant_menu', JSON.stringify(menu));

    // Reset form
    document.getElementById('add-item-form').reset();

    // Reload table
    loadMenuTable();

    alert('Menu item added successfully!');
};

// Edit menu item
let editingItemId = null;

const editItem = (itemId) => {
    if (editingItemId !== null && editingItemId !== itemId) {
        cancelEdit();
    }

    editingItemId = itemId;
    const menu = JSON.parse(localStorage.getItem('restaurant_menu')) || [];
    const item = menu.find(m => m.id === itemId);

    if (!item) return;

    const row = document.querySelector(`tr[data-item-id="${itemId}"]`);
    const cells = row.querySelectorAll('td');

    // Make fields editable
    cells[0].innerHTML = `<input type="url" class="edit-input" value="${item.image}" data-field="image" placeholder="Image URL">`;
    cells[1].innerHTML = `<input type="text" class="edit-input" value="${item.name}" data-field="name">`;
    cells[2].innerHTML = `
        <select class="edit-input" data-field="category">
            <option value="Breakfast" ${item.category === 'Breakfast' ? 'selected' : ''}>Breakfast</option>
            <option value="Rice" ${item.category === 'Rice' ? 'selected' : ''}>Rice</option>
            <option value="Bread" ${item.category === 'Bread' ? 'selected' : ''}>Bread</option>
        </select>
    `;
    cells[3].innerHTML = `<input type="number" class="edit-input" value="${item.price}" step="0.01" min="0" data-field="price">`;
    cells[4].innerHTML = `<textarea class="edit-input" data-field="description" rows="2">${item.description || ''}</textarea>`;

    // Update action buttons
    cells[5].innerHTML = `
        <button class="btn-save" onclick="saveItem(${itemId})">Save</button>
        <button class="btn-cancel-edit" onclick="cancelEdit()">Cancel</button>
    `;
};

const saveItem = (itemId) => {
    const menu = JSON.parse(localStorage.getItem('restaurant_menu')) || [];
    const item = menu.find(m => m.id === itemId);

    if (!item) return;

    const row = document.querySelector(`tr[data-item-id="${itemId}"]`);
    const inputs = row.querySelectorAll('.edit-input');

    inputs.forEach(input => {
        const field = input.dataset.field;
        if (field === 'price') {
            item[field] = parseFloat(input.value);
        } else {
            item[field] = input.value.trim();
        }
    });

    localStorage.setItem('restaurant_menu', JSON.stringify(menu));
    editingItemId = null;

    // Reload table
    loadMenuTable();

    alert('Menu item updated successfully!');
};

const cancelEdit = () => {
    if (editingItemId === null) return;

    const menu = JSON.parse(localStorage.getItem('restaurant_menu')) || [];
    loadMenuTable();
    editingItemId = null;
};

// Delete menu item
const deleteItem = (itemId) => {
    if (!confirm('Are you sure you want to delete this menu item?')) {
        return;
    }

    const menu = JSON.parse(localStorage.getItem('restaurant_menu')) || [];
    const filteredMenu = menu.filter(m => m.id !== itemId);
    localStorage.setItem('restaurant_menu', JSON.stringify(filteredMenu));

    // Reload table
    loadMenuTable();

    alert('Menu item deleted successfully!');
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize menu if not exists
    if (!localStorage.getItem('restaurant_menu')) {
        const defaultMenu = [
            { id: 1, name: 'Idly', category: 'Breakfast', price: 30.00, image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=300&fit=crop', description: 'Soft and fluffy steamed rice cakes' },
            { id: 2, name: 'Puttu', category: 'Breakfast', price: 35.00, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', description: 'Steamed rice cake with coconut' },
            { id: 3, name: 'Dosa', category: 'Breakfast', price: 40.00, image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop', description: 'Crispy fermented crepe' },
            { id: 4, name: 'Puri', category: 'Breakfast', price: 25.00, image: 'https://images.unsplash.com/photo-1563379091339-03246963d6d9?w=400&h=300&fit=crop', description: 'Deep-fried bread' },
            { id: 5, name: 'Pongal', category: 'Breakfast', price: 45.00, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop', description: 'Rice and lentil dish' },
            { id: 6, name: 'Vadai', category: 'Breakfast', price: 30.00, image: 'https://images.unsplash.com/photo-1573821663912-989925718710?w=400&h=300&fit=crop', description: 'Crispy lentil fritters' },
            { id: 7, name: 'Upuma', category: 'Breakfast', price: 35.00, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', description: 'Semolina savory porridge' },
            { id: 8, name: 'Adai', category: 'Breakfast', price: 50.00, image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop', description: 'Multi-lentil dosa' },
            { id: 9, name: 'Chapathi', category: 'Bread', price: 20.00, image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop', description: 'Flatbread' },
            { id: 10, name: 'Lemon Rice', category: 'Rice', price: 55.00, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop', description: 'Tangy lemon flavored rice' },
            { id: 11, name: 'Tomato Rice', category: 'Rice', price: 55.00, image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop', description: 'Tomato and spice flavored rice' },
            { id: 12, name: 'Sambar Rice', category: 'Rice', price: 60.00, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', description: 'Rice with sambar curry' }
        ];
        localStorage.setItem('restaurant_menu', JSON.stringify(defaultMenu));
    }

    loadMenuTable();
    document.getElementById('add-item-form').addEventListener('submit', addMenuItem);
});

