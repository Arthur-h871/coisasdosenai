const form = document.getElementById('form');
const tbody = document.getElementById('tbody');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const rm = document.getElementById('rm').value;
    const senha = document.getElementById('senha').value;

    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${nome}</td>
        <td>${rm.padStart(4, '0')}</td>
        <td>${senha}</td>
    `;

    tbody.appendChild(row);

    form.reset();
    document.getElementById('nome').focus();
});
