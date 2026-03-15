// Global variables
let uploadedFile = null;
let uploadedFileName = '';
let processedData = null;
let currentLanguage = 'tm'; // tm or en
let currentTheme = 'dark'; // dark or light

// Translations
const translations = {
    tm: {
        // Navigation
        home: 'Baş Sahypa',
        dashboard: 'Statistika',
        features: 'Mümkinçilikler',
        about: 'Biz barada',
        
        // Hero Section
        heroTitle: 'AI bilen Maglumat Arassalamak we Taýýarlamak',
        heroSubtitle: 'Çig maglumatlaryňyzy arassalanan, guralan JSON formatyna öwürmek üçin ösen AI algoritmleri',
        startCleaning: 'Arassalamaga Başla',
        viewStats: 'Statistikany Gör',
        smartDetection: 'Akylly Kesgitleme',
        autoCleaning: 'Awto Arassalamak',
        validatedOutput: 'Tassyklanan Netije',
        
        // Features Section
        featuresTitle: 'Güýçli Mümkinçilikler',
        dataCleaning: 'Maglumat Arassalamak',
        dataCleaningDesc: 'Dublikatlary aýyrmak, formaty düzetmek, ýok bahalary awtomat işlemek',
        preprocessing: 'Taýýarlamak',
        preprocessingDesc: 'Normallaşdyrmak, standartlaşdyrmak, kodlamak we maglumatyňyzy üýtgetmek',
        analysis: 'Analiz',
        analysisDesc: 'Maglumatlaryňyz barada jikme-jik düşünje we hil ballary almak',
        jsonExport: 'JSON Eksport',
        jsonExportDesc: 'Arassalanan maglumatlary optimallaşdyrylan JSON formatynda göçürip almak',
        aiPowered: 'AI-Powered',
        aiPoweredDesc: 'Akylly maglumat işlemek üçin ösen algoritmler',
        fastProcessing: 'Çalt Işlemek',
        fastProcessingDesc: 'Uly maglumat toplumlaryny optimizirleşdirilen öndürijilik bilen işlemek',
        
        // Upload Section
        uploadTitle: 'Maglumatlaryňyzy Ýükläň',
        dragDrop: 'Faýlyňyzy şu ýere süýräň we goýuň',
        orClick: 'ýa-da göz aýlamak üçin basyň',
        chooseFile: 'Faýl Saýla',
        
        // Processing Options
        optionsTitle: 'Işlemek Opsiýalary',
        cleaningOptions: 'Arassalamak Opsiýalary',
        removeNulls: 'Null bahalary aýyrmak',
        removeDuplicates: 'Dublikatlary aýyrmak',
        removeHtml: 'HTML taglary aýyrmak',
        normalizeUnicode: 'Unicode-y normallaşdyrmak',
        validateEmails: 'Email-leri tassyklamak',
        validateUrls: 'URL-leri tassyklamak',
        preprocessingOptions: 'Taýýarlamak Opsiýalary',
        normalize: 'Normallaşdyrmak (0-1)',
        standardize: 'Standartlaşdyrmak (z-score)',
        encode: 'Kategoriýalary kodlamak',
        tokenize: 'Teksti tokenize etmek',
        aggregate: 'Agregasiýa goşmak',
        transform: 'Transformasiýa goşmak',
        processData: 'Maglumatlary Işle',
        analyzeFirst: 'Ilki Analiz Et',
        
        // Results Section
        resultsTitle: 'Işlemek Netijeleri',
        dataPreview: 'Maglumat Görkezişi',
        download: 'Arassalanan Maglumaty Göçürip Al',
        totalRecords: 'Jemi Ýazgylar',
        totalFields: 'Jemi Meýdanlar',
        qualityScore: 'Hil Baly',
        missingValues: 'Ýok Bahalar',
        cleanedRecords: 'Arassalanan Ýazgylar',
        removedRecords: 'Aýrylan Ýazgylar',
        fixedFields: 'Düzedilen Meýdanlar',
        operationsApplied: 'Ulanlan Operasiýalar',
        
        // About Section
        aboutTitle: 'Biz Barada',
        whatIs: 'AI Data Arassalaýjy Näme?',
        whatIsDesc: 'AI Data Arassalaýjy - maglumat analitiki we data science bilen meşgullanýan hünärmenler üçin döredilen professional guraldyr. Çig maglumatlaryňyzy arassalamak, formatlamak we taýýarlamak üçin ösen AI algoritmleri ulanýar.',
        howWorks: 'Nädip Işleýär?',
        howWorksDesc: 'Sistemamyz iki esasy tapgyrdan ybarat: arassalamak we taýýarlamak. Ilki bilen, faýlyňyzdaky ýalňyşlyklary, dublikatlary we format meselelerini tapýar we düzedýär. Soňra bolsa, maglumatlaryňyzy machine learning we analitika üçin taýýarlaýar.',
        whoFor: 'Kiň Üçin Peýdaly?',
        dataSciencePros: 'Data Science Hünärmenleri',
        mlEngineers: 'Machine Learning Inženerler',
        dataAnalysts: 'Maglumat Analitikleri',
        researchers: 'Gözleg Işgärleri',
        studentsTeachers: 'Talyp we Mugallymlar',
        tenTimesFaster: '10x Çalt',
        thanManual: 'El bilen arassalamakdan',
        ninetyNineAccurate: '99% Takyk',
        withAI: 'AI algoritmler bilen',
        hundredUsers: '100+ Ulanyjy',
        dailyUsage: 'Hergün ulanýar',
        
        // Contact Section
        contactTitle: 'Habarlaşmak',
        university: 'Uniwersitet',
        universityName: 'Türkmenistanyň Oguz Han adyndaky Inžener we Tehnologiýalar Uniwersiteti',
        project: 'Taslama',
        projectName: 'Diploma Işi - 2026',
        technologies: 'Tehnologiýalar',
        techStack: 'Python Flask, AI/ML, Modern Web Stack',
        
        // Dashboard
        dashboardTitle: 'Analitika Paneli',
        dashboardSubtitle: 'Maglumat işlemek işleriňizi we düşünjäňizi gözegçilikde saklaň',
        totalUploads: 'Jemi Ýüklemeler',
        processedFiles: 'Işlenen Faýllar',
        avgQualityScore: 'Orta Hil Baly',
        recentActivity: 'Soňky Hereketler',
        noActivityYet: 'Entek hereket ýok',
        uploadFirstFile: 'Başlamak üçin ilkinji faýlyňyzy ýükläň',
        justNow: 'Häzir',
        quickActions: 'Çalt Hereketler',
        uploadNewFile: 'Täze Faýl Ýükle',
        startProcessing: 'Täze maglumat işlemäge başla',
        viewHistory: 'Geçmişi Gör',
        seeAllProcessed: 'Işlenen ähli faýllary gör',
        settings: 'Sazlamalar',
        configurePrefs: 'Ileri tutmalary sazla',
        exportReport: 'Hasabat Eksport Et',
        downloadAnalytics: 'Analitika hasabatyny göçürip al',
        
        // Footer
        footerText: 'AI Data Arassalaýjy. Gozel Toylyyeva',
        footerSub: 'Türkmenistanyň Oguz Han adyndaky Inžener we Tehnologiýalar Uniwersiteti - Diploma işi',
        
        // Notifications
        fileUploadSuccess: 'Faýl üstünlikli ýüklendi!',
        fileUploadError: 'Ýalňyş faýl görnüşi! JSON, CSV ýa-da XLSX faýl saýlaň.',
        fileTooLarge: 'Faýl gaty uly! Maksimum ölçeg: 16MB',
        uploadFirst: 'Ilki faýl ýükläň!',
        analyzing: 'Analiz edilýär... garaşyň',
        processing: 'Maglumatlar işlenilýär... garaşyň',
        processComplete: 'Işlemek üstünlikli tamamlandy! ✓',
        processError: 'Işlemekde ýalňyşlyk: ',
        langChanged: 'Dil Türkmençä üýtgedildi',
        themeLightEnabled: 'Açyk tema açyldy',
        themeDarkEnabled: 'Garaňky tema açyldy',
        historyComingSoon: 'Geçmiş funksiýasy gysga wagtyň içinde!',
        settingsComingSoon: 'Sazlamalar funksiýasy gysga wagtyň içinde!',
        exportComingSoon: 'Eksport funksiýasy gysga wagtyň içinde!'
    },
    en: {
        // Navigation
        home: 'Home',
        dashboard: 'Dashboard',
        features: 'Features',
        about: 'About',
        
        // Hero Section
        heroTitle: 'AI-Powered Data Cleaning & Preprocessing',
        heroSubtitle: 'Transform your raw data into clean, structured JSON format with advanced AI algorithms',
        startCleaning: 'Start Cleaning',
        viewStats: 'View Statistics',
        smartDetection: 'Smart Detection',
        autoCleaning: 'Auto Cleaning',
        validatedOutput: 'Validated Output',
        
        // Features Section
        featuresTitle: 'Powerful Features',
        dataCleaning: 'Data Cleaning',
        dataCleaningDesc: 'Remove duplicates, fix formatting, handle missing values automatically',
        preprocessing: 'Preprocessing',
        preprocessingDesc: 'Normalize, standardize, encode, and transform your data',
        analysis: 'Analysis',
        analysisDesc: 'Get detailed insights and quality scores for your data',
        jsonExport: 'JSON Export',
        jsonExportDesc: 'Download cleaned data in optimized JSON format',
        aiPowered: 'AI-Powered',
        aiPoweredDesc: 'Advanced algorithms for intelligent data processing',
        fastProcessing: 'Fast Processing',
        fastProcessingDesc: 'Handle large datasets with optimized performance',
        
        // Upload Section
        uploadTitle: 'Upload Your Data',
        dragDrop: 'Drag & Drop your file here',
        orClick: 'or click to browse',
        chooseFile: 'Choose File',
        
        // Processing Options
        optionsTitle: 'Processing Options',
        cleaningOptions: 'Cleaning Options',
        removeNulls: 'Remove null values',
        removeDuplicates: 'Remove duplicates',
        removeHtml: 'Remove HTML tags',
        normalizeUnicode: 'Normalize Unicode',
        validateEmails: 'Validate emails',
        validateUrls: 'Validate URLs',
        preprocessingOptions: 'Preprocessing Options',
        normalize: 'Normalize (0-1)',
        standardize: 'Standardize (z-score)',
        encode: 'Encode categorical',
        tokenize: 'Tokenize text',
        aggregate: 'Add aggregations',
        transform: 'Add transformations',
        processData: 'Process Data',
        analyzeFirst: 'Analyze First',
        
        // Results Section
        resultsTitle: 'Processing Results',
        dataPreview: 'Data Preview',
        download: 'Download Cleaned Data',
        totalRecords: 'Total Records',
        totalFields: 'Total Fields',
        qualityScore: 'Quality Score',
        missingValues: 'Missing Values',
        cleanedRecords: 'Cleaned Records',
        removedRecords: 'Removed Records',
        fixedFields: 'Fixed Fields',
        operationsApplied: 'Operations Applied',
        
        // About Section
        aboutTitle: 'About Us',
        whatIs: 'What is AI Data Cleaner?',
        whatIsDesc: 'AI Data Cleaner is a professional tool for data analysts and data science professionals. It uses advanced AI algorithms to clean, format, and prepare your raw data.',
        howWorks: 'How Does It Work?',
        howWorksDesc: 'Our system consists of two main stages: cleaning and preprocessing. First, it finds and fixes errors, duplicates, and formatting issues in your files. Then, it prepares your data for machine learning and analytics.',
        whoFor: 'Who Is It For?',
        dataSciencePros: 'Data Science Professionals',
        mlEngineers: 'Machine Learning Engineers',
        dataAnalysts: 'Data Analysts',
        researchers: 'Researchers',
        studentsTeachers: 'Students and Teachers',
        tenTimesFaster: '10x Faster',
        thanManual: 'Than manual cleaning',
        ninetyNineAccurate: '99% Accurate',
        withAI: 'With AI algorithms',
        hundredUsers: '100+ Users',
        dailyUsage: 'Using daily',
        
        // Contact Section
        contactTitle: 'Contact',
        university: 'University',
        universityName: 'Oguz Han Engineering and Technology University of Turkmenistan',
        project: 'Project',
        projectName: 'Diploma Thesis - 2026',
        technologies: 'Technologies',
        techStack: 'Python Flask, AI/ML, Modern Web Stack',
        
        // Dashboard
        dashboardTitle: 'Analytics Dashboard',
        dashboardSubtitle: 'Monitor your data processing activities and insights',
        totalUploads: 'Total Uploads',
        processedFiles: 'Processed Files',
        avgQualityScore: 'Avg Quality Score',
        recentActivity: 'Recent Activity',
        noActivityYet: 'No activity yet',
        uploadFirstFile: 'Upload your first file to get started',
        justNow: 'Just now',
        quickActions: 'Quick Actions',
        uploadNewFile: 'Upload New File',
        startProcessing: 'Start processing new data',
        viewHistory: 'View History',
        seeAllProcessed: 'See all processed files',
        settings: 'Settings',
        configurePrefs: 'Configure preferences',
        exportReport: 'Export Report',
        downloadAnalytics: 'Download analytics report',
        
        // Footer
        footerText: 'AI Data Cleaner. Gozel Toylyyeva',
        footerSub: 'Oguz Han Engineering and Technology University of Turkmenistan - Diploma Thesis',
        
        // Notifications
        fileUploadSuccess: 'File uploaded successfully!',
        fileUploadError: 'Invalid file type! Please select JSON, CSV or XLSX file.',
        fileTooLarge: 'File too large! Maximum size: 16MB',
        uploadFirst: 'Please upload a file first!',
        analyzing: 'Analyzing... please wait',
        processing: 'Processing data... please wait',
        processComplete: 'Processing completed successfully! ✓',
        processError: 'Processing error: ',
        langChanged: 'Language changed to English',
        themeLightEnabled: 'Light theme enabled',
        themeDarkEnabled: 'Dark theme enabled',
        historyComingSoon: 'History feature coming soon!',
        settingsComingSoon: 'Settings feature coming soon!',
        exportComingSoon: 'Export feature coming soon!'
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load saved preferences
    const savedLang = localStorage.getItem('language') || 'tm';
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    currentLanguage = savedLang;
    currentTheme = savedTheme;
    
    // Apply theme
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        const themeIcon = document.getElementById('themeIcon');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
    
    // Update language display
    const langDisplay = document.getElementById('currentLang');
    if (langDisplay) {
        langDisplay.textContent = savedLang.toUpperCase();
    }
    
    // Apply translations
    updatePageLanguage();
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navMenu = document.getElementById('navMenu');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });
});

// Toggle Mobile Menu
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Toggle Language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'tm' ? 'en' : 'tm';
    localStorage.setItem('language', currentLanguage);
    
    const langDisplay = document.getElementById('currentLang');
    if (langDisplay) {
        langDisplay.textContent = currentLanguage.toUpperCase();
    }
    
    updatePageLanguage();
    showNotification(translations[currentLanguage].langChanged, 'success');
}

// Toggle Theme
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    
    const themeIcon = document.getElementById('themeIcon');
    
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
        showNotification(translations[currentLanguage].themeLightEnabled, 'success');
    } else {
        document.body.classList.remove('light-theme');
        if (themeIcon) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
        showNotification(translations[currentLanguage].themeDarkEnabled, 'success');
    }
}

// Update Page Language
function updatePageLanguage() {
    const t = translations[currentLanguage];
    
    // Update Navigation Links
    const navLinks = document.querySelectorAll('.nav-link');
    if (navLinks.length >= 4) {
        // Get current active link
        let activeIndex = -1;
        navLinks.forEach((link, index) => {
            if (link.classList.contains('active')) {
                activeIndex = index;
            }
        });
        
        // Update text based on page (index or dashboard)
        const isDashboard = window.location.pathname.includes('dashboard');
        
        if (isDashboard) {
            // Dashboard page navigation
            navLinks[0].textContent = t.home;
            navLinks[1].textContent = t.dashboard;
            navLinks[2].textContent = t.features;
            navLinks[3].textContent = t.about;
        } else {
            // Index page navigation
            navLinks[0].textContent = t.home;
            navLinks[1].textContent = t.dashboard;
            navLinks[2].textContent = t.features;
            navLinks[3].textContent = t.about;
        }
    }
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (el.tagName === 'INPUT' && el.type === 'button') {
                el.value = t[key];
            } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });
    
    // Specific updates for elements without data-i18n
    // Hero section
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.textContent = t.heroTitle;
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;
    
    // Floating cards
    const floatingCards = document.querySelectorAll('.floating-card p');
    if (floatingCards.length >= 3) {
        floatingCards[0].textContent = t.smartDetection;
        floatingCards[1].textContent = t.autoCleaning;
        floatingCards[2].textContent = t.validatedOutput;
    }
    
    // Feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    if (featureCards.length >= 6) {
        featureCards[0].querySelector('h3').textContent = t.dataCleaning;
        featureCards[0].querySelector('p').textContent = t.dataCleaningDesc;
        featureCards[1].querySelector('h3').textContent = t.preprocessing;
        featureCards[1].querySelector('p').textContent = t.preprocessingDesc;
        featureCards[2].querySelector('h3').textContent = t.analysis;
        featureCards[2].querySelector('p').textContent = t.analysisDesc;
        featureCards[3].querySelector('h3').textContent = t.jsonExport;
        featureCards[3].querySelector('p').textContent = t.jsonExportDesc;
        featureCards[4].querySelector('h3').textContent = t.aiPowered;
        featureCards[4].querySelector('p').textContent = t.aiPoweredDesc;
        featureCards[5].querySelector('h3').textContent = t.fastProcessing;
        featureCards[5].querySelector('p').textContent = t.fastProcessingDesc;
    }
    
    // Upload section
    const uploadH3 = document.querySelector('.upload-area h3');
    if (uploadH3) uploadH3.textContent = t.dragDrop;
    
    const uploadP = document.querySelector('.upload-area p');
    if (uploadP) uploadP.textContent = t.orClick;
    
    // Buttons
    const startBtn = document.querySelector('.hero-buttons .btn-primary');
    if (startBtn) {
        const icon = startBtn.querySelector('i');
        startBtn.innerHTML = '';
        if (icon) startBtn.appendChild(icon.cloneNode(true));
        startBtn.innerHTML += ' ' + t.startCleaning;
    }
    
    const statsBtn = document.querySelector('.hero-buttons .btn-secondary');
    if (statsBtn) {
        const icon = statsBtn.querySelector('i');
        statsBtn.innerHTML = '';
        if (icon) statsBtn.appendChild(icon.cloneNode(true));
        statsBtn.innerHTML += ' ' + t.viewStats;
    }
    
    const chooseFileBtn = document.querySelector('.upload-area .btn-primary');
    if (chooseFileBtn) chooseFileBtn.textContent = t.chooseFile;
    
    // Processing options
    const optionGroupHeaders = document.querySelectorAll('.option-group h3');
    if (optionGroupHeaders.length >= 2) {
        const icon1 = optionGroupHeaders[0].querySelector('i');
        optionGroupHeaders[0].innerHTML = '';
        if (icon1) optionGroupHeaders[0].appendChild(icon1.cloneNode(true));
        optionGroupHeaders[0].innerHTML += ' ' + t.cleaningOptions;
        
        const icon2 = optionGroupHeaders[1].querySelector('i');
        optionGroupHeaders[1].innerHTML = '';
        if (icon2) optionGroupHeaders[1].appendChild(icon2.cloneNode(true));
        optionGroupHeaders[1].innerHTML += ' ' + t.preprocessingOptions;
    }
    
    // Checkboxes
    const checkboxLabels = {
        'removeNulls': t.removeNulls,
        'removeDuplicates': t.removeDuplicates,
        'removeHtml': t.removeHtml,
        'normalizeUnicode': t.normalizeUnicode,
        'validateEmails': t.validateEmails,
        'validateUrls': t.validateUrls,
        'normalize': t.normalize,
        'standardize': t.standardize,
        'encode': t.encode,
        'tokenize': t.tokenize,
        'aggregate': t.aggregate,
        'transform': t.transform
    };
    
    Object.keys(checkboxLabels).forEach(id => {
        const checkbox = document.getElementById(id);
        if (checkbox) {
            const label = checkbox.closest('.option-checkbox');
            if (label) {
                const span = label.querySelector('span');
                if (span) span.textContent = checkboxLabels[id];
            }
        }
    });
    
    // Action buttons
    const processBtn = document.querySelector('.action-buttons .btn-primary');
    if (processBtn) {
        const icon = processBtn.querySelector('i');
        processBtn.innerHTML = '';
        if (icon) processBtn.appendChild(icon.cloneNode(true));
        processBtn.innerHTML += ' ' + t.processData;
    }
    
    const analyzeBtn = document.querySelector('.action-buttons .btn-secondary');
    if (analyzeBtn) {
        const icon = analyzeBtn.querySelector('i');
        analyzeBtn.innerHTML = '';
        if (icon) analyzeBtn.appendChild(icon.cloneNode(true));
        analyzeBtn.innerHTML += ' ' + t.analyzeFirst;
    }
    
    // Results section
    const dataPreviewH3 = document.querySelector('.data-preview h3');
    if (dataPreviewH3) dataPreviewH3.textContent = t.dataPreview;
    
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        const icon = downloadBtn.querySelector('i');
        downloadBtn.innerHTML = '';
        if (icon) downloadBtn.appendChild(icon.cloneNode(true));
        downloadBtn.innerHTML += ' ' + t.download;
    }
    
    // About section
    const aboutText = document.querySelector('.about-text');
    if (aboutText) {
        const h3s = aboutText.querySelectorAll('h3');
        const ps = aboutText.querySelectorAll('p');
        
        if (h3s.length >= 3) {
            h3s[0].textContent = t.whatIs;
            h3s[1].textContent = t.howWorks;
            h3s[2].textContent = t.whoFor;
        }
        
        if (ps.length >= 2) {
            ps[0].textContent = t.whatIsDesc;
            ps[1].textContent = t.howWorksDesc;
        }
        
        const listItems = aboutText.querySelectorAll('.about-list li');
        if (listItems.length >= 5) {
            const items = [t.dataSciencePros, t.mlEngineers, t.dataAnalysts, t.researchers, t.studentsTeachers];
            listItems.forEach((li, i) => {
                const icon = li.querySelector('i');
                li.innerHTML = '';
                if (icon) li.appendChild(icon.cloneNode(true));
                li.innerHTML += ' ' + items[i];
            });
        }
    }
    
    // About stat cards
    const aboutStatCards = document.querySelectorAll('.about-stat-card');
    if (aboutStatCards.length >= 3) {
        aboutStatCards[0].querySelector('h4').textContent = t.tenTimesFaster;
        aboutStatCards[0].querySelector('p').textContent = t.thanManual;
        aboutStatCards[1].querySelector('h4').textContent = t.ninetyNineAccurate;
        aboutStatCards[1].querySelector('p').textContent = t.withAI;
        aboutStatCards[2].querySelector('h4').textContent = t.hundredUsers;
        aboutStatCards[2].querySelector('p').textContent = t.dailyUsage;
    }
    
    // Contact section
    const contactItems = document.querySelectorAll('.contact-item');
    if (contactItems.length >= 3) {
        contactItems[0].querySelector('h4').textContent = t.university;
        contactItems[0].querySelector('p').textContent = t.universityName;
        contactItems[1].querySelector('h4').textContent = t.project;
        contactItems[1].querySelector('p').textContent = t.projectName;
        contactItems[2].querySelector('h4').textContent = t.technologies;
        contactItems[2].querySelector('p').textContent = t.techStack;
    }
    
    // Section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    const titleKeys = [t.featuresTitle, t.uploadTitle, t.optionsTitle, t.resultsTitle, t.aboutTitle, t.contactTitle];
    sectionTitles.forEach((el, index) => {
        if (titleKeys[index]) el.textContent = titleKeys[index];
    });
    
    // Dashboard specific
    const dashboardH1 = document.querySelector('.dashboard-header h1');
    if (dashboardH1) {
        const icon = dashboardH1.querySelector('i');
        dashboardH1.innerHTML = '';
        if (icon) dashboardH1.appendChild(icon.cloneNode(true));
        dashboardH1.innerHTML += ' ' + t.dashboardTitle;
    }
    
    const dashboardP = document.querySelector('.dashboard-header p');
    if (dashboardP) dashboardP.textContent = t.dashboardSubtitle;
    
    // Dashboard stat cards
    const statInfoH3 = document.querySelectorAll('.stat-info h3');
    if (statInfoH3.length >= 4) {
        statInfoH3[0].textContent = t.totalUploads;
        statInfoH3[1].textContent = t.processedFiles;
        statInfoH3[2].textContent = t.totalRecords;
        statInfoH3[3].textContent = t.avgQualityScore;
    }
    
    // Activity
    const activityContent = document.querySelector('.activity-content');
    if (activityContent) {
        activityContent.querySelector('h4').textContent = t.noActivityYet;
        activityContent.querySelector('p').textContent = t.uploadFirstFile;
    }
    
    const activityTime = document.querySelector('.activity-time span');
    if (activityTime) activityTime.textContent = t.justNow;
    
    // Action cards
    const actionCards = document.querySelectorAll('.action-card');
    if (actionCards.length >= 4) {
        actionCards[0].querySelector('h3').textContent = t.uploadNewFile;
        actionCards[0].querySelector('p').textContent = t.startProcessing;
        actionCards[1].querySelector('h3').textContent = t.viewHistory;
        actionCards[1].querySelector('p').textContent = t.seeAllProcessed;
        actionCards[2].querySelector('h3').textContent = t.settings;
        actionCards[2].querySelector('p').textContent = t.configurePrefs;
        actionCards[3].querySelector('h3').textContent = t.exportReport;
        actionCards[3].querySelector('p').textContent = t.downloadAnalytics;
    }
    
    // Footer
    const footerPs = document.querySelectorAll('.footer p');
    if (footerPs.length >= 2) {
        footerPs[0].textContent = '© 2025 ' + t.footerText;
        footerPs[1].textContent = t.footerSub;
    }
}

// Scroll functions
function scrollToUpload() {
    const uploadSection = document.getElementById('upload');
    if (uploadSection) {
        uploadSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// File upload handling
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');

// Drag and drop
if (uploadArea) {
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary-color)';
        uploadArea.style.background = 'rgba(0, 255, 157, 0.1)';
    });

    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border-color)';
        uploadArea.style.background = '';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border-color)';
        uploadArea.style.background = '';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });
}

// File input change
if (fileInput) {
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });
}

// Handle file selection
function handleFile(file) {
    const t = translations[currentLanguage];
    const allowedTypes = ['application/json', 'text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    
    if (!allowedTypes.includes(file.type) && !file.name.endsWith('.json') && !file.name.endsWith('.csv') && !file.name.endsWith('.xlsx')) {
        showNotification(t.fileUploadError, 'error');
        return;
    }
    
    if (file.size > 16 * 1024 * 1024) {
        showNotification(t.fileTooLarge, 'error');
        return;
    }
    
    uploadedFile = file;
    showFileInfo(file);
    uploadFile(file);
}

// Show file info
function showFileInfo(file) {
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');
    
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    
    uploadArea.style.display = 'none';
    fileInfo.style.display = 'block';
}

// Remove file
function removeFile() {
    uploadedFile = null;
    uploadedFileName = '';
    
    uploadArea.style.display = 'flex';
    fileInfo.style.display = 'none';
    
    const optionsSection = document.getElementById('optionsSection');
    const resultsSection = document.getElementById('resultsSection');
    
    if (optionsSection) optionsSection.style.display = 'none';
    if (resultsSection) resultsSection.style.display = 'none';
    
    fileInput.value = '';
}

// Upload file to server
async function uploadFile(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    progressBar.style.display = 'block';
    progressFill.style.width = '0%';
    
    try {
        // Simulate progress
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 10;
            progressFill.style.width = progress + '%';
            if (progress >= 90) {
                clearInterval(progressInterval);
            }
        }, 100);
        
        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        });
        
        clearInterval(progressInterval);
        progressFill.style.width = '100%';
        
        const result = await response.json();
        
        if (result.success) {
            uploadedFileName = result.filename;
            showNotification(translations[currentLanguage].fileUploadSuccess, 'success');
            
            setTimeout(() => {
                progressBar.style.display = 'none';
                showOptions();
            }, 500);
        } else {
            throw new Error(result.error || 'Upload failed');
        }
    } catch (error) {
        console.error('Upload error:', error);
        showNotification('Error: ' + error.message, 'error');
        progressBar.style.display = 'none';
    }
}

// Show processing options
function showOptions() {
    const optionsSection = document.getElementById('optionsSection');
    if (optionsSection) {
        optionsSection.style.display = 'block';
        optionsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Analyze data
async function analyzeData() {
    const t = translations[currentLanguage];
    
    if (!uploadedFileName) {
        showNotification(t.uploadFirst, 'error');
        return;
    }
    
    showNotification(t.analyzing, 'info');
    
    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                filename: uploadedFileName
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showAnalysisResults(result.analysis);
            showNotification('Analysis completed!', 'success');
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        console.error('Analysis error:', error);
        showNotification('Analysis error: ' + error.message, 'error');
    }
}

// Show analysis results
function showAnalysisResults(analysis) {
    const t = translations[currentLanguage];
    const statsGrid = document.getElementById('statsGrid');
    
    statsGrid.innerHTML = `
        <div class="stat-card">
            <h4>${t.totalRecords}</h4>
            <p>${analysis.total_records}</p>
        </div>
        <div class="stat-card">
            <h4>${t.totalFields}</h4>
            <p>${analysis.total_fields}</p>
        </div>
        <div class="stat-card">
            <h4>${t.qualityScore}</h4>
            <p>${analysis.data_quality_score}%</p>
        </div>
        <div class="stat-card">
            <h4>${t.missingValues}</h4>
            <p>${Object.keys(analysis.missing_values || {}).length}</p>
        </div>
    `;
    
    const dataPreview = document.getElementById('dataPreview');
    dataPreview.textContent = JSON.stringify(analysis, null, 2);
    
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Process data
async function processData() {
    const t = translations[currentLanguage];
    
    if (!uploadedFileName) {
        showNotification(t.uploadFirst, 'error');
        return;
    }
    
    // Get cleaning options
    const cleanOptions = {
        remove_nulls: document.getElementById('removeNulls')?.checked || false,
        remove_duplicates: document.getElementById('removeDuplicates')?.checked || false,
        remove_empty: false,
        remove_html: document.getElementById('removeHtml')?.checked || false,
        normalize_unicode: document.getElementById('normalizeUnicode')?.checked || false,
        validate_emails: document.getElementById('validateEmails')?.checked || false,
        validate_urls: document.getElementById('validateUrls')?.checked || false,
        format_phones: true
    };
    
    // Get preprocessing operations
    const preprocessOperations = [];
    const preprocessCheckboxes = document.querySelectorAll('.preprocess-option');
    preprocessCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            preprocessOperations.push(checkbox.id);
        }
    });
    
    showNotification(t.processing, 'info');
    
    try {
        // Step 1: Clean data
        const cleanResponse = await fetch('/api/clean', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                filename: uploadedFileName,
                options: cleanOptions
            })
        });
        
        const cleanResult = await cleanResponse.json();
        
        if (!cleanResult.success) {
            throw new Error(cleanResult.error);
        }
        
        // Step 2: Preprocess data (if options selected)
        let finalResult = cleanResult;
        
        if (preprocessOperations.length > 0) {
            const preprocessResponse = await fetch('/api/preprocess', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    filename: 'cleaned_' + uploadedFileName,
                    operations: preprocessOperations
                })
            });
            
            finalResult = await preprocessResponse.json();
            
            if (!finalResult.success) {
                throw new Error(finalResult.error);
            }
        }
        
        // Show results
        processedData = finalResult;
        showProcessingResults(finalResult);
        showNotification(t.processComplete, 'success');
        
    } catch (error) {
        console.error('Processing error:', error);
        showNotification(t.processError + error.message, 'error');
    }
}

// Show processing results
function showProcessingResults(result) {
    const t = translations[currentLanguage];
    const statsGrid = document.getElementById('statsGrid');
    const stats = result.stats;
    
    let statsHTML = '';
    
    if (stats.total_records !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>${t.totalRecords}</h4>
                <p>${stats.total_records || 0}</p>
            </div>
        `;
    }
    
    if (stats.cleaned_records !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>${t.cleanedRecords}</h4>
                <p>${stats.cleaned_records || 0}</p>
            </div>
        `;
    }
    
    if (stats.removed_records !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>${t.removedRecords}</h4>
                <p>${stats.removed_records || 0}</p>
            </div>
        `;
    }
    
    if (stats.fixed_fields !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>${t.fixedFields}</h4>
                <p>${stats.fixed_fields || 0}</p>
            </div>
        `;
    }
    
    if (stats.operations_applied !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>${t.operationsApplied}</h4>
                <p>${stats.operations_applied || 0}</p>
            </div>
        `;
    }
    
    statsGrid.innerHTML = statsHTML;
    
    // Show data preview
    const dataPreview = document.getElementById('dataPreview');
    const previewData = result.cleaned_data || result.processed_data || [];
    dataPreview.textContent = JSON.stringify(previewData.slice(0, 5), null, 2);
    
    // Setup download button
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn && result.download_url) {
        downloadBtn.onclick = () => {
            window.location.href = result.download_url;
        };
    }
    
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '12px';
    notification.style.zIndex = '10000';
    notification.style.fontWeight = '600';
    notification.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    notification.style.animation = 'slideIn 0.3s ease';
    
    if (type === 'success') {
        notification.style.background = 'var(--success)';
        notification.style.color = 'var(--dark-bg)';
    } else if (type === 'error') {
        notification.style.background = 'var(--error)';
        notification.style.color = 'white';
    } else {
        notification.style.background = 'var(--secondary-color)';
        notification.style.color = 'var(--dark-bg)';
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);