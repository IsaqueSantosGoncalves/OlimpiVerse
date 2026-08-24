document.addEventListener("DOMContentLoaded", () => {
    /* ==========================================================================
       1. MENU MOBILE & NAVEGAÇÃO SUAVE
       ========================================================================== */
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            mobileToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Fecha o menu ao clicar em qualquer link
        const navLinks = navMenu.querySelectorAll("a");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileToggle.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }

    /* ==========================================================================
       2. COPIAR E-MAIL PARA A ÁREA DE TRANSFERÊNCIA
       ========================================================================== */
    const emailBtn = document.getElementById("email-btn");
    const emailNote = document.getElementById("email-note");
    const meuEmail = "isaquekarrymaram@gmail.com";

    if (emailBtn) {
        emailBtn.addEventListener("click", (e) => {
            e.preventDefault(); // Impede o comportamento padrão do link

            // Copia o e-mail para a área de transferência
            navigator.clipboard.writeText(meuEmail).then(() => {
                // Feedback visual ao usuário
                const textoOriginalBtn = emailBtn.innerText;
                emailBtn.innerText = "E-MAIL COPIADO! ✅";
                if (emailNote) emailNote.innerText = `O e-mail ${meuEmail} foi copiado!🏼`;

                // Volta ao estado original depois de 3 segundos
                setTimeout(() => {
                    emailBtn.innerText = textoOriginalBtn;
                    if (emailNote) emailNote.innerText = "Clique no botão para copiar o e-mail de contato!";
                }, 3000);
            }).catch(() => {
                // Caso o navegador bloqueie a cópia automática
                if (emailNote) emailNote.innerText = `Nosso e-mail: ${meuEmail}`;
            });
        });
    }

    /* ==========================================================================
       3. ARENA DE DESAFIOS INTERATIVOS - TROCA DE ABAS
       ========================================================================== */
    const tabBtns = document.querySelectorAll(".game-tab-btn");
    const gameContents = document.querySelectorAll(".game-content");
    const resultModal = document.getElementById("game-result-modal");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const gameType = btn.getAttribute("data-game");

            // Atualiza botões
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Esconde modal de resultado caso esteja aberto
            if (resultModal) resultModal.classList.add("hidden");

            // Atualiza seções dos jogos
            gameContents.forEach(content => {
                content.classList.remove("active");
                if (content.id === `game-${gameType}`) {
                    content.classList.add("active");
                }
            });
        });
    });

    /* ==========================================================================
       4. DADOS E LÓGICA DOS JOGOS
       ========================================================================== */

    // --- ESTADO GERAL DE PONTUAÇÃO ---
    let currentQuizIndex = 0;
    let quizScore = 0;

    let currentMathIndex = 0;
    let mathScore = 0;

    let currentVFIndex = 0;
    let vfScore = 0;

    let currentGuessIndex = 0;
    let guessScore = 0;

    // --- BASE DE DADOS DOS DESAFIOS ---
    const quizData = [
        {
            question: "Qual é a maior olimpíada científica do Brasil em número de participantes?",
            options: ["OBMEP (Matemática)", "OBA (Astronomia)", "OBF (Física)", "OBI (Informática)"],
            correct: 0
        },
        {
            question: "Na OBA (Olimpíada Brasileira de Astronomia), que tipo de atividade costuma ser realizada além da prova teórica?",
            options: ["Lançamento de Foguetes de Garrafa PET", "Torneio de Xadrez Relâmpago", "Maratona de Programação", "Feira de Botânica"],
            correct: 0
        },
        {
            question: "Qual destas olimpíadas é focada no desenvolvimento de algoritmos e código?",
            options: ["OBQ", "OBI", "OBG", "ONBV"],
            correct: 1
        },
        {
            question: "Qual das alternativas NÃO é um benefício comum de participar de olimpíadas?",
            options: ["Vagas olímpicas em universidades públicas", "Medalhas e certificados", "Desenvolvimento do raciocínio lógico", "Isenção total de impostos de renda"],
            correct: 3
        }
    ];

    const mathData = [
        {
            question: "Qual é o próximo número da sequência: 2, 4, 8, 16, ...?",
            answer: "32"
        },
        {
            question: "Se x + 5 = 12, qual é o valor de 2x?",
            answer: "14"
        },
        {
            question: "Quantos lados tem um heptágono?",
            answer: "7"
        },
        {
            question: "Qual é a soma dos ângulos internos de um triângulo (em graus)?",
            answer: "180"
        }
    ];

    const vfData = [
        {
            question: "Para participar de uma olimpíada científica, você precisa ter notas máximas na escola.",
            correct: false,
            explanation: "Muitos estudantes começam do zero e usam as olimpíadas justamente para aprender!"
        },
        {
            question: "A velocidade da luz no vácuo é de aproximadamente 300.000 km/s.",
            correct: true,
            explanation: "Exatamente! Essa é uma constante fundamental da física."
        },
        {
            question: "Errar uma questão durante a preparação é algo ruim e deve ser evitado.",
            correct: false,
            explanation: "O erro faz parte do aprendizado. Analisar o erro é o que te faz evoluir."
        },
        {
            question: "Existem faculdades no Brasil que aceitam medalhas olímpicas como forma de ingresso (Vagas Olímpicas).",
            correct: true,
            explanation: "Sim! Universidades como Unicamp, USP e UNESP oferecem vagas dedicadas a medalhistas."
        }
    ];

    const guessData = [
        {
            question: "Desafio com telescópios, cartas celestes, estrelas e planetas. De qual olimpíada estamos falando?",
            options: ["OBF (Física)", "OBA (Astronomia)", "OBG (Geografia)", "OBB (Biologia)"],
            correct: 1
        },
        {
            question: "Lógica pura, matrizes, vetores, linguagem C++ e Python. Que olimpíada é essa?",
            options: ["OBI (Informática)", "OBM (Matemática)", "OQUIM (Química)", "ONHB (História)"],
            correct: 0
        },
        {
            question: "Tabela periódica, reações de oxirredução e estequiometria são a essência de qual competição?",
            options: ["OBB (Biologia)", "OBQ (Química)", "OBF (Física)", "OBEP (Ecológica)"],
            correct: 1
        }
    ];

    /* ==========================================================================
       5. IMPLEMENTAÇÃO DAS FUNÇÕES DOS JOGOS
       ========================================================================== */

    // --- JOGO 1: QUIZ ---
    function loadQuiz() {
        if (currentQuizIndex >= quizData.length) {
            showResult("Quiz Olímpico", quizScore, quizData.length, resetQuiz);
            return;
        }

        const data = quizData[currentQuizIndex];
        document.getElementById("quiz-progress").innerText = `Pergunta ${currentQuizIndex + 1} de ${quizData.length}`;
        document.getElementById("quiz-question").innerText = data.question;

        const optionsContainer = document.getElementById("quiz-options");
        optionsContainer.innerHTML = "";

        data.options.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.className = "btn btn-option";
            btn.innerText = opt;
            btn.onclick = () => {
                if (idx === data.correct) quizScore++;
                currentQuizIndex++;
                loadQuiz();
            };
            optionsContainer.appendChild(btn);
        });
    }

    function resetQuiz() {
        currentQuizIndex = 0;
        quizScore = 0;
        loadQuiz();
    }

    // --- JOGO 2: DESAFIO MATEMÁTICO ---
    const mathSubmitBtn = document.getElementById("math-submit-btn");
    const mathInput = document.getElementById("math-answer-input");
    const mathFeedback = document.getElementById("math-feedback");

    function loadMath() {
        if (currentMathIndex >= mathData.length) {
            showResult("Desafio Matemático", mathScore, mathData.length, resetMath);
            return;
        }

        const data = mathData[currentMathIndex];
        document.getElementById("math-progress").innerText = `Desafio ${currentMathIndex + 1} de ${mathData.length}`;
        document.getElementById("math-question").innerText = data.question;
        mathInput.value = "";
        mathFeedback.innerText = "";
    }

    if (mathSubmitBtn) {
        mathSubmitBtn.addEventListener("click", () => {
            const userAns = mathInput.value.trim();
            if (!userAns) return;

            const data = mathData[currentMathIndex];
            if (userAns.toLowerCase() === data.answer.toLowerCase()) {
                mathScore++;
                mathFeedback.style.color = "#10B981";
                mathFeedback.innerText = "Correto! Excelente raciocínio.";
            } else {
                mathFeedback.style.color = "#EF4444";
                mathFeedback.innerText = `Incorreto. A resposta certa era ${data.answer}.`;
            }

            setTimeout(() => {
                currentMathIndex++;
                loadMath();
            }, 1200);
        });
    }

    function resetMath() {
        currentMathIndex = 0;
        mathScore = 0;
        loadMath();
    }

    // --- JOGO 3: VERDADEIRO OU FALSO ---
    window.checkVF = function(userChoice) {
        const data = vfData[currentVFIndex];
        if (userChoice === data.correct) {
            vfScore++;
        }

        currentVFIndex++;
        if (currentVFIndex >= vfData.length) {
            showResult("Verdadeiro ou Falso", vfScore, vfData.length, resetVF);
        } else {
            loadVF();
        }
    };

    function loadVF() {
        const data = vfData[currentVFIndex];
        document.getElementById("vf-progress").innerText = `Afirmação ${currentVFIndex + 1} de ${vfData.length}`;
        document.getElementById("vf-question").innerText = data.question;
    }

    function resetVF() {
        currentVFIndex = 0;
        vfScore = 0;
        loadVF();
    }

    // --- JOGO 4: ADIVINHE A OLIMPÍADA ---
    function loadGuess() {
        if (currentGuessIndex >= guessData.length) {
            showResult("Adivinhe a Olimpíada", guessScore, guessData.length, resetGuess);
            return;
        }

        const data = guessData[currentGuessIndex];
        document.getElementById("guess-progress").innerText = `Desafio ${currentGuessIndex + 1} de ${guessData.length}`;
        document.getElementById("guess-question").innerText = data.question;

        const optionsContainer = document.getElementById("guess-options");
        optionsContainer.innerHTML = "";

        data.options.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.className = "btn btn-option";
            btn.innerText = opt;
            btn.onclick = () => {
                if (idx === data.correct) guessScore++;
                currentGuessIndex++;
                loadGuess();
            };
            optionsContainer.appendChild(btn);
        });
    }

    function resetGuess() {
        currentGuessIndex = 0;
        guessScore = 0;
        loadGuess();
    }

    /* ==========================================================================
       6. EXIBIÇÃO DE RESULTADO UNIFICADO
       ========================================================================== */
    function showResult(title, score, total, restartCallback) {
        // Esconde os jogos ativos
        gameContents.forEach(content => content.classList.remove("active"));

        // Preenche o modal de resultado
        document.getElementById("result-title").innerText = title;
        document.getElementById("result-score-val").innerText = `${score} / ${total}`;

        const percentage = (score / total) * 100;
        const iconEl = document.getElementById("result-icon");
        const textEl = document.getElementById("result-text");

        if (percentage === 100) {
            iconEl.innerText = "🥇";
            textEl.innerText = "Incrível! Desempenho perfeito, você tem mente de olimpista!";
        } else if (percentage >= 50) {
            iconEl.innerText = "🥈";
            textEl.innerText = "Muito bom! Você demonstrou ótimo conhecimento e raciocínio.";
        } else {
            iconEl.innerText = "💡";
            textEl.innerText = "Bom começo! Lembre-se: o erro é o primeiro passo do aprendizado.";
        }

        resultModal.classList.remove("hidden");

        const restartBtn = document.getElementById("result-restart-btn");
        restartBtn.onclick = () => {
            resultModal.classList.add("hidden");
            restartCallback();
            // Reativa a tela do jogo ativo correspondente
            const activeTab = document.querySelector(".game-tab-btn.active");
            if (activeTab) {
                const gameType = activeTab.getAttribute("data-game");
                document.getElementById(`game-${gameType}`).classList.add("active");
            }
        };
    }

    // --- INICIALIZAÇÃO INICIAL DOS JOGOS ---
    loadQuiz();
    loadMath();
    loadVF();
    loadGuess();
});