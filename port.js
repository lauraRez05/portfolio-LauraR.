// Aguarda o HTML carregar completamente na tela
document.addEventListener("DOMContentLoaded", () => {
    
   

    // 2. INTERAÇÃO NOS BOTÕES DE REPRODUÇÃO (PLAY)
    const playButtons = document.querySelectorAll(".btn-action");
    
    playButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            alert(`Iniciando a execução do Projeto Integrador ${index + 1}!`);
        });
    });

    // 3. EFEITO DE DESTACAR A FOTO AO PASSAR O MOUSE
    const photoReal = document.getElementById("photoReal");
    const photoStyled = document.getElementById("photoStyled");

    if(photoReal && photoStyled) {
        photoStyled.addEventListener("mouseenter", () => {
            photoStyled.style.zIndex = "10";
            photoStyled.style.transform = "scale(1.05)";
        });
        photoStyled.addEventListener("mouseleave", () => {
            photoStyled.style.zIndex = "initial";
            photoStyled.style.transform = "scale(1)";
        });
    }
});
    // EFEITO DE EXPANDIR IMAGEM DA GALERIA
    const galleryItems = document.querySelectorAll(".gallery-item img");

    galleryItems.forEach(img => {
        img.addEventListener("click", () => {
            // Cria uma sobreposição escura em tela cheia (Lightbox)
            const modal = document.createElement("div");
            modal.style.position = "fixed";
            modal.style.top = "0";
            modal.style.left = "0";
            modal.style.width = "100vw";
            modal.style.height = "100vh";
            modal.style.backgroundColor = "rgba(0, 0, 0, 0.9)";
            modal.style.display = "flex";
            modal.style.justifyContent = "center";
            modal.style.alignItems = "center";
            modal.style.zIndex = "1000";
            modal.style.cursor = "zoom-out";

            // Cria a imagem expandida
            const expandedImg = document.createElement("img");
            expandedImg.src = img.src;
            expandedImg.style.maxWidth = "90%";
            expandedImg.style.maxHeight = "90%";
            expandedImg.style.borderRadius = "8px";
            expandedImg.style.border = "2px solid #ffffff";

            modal.appendChild(expandedImg);
            document.body.appendChild(modal);

            // Fecha a imagem ao clicar em qualquer lugar da tela
            modal.addEventListener("click", () => {
                modal.remove();
            });
        });
    });
document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. CONFIGURAÇÃO E ANIMAÇÃO DO LEQUE DE PERFIL (3 CARTAS)
    // ==========================================
    const profileCards = document.querySelectorAll(".profile-fan-container .fan-card");
    // Ângulos e afastamentos horizontais bem abertos para as 3 fotos
    const profileAngles = [-35, 0, 35];
    const profileTranslates = [-60, 0, 60];

    profileCards.forEach((card, index) => {
        const angle = profileAngles[index];
        const transX = profileTranslates[index];
        const baseZIndex = index + 1;

        // Aplica o posicionamento aberto inicial pelo JavaScript
        card.style.transform = `rotate(${angle}deg) translateX(${transX}px)`;
        card.style.zIndex = baseZIndex;
        card.style.transition = "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s";

        // Efeito de Zoom no mouse enter
        card.addEventListener("mouseenter", () => {
            card.style.zIndex = "100";
            card.style.transform = "scale(1.3) rotate(0deg) translateY(-40px)";
            card.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.7)";
        });

        // Retorna ao leque original aberto no mouse leave
        card.addEventListener("mouseleave", () => {
            card.style.zIndex = baseZIndex;
            card.style.transform = `rotate(${angle}deg) translateX(${transX}px)`;
            card.style.boxShadow = "0 6px 15px rgba(0, 0, 0, 0.5)";
        });
    });

      // ==========================================
    // 2. CONFIGURAÇÃO E ANIMAÇÃO DA GRADE DE CARD GAME (10 CARTAS)
    // ==========================================
    const deckCards = document.querySelectorAll(".deck-fan-container .fan-card");

    deckCards.forEach((card, index) => {
        const baseZIndex = index + 10;
        card.style.zIndex = baseZIndex;
        card.style.transition = "transform 0.25s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.25s";

        // Quando o cursor entra na carta da fileira, ela cresce a partir do centro
        card.addEventListener("mouseenter", () => {
            card.style.zIndex = "200";
            card.style.transform = "scale(1.4)"; // Aplica o zoom proporcional
            card.style.boxShadow = "0 12px 28px rgba(0, 0, 0, 0.7)";
        });

        // Quando o cursor sai, ela volta instantaneamente para a sua fileira original
        card.addEventListener("mouseleave", () => {
            card.style.zIndex = baseZIndex;
            card.style.transform = "scale(1)";
            card.style.boxShadow = "0 6px 15px rgba(0, 0, 0, 0.5)";
        });
    });

    // ==========================================
    // 3. EFEITO COMPLEMENTAR DO MENU (Reticulado das seções)
    // ==========================================
    const sections = document.querySelectorAll(".topic-section, .topic-section-grid");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= (sectionTop - 180)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.style.color = "var(--text-muted)";
            if (link.getAttribute("href").includes(current)) {
                link.style.color = "var(--red-kitsune)";
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    // Agora busca as imagens dentro de .fan-card
    const cardImages = document.querySelectorAll(".fan-card img");

    cardImages.forEach(img => {
        img.addEventListener("click", () => {
            // Cria uma sobreposição escura em tela cheia (Lightbox)
            const modal = document.createElement("div");
            modal.style.position = "fixed";
            modal.style.top = "0";
            modal.style.left = "0";
            modal.style.width = "100vw";
            modal.style.height = "100vh";
            modal.style.backgroundColor = "rgba(0, 0, 0, 0.9)";
            modal.style.display = "flex";
            modal.style.justifyContent = "center";
            modal.style.alignItems = "center";
            modal.style.zIndex = "1000";
            modal.style.cursor = "zoom-out";

            // Cria a imagem expandida
            const expandedImg = document.createElement("img");
            expandedImg.src = img.src;
            expandedImg.style.maxWidth = "90%";
            expandedImg.style.maxHeight = "90%";
            expandedImg.style.borderRadius = "8px";
            expandedImg.style.border = "1px solid rgba(255, 255, 255, 0.1)";

            modal.appendChild(expandedImg);
            document.body.appendChild(modal);

            // Fecha a imagem ao clicar em qualquer lugar da tela
            modal.addEventListener("click", () => {
                modal.remove();
            });
        });
    });
});