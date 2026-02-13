const API_URL = '/users';

// Instruction: "Add event listener look for domcontentloaded"
document.addEventListener('DOMContentLoaded', () => {
    loadUsers();
});

// Instruction: "Call load users function its async... hit the server simple get"
async function loadUsers() {
    const tableBody = document.getElementById('table-body');
    
    try {
        const response = await fetch(API_URL);
        const users = await response.json();

        // Instruction: "Iterate through users for each user maker trs then join to an empty string"
        const rows = users.map(user => {
            return `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.phone}</td>
                    <td>${user.address}</td>
                    <td>${user.gender}</td>
                    <td>${user.age}</td>
                    <td>${user.username}</td>
                </tr>
            `;
        }).join(''); // Joining to create one big HTML string

        // Instruction: Target the body to avoid overwriting the whole table
        tableBody.innerHTML = rows;

    } catch (error) {
        console.error('Error loading users:', error);
    }
}