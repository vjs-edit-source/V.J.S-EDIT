// admin.js

document.addEventListener('DOMContentLoaded', () => {
    const loginScreen = document.getElementById('loginScreen');
    const dashboard = document.getElementById('dashboard');
    const loginForm = document.getElementById('loginForm');
    const addDesignForm = document.getElementById('addDesignForm');
    const designList = document.getElementById('adminDesignList');
    const exportBtn = document.getElementById('exportBtn');

    // Simple password check
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pass = document.getElementById('password').value;
        if (pass === 'Sadi19149') { // Simple hardcoded password
            loginScreen.classList.add('hidden');
            dashboard.classList.remove('hidden');
            loadDesigns();
        } else {
            alert('Incorrect password!');
        }
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        location.reload();
    });

    // Data Management
    let currentDesigns = [];

    function loadDesigns() {
        const stored = localStorage.getItem('vjs_designs');
        if (stored) {
            currentDesigns = JSON.parse(stored);
        } else {
            // Fallback to data.js content
            if (typeof designs !== 'undefined') {
                currentDesigns = [...designs];
            }
        }
        renderAdminList();
    }

    function renderAdminList() {
        designList.innerHTML = '';
        currentDesigns.forEach(design => {
            const div = document.createElement('div');
            div.className = 'design-list-item';
            div.innerHTML = `
                <div style="display:flex; align-items:center;">
                    <img src="${design.image}" class="design-thumb" alt="thumb">
                    <div class="design-info">
                        <h4>${design.title}</h4>
                        <span style="color:var(--accent-color); font-size:0.9em;">${design.category}</span>
                    </div>
                </div>
                <button class="delete-btn" data-id="${design.id}">Delete</button>
            `;
            designList.appendChild(div);
        });

        // Save to local storage for persistence across reloads (in browser)
        localStorage.setItem('vjs_designs', JSON.stringify(currentDesigns));
    }

    // Add Design
    // Add Design with Image Upload
    addDesignForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fileInput = document.getElementById('newImage');
        const file = fileInput.files[0];

        if (!file) {
            alert("Please select an image file.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {
            const base64Image = event.target.result;

            const newDesign = {
                id: Date.now(),
                title: document.getElementById('newTitle').value,
                category: document.getElementById('newCategory').value,
                image: base64Image, // Store Base64 string
                description: document.getElementById('newDesc').value
            };

            currentDesigns.unshift(newDesign);
            renderAdminList();
            addDesignForm.reset();
            alert('Design Added! (Saved to Local Storage)');
        };

        reader.readAsDataURL(file);
    });

    // Handle Delete via Event Delegation
    designList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            if (confirm('Are you sure you want to delete this design?')) {
                currentDesigns = currentDesigns.filter(d => d.id !== id);
                renderAdminList();
            }
        }
    });

    // Export Data (Clipboard)
    exportBtn.addEventListener('click', () => {
        const dataString = generateDataString();
        navigator.clipboard.writeText(dataString).then(() => {
            alert('Data copied to clipboard!');
        });
    });

    // Download Data (File)
    const downloadBtn = document.getElementById('downloadBtn');
    downloadBtn.addEventListener('click', () => {
        const dataString = generateDataString();
        const blob = new Blob([dataString], { type: 'text/javascript' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'data.js';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    function generateDataString() {
        return `// Generated from Admin Panel\nconst designs = ${JSON.stringify(currentDesigns, null, 4)};\n\nconst categories = ["All", "Stickers", "Posters", "Logos", "Banners"];`;
    }
});
