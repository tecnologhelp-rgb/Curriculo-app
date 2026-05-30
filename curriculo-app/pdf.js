// pdf.js

// Função utilitária para converter HEX (#1e3a8a) em canais RGB para uso no jsPDF
function hexToRgb(hex) {
  var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 30, g: 58, b: 138 }; // Fallback para azul caso dê erro
}

function baixarPDF() {
  if (!auth.currentUser) return;
  
  const uid = auth.currentUser.uid;
  const userRef = db.collection("usuarios").doc(uid);

  userRef.get().then((doc) => {
    if (doc.exists) {
      const creditosAtuais = doc.data().creditos || 0;

      if (creditosAtuais >= 2) {
        userRef.update({ creditos: creditosAtuais - 2 })
        .then(() => {
          executeDownload();
        })
        .catch((err) => alert("Erro ao processar cobrança: " + err.message));
      } else {
        alert("❌ Saldo insuficiente para download.\n\nVocê possui " + creditosAtuais + " créditos, mas esta operação necessita de 2 créditos.\n\nPor favor, faça a compra e envie seu comprovante pelo link do WhatsApp localizado na barra superior!");
      }
    }
  });
}

function executeDownload() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Captura a cor selecionada pelo usuário na interface global
  const corRgb = hexToRgb(selectedColor || "#1e3a8a");

  const nome = document.getElementById('nome').value || "Curriculo";
  const telefone = document.getElementById('telefone').value;
  const email = document.getElementById('emailCurriculo').value;
  const idade = document.getElementById('idade').value;
  const rua = document.getElementById('enderecoRua').value;
  const bairro = document.getElementById('bairro').value;
  const cidadeEstado = document.getElementById('cidadeEstado').value;
  
  const objetivo = document.getElementById('objetivo').value;
  const formacao = document.getElementById('formacao').value;
  const carta = document.getElementById('cartaApresentacao').value;

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(22);
  doc.text(nome, 20, 20);
  
  doc.setFontSize(11);
  doc.setFont("Helvetica", "normal");
  
  let linhaContato1 = `${telefone} | ${email}`;
  if (idade) linhaContato1 += ` | ${idade}`;
  
  let partesEnd = [];
  if (rua) partesEnd.push(rua);
  if (bairro) partesEnd.push(bairro);
  if (cidadeEstado) partesEnd.push(cidadeEstado);
  
  let linhaContato2 = partesEnd.join(' - ');

  doc.text(linhaContato1, 20, 28);
  
  let alturaAtual = 33;
  if (linhaContato2) {
    doc.text(linhaContato2, 20, 34);
    alturaAtual = 39;
  }
  
  // Linha divisória ganha a cor escolhida pelo usuário
  doc.setDrawColor(corRgb.r, corRgb.g, corRgb.b);
  doc.line(20, alturaAtual, 190, alturaAtual);
  alturaAtual += 10;

  // Seção: Objetivo
  doc.setFont("Helvetica", "bold");
  doc.setTextColor(corRgb.r, corRgb.g, corRgb.b); // Título com a cor escolhida
  doc.text("Objetivo Profissional", 20, alturaAtual);
  doc.setFont("Helvetica", "normal");
  doc.setTextColor(51, 65, 85); // Reseta para a cor padrão do texto (grafite)
  alturaAtual += 6;
  doc.text(doc.splitTextToSize(objetivo, 170), 20, alturaAtual);
  
  const linesObj = doc.splitTextToSize(objetivo, 170).length;
  alturaAtual += (linesObj * 6) + 6;

  // Seção: Experiências
  doc.setFont("Helvetica", "bold");
  doc.setTextColor(corRgb.r, corRgb.g, corRgb.b); // Título com a cor escolhida
  doc.text("Experiência Profissional", 20, alturaAtual);
  doc.setTextColor(51, 65, 85);
  alturaAtual += 7;

  if (experiences.length === 0) {
    doc.setFont("Helvetica", "italic");
    doc.text("Nenhuma experiência profissional cadastrada.", 20, alturaAtual);
    alturaAtual += 12;
  } else {
    doc.setFont("Helvetica", "normal");
    experiences.forEach((exp) => {
      doc.setFont("Helvetica", "bold");
      doc.text(`${exp.cargo} na empresa ${exp.empresa} (${exp.periodo || 'N/I'})`, 20, alturaAtual);
      alturaAtual += 6;
      doc.setFont("Helvetica", "normal");
      doc.text(doc.splitTextToSize(exp.desc, 170), 20, alturaAtual);
      
      const linhasDesc = doc.splitTextToSize(exp.desc, 170).length;
      alturaAtual += (linhasDesc * 6) + 8;
    });
  }

  // Seção: Formação
  doc.setFont("Helvetica", "bold");
  doc.setTextColor(corRgb.r, corRgb.g, corRgb.b); // Título com a cor escolhida
  doc.text("Formação Acadêmica", 20, alturaAtual);
  doc.setFont("Helvetica", "normal");
  doc.setTextColor(51, 65, 85);
  alturaAtual += 6;
  doc.text(doc.splitTextToSize(formacao, 170), 20, alturaAtual);
  
  const linhasForm = doc.splitTextToSize(formacao, 170).length;
  alturaAtual += (linhasForm * 6) + 12;

  // Seção: Carta / Resumo
  if (carta.trim() !== "") {
    doc.setFont("Helvetica", "bold");
    doc.setTextColor(corRgb.r, corRgb.g, corRgb.b); // Título com a cor escolhida
    doc.text("Carta de Apresentação / Resumo", 20, alturaAtual);
    doc.setFont("Helvetica", "italic");
    doc.setTextColor(51, 65, 85);
    doc.setFontSize(10.5);
    alturaAtual += 6;
    doc.text(doc.splitTextToSize(carta, 170), 20, alturaAtual);
  }

  doc.save(`Curriculo_${nome.replace(/\s+/g, '_')}.pdf`);
}