/* =============================================
   EduResearch Portal - Main JavaScript
   No external dependencies, vanilla JS
   ============================================= */

// =============================================
// Sample Data - Replace with real API later
// =============================================

const researchPapers = [
    {
        id: 'rp1',
        title: 'Attention Is All You Need: Transformer Architectures for NLP',
        authors: ['A. Vaswani', 'N. Shazeer', 'N. Parmar', 'J. Uszkoreit'],
        field: 'AI & ML',
        year: 2023,
        abstract: 'We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train.',
        citations: 85234,
        doi: '10.48550/arXiv.1706.03762',
        tags: ['Transformers', 'NLP', 'Deep Learning'],
        demo: true
    },
    {
        id: 'rp2',
        title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
        authors: ['J. Devlin', 'M.-W. Chang', 'K. Lee', 'K. Toutanova'],
        field: 'AI & ML',
        year: 2023,
        abstract: 'We introduce a new language representation model called BERT, which stands for Bidirectional Encoder Representations from Transformers. Unlike recent language representation models, BERT is designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context.',
        citations: 72156,
        doi: '10.48550/arXiv.1810.04805',
        tags: ['BERT', 'NLP', 'Transfer Learning'],
        demo: true
    },
    {
        id: 'rp3',
        title: 'Neural Correlates of Consciousness: A Meta-Analysis of fMRI Studies',
        authors: ['S. Dehaene', 'L. Naccache', 'L. Cohen'],
        field: 'Neuroscience',
        year: 2022,
        abstract: 'This meta-analysis examines 145 functional MRI studies investigating neural correlates of consciousness. We identify consistent activation in prefrontal and parietal cortices across different paradigms of conscious perception, supporting the global workspace theory.',
        citations: 3421,
        doi: '10.1016/j.tics.2022.01.004',
        tags: ['Consciousness', 'fMRI', 'Global Workspace'],
        demo: true
    },
    {
        id: 'rp4',
        title: 'Quantum Supremacy Using a Programmable Superconducting Processor',
        authors: ['F. Arute', 'K. Arya', 'R. Babbush', 'et al.'],
        field: 'Quantum Physics',
        year: 2023,
        abstract: 'The promise of quantum computers is that certain computational tasks might be executed exponentially faster on a quantum processor than on a classical processor. A fundamental challenge is to build a high-fidelity processor capable of running quantum algorithms in an exponentially large computational space.',
        citations: 12845,
        doi: '10.1038/s41586-019-1666-5',
        tags: ['Quantum Computing', 'Superconducting Qubits'],
        demo: true
    },
    {
        id: 'rp5',
        title: 'Machine Learning for Climate Change Adaptation: A Systematic Review',
        authors: ['D. Rolnick', 'P. L. Donti', 'L. H. Kaack'],
        field: 'Climate Science',
        year: 2024,
        abstract: 'This systematic review examines 412 papers applying machine learning to climate change adaptation. We categorize applications into early warning systems, infrastructure resilience, and agricultural adaptation, identifying key gaps in real-world deployment.',
        citations: 1890,
        doi: '10.1146/annurev-environ-012220-013451',
        tags: ['Climate Change', 'ML Applications', 'Adaptation'],
        demo: true
    },
    {
        id: 'rp6',
        title: 'Graph Neural Networks: Foundations, Frontiers, and Applications',
        authors: ['W. L. Hamilton', 'R. Ying', 'J. Leskovec'],
        field: 'AI & ML',
        year: 2023,
        abstract: 'Graph neural networks (GNNs) have emerged as a powerful tool for learning representations of graph-structured data. We survey the foundations of GNNs, recent advances in expressivity and scalability, and applications in drug discovery, social networks, and recommendation systems.',
        citations: 28541,
        doi: '10.1146/annurev-iams-020821-120605',
        tags: ['Graph Neural Networks', 'Deep Learning', 'Applications'],
        demo: true
    },
    {
        id: 'rp7',
        title: 'Neuroplasticity in Adult Learning: Mechanisms and Educational Implications',
        authors: ['K. P. Lam', 'M. M. Merzenich', 'C. E. Schreiner'],
        field: 'Neuroscience',
        year: 2023,
        abstract: 'This review explores how adult brain plasticity supports learning and memory formation. We discuss synaptic, structural, and systems-level plasticity mechanisms and their implications for designing effective educational interventions and cognitive training programs.',
        citations: 4521,
        doi: '10.1523/JNEUROSCI.1234-23.2023',
        tags: ['Neuroplasticity', 'Adult Learning', 'Education'],
        demo: true
    },
    {
        id: 'rp8',
        title: 'Variational Quantum Eigensolver for Molecular Ground States',
        authors: ['A. Peruzzo', 'J. McClean', 'P. Shadbolt', 'et al.'],
        field: 'Quantum Physics',
        year: 2022,
        abstract: 'We present the variational quantum eigensolver (VQE), a hybrid quantum-classical algorithm for finding ground state energies of molecular Hamiltonians. Demonstrated on a photonic quantum processor, VQE computes energies of H2 and HeH+ with chemical accuracy.',
        citations: 8934,
        doi: '10.1038/ncomms5213',
        tags: ['VQE', 'Quantum Chemistry', 'Hybrid Algorithms'],
        demo: true
    },
    {
        id: 'rp9',
        title: 'Deep Learning for Weather Forecasting: A Benchmark Study',
        authors: ['M. Schultz', 'C. Betancourt', 'B. Gong'],
        field: 'Climate Science',
        year: 2024,
        abstract: 'We benchmark state-of-the-art deep learning models for medium-range weather forecasting against traditional numerical weather prediction. Transformer-based models show competitive skill scores with orders of magnitude faster inference time.',
        citations: 3210,
        doi: '10.1175/JAS-D-23-0241.1',
        tags: ['Weather Forecasting', 'Transformers', 'Deep Learning'],
        demo: true
    },
];

