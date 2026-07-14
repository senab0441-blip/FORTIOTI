/* ============================================================
   FORTIORI — Interactive Journal & Concierge System
   Senior Architecture: Clean, Optimized & Highly Immersive
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- DATABASE DE MATÉRIAS (Simula dados ricos para o modal de leitura imersiva) ---
    const artigosRepo = {
        'destaque-1': {
            titulo: 'A Filosofia do Quiet Luxury: Onde o Silêncio dita a Máxima Sofisticação',
            categoria: 'Coleções',
            meta: 'Por Curadoria Executiva • Publicado em 14 de Julho de 2026',
            avatar: 'An',
            consultora: 'Ana — Consultora Senior',
            img: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=1200&auto=format&fit=crop',
            conteudo: [
                'A verdadeira grandiosidade nunca precisa gritar. No epicentro do movimento luxury global, o minimalismo expressivo ressurge não como uma tendência passageira, mas como um manifesto definitivo de poder, discrição e refinamento estrutural.',
                'A essência da Fortiori baseia-se exatamente nessa premissa: tecidos nobres como a seda pura texturizada, o algodão egípcio e o couro trabalhado artesanalmente, cujas tramas contam histórias de maestria sem necessitar de logos opulentos ou excessos desnecessários.',
                'Ao vestir uma modelagem clássica, a mulher contemporânea transmite uma mensagem clara de autoconfiança. As linhas retas e limpas conversam de forma íntima com a silhueta, criando uma aura arquitetônica que ressalta a presença imponente de quem a usa.',
                'Investir em peças de quiet luxury é perpetuar um legado pessoal. São cortes atemporais que atravessam décadas intactos em estilo, transmitindo nobreza e consistência geracional.'
            ]
        },
        'post-1': {
            titulo: 'Alfaiataria Estruturada e Tons Terrosos na Nova Estação',
            categoria: 'Estilo',
            meta: 'Por Fortiori Styling • Publicado em 12 de Julho de 2026',
            avatar: 'Ca',
            consultora: 'Cassia — Stylist Alfaiataria',
            img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
            conteudo: [
                'As texturas e as cores profundas assumem o protagonismo absoluto na moda contemporânea. Tons quentes terrosos, enriquecidos por nuances de carvão e dourado envelhecido, formam composições ricas em contraste urbano.',
                'A sobreposição surge como um elemento essencial de design. Jaquetas de couro legítimo com caimento macio sobrepostas a vestidos fluidos ou saias de alfaiataria geométrica criam um balanço harmônico perfeito entre força e feminilidade.',
                'A escolha dos acessórios desempenha um papel fundamental. Bolsas estruturadas de linhas retas e botas de montaria em couro fosco adicionam uma sofisticação utilitária que redefine a elegância casual de alto padrão.'
            ]
        },
        'post-2': {
            titulo: 'O Legado Fortiori: Conectando Arquitetura Histórica e Alta Moda',
            categoria: 'Essência',
            meta: 'Por Memória & Design • Publicado em 08 Julho, 2026',
            avatar: 'Ro',
            consultora: 'Rose — Curadora Privé',
            img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop',
            conteudo: [
                'Nossa presença em Ilhéus, na Bahia, traz uma profunda ligação com as raízes clássicas do Brasil. As escadarias históricas, as colunas imponentes e os casarões coloniais servem tanto de cenário quanto de inspiração geométrica para nossas criações.',
                'Cada peça da coleção reflete essa solidez. Buscamos traduzir os ornamentos arquitetônicos e os arabescos discretos em linhas puras, costuras invisíveis e caimentos luxuosos que honram o passado enquanto abraçam o futuro.',
                'A grandiosidade se revela no respeito ao tempo. Assim como os monumentos históricos resistem às eras, nossas roupas são projetadas para durar, carregando uma sofisticação intrínseca que transcende os séculos.'
            ]
        },
        'post-3': {
            titulo: 'A Psicologia das Cores Profundas: O Vinho e o Azul Noturno',
            categoria: 'Tendências',
            meta: 'Por Tendências Editorial • Publicado em 05 Julho, 2026',
            avatar: 'Ce',
            consultora: 'Cely — Consultora Europeia',
            img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
            conteudo: [
                'Cores profundas e fechadas evocam mistério, poder e sofisticação inquestionável. O vinho profundo e o azul noturno deixaram de ser meros coadjuvantes para se tornarem pilares estruturais do closet contemporâneo.',
                'Esses tons operam de forma mágica em tecidos acetinados e couros texturizados. Sob a luz, as nuances se transformam, revelando brilhos discretos que dão tridimensionalidade e riqueza extraordinária ao visual.',
                'Sugerimos o uso em blocos de cores inteiras (looks monocromáticos), combinados com detalhes sutis em ouro envelhecido. Essa combinação exala uma sofisticação cosmopolita extremamente atual, ideal para ambientes de prestígio.'
            ]
        },
        'post-4': {
            titulo: 'Linho Nobre e Geometria Monocromática Pura',
            categoria: 'Coleções',
            meta: 'Por Atelier Fortiori • Publicado em 28 Junho, 2026',
            avatar: 'An',
            consultora: 'Ana — Consultora Senior',
            img: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800&auto=format&fit=crop',
            conteudo: [
                'O luxo em climas tropicais exige frescor impecável e materiais da mais alta qualidade. O linho puro surge como o protagonista supremo, reinventado através de cortes estruturados e padronagens geométricas minimalistas.',
                'Listras sofisticadas in preto quente e marfim dão ritmo visual sem quebrar a harmonia discreta. Vestidos e conjuntos soltos com modelagem resort proporcionam elegância natural e movimento livre, perfeitos para a brisa litorânea sofisticada.',
                'Para manter a formalidade e a distinção, sugerimos combinar as tramas naturais com cintos largos de fivela metálica polida e chapéus de aba larga clássicos, harmonizando o rústico nobre ao urbano cosmopolita.'
            ]
        },
        'post-5': {
            titulo: 'A Escultura dos Detalhes: Joias Corporais e Bolsas de Assinatura',
            categoria: 'Estilo',
            meta: 'Por Curadoria de Acessórios • Publicado em 24 Junho, 2026',
            avatar: 'Ca',
            consultora: 'Cassia — Stylist Alfaiataria',
            img: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=800&auto=format&fit=crop',
            conteudo: [
                'Nenhum visual está verdadeiramente completo sem o toque escultural dos acessórios de alta gama. Peças com formas abstratas orgânicas em banho de ouro polido funcionam como verdadeiras joias de arte vestível.',
                'Colares rígidos de metal, braceletes encorpados e brincos geométricos capturam a luz de forma refinada, focando a atenção nos pontos certos. Eles quebram a monotonia de tecidos planos e elevam instantaneamente camisas brancas e vestidos lisos.',
                'Acompanhando essa simetria, as bolsas baguete e clutches em couro marfim ou preto tornam-se extensões da silhueta, aliando utilidade à estética do quiet luxury impecável.'
            ]
        },
        'post-6': {
            titulo: 'Gerações de Elegância: O Valor do Guarda-Roupa de Herança',
            categoria: 'Essência',
            meta: 'Por Diálogos Intemporais • Publicado em 18 Junho, 2026',
            avatar: 'Ro',
            consultora: 'Rose — Curadora Privé',
            img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop',
            conteudo: [
                'Elegância não tem idade. Presenciamos no ateliê o encontro maravilhoso de gerações — mães, filhas e avós — compartilhando o apreço pelo caimento perfeito, pela alfaiataria rigorosa e pelas matérias-primas indestrutíveis.',
                'O conceito de "guarda-roupa de herança" baseia-se na aquisição consciente de peças que contam histórias. Um sobretudo de alfaiataria impecável ou um vestido de design exclusivo passam de mãe para filha, mantendo-se modernos e altamente sofisticados.',
                'O estilo Fortiori abraça esse ciclo. Nossas criações respeitam as linhas clássicas que favorecem todas as idades, promovendo uma conexão afetiva e duradoura através do bom gosto imutável.'
            ]
        }
    };

    // --- ELEMENTOS DO DOM ---
    const header = document.getElementById('mainHeader');
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    const filtroBotoes = document.querySelectorAll('.filtro-btn');
    const materiaCards = document.querySelectorAll('.materia-card');
    const destaqueCard = document.querySelector('.destaque-card');
    const semResultado = document.getElementById('semResultado');
    const materiaDestaqueSec = document.getElementById('materiaDestaqueSec');
    
    // Modal Elementos
    const modalLeitura = document.getElementById('modalLeitura');
    const modalFechar = document.getElementById('modalFechar');
    const modalImg = document.getElementById('modalImg');
    const modalEyebrow = document.getElementById('modalEyebrow');
    const modalTitulo = document.getElementById('modalTitulo');
    const modalMeta = document.getElementById('modalMeta');
    const modalCorpo = document.getElementById('modalCorpo');
    const modalAutorAvatar = document.getElementById('modalAutorAvatar');
    const modalAutorNome = document.getElementById('modalAutorNome');
    const modalProgresso = document.getElementById('modalProgresso');
    
    // Concierge Elementos
    const conciergeLanc = document.getElementById('conciergeLanc');
    const conciergePainel = document.getElementById('conciergePainel');

    // --- 1. EFEITO SCROLL NO HEADER ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. MENU RESPONSIVO ---
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        mainNav.classList.toggle('aberto');
        const expandido = mainNav.classList.contains('aberto');
        navToggle.setAttribute('aria-expanded', expandido);
    });

    document.addEventListener('click', (e) => {
        if (!mainNav.contains(e.target) && !navToggle.contains(e.target)) {
            mainNav.classList.remove('aberto');
        }
    });

    // --- 3. REVEAL ANIMATION ON SCROLL ---
    const revealOnScroll = () => {
        materiaCards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight - 100;
            if (cardTop < triggerPoint) {
                card.classList.add('reveal');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    setTimeout(revealOnScroll, 200);

    // --- 4. SISTEMA DE FILTRAGEM DE CATEGORIAS ---
    filtroBotoes.forEach(botao => {
        botao.addEventListener('click', () => {
            filtroBotoes.forEach(b => b.classList.remove('ativo'));
            botao.classList.add('ativo');
            
            const categoriaSelecionada = botao.getAttribute('data-categoria');
            let visiveis = 0;

            const destaqueCat = destaqueCard.getAttribute('data-categoria');
            if (categoriaSelecionada === 'todos' || destaqueCat === categoriaSelecionada) {
                materiaDestaqueSec.style.display = 'block';
                visiveis++;
            } else {
                materiaDestaqueSec.style.display = 'none';
            }

            materiaCards.forEach(card => {
                const cardCat = card.getAttribute('data-categoria');
                if (categoriaSelecionada === 'todos' || cardCat === categoriaSelecionada) {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.add('reveal'), 50);
                    visiveis++;
                } else {
                    card.style.display = 'none';
                    card.classList.remove('reveal');
                }
            });

            semResultado.style.display = (visiveis === 0) ? 'block' : 'none';
            
            const filtrosTop = document.getElementById('filtrosSticky').offsetTop;
            window.scrollTo({ top: filtrosTop - 80, behavior: 'smooth' });
        });
    });

    // --- 5. MODAL DE LEITURA IMERSIVA ---
    const abrirArtigo = (id) => {
        const artigo = artigosRepo[id];
        if (!artigo) return;

        modalImg.src = artigo.img;
        modalImg.alt = artigo.titulo;
        modalEyebrow.textContent = artigo.categoria;
        modalTitulo.textContent = artigo.titulo;
        modalMeta.textContent = artigo.meta;
        modalAutorAvatar.textContent = artigo.avatar;
        modalAutorNome.textContent = artigo.consultora;

        modalCorpo.innerHTML = '';
        artigo.conteudo.forEach(paragrafo => {
            const p = document.createElement('p');
            p.textContent = paragrafo;
            modalCorpo.appendChild(p);
        });

        modalLeitura.classList.add('aberto');
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            modalLeitura.classList.add('visivel');
            modalLeitura.scrollTop = 0;
            modalProgresso.style.width = '0%';
        }, 10);
    };

    const fecharArtigo = () => {
        modalLeitura.classList.remove('visivel');
        document.body.style.overflow = '';
        setTimeout(() => modalLeitura.classList.remove('aberto'), 400);
    };

    destaqueCard.addEventListener('click', () => abrirArtigo(destaqueCard.getAttribute('data-id')));
    materiaCards.forEach(card => {
        card.addEventListener('click', () => abrirArtigo(card.getAttribute('data-id')));
    });
    modalFechar.addEventListener('click', fecharArtigo);
    modalLeitura.addEventListener('click', (e) => { if (e.target === modalLeitura) fecharArtigo(); });

    // Barra de progresso baseada no scroll interno do modal
    modalLeitura.addEventListener('scroll', () => {
        const scrollTopo = modalLeitura.scrollTop;
        const totalScrollable = modalLeitura.scrollHeight - modalLeitura.clientHeight;
        if (totalScrollable > 0) {
            const porcentagem = (scrollTopo / totalScrollable) * 100;
            modalProgresso.style.width = `${porcentagem}%`;
        }
    });

    // --- 6. WIDGET CONCIERGE FLUTUANTE ---
    conciergeLanc.addEventListener('click', (e) => {
        e.stopPropagation();
        conciergePainel.classList.toggle('aberto');
    });

    document.addEventListener('click', (e) => {
        if (!conciergePainel.contains(e.target) && !conciergeLanc.contains(e.target)) {
            conciergePainel.classList.remove('barto');
            conciergePainel.classList.remove('aberto');
        }
    });
});