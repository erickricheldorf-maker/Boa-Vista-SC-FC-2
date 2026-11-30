const formPeneira = document.getElementById("formPeneira");
const paragrafoMensagem = document.getElementById("mensagem");
const paragrafoResultado = document.getElementById("resultado");

// Valida os dados da inscrição e calcula a disponibilidade semanal e mensal.
formPeneira.addEventListener("submit", function (evento) {
    evento.preventDefault();

    paragrafoMensagem.textContent = "";
    paragrafoResultado.textContent = "";

    try {
        const nome = document.getElementById("nome").value.trim();
        const nascimento = document.getElementById("nascimento").value;
        const telefone = document.getElementById("telefone").value.trim();
        const categoria = document.getElementById("categoria").value;
        const posicao = document.getElementById("posicao").value;

        const diasTreinoTexto = document.getElementById("treinos").value.trim();
        const horasTreinoTexto = document.getElementById("horas").value.trim();

        const diasTreino = Number(diasTreinoTexto);
        const horasTreino = Number(horasTreinoTexto);

        if (nome === "" || nascimento === "" || telefone === "" || categoria === "" || posicao === "") {
            throw new Error("Por favor, preencha todos os campos obrigatórios antes de enviar.");
        }

        if (nome.length < 3) {
            throw new Error("O nome completo deve ter pelo menos 3 caracteres.");
        }

        const dataNascObj = new Date(nascimento + "T00:00:00");
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        if (isNaN(dataNascObj.getTime()) || dataNascObj >= hoje) {
            throw new Error("Informe uma data de nascimento válida (anterior à data atual).");
        }

        const apenasNumerosTelefone = telefone.replace(/\D/g, "");
        if (apenasNumerosTelefone.length < 10 || apenasNumerosTelefone.length > 11) {
            throw new Error("Informe um telefone válido com DDD (10 ou 11 dígitos).");
        }

        if (diasTreinoTexto === "" || !Number.isFinite(diasTreino) || !Number.isInteger(diasTreino)) {
            throw new Error("A quantidade de dias por semana deve ser um número inteiro.");
        }

        if (diasTreino < 1 || diasTreino > 7) {
            throw new Error("Os dias de treino por semana devem estar entre 1 e 7.");
        }

        if (
            horasTreinoTexto === "" ||
            !Number.isFinite(horasTreino) ||
            (horasTreino * 2) % 1 !== 0
        ) {
            throw new Error("Informe as horas em incrementos de 0,5.");
        }

        if (horasTreino < 0.5 || horasTreino > 8) {
            throw new Error("As horas de treino por dia devem estar entre 0.5 e 8 horas.");
        }

        const cargaHorariaSemanal = diasTreino * horasTreino;
        const cargaHorariaMensal = cargaHorariaSemanal * 4;

        let nivelDedicacao = "Iniciante";
        if (cargaHorariaSemanal >= 12) {
            nivelDedicacao = "Alta performance";
        } else if (cargaHorariaSemanal >= 6) {
            nivelDedicacao = "Intermediário";
        }

        paragrafoResultado.textContent =
            `Inscrição confirmada para ${nome} (${categoria} - ${posicao})! ` +
            `Disponibilidade calculada: ${cargaHorariaSemanal.toFixed(1)} horas/semana ` +
            `(aproximadamente ${cargaHorariaMensal.toFixed(1)} horas/mês) — Perfil: ${nivelDedicacao}.`;

        formPeneira.reset();

    } catch (erro) {
        paragrafoMensagem.textContent = `Erro na inscrição: ${erro.message}`;
    }
});