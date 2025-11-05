/*
 * SCRIPT DA LOJA (loja-script.js)
 * ATUALIZADO COM LÓGICA DE SIDEBAR E SANFONA
 */
document.addEventListener("DOMContentLoaded", () => {

    /* ============================================= */
    /* ==== SEÇÃO 1: LÓGICA DO script.js (MENU, DOCK, ETC) ==== */
    /* (Mantida como no seu arquivo original) */
    /* ============================================= */

    // LÓGICA DO SPOTLIGHT CARD
    const spotlightCards = document.querySelectorAll('.product-card');
    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // LÓGICA DO DOCK MÓVEL
    const dockPanel = document.getElementById('dock-panel');
    const dockItems = document.querySelectorAll('.dock-item');
    if (dockPanel && dockItems.length > 0) {
        dockPanel.addEventListener('mousemove', e => {
            const mouseX = e.pageX;
            dockItems.forEach(item => {
                const itemRect = item.getBoundingClientRect();
                const itemCenter = itemRect.left + window.scrollX + itemRect.width / 2;
                const distance = Math.abs(mouseX - itemCenter);
                let scale = 1;
                if (distance < 100) {
                    const proximity = (100 - distance) / 100;
                    scale = 1 + (1.6 - 1) * proximity;
                }
                const icon = item.querySelector('.dock-icon');
                if (icon) icon.style.transform = `scale(${scale})`;
            });
        });
        dockPanel.addEventListener('mouseleave', () => {
            dockItems.forEach(item => {
                const icon = item.querySelector('.dock-icon');
                if (icon) icon.style.transform = 'scale(1)';
            });
        });
    }

    // LÓGICA DO HEADER/NAV
    const hamburger = document.getElementById('hamburger-menu');
    const nav = document.getElementById('card-nav');
    const navContent = document.getElementById('card-nav-content');
    
    if (hamburger && nav && navContent) {
        const navCards = navContent.querySelectorAll('.nav-card');
        let isNavOpen = false; 

        function getMobileNavContentHeight() {
            let height = 0;
            const gap = 8;
            navCards.forEach(card => { height += card.offsetHeight; });
            height += (navCards.length - 1) * gap;
            const contentStyle = getComputedStyle(navContent);
            height += parseFloat(contentStyle.paddingTop) + parseFloat(contentStyle.paddingBottom);
            return height;
        }

        function setNavState(isOpen) {
            isNavOpen = isOpen;
            hamburger.classList.toggle('open', isOpen);
            nav.classList.toggle('open', isOpen);
            if (isOpen) {
                const topBarHeight = 60;
                let contentHeight = (window.innerWidth > 768) ? 200 : getMobileNavContentHeight();
                nav.style.height = topBarHeight + contentHeight + 'px';
                nav.setAttribute('aria-hidden', 'false');
            } else {
                nav.style.height = '60px'; 
                nav.setAttribute('aria-hidden', 'true');
            }
        }
        hamburger.addEventListener('click', () => setNavState(!isNavOpen));
        window.addEventListener('resize', () => {
            if (isNavOpen) {
                let contentHeight = (window.innerWidth > 768) ? 200 : getMobileNavContentHeight();
                nav.style.height = 60 + contentHeight + 'px';
            } else {
                nav.style.height = '60px';
            }
        });
        function runDesktopEntryAnimation() {
            if (window.innerWidth > 768) {
                setNavState(true);
                navCards.forEach((card, index) => {
                    card.style.transitionDelay = `${0.15 + index * 0.1}s`;
                });
            }
        }
        setTimeout(runDesktopEntryAnimation, 100);
    }
    
    /* ======================================================== */
    /* ==== SEÇÃO 2: LÓGICA DA SACOLA (Removida do seu) ==== */
    /* ======================================================== */
    // ... (Seu código da sacola, se houver, iria aqui) ...
    

    /* ======================================================== */
    /* ==== SEÇÃO 2.5: NOVA LÓGICA DE ACORDEON (SANFONA) ==== */
    /* ======================================================== */

    const accordions = document.querySelectorAll('.filter-group-toggle');

    accordions.forEach(button => {
        button.addEventListener('click', () => {
            // Pega o ID do alvo (ex: "group-categorias")
            const targetId = button.dataset.target;
            const targetContent = document.getElementById(targetId);

            if (targetContent) {
                // Alterna a classe 'open' no conteúdo
                targetContent.classList.toggle('open');
                
                // Alterna a classe 'collapsed' no botão (para girar a seta)
                button.classList.toggle('collapsed');
            }
        });
    });


    /* ======================================================== */
    /* ==== SEÇÃO 3: NOVA LÓGICA DE FILTRO (SIDEBAR) ==== */
    /* ======================================================== */
    
    // --- Elementos do Filtro ---
    const productCards = document.querySelectorAll('.product-grid .product-card');
    const filterLinks = document.querySelectorAll('.filter-link');
    
    // --- Elementos da Sidebar ---
    const openFilterButton = document.getElementById('filter-open-button');
    const closeFilterButton = document.getElementById('filter-sidebar-close');
    const filterSidebar = document.getElementById('filter-sidebar');
    const filterOverlay = document.getElementById('filter-overlay');

    // --- Função para Abrir/Fechar Sidebar ---
    function openSidebar() {
        if (filterSidebar) filterSidebar.classList.add('open');
        if (filterOverlay) filterOverlay.classList.add('open');
    }

    function closeSidebar() {
        if (filterSidebar) filterSidebar.classList.remove('open');
        if (filterOverlay) filterOverlay.classList.remove('open');
    }

    // --- Eventos para Abrir/Fechar ---
    if (openFilterButton) {
        openFilterButton.addEventListener('click', openSidebar);
    }
    if (closeFilterButton) {
        closeFilterButton.addEventListener('click', closeSidebar);
    }
    if (filterOverlay) {
        filterOverlay.addEventListener('click', closeSidebar);
    }

    // --- Função Principal de Filtragem ---
    function filterProducts(category, activeLink) {
        // 1. Gerencia o estado ativo do link
        filterLinks.forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');

        // 2. Filtra os cards
        productCards.forEach(card => {
            const cardCategories = card.dataset.category || 'destaques';

            // O card deve ser mostrado se:
            // 1. A categoria for 'destaques' (mostra todos)
            // 2. As categorias do card incluírem a categoria do filtro
            if (category === 'destaques' || cardCategories.includes(category)) {
                card.style.display = 'flex'; // 'flex' é o display original do card
            } else {
                card.style.display = 'none'; // Esconde o card
            }
        });
    }

    // --- Adiciona o clique em cada link de filtro na sidebar ---
    filterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Impede o link de pular a página
            const category = link.dataset.filter;
            
            // Chama a função de filtro
            filterProducts(category, link);
            
            // Fecha a sidebar após o clique
            closeSidebar();
        });
    });

}); // Fim do 'DOMContentLoaded'