const apiUrl = 'http://localhost:8080/users';

function loadUsers() {
  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById('userTable');
      table.innerHTML = '';
      data.forEach(user => {
        table.innerHTML += `
          <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.telefone}</td>
            <td>
              <button onclick="deleteUser(${user.id})">Deletar</button>
            </td>
          </tr>
        `;
      });
    });
}

function deleteUser(id) {
  if (confirm('Deseja realmente deletar o usuário?')) {
    fetch(`${apiUrl}/${id}`, {
      method: 'DELETE'
    }).then(() => {
      alert('Usuário deletado!');
      loadUsers();
    });
  }
}

function updateUser() {
  const id = document.getElementById('updateId').value;
  const nome = document.getElementById('updateNome').value;
  const email = document.getElementById('updateEmail').value;
  const telefone = document.getElementById('updateTelefone').value;

  const body = { nome, email, telefone };

  fetch(`${apiUrl}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  })
  .then(res => {
    if (res.ok) {
      alert('Usuário atualizado!');
      loadUsers();
    } else {
      alert('Erro ao atualizar usuário');
    }
  });
}


window.onload = loadUsers;

function createUser() {
  const nome = document.getElementById('createNome').value;
  const email = document.getElementById('createEmail').value;
  const telefone = document.getElementById('createTelefone').value;

  const body = { nome, email, telefone };

  fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  })
  .then(res => {
    if (res.ok) {
      alert('Usuário criado com sucesso!');
      // Limpar campos
      document.getElementById('createNome').value = '';
      document.getElementById('createEmail').value = '';
      document.getElementById('createTelefone').value = '';
      loadUsers(); // Recarrega a lista
    } else {
      alert('Erro ao criar usuário.');
    }
  });
}

