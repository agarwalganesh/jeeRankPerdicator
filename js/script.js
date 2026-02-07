let currentMode = 'marks';

function toggleInputType() {
    const type = document.getElementById('input-type-select').value;
    const label = document.getElementById('input-label-dynamic');
    const input = document.getElementById('input-val');

    if (type === 'marks') {
        label.innerHTML = "JEE Main Marks <span class='required-star'>*</span>";
        input.placeholder = "Enter Marks";
        input.max = 300;
        currentMode = 'marks';
    } else {
        label.innerHTML = "JEE Main Percentile <span class='required-star'>*</span>";
        input.placeholder = "Enter Percentile";
        input.max = 100;
        currentMode = 'percentile';
    }
}

function validateInput(el) {
    const val = parseFloat(el.value);
    const max = currentMode === 'marks' ? 300 : 100;

    if (val > max) {
        alert(`Maximum ${currentMode} allowed is ${max}`);
        el.value = ""; // Clear invalid input
    }
    if (val < 0) {
        el.value = 0;
    }
}

function calculateRank(e) {
    e.preventDefault();
    const val = parseFloat(document.getElementById('input-val').value);
    let rank = 0;

    if (currentMode === 'marks') {
        if (val > 300 || val < 0) { alert("Enter valid marks (0-300)"); return; }
        // Approximation Logic
        rank = Math.floor((300 - val) * 300) + 100;
        if (rank < 1) rank = 1;
    } else {
        if (val > 100 || val < 0) { alert("Enter valid percentile (0-100)"); return; }
        // Approximation Logic
        rank = Math.floor((100 - val) * 11000) + 50;
    }

    document.getElementById('rankDisplay').innerText = rank.toLocaleString();
    document.getElementById('resultModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('resultModal').style.display = 'none';
}

function toggleFaq(btn) {
    const item = btn.parentElement;
    item.classList.toggle('active');
    const span = btn.querySelector('span');
    span.innerText = item.classList.contains('active') ? '-' : '+';
}

/* --- Custom Dropdown Logic --- */
const states = [
    "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
    "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
    "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Jharkhand", "Karnataka",
    "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Orissa", "Puducherry", "Punjab", "Rajasthan",
    "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

function initDropdown() {
    const optionsContainer = document.getElementById('dropdown-options');
    states.forEach(state => {
        const div = document.createElement('div');
        div.className = 'dropdown-option';
        div.innerText = state;
        div.onclick = (e) => {
            e.stopPropagation(); // Prevent closing immediately
            selectState(state);
        };
        optionsContainer.appendChild(div);
    });
}

function toggleDropdown() {
    const options = document.getElementById('dropdown-options');
    const trigger = document.querySelector('.dropdown-trigger');
    options.classList.toggle('show');
    trigger.classList.toggle('active');
}

function selectState(state) {
    const label = document.getElementById('selected-state');
    label.innerText = state;
    label.style.color = '#0f172a'; // Active color
    document.getElementById('domicile-state-input').value = state;

    // Close dropdown
    document.getElementById('dropdown-options').classList.remove('show');
    document.querySelector('.dropdown-trigger').classList.remove('active');
}

// Close dropdown when clicking outside
window.onclick = function (event) {
    if (!event.target.closest('.custom-dropdown')) {
        const dropdowns = document.getElementsByClassName("dropdown-options");
        for (let i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
        document.querySelector('.dropdown-trigger')?.classList.remove('active');
    }

    // Close modal if clicking outside
    if (event.target == document.getElementById('resultModal')) {
        closeModal();
    }
}

// Initialize when DOM loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDropdown);
} else {
    initDropdown();
}
