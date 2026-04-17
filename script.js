const alunos = [];

const nomeInput = document.getElementById('nome');
const nota1Input = document.getElementById('nota1');
const nota2Input = document.getElementById('nota2');
const btnCadastrar = document.getElementById('btnCadastrar');
const listaAlunos = document.getElementById('listaAlunos');
const listaMedia10 = document.getElementById('listaMedia10');

btnCadastrar.addEventListener('click', cadastrarAluno);

function cadastrarAluno() {
    const nome = nomeInput.value.trim();
    const nota1 = Number(nota1Input.value);
    const nota2 = Number(nota2Input.value);

      if (nome === "" || nota1 === "" || nota2 === "") {
        alert("Preencha todos os campos!!");
        return;
    }


    if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
        alert('As notas devem ser entre 0 e 10.');
        return;
    }

    const media = calcularMedia(nota1, nota2);
    const situacao = media >= 7 ? 'Aprovado' : 'Reprovado';

    const aluno = {
        nome,
        nota1,
        nota2,
        media,
        situacao
    };

    alunos.push(aluno);
    exibirAlunos();
    exibirMedia10();
}

function calcularMedia(nota1, nota2) {
    return Number(((nota1 + nota2) / 2).toFixed(2));
}

function exibirAlunos() {
    if (alunos.length === 0) {
        listaAlunos.innerHTML = '<p>Nenhum aluno cadastrado.</p>';
        return;
    }

    listaAlunos.innerHTML = alunos.map((aluno, indice) => {
        return `
            <div class="aluno-item">
                <p><strong>Nome:</strong> ${aluno.nome}</p>
                <p><strong>Nota 1:</strong> ${aluno.nota1.toFixed(1)}<br>
                   <strong>Nota 2:</strong> ${aluno.nota2.toFixed(1)}<br>
                   <strong>Média:</strong> ${aluno.media.toFixed(2)}<br>
                   <strong>Situação:</strong> ${aluno.situacao}</p>
                <button class="btnRemover" onclick="removerAluno(${indice})">Remover</button>
            </div>
        `;
    }).join('');
}

function exibirMedia10() {
    const melhores = alunos.filter(aluno => aluno.media === 10).slice(0, 5);

    if (melhores.length === 0) {
        listaMedia10.innerHTML = '<p>Nenhum aluno com média 10.</p>';
        return;
    }

    listaMedia10.innerHTML = melhores.map(aluno => `
        <div class="media10-item">
            <p>${aluno.nome} - ${aluno.nota1.toFixed(1)} e ${aluno.nota2.toFixed(1)}</p>
        </div>
    `).join('');
}

function removerAluno(indice) {
    if (confirm(`Tem certeza que deseja remover ${alunos[indice].nome}?`)) {
        alunos.splice(indice, 1);
        exibirAlunos();
        exibirMedia10();
    }
}






