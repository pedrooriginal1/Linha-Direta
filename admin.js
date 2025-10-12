// Referências
const form = document.getElementById('newsForm');
const lista = document.querySelector('#listaNoticias ul');

// Carrega as notícias salvas
let noticias = JSON.parse(localStorage.getItem('noticias')) || [];
renderNoticias();

// Ao enviar o formulário
form.addEventListener('submit', e => {
  e.preventDefault();

  const titulo = document.getElementById('titulo').value;
  const descricao = document.getElementById('descricao').value;
  const imagem = document.getElementById('imagem').value || 'img/padrao.jpg';

  noticias.push({ titulo, descricao, imagem });
  localStorage.setItem('noticias', JSON.stringify(noticias));

  form.reset();
  renderNoticias();
});

// Exibe na lista
function renderNoticias() {
  lista.innerHTML = '';
  noticias.forEach((n, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${n.titulo}</strong><br>
      ${n.descricao}<br>
      <img src="${n.imagem}" alt="" width="100"><br>
      <button onclick="deletar(${i})">Excluir</button>
    `;
    lista.appendChild(li);
  });
}

function deletar(i) {
  noticias.splice(i, 1);
  localStorage.setItem('noticias', JSON.stringify(noticias));
  renderNoticias();
}