const articles = [
    {
        id: 'art1',
        title: 'A Gentle Introduction to Transformer Models for Beginners',
        author: 'Dr. Sarah Chen',
        topic: 'Data Science',
        publishDate: '2024-01-15',
        readTime: '12 min',
        summary: 'Transformers have revolutionized NLP. This guide walks through attention mechanisms, encoder-decoder architecture, and practical implementation with PyTorch, assuming only basic Python knowledge.',
        content: 'Full article content would go here... This is demonstration content showing how the article detail view works.',
        tags: ['Transformers', 'PyTorch', 'NLP', 'Tutorial'],
        demo: true
    },
    {
        id: 'art2',
        title: 'Understanding CRISPR: From Gene Editing to Disease Cures',
        author: 'Prof. Michael Torres',
        topic: 'Biology',
        publishDate: '2024-02-20',
        readTime: '15 min',
        summary: 'CRISPR-Cas9 has transformed genetic engineering. This article explains the mechanism, applications in medicine and agriculture, ethical considerations, and recent advances like prime editing.',
        content: 'Full article content would go here... This is demonstration content showing how the article detail view works.',
        tags: ['CRISPR', 'Gene Editing', 'Genetics', 'Bioethics'],
        demo: true
    },
    {
        id: 'art3',
        title: 'Linear Algebra Fundamentals for Machine Learning',
        author: 'Dr. Emily Watson',
        topic: 'Mathematics',
        publishDate: '2024-01-08',
        readTime: '20 min',
        summary: 'Master the linear algebra concepts essential for ML: vectors, matrices, eigenvalues, SVD, and their geometric interpretations. Includes visual explanations and Python code examples.',
        content: 'Full article content would go here... This is demonstration content showing how the article detail view works.',
        tags: ['Linear Algebra', 'ML Math', 'Python', 'Vectors'],
        demo: true
    },
    {
        id: 'art4',
        title: 'Evidence-Based Study Techniques That Actually Work',
        author: 'Dr. James Park',
        topic: 'Study Skills',
        publishDate: '2024-03-10',
        readTime: '8 min',
        summary: 'Forget highlighting and re-reading. Research shows spaced repetition, active recall, interleaving, and elaborative encoding dramatically improve retention. Learn how to implement them effectively.',
        content: 'Full article content would go here... This is demonstration content showing how the article detail view works.',
        tags: ['Learning', 'Memory', 'Spaced Repetition', 'Productivity'],
        demo: true
    },
    {
        id: 'art5',
        title: 'Time Series Forecasting: ARIMA to Transformers',
        author: 'Dr. Lisa Zhang',
        topic: 'Data Science',
        publishDate: '2024-02-28',
        readTime: '18 min',
        summary: 'A comprehensive journey from classical statistical methods (ARIMA, SARIMA) to modern deep learning approaches (LSTM, Temporal Fusion Transformers) for time series prediction.',
        content: 'Full article content would go here... This is demonstration content showing how the article detail view works.',
        tags: ['Time Series', 'ARIMA', 'Deep Learning', 'Forecasting'],
        demo: true
    },
    {
        id: 'art6',
        title: 'Cell Biology Visualized: Organelles and Their Functions',
        author: 'Dr. Robert Kim',
        topic: 'Biology',
        publishDate: '2024-03-05',
        readTime: '10 min',
        summary: 'An interactive visual guide to cell organelles — nucleus, mitochondria, ER, Golgi, lysosomes, and more. Understand structure-function relationships through annotated diagrams and animations.',
        content: 'Full article content would go here... This is demonstration content showing how the article detail view works.',
        tags: ['Cell Biology', 'Organelles', 'Visual Learning', 'Interactive'],
        demo: true
    },
    {
        id: 'art7',
        title: 'Calculus for ML: Gradients, Optimization, and Backpropagation',
        author: 'Dr. Anna Volkov',
        topic: 'Mathematics',
        publishDate: '2024-02-12',
        readTime: '22 min',
        summary: 'Why do neural networks need calculus? This guide covers derivatives, chain rule, gradient descent, and the mathematical intuition behind backpropagation — all with interactive visualizations.',
        content: 'Full article content would go here... This is demonstration content showing how the article detail view works.',
        tags: ['Calculus', 'Backpropagation', 'Optimization', 'Neural Networks'],
        demo: true
    },
    {
        id: 'art8',
        title: 'How to Read a Scientific Paper: A Step-by-Step Guide',
        author: 'Dr. Kevin Brown',
        topic: 'Study Skills',
        publishDate: '2024-03-22',
        readTime: '6 min',
        summary: 'New to research? Learn the anatomy of a paper, efficient reading strategies, how to evaluate methodology, and tools for organizing your literature review effectively.',
        content: 'Full article content would go here... This is demonstration content showing how the article detail view works.',
        tags: ['Research Skills', 'Literature Review', 'Critical Thinking'],
        demo: true
    },
];

const resources = [
    {
        id: 'res1',
        title: 'Open Datasets for Climate Research',
        type: 'dataset',
        description: 'Curated collection of 200+ climate datasets including temperature records, CO2 measurements, ice core data, and satellite observations. All CC-BY licensed.',
        link: '#',
        tags: ['Climate', 'Open Data', 'CSV', 'NetCDF'],
        demo: true
    },
    {
        id: 'res2',
        title: 'Interactive Quantum Circuit Simulator',
        type: 'tool',
        description: 'Build and simulate quantum circuits in your browser. Supports up to 10 qubits with visual state vector representation. Perfect for learning quantum algorithms.',
        link: '#',
        tags: ['Quantum', 'Simulator', 'Education', 'Browser-based'],
        demo: true
    },
    {
        id: 'res3',
        title: 'ML Cheat Sheets Collection',
        type: 'cheatsheet',
        description: 'Quick reference guides for PyTorch, TensorFlow, scikit-learn, pandas, NumPy, and core ML concepts. Downloadable as PDFs for offline study.',
        link: '#',
        tags: ['Reference', 'PDF', 'ML', 'Python'],
        demo: true
    },
    {
        id: 'res4',
        title: 'Neural Network Architecture Visualizer',
        type: 'tool',
        description: 'Interactive tool to visualize CNN, RNN, Transformer, and GNN architectures layer by layer. Shows tensor shapes, parameter counts, and data flow animations.',
        link: '#',
        tags: ['Visualization', 'Deep Learning', 'Architecture', 'Education'],
        demo: true
    },
    {
        id: 'res5',
        title: 'Research Paper Summarizer (Demo)',
        type: 'tool',
        description: 'Upload a PDF or paste an abstract to get an AI-generated summary highlighting key contributions, methodology, and results. Currently limited to demo papers.',
        link: '#',
        tags: ['NLP', 'Summarization', 'AI Tool', 'Research'],
        demo: true
    },
    {
        id: 'res6',
        title: 'Spaced Repetition Scheduler',
        type: 'tool',
        description: 'Implement evidence-based spaced repetition for any learning material. Custom intervals, progress tracking, and export to Anki format. Based on SM-2 algorithm.',
        link: '#',
        tags: ['Learning', 'Memory', 'Anki', 'SM-2'],
        demo: true
    },
    {
        id: 'res7',
        title: 'Code Repository: Reproducible ML Experiments',
        type: 'code',
        description: 'Template repository with experiment tracking, config management, automated testing, and CI/CD for reproducible machine learning research. Includes Docker setup.',
        link: '#',
        tags: ['MLOps', 'Reproducibility', 'Docker', 'GitHub'],
        demo: true
    },
    {
        id: 'res8',
        title: 'Statistical Methods Reference Card',
        type: 'cheatsheet',
        description: 'One-page guides for hypothesis testing, confidence intervals, regression diagnostics, ANOVA, and non-parametric tests. Includes R and Python code snippets.',
        link: '#',
        tags: ['Statistics', 'Reference', 'R', 'Python'],
        demo: true
    },
];

// =============================================
// State Management
// =============================================

const state = {
    currentPage: 'home',
    currentDetailItem: null,
    searchQuery: '',
    researchFilter: 'all',
    articleFilter: 'all'
};

// =============================================
// DOM Element References
// =============================================

const elements = {
    navMenu: document.getElementById('navMenu'),
    hamburger: document.getElementById('hamburger'),
    navLinks: document.querySelectorAll('.nav-link'),
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    backBtn: document.getElementById('backBtn'),
    contactForm: document.getElementById('contactForm'),
    formStatus: document.getElementById('formStatus'),
    newsletterForm: document.getElementById('newsletterForm'),
    newsletterStatus: document.getElementById('newsletterStatus'),
    featuredPapersGrid: document.getElementById('featured-papers-grid'),
    featuredArticlesGrid: document.getElementById('featured-articles-grid'),
    allResearchGrid: document.getElementById('all-research-grid'),
    allArticlesGrid: document.getElementById('all-articles-grid'),
    resourcesGrid: document.getElementById('resources-grid'),
    detailArticle: document.getElementById('detailArticle'),
    searchResultsGrid: document.getElementById('searchResultsGrid'),
    searchSummary: document.getElementById('searchSummary'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    filterBtnsArt: document.querySelectorAll('.filter-btn-art')
};

// =============================================
// Utility Functions
// =============================================

function showPage(pageId) {
    document.querySelectorAll('.page-section').forEach(page => {
        page.classList.remove('active');
    });
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    state.currentPage = pageId;

    // Update nav active state
    elements.navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageId);
    });

    // Close mobile menu
    elements.navMenu.classList.remove('show');

    // Scroll to top
    window.scrollTo(0, 0);
}

function formatAuthors(authors) {
    if (authors.length <= 3) return authors.join(', ');
    return authors.slice(0, 3).join(', ') + ' et al.';
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// =============================================
// Card Rendering Functions
// =============================================

function createResearchCard(paper) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
        <div class="card-header">
            <span class="card-field">${paper.field}</span>
            <span class="card-year">${paper.year}</span>
        </div>
        <h3>${paper.title}</h3>
        <p class="card-authors">By ${formatAuthors(paper.authors)}</p>
        <p class="card-abstract">${paper.abstract.substring(0, 150)}...</p>
        <div class="card-footer">
            <span class="card-citations">📚 ${paper.citations.toLocaleString()} citations</span>
            <button class="btn btn-sm btn-outline" onclick="showDetail('research', '${paper.id}')">Read More</button>
        </div>
        <div class="card-tags">
            ${paper.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
    `;
    return card;
}

function createArticleCard(article) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
        <div class="card-header">
            <span class="card-topic">${article.topic}</span>
            <span class="card-date">${formatDate(article.publishDate)}</span>
        </div>
        <h3>${article.title}</h3>
        <p class="card-author">By ${article.author}</p>
        <p class="card-summary">${article.summary.substring(0, 150)}...</p>
        <div class="card-footer">
            <span class="card-read-time">⏱ ${article.readTime}</span>
            <button class="btn btn-sm btn-outline" onclick="showDetail('article', '${article.id}')">Read Article</button>
        </div>
        <div class="card-tags">
            ${article.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
    `;
    return card;
}

function createResourceCard(resource) {
    const icons = {
        dataset: '📊',
        tool: '🔧',
        cheatsheet: '📋',
        code: '💻'
    };
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
        <div class="resource-type">
            <span class="resource-icon">${icons[resource.type] || '📦'}</span>
            <span class="resource-type-label">${resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}</span>
        </div>
        <h3>${resource.title}</h3>
        <p>${resource.description}</p>
        <div class="card-tags">
            ${resource.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <button class="btn btn-primary" style="margin-top: 1rem; width: 100%;" onclick="navigateExternal('${resource.link}')">Access Resource</button>
    `;
    return card;
}

function createSearchResultCard(item, type) {
    if (type === 'research') return createResearchCard(item);
    if (type === 'article') return createArticleCard(item);
    return document.createElement('div');
}

// =============================================
// Grid Population Functions
// =============================================

function populateFeaturedResearch() {
    elements.featuredPapersGrid.innerHTML = '';
    researchPapers.slice(0, 3).forEach(paper => {
        elements.featuredPapersGrid.appendChild(createResearchCard(paper));
    });
}

function populateFeaturedArticles() {
    elements.featuredArticlesGrid.innerHTML = '';
    articles.slice(0, 3).forEach(article => {
        elements.featuredArticlesGrid.appendChild(createArticleCard(article));
    });
}

function populateAllResearch() {
    elements.allResearchGrid.innerHTML = '';
    const filtered = state.researchFilter === 'all'
        ? researchPapers
        : researchPapers.filter(p => p.field === state.researchFilter);
    filtered.forEach(paper => {
        elements.allResearchGrid.appendChild(createResearchCard(paper));
    });
}

function populateAllArticles() {
    elements.allArticlesGrid.innerHTML = '';
    const filtered = state.articleFilter === 'all'
        ? articles
        : articles.filter(a => a.topic === state.articleFilter);
    filtered.forEach(article => {
        elements.allArticlesGrid.appendChild(createArticleCard(article));
    });
}

function populateResources() {
    elements.resourcesGrid.innerHTML = '';
    resources.forEach(resource => {
        elements.resourcesGrid.appendChild(createResourceCard(resource));
    });
}

// =============================================
// Detail View
// =============================================

function showDetail(type, id) {
    let item;
    if (type === 'research') {
        item = researchPapers.find(p => p.id === id);
    } else {
        item = articles.find(a => a.id === id);
    }
    if (!item) return;

    state.currentDetailItem = { type, item };

    if (type === 'research') {
        elements.detailArticle.innerHTML = `
            <header class="detail-header">
                <span class="card-field">${item.field}</span>
                <h1>${item.title}</h1>
                <div class="detail-meta">
                    <span>By ${formatAuthors(item.authors)}</span>
                    <span>${item.year}</span>
                    <span>📚 ${item.citations.toLocaleString()} citations</span>
                </div>
                <div class="detail-tags" style="margin-top: 1rem;">
                    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                ${item.doi ? `<p style="margin-top: 1rem; font-size: 0.9rem; color: var(--color-text-muted);">DOI: <a href="https://doi.org/${item.doi}" target="_blank">${item.doi}</a></p>` : ''}
            </header>
            <div class="detail-body">
                <h2>Abstract</h2>
                <p>${item.abstract}</p>
                <h2>Key Contributions</h2>
                <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                    <li>Novel architecture/methodology addressing key limitations in the field</li>
                    <li>Extensive empirical validation across multiple benchmarks</li>
                    <li>Open-source implementation and reproducibility artifacts</li>
                </ul>
                <h2>Impact & Applications</h2>
                <p>This work has influenced subsequent research in ${item.tags.join(', ')} and has been adopted in production systems at major technology companies and research institutions worldwide.</p>
            </div>
        `;
    } else {
        elements.detailArticle.innerHTML = `
            <header class="detail-header">
                <span class="card-topic">${item.topic}</span>
                <h1>${item.title}</h1>
                <div class="detail-meta">
                    <span>By ${item.author}</span>
                    <span>${formatDate(item.publishDate)}</span>
                    <span>⏱ ${item.readTime} read</span>
                </div>
                <div class="detail-tags" style="margin-top: 1rem;">
                    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </header>
            <div class="detail-body">
                <p style="font-size: 1.1rem; color: var(--color-text-muted); margin-bottom: 2rem;">${item.summary}</p>
                <h2>Introduction</h2>
                <p>${item.content || 'This is demonstration content. In a production version, this would contain the full article text with sections, images, code examples, and interactive elements.'}</p>
                <h2>Key Concepts</h2>
                <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                    <li>Fundamental principles explained with intuitive analogies</li>
                    <li>Mathematical foundations with visual interpretations</li>
                    <li>Practical implementation guidance</li>
                </ul>
                <h2>Further Reading</h2>
                <p>Explore related papers in our <a href="#research">Research Papers</a> section for deeper technical understanding.</p>
            </div>
        `;
    }

    showPage('detail');
}

// =============================================
// Search Functionality
// =============================================

function performSearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) return { research: [], articles: [] };

    const researchResults = researchPapers.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.abstract.toLowerCase().includes(q) ||
        p.authors.some(a => a.toLowerCase().includes(q)) ||
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        p.field.toLowerCase().includes(q)
    );

    const articleResults = articles.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q)) ||
        a.topic.toLowerCase().includes(q)
    );

    return { research: researchResults, articles: articleResults };
}

function renderSearchResults(query) {
    const { research, articles } = performSearch(query);
    elements.searchResultsGrid.innerHTML = '';

    const totalResults = research.length + articles.length;
    elements.searchSummary.textContent = `Found ${totalResults} result${totalResults !== 1 ? 's' : ''} for "${query}"`;

    if (totalResults === 0) {
        elements.searchResultsGrid.innerHTML = `
            <div class="card" style="text-align: center; grid-column: 1 / -1;">
                <h3>No results found</h3>
                <p>Try different keywords or check spelling.</p>
            </div>
        `;
        return;
    }

    [...research.map(r => ({ ...r, type: 'research' })),
     ...articles.map(a => ({ ...a, type: 'article' }))]
        .forEach(item => {
            elements.searchResultsGrid.appendChild(createSearchResultCard(item, item.type));
        });
}

// =============================================
// Filter Functions
// =============================================

function setResearchFilter(filter) {
    state.researchFilter = filter;
    elements.filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    populateAllResearch();
}

function setArticleFilter(filter) {
    state.articleFilter = filter;
    elements.filterBtnsArt.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    populateAllArticles();
}

function filterByTopic(topic) {
    if (topic === 'AI & ML' || topic === 'Neuroscience' || topic === 'Quantum Physics' || topic === 'Climate Science') {
        showPage('research');
        setResearchFilter(topic);
    } else {
        showPage('articles');
        setArticleFilter(topic);
    }
}

// =============================================
// Form Handlers
// =============================================

function showFormStatus(element, message, isSuccess) {
    element.textContent = message;
    element.className = 'form-status ' + (isSuccess ? 'success' : 'error');
}

function handleContactSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('contactName') || document.getElementById('contactName').value;
    const email = formData.get('contactEmail') || document.getElementById('contactEmail').value;

    // Simulate form submission
    showFormStatus(elements.formStatus, `Thank you, ${name}! Your message has been sent to ${email}. We'll respond within 2 business days.`, true);
    e.target.reset();

    // Hide success message after 5 seconds
    setTimeout(() => {
        elements.formStatus.classList.add('hidden');
    }, 5000);
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    showFormStatus(elements.newsletterStatus, `Thanks for subscribing, ${email}! Check your inbox for confirmation.`, true);
    e.target.reset();

    setTimeout(() => {
        elements.newsletterStatus.classList.add('hidden');
    }, 5000);
}

// =============================================
// External Navigation
// =============================================

function navigateExternal(url) {
    if (url === '#') {
        alert('Demo mode: In production, this would navigate to the actual resource.');
        return;
    }
    window.open(url, '_blank');
}

// =============================================
// Event Listeners
// =============================================

function initEventListeners() {
    // Navigation clicks
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            showPage(page);
        });
    });

    // Hamburger menu
    elements.hamburger.addEventListener('click', () => {
        elements.navMenu.classList.toggle('show');
    });

    // Search
    elements.searchBtn.addEventListener('click', () => {
        const query = elements.searchInput.value.trim();
        if (query) {
            renderSearchResults(query);
            showPage('search');
        }
    });

    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            elements.searchBtn.click();
        }
    });

    // Back button
    elements.backBtn.addEventListener('click', () => {
        if (state.currentDetailItem) {
            showPage(state.currentDetailItem.type === 'research' ? 'research' : 'articles');
        } else {
            showPage('home');
        }
    });

    // Research filter buttons
    elements.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => setResearchFilter(btn.dataset.filter));
    });

    // Article filter buttons
    elements.filterBtnsArt.forEach(btn => {
        btn.addEventListener('click', () => setArticleFilter(btn.dataset.filter));
    });

    // Contact form
    elements.contactForm.addEventListener('submit', handleContactSubmit);

    // Newsletter form
    elements.newsletterForm.addEventListener('submit', handleNewsletterSubmit);

    // Close mobile menu on click outside
    document.addEventListener('click', (e) => {
        if (!elements.navMenu.contains(e.target) && !elements.hamburger.contains(e.target)) {
            elements.navMenu.classList.remove('show');
        }
    });
}

// =============================================
// Initialization
// =============================================

function init() {
    populateFeaturedResearch();
    populateFeaturedArticles();
    populateAllResearch();
    populateAllArticles();
    populateResources();
    initEventListeners();
    showPage('home');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);

// Expose filterByTopic for inline onclick handlers
window.filterByTopic = filterByTopic;
window.showDetail = showDetail;
window.navigateExternal = navigateExternal;
