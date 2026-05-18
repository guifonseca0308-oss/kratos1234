// Espera o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {
  // 0. Rastreamento do Mouse para as Brasas (Seguir o movimento)
  let mouseXPct = 50; 
  window.addEventListener('mousemove', (e) => {
    mouseXPct = (e.clientX / window.innerWidth) * 100;
    document.documentElement.style.setProperty('--mouse-x', mouseXPct + '%');
  });

  // Remove menu manual se ele existir para evitar duplicidade e conflito de IDs
  const existingNav = document.querySelector('nav');
  if (existingNav) existingNav.remove();

  // 1. Injetar o Menu dinamicamente
  const navContainer = document.createElement('nav');
  navContainer.innerHTML = `
    <a class="nav-logo" href="index.html">KRATOS</a>
    <input type="checkbox" id="nav-toggle" class="nav-toggle">
    <label for="nav-toggle" class="nav-toggle-label"><span></span></label>
    <ul class="nav-links">
      <li><a href="index.html">Início</a></li>
      <li><a href="gameplay.html">Gameplay</a></li>
      <li><a href="bestiario.html">Bestiário</a></li>
      <li><a href="arvore-genealogica.html">Árvore Genealógica</a></li>
      <li><a href="historias.html">Histórias</a></li>
      <li><a href="platinar.html">Platinar</a></li>
      <li><a href="armas.html">Armas</a></li>
      <li><a href="estatisticas.html">Estatísticas</a></li>
      <li><a href="criadores.html">Criadores</a></li>
      <li><a href="simulador.html">Simulador</a></li>
      <li><a href="mimir.html">Mímir</a></li>
      <li><a href="loja.html" class="nav-loja-highlight">LOJA</a></li>
    </ul>
    <span class="nav-omega">Ω</span>
  `;
  document.body.prepend(navContainer);

  // 2. Selecionar elementos após a injeção
  const navToggle = navContainer.querySelector('.nav-toggle');
  const navLinks = navContainer.querySelectorAll('.nav-links a');
  const nav = navContainer;

  // Marcar link ativo
  const getPageName = () => {
    let path = window.location.pathname.split("/").pop().split("#")[0] || "index.html";
    if (path === "copia-do-kratos_36-----") path = "index.html";
    return path.includes('.') ? path : `${path}.html`;
  };
  const currentPath = getPageName();
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === "index.html" && href === "index.html")) {
      link.classList.add('active');
    }
  });

  // Função para controlar a trava de rolagem do fundo
  let scrollPosition = 0;
  const toggleBodyScroll = () => {
    if (navToggle.checked) {
      scrollPosition = window.pageYOffset;
      document.body.classList.add('no-scroll');
      document.body.style.top = `-${scrollPosition}px`;
      const menuList = nav.querySelector('.nav-links');
      if (menuList) menuList.scrollTop = 0;
    } else {
      document.body.classList.remove('no-scroll');
      document.body.style.top = '';
      window.scrollTo(0, scrollPosition);
    }
  };

  navToggle.addEventListener('change', toggleBodyScroll);

  // Adiciona um evento de clique em cada link do menu
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.checked = false; // Desmarca o checkbox, fechando o menu
      toggleBodyScroll(); // Destrava o scroll ao clicar em um link
    });
  });

  // Altera o fundo do nav ao rolar a página
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  });

  // Lógica para os botões da página Platinar
  const checklistBtn = document.querySelector('.tool-card:nth-child(1) button');
  const calcBtn = document.querySelector('.tool-card:nth-child(2) button');
  const mapBtn = document.querySelector('.tool-card:nth-child(3) button');
  const guideBtn = document.querySelector('.tool-card:nth-child(4) button');
  
  const checklistModal = document.getElementById('checklist-modal');
  const calcModal = document.getElementById('calc-modal');
  const closeButtons = document.querySelectorAll('.close-modal');
  
  const select = document.getElementById('upgrade-select');
  const resultDiv = document.getElementById('calc-result');

  if (checklistBtn) {
    checklistBtn.addEventListener('click', () => {
      checklistModal.style.display = 'flex';
    });
  }

  if (calcBtn) {
    calcBtn.addEventListener('click', () => {
      calcModal.style.display = 'flex';
    });
  }

  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      window.open('https://mapgenie.io/god-of-war-ragnarok', '_blank');
    });
  }

  if (guideBtn) {
    guideBtn.addEventListener('click', () => {
      window.location.href = 'gameplay.html#bosses';
    });
  }

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (calcModal) calcModal.style.display = 'none';
      if (checklistModal) checklistModal.style.display = 'none';
    });
  });

  if (select) {
    const costs = {
      "2": { mats: "1 Chama Congelada", hack: "1.250" },
      "3": { mats: "1 Chama Congelada", hack: "3.500" },
      "4": { mats: "1 Chama Congelada", hack: "8.000" },
      "5": { mats: "1 Chama Congelada", hack: "18.000" },
      "6": { mats: "1 Névoa Arrefecedora de Niflheim", hack: "50.000" }
    };

    select.addEventListener('change', (e) => {
      const val = e.target.value;
      if (costs[val]) {
        resultDiv.style.display = 'block';
        document.getElementById('res-mats').innerText = `Material: ${costs[val].mats}`;
        document.getElementById('res-hack').innerText = `Custo: ${costs[val].hack} Hacksilver`;
      } else {
        resultDiv.style.display = 'none';
      }
    });
  }

  // Lógica de Persistência do Checklist
  const checklistInputs = document.querySelectorAll('#checklist-container input');
  if (checklistInputs.length > 0) {
    // Carregar dados salvos
    checklistInputs.forEach(input => {
      const id = input.getAttribute('data-id');
      const savedState = localStorage.getItem(id);
      if (savedState === 'true') input.checked = true;

      // Salvar ao clicar
      input.addEventListener('change', () => {
        localStorage.setItem(id, input.checked);
      });
    });
  }

  // ─────────── SEGREDOS E EASTER EGGS ───────────
  
  const runeMessages = {
    "index.html": "ᚴᚱᛅᛏᚬᛋ ᛚᛁᚠᛅᛋ", // Kratos vive
    "gameplay.html": "ᛅᚱᛏᛁ ᚬᚠ ᚢᛅᚱ", // Arte da Guerra
    "bestiario.html": "ᚠᛚᛅᚴᛁᛚᚢ ᚬᚠ ᚱᛁᛅᛚᛘᛋ", // Flagelo dos Reinos
    "arvore-genealogica.html": "ᛚᛁᚾᛁᛅᚴᛁ ᚬᚠ ᛒᛚᚢᛞ", // Linhagem de Sangue
    "historias.html": "ᛋᛅᚴᛅ ᚬᚠ ᚴᚬᛞᛋ", // Saga dos Deuses
    "platinar.html": "ᛒᛁ ᛒᛁᛏᛁᚱ", // Seja Melhor
    "armas.html": "ᛅᚱᛘᛋ ᚬᚠ ᚢᛅᚱ", // Armas de Guerra
    "estatisticas.html": "ᚱᛁᚴᚬᚱᛞᛋ ᚬᚠ ᚢᛅᚱ", // Registros de Guerra
    "loja.html": "ᚴᚢᛚᛞ ᚬᚠ ᚬᛚᛁᛘᛒᚢᛋ", // Ouro do Olimpo
    "criadores.html": "ᛋᚴᛅᛚᛞᛋ ᚬᚠ ᛘᛁᛞᚴᛅᚱᛞ", // Escaldos de Midgard
    "simulador.html": "ᚠᛁᚴᚼᛏ ᚬᚠ ᚴᚬᛞᛋ", // Luta dos Deuses
    "mimir.html": "ᚼᛁᛅᛞ ᚬᚠ ᚢᛁᛋᛞᚬᛘ" // Cabeça da Sabedoria
  };

  // Rastreador de Segredos
  let foundSecrets = {
    rage: false,
    omega: false,
    runesFound: [] // Lista de páginas onde a runa foi clicada
  };

  const saveSecrets = () => {
    localStorage.setItem('kratos_secrets', JSON.stringify(foundSecrets));
  };

  // Função para criar uma mensagem temática com auto-fechamento
  const showRunicMessage = (title, message) => {
    const overlay = document.createElement('div');
    overlay.className = 'runic-alert-overlay';
    overlay.innerHTML = `
      <div class="runic-alert-content">
        <div class="runic-alert-title">${title}</div>
        <div class="runic-alert-text">${message}</div>
        <button class="rage-toggle" style="padding: 8px 20px; font-size: 12px;">FECHAR</button>
      </div>
    `;
    
    const closeMsg = () => {
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 300);
    };

    overlay.querySelector('button').addEventListener('click', closeMsg);
    document.body.appendChild(overlay);

    // Fecha a mensagem automaticamente após 3 segundos (3000ms)
    setTimeout(closeMsg, 3000);
  };

  // Função para criar uma confirmação temática (Sim/Não) em vez do confirm() padrão
  const showRunicConfirm = (title, message, onConfirm) => {
    const overlay = document.createElement('div');
    overlay.className = 'runic-alert-overlay';
    overlay.innerHTML = `
      <div class="runic-alert-content">
        <div class="runic-alert-title">${title}</div>
        <div class="runic-alert-text">${message}</div>
        <div style="display: flex; gap: 15px; justify-content: center;">
          <button class="rage-toggle btn-confirm" style="padding: 8px 25px; font-size: 12px;">SIM</button>
          <button class="rage-toggle btn-cancel" style="padding: 8px 25px; font-size: 12px; border-color: var(--muted); color: var(--muted);">NÃO</button>
        </div>
      </div>
    `;
    
    const closeMsg = () => {
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 300);
    };

    overlay.querySelector('.btn-confirm').addEventListener('click', () => { onConfirm(); closeMsg(); });
    overlay.querySelector('.btn-cancel').addEventListener('click', closeMsg);

    document.body.appendChild(overlay);
  };

  const checkAllSecrets = () => {
    const runeElement = document.querySelector('.hidden-rune');
    const counterElement = document.querySelector('.rune-counter');
    
    // Se as runas de todas as páginas foram encontradas
    const totalRunes = Object.keys(runeMessages).length;
    const currentRunes = foundSecrets.runesFound.length;
    const allRunesFound = currentRunes === totalRunes;

    // Atualiza o contador visual
    if (counterElement) {
      counterElement.innerText = `${currentRunes}/${totalRunes}`;
    }

    // Efeito de suspense quando falta apenas uma runa (8/9)
    if (runeElement) {
      if (currentRunes === totalRunes - 1) {
        runeElement.classList.add('rune-suspense');
      } else {
        runeElement.classList.remove('rune-suspense');
      }
    }

    if (runeElement && (allRunesFound || (foundSecrets.rage && foundSecrets.omega))) {
      runeElement.classList.add('all-found');
    }

    if (allRunesFound && !localStorage.getItem('runes_completed_alert')) {
      showRunicMessage("ᚦᚢ ᚼᛅᚠᚠ ᚠᚬᚢᚾᛞ ᛅᛚᛚ ᚱᚢᚾᛁᛋ", "Você decifrou todas as escritas dos reinos. O conhecimento do Fantasma de Esparta agora é seu por direito.");
      localStorage.setItem('runes_completed_alert', 'true');
    }
  };

  // Carregar segredos salvos e aplicar estados visuais
  const loadSecrets = () => {
    const saved = localStorage.getItem('kratos_secrets');
    if (saved) {
      foundSecrets = JSON.parse(saved);
      if (!foundSecrets.runesFound) foundSecrets.runesFound = [];
      
      const footerOmega = document.querySelector('.footer-omega');
      if (foundSecrets.omega && footerOmega) {
        footerOmega.style.color = "var(--gold)";
      }
      
      checkAllSecrets();
    }
  };

  // Função para disparar o impacto visual da fúria
  const triggerRageEffect = () => {
    // Se a fúria foi desligada, não dispara o tremor de impacto
    if (!document.body.classList.contains('rage-active')) return;

    // Criar flash de luz
    const flash = document.createElement('div');
    flash.className = 'rage-flash';
    document.body.appendChild(flash);

    // Explosão de brasas extras se estiver ativando
    if (document.body.classList.contains('rage-active')) {
      const container = document.getElementById('embers');
      if (container) {
        for (let i = 0; i < 100; i++) {
          const s = document.createElement('div');
          s.className = 'spark';
          const size = Math.random() * 4 + 2;
          const dur = (Math.random() * 0.4 + 0.3).toFixed(1);
          const drift = ((Math.random() - 0.5) * 250).toFixed(0);
          // Spawna as brasas da explosão perto da posição atual do mouse
          const spawnX = mouseXPct + (Math.random() - 0.5) * 30; 
          s.style.cssText = `
            width:${size}px; height:${size}px;
            left:${spawnX.toFixed(1)}%;
            bottom: 0; background: #fff;
            animation-duration:${dur}s; --drift:${drift}px;
          `;
          container.appendChild(s);
          setTimeout(() => s.remove(), 1000); // Remove para não pesar o site
        }
      }
    }
    
    // Tremer a tela
    document.body.classList.add('rage-impact', 'intense-shake');
    
    setTimeout(() => {
      document.body.classList.remove('rage-impact', 'intense-shake');
      flash.remove();
    }, 500);
  };

  // 1. Mensagem Oculta no Console
  console.log("%cᚴᚱᛅᛏᚬᛋ %c- A jornada para a platina começou. Cuidado com o que você desperta.", "color: #8B0000; font-size: 20px; font-weight: bold;", "color: #B8860B; font-size: 14px;");

  // 2. Controle da Fúria (Botão L3 + R3) - Ativação Manual em Todas as Páginas
  const btnRage = document.getElementById('btnRage');
  if (btnRage) {
    btnRage.addEventListener('click', () => {
      document.body.classList.toggle('rage-active');
      triggerRageEffect();
      foundSecrets.rage = true;
      saveSecrets();
      checkAllSecrets();

      if (document.body.classList.contains('rage-active')) {
        showRunicMessage("FÚRIA", "Sinta o poder das Lâminas do Caos!");
      }
    });
  }

  // Lógica para o botão de Reset (Limpar Progresso)
  const btnReset = document.getElementById('btnReset');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      showRunicConfirm("RECOMEÇAR JORNADA", "Tem certeza que deseja apagar todos os segredos e progresso da jornada?", () => {
        showRunicMessage("JORNADA ENCERRADA", "Suas cinzas serão espalhadas pelo vento...");
        document.body.classList.add('fade-out'); // Ativa o efeito de escurecer do CSS

        setTimeout(() => {
          localStorage.clear(); // Limpa TUDO (segredos e checklist)
          window.location.reload(); // Recarrega para aplicar o estado inicial
        }, 1000); // Aguarda 1 segundo (tempo da transição CSS)
      });
    });
  }

  // 3. O Segredo do Ômega (5 Cliques)
  const footerOmega = document.querySelector('.footer-omega');
  if (footerOmega) {
    let omegaClicks = 0;
    footerOmega.addEventListener('click', () => {
      omegaClicks++;
      if (omegaClicks === 5) {
        foundSecrets.omega = true;
        saveSecrets();
        checkAllSecrets();
        footerOmega.style.color = "var(--gold)";
        showRunicMessage("ᛒᚬᛏ", "Apenas os dignos conhecem o caminho.");
        omegaClicks = 0;
      }
    });
  }

  // 4. Injeção de Runas Ocultas (Aparece no hover no canto inferior direito)

  const runeTranslations = {
    "index.html": "Kratos vive. O ciclo continua.",
    "gameplay.html": "A arte da guerra é a sobrevivência.",
    "bestiario.html": "O flagelo dos reinos não conhece piedade.",
    "arvore-genealogica.html": "A linhagem de sangue é uma maldição divina.",
    "historias.html": "A saga dos deuses está escrita em sangue.",
    "platinar.html": "Seja melhor. Supere seus limites.",
    "armas.html": "As armas de guerra são o fardo do guerreiro.",
    "estatisticas.html": "Registros de guerra... o rastro da destruição.",
    "loja.html": "O ouro do Olimpo não compra a paz.",
    "criadores.html": "Escaldos contam histórias que os deuses temem.",
    "simulador.html": "A vitória é escrita por quem sobrevive.",
    "mimir.html": "O conhecimento é o único fardo que vale a pena carregar."
  };

  const runeContainer = document.createElement('div');
  runeContainer.className = 'rune-container';

  const runeCounter = document.createElement('span');
  runeCounter.className = 'rune-counter';
  
  const rune = document.createElement('div');
  rune.className = 'hidden-rune';
  rune.innerText = runeMessages[currentPath] || "ᚴᚱᛅᛏᚬᛋ";
  
  // Ao clicar na runa, mostra a tradução oculta
  rune.addEventListener('click', () => {
    const msg = runeTranslations[currentPath] || "Apenas os dignos conhecem o caminho.";
    showRunicMessage("ᚴᚱᛅᛏᚬᛋ", `"${msg}"`);
    
    // Adiciona ao progresso se for a primeira vez nesta página
    if (!foundSecrets.runesFound.includes(currentPath)) {
      foundSecrets.runesFound.push(currentPath);
      saveSecrets();
      checkAllSecrets();
    }
  });

  runeContainer.appendChild(runeCounter);
  runeContainer.appendChild(rune);
  document.body.appendChild(runeContainer);

  // Inicializa os segredos ao carregar
  loadSecrets();
});