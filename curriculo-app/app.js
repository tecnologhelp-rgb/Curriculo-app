// app.js
let usuarioLogadoUid = null;
let experiences = [];
let selectedColor = "#1e3a8a"; // Azul corporativo como padrão inicial

const templates = {
  primeiro: "Busco ingressar no mercado de trabalho para dar início à minha trajetória profissional, estando plenamente motivado a aplicar a bagagem teórica e as competências comportamentais desenvolvidas ao longo da minha formação. Possuo facilidade para o aprendizado rápido de novos fluxos de trabalho, excelente relacionamento pessoal e forte senso de compromisso com metas individuais e coletivas. Estou em busca de uma oportunidade onde possa demonstrar minha dedicação, colaborar ativamente com a equipe e contribuir de forma consistente para o crescimento e os objetivos estratégicos da organização.",
  
  recolocacao: "Profissional com sólida trajetória no mercado, buscando recolocacao para colocar minha experiência e competências técnicas a serviço de novos desafios corporativos. Ao longo da minha carreira, desenvolvi uma forte habilidade em otimização de processos, resolução de problemas complexos e entrega de resultados consistentes alinhados às diretrizes da empresa. Possuo grande capacidade de adaptação a novas culturas organizacionais, facilidade para trabalhar em equipes multidisciplinares e resiliência para atuar em ambientes dinâmicos, visando agregar valor imediato à operação.",
  
  transicao: "Profissional em momento de transição de carreira consolidada, direcionando uma sólida experiência prévia em gestão de rotinas, planejamento e liderança consultiva para este novo segmento de atuação. Venho me dedicando continuamente ao aperfeiçoamento técnico por meio de cursos e certificações recentes na área, o que me confere uma visão atualizada das práticas de mercado. Minha proposta é unir a maturidade profissional e a inteligência emocional adquiridas em minha trajetória anterior à energia e inovação exigidas por este novo campo, gerando soluções multidisciplinares para o time."
};

// Gerenciador dinâmico de troca de cor na interface de visualização
function changeCVColor(hexColor, element) {
  selectedColor = hexColor;
  
  // Atualiza borda do cabeçalho da folha digital
  document.getElementById('preview-header-line').style.borderBottomColor = hexColor;
  
  // Atualiza a cor de todos os títulos de seção do currículo
  document.querySelectorAll('.cv-section-title').forEach(title => {
    title.style.color = hexColor;
  });

  // Remove classe ativa de todos os botões seletores e adiciona no clicado
  document.querySelectorAll('.color-dot').forEach(dot => dot.classList.remove('active'));
  element.classList.add('active');
}

auth.onAuthStateChanged((user) => {
  if (user) {
    usuarioLogadoUid = user.uid;
    ouvirCreditos(user.uid);
    carregarDadosUsuario(user.uid);
  }
});

function ouvirCreditos(uid) {
  db.collection("usuarios").doc(uid).onSnapshot((doc) => {
    if (doc.exists) {
      document.getElementById("creditos").innerText = doc.data().creditos || 0;
    }
  });
}

function useTemplate(t) {
  if (t in templates) {
    document.getElementById('cartaApresentacao').value = templates[t];
  }
}

function switchTab(tab) {
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-link').forEach(l => l.classList.remove('active'));
  
  document.getElementById(`tab-${tab}`).classList.add('active');
  document.getElementById(`btnTab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.add('active');
  
  if(tab === 'preview') {
    updatePreview();
  }
}

function addExperience() {
  const cargo = document.getElementById('expCargo').value;
  const empresa = document.getElementById('expEmpresa').value;
  const periodo = document.getElementById('expPeriodo').value;
  const desc = document.getElementById('expDesc').value;

  if(!cargo || !empresa) {
    alert("Cargo e Empresa são obrigatórios.");
    return;
  }

  experiences.push({ cargo, empresa, periodo, desc });
  renderExpList();
  
  document.getElementById('expCargo').value = "";
  document.getElementById('expEmpresa').value = "";
  document.getElementById('expPeriodo').value = "";
  document.getElementById('expDesc').value = "";
}

function renderExpList() {
  const container = document.getElementById('experienceList');
  container.innerHTML = experiences.map((e, i) => `
    <div style="background:#f1f5f9; border:1px solid #e2e8f0; padding:8px 12px; margin-top:6px; border-radius:6px; display:flex; justify-content:space-between; align-items:center; font-size:13px;">
      <span><strong>${e.cargo}</strong> em ${e.empresa}</span>
      <button type="button" onclick="experiences.splice(${i}, 1); renderExpList();" style="color:#ef4444; border:none; background:none; cursor:pointer; font-weight:bold;">❌ Remover</button>
    </div>
  `).join('');
}

function updatePreview() {
  document.getElementById('pv-nome').innerText = document.getElementById('nome').value || "SEU NOME COMPLETO";
  
  const idade = document.getElementById('idade').value;
  const rua = document.getElementById('enderecoRua').value;
  const bairro = document.getElementById('bairro').value;
  const cidade = document.getElementById('cidadeEstado').value;
  const telefone = document.getElementById('telefone').value;
  const email = document.getElementById('emailCurriculo').value;

  let dadosContato = `${telefone || "(00) 00000-0000"} | ${email || "seu-email@link.com"}`;
  if (idade) dadosContato += ` | ${idade}`;
  
  let partesEndereco = [];
  if (rua) partesEndereco.push(rua);
  if (bairro) partesEndereco.push(bairro);
  if (cidade) partesEndereco.push(cidade);
  
  if (partesEndereco.length > 0) {
    dadosContato += ` \n ${partesEndereco.join(' - ')}`;
  }
  
  document.getElementById('pv-contato').innerText = dadosContato;
  document.getElementById('pv-objetivo').innerText = document.getElementById('objetivo').value || "Seu objetivo profissional...";
  document.getElementById('pv-formacao').innerText = document.getElementById('formacao').value || "Sua formação acadêmica...";
  document.getElementById('pv-carta').innerText = document.getElementById('cartaApresentacao').value || "Sua consideração final surgirá aqui...";

  // Força a cor selecionada a se manter correta nos títulos ao renderizar o Preview
  setTimeout(() => {
    document.querySelectorAll('.cv-section-title').forEach(title => {
      title.style.color = selectedColor;
    });
    document.getElementById('preview-header-line').style.borderBottomColor = selectedColor;
  }, 10);

  const expContainer = document.getElementById('pv-experiencias');
  if(experiences.length === 0) {
    expContainer.innerHTML = "<p style='font-size:13px; color:#94a3b8; font-style:italic;'>Nenhuma experiência inserida.</p>";
  } else {
    expContainer.innerHTML = experiences.map(e => `
      <div style="margin-bottom:12px">
        <strong style="font-size:14px; color:#111827;">${e.cargo}</strong> — <span style="font-size:13px; color:#4b5563;">${e.empresa} (${e.periodo || 'N/I'})</span>
        <p style="font-size:13px; margin:4px 0 0 0; color:#475569; white-space: pre-line; line-height:1.4;">${e.desc}</p>
      </div>
    `).join('');
  }
}

function salvarCurriculo() {
  if (!usuarioLogadoUid) return;

  const dados = {
    nome: document.getElementById('nome').value,
    telefone: document.getElementById('telefone').value,
    email: document.getElementById('emailCurriculo').value,
    idade: document.getElementById('idade').value,
    enderecoRua: document.getElementById('enderecoRua').value,
    bairro: document.getElementById('bairro').value,
    cidadeEstado: document.getElementById('cidadeEstado').value,
    objetivo: document.getElementById('objetivo').value,
    formacao: document.getElementById('formacao').value,
    carta: document.getElementById('cartaApresentacao').value,
    experiencias: experiences,
    atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
  };

  db.collection("curriculos").doc(usuarioLogadoUid).set(dados)
    .then(() => alert("💾 Dados processados e salvos com sucesso na nuvem Help Tecnolog!"))
    .catch((err) => alert("Erro ao salvar: " + err.message));
}

function carregarDadosUsuario(uid) {
  db.collection("curriculos").doc(uid).get().then((doc) => {
    if (doc.exists) {
      const data = doc.data();
      document.getElementById('nome').value = data.nome || '';
      document.getElementById('telefone').value = data.telefone || '';
      document.getElementById('emailCurriculo').value = data.email || '';
      document.getElementById('idade').value = data.idade || '';
      document.getElementById('enderecoRua').value = data.enderecoRua || '';
      document.getElementById('bairro').value = data.bairro || '';
      document.getElementById('cidadeEstado').value = data.cidadeEstado || '';
      document.getElementById('objetivo').value = data.objetivo || '';
      document.getElementById('formacao').value = data.formacao || '';
      document.getElementById('cartaApresentacao').value = data.carta || '';
      experiences = data.experiencias || [];
      renderExpList();
    }
  });
}