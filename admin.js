const form = document.getElementById('newsForm');
const lista = document.querySelector('#listaNoticias ul');

let noticias = JSON.parse(localStorage.getItem('noticias')) || [];
renderNoticias();

// Quando o formulário for enviado
form.addEventListener('submit', e => {
  e.preventDefault();

  const titulo = document.getElementById('titulo').value.trim();
  const descricao = document.getElementById('descricao').value.trim();
  const imagem = document.getElementById('imagem').value.trim() || 'img/padrao.jpg';

  if (!titulo || !descricao) {
    alert('Preencha todos os campos!');
    return;
  }

  noticias.push({ titulo, descricao, imagem });
  localStorage.setItem('noticias', JSON.stringify(noticias));

  form.reset();
  renderNoticias();
});

// Função para listar as notícias
function renderNoticias() {
  lista.innerHTML = '';
  noticias.forEach((n, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${n.titulo}</strong><br>
      ${n.descricao}<br>
      <img src="${n.imagem}" alt="${n.titulo}" width="100"><br>
      <button onclick="deletar(${i})">Excluir</button>
    `;
    lista.appendChild(li);
  });
}

// Excluir notícia
function deletar(i) {
  noticias.splice(i, 1);
  localStorage.setItem('noticias', JSON.stringify(noticias));
  renderNoticias();
}
// === DESTAQUES PRINCIPAIS ===
const salvarDestaques = document.getElementById('salvarDestaques');
const camposDestaques = [
  ['destaque1Titulo', 'destaque1Descricao', 'destaque1Imagem'],
  ['destaque2Titulo', 'destaque2Descricao', 'destaque2Imagem'],
  ['destaque3Titulo', 'destaque3Descricao', 'destaque3Imagem']
];

// Carregar os destaques já salvos
const destaquesSalvos = JSON.parse(localStorage.getItem('destaques')) || [];
camposDestaques.forEach((c, i) => {
  if (destaquesSalvos[i]) {
    document.getElementById(c[0]).value = destaquesSalvos[i].titulo;
    document.getElementById(c[1]).value = destaquesSalvos[i].descricao;
    document.getElementById(c[2]).value = destaquesSalvos[i].imagem;
  }
});

// Salvar os destaques
salvarDestaques.addEventListener('click', () => {
  const novosDestaques = camposDestaques.map(c => ({
    titulo: document.getElementById(c[0]).value,
    descricao: document.getElementById(c[1]).value,
    imagem: document.getElementById(c[2]).value
  }));

  localStorage.setItem('destaques', JSON.stringify(novosDestaques));
  alert('Destaques salvos com sucesso!');
});
// Excluir todos os destaques
const excluirDestaques = document.getElementById('excluirDestaques');

excluirDestaques.addEventListener('click', () => {
  if (confirm("Tem certeza que deseja excluir todos os destaques?")) {
    localStorage.removeItem('destaques');

    // Limpa os campos da tela
    camposDestaques.forEach(c => {
      document.getElementById(c[0]).value = '';
      document.getElementById(c[1]).value = '';
      document.getElementById(c[2]).value = '';
    });

    alert("Todos os destaques foram excluídos!");
  }
});

