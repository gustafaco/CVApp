// Referencias del DOM
const cvForm = document.getElementById('cvForm');
const experienciaContainer = document.getElementById('experienciaContainer');
const educacionContainer = document.getElementById('educacionContainer');
const idiomasContainer = document.getElementById('idiomasContainer');
const proyectosContainer = document.getElementById('proyectosContainer');
const addExperienciaBtn = document.getElementById('addExperiencia');
const addEducacionBtn = document.getElementById('addEducacion');
const addIdiomaBtn = document.getElementById('addIdioma');
const addProyectoBtn = document.getElementById('addProyecto');
const guardarBtn = document.getElementById('guardarBtn');
const generarPdfBtn = document.getElementById('generarPdfBtn');
const importarBtn = document.getElementById('importarBtn');
const exportarBtn = document.getElementById('exportarBtn');
const guardarJsonBtn = document.getElementById('guardarJsonBtn');
const fileInput = document.getElementById('fileInput');

// Contadores para índices
let experienciaCount = 1;
let educacionCount = 1;
let idiomaCount = 1;
let proyectoCount = 1;

// Cache de traducciones para evitar traducciones repetidas
let translationCache = {};
let originalData = null; // Almacenar datos originales sin traducir

// Cargar datos guardados al iniciar
window.addEventListener('DOMContentLoaded', () => {
    // NO cargar datos automáticamente - empezar con formulario limpio
    // cargarDatos(); // Comentado para empezar siempre limpio
    setupAutoSave();
    initializeLanguage();
    
    // Sincronizar selector de idioma del PDF con idioma actual
    document.getElementById('pdfLanguage').value = currentLang;
    
    // Detectar si estamos en file:// y mostrar banner de aviso
    if (window.location.protocol === 'file:') {
        const banner = document.getElementById('corsWarning');
        if (banner) {
            banner.style.display = 'block';
        }
    }
});

// Sistema de internacionalización (i18n)
const translations = {
    es: {
        title: "Generador de CV Profesional",
        subtitle: "Crea tu CV optimizado para LinkedIn y portales de empleo",
        import: "Importar desde JSON/CSV",
        export: "Exportar datos",
        saveJson: "Guardar JSON",
        personalInfo: "Información Personal",
        fullName: "Nombre Completo",
        phone: "Teléfono",
        location: "Ubicación",
        locationPlaceholder: "Ciudad, País",
        linkedinPlaceholder: "https://linkedin.com/in/tu-perfil",
        portfolio: "Portfolio/GitHub",
        portfolioPlaceholder: "https://github.com/tu-usuario",
        professionalTitle: "Titular Profesional",
        titleLabel: "Titular",
        titlePlaceholder: "Ej: Desarrollador Full Stack | Especialista en Marketing Digital",
        professionalSummary: "Resumen Profesional",
        summary: "Resumen",
        summaryPlaceholder: "Describe tu experiencia, logros y objetivos profesionales...",
        experience: "Experiencia Profesional",
        position: "Cargo",
        company: "Empresa",
        startDate: "Fecha Inicio",
        endDate: "Fecha Fin",
        datePlaceholder: "MM/AAAA",
        endDatePlaceholder: "MM/AAAA o Actual",
        description: "Descripción",
        descriptionPlaceholder: "Describe tus responsabilidades y logros...",
        addExperience: "Agregar Experiencia",
        education: "Educación",
        school: "Escuela/Universidad",
        degree: "Título/Grado",
        addEducation: "Agregar Educación",
        skills: "Habilidades",
        technicalSkills: "Habilidades Técnicas",
        technicalSkillsPlaceholder: "Ej: JavaScript, React, Node.js, Python, AWS, Docker",
        softSkills: "Habilidades Blandas",
        softSkillsPlaceholder: "Ej: Liderazgo, Comunicación, Trabajo en equipo, Resolución de problemas",
        skillsPlaceholder: "Ej: JavaScript, React, Node.js, Marketing Digital, SEO",
        skillsHelp: "Separa las habilidades con comas",
        languages: "Idiomas",
        language: "Idioma",
        languagePlaceholder: "Ej: Español, Inglés, Francés",
        proficiency: "Nivel",
        native: "Nativo",
        fluent: "Fluido",
        advanced: "Avanzado",
        intermediate: "Intermedio",
        basic: "Básico",
        addLanguage: "Agregar Idioma",
        projects: "Proyectos",
        projectName: "Nombre del Proyecto",
        projectNamePlaceholder: "Ej: Sistema de Gestión de Inventario",
        projectUrl: "URL",
        projectUrlPlaceholder: "https://",
        projectDescription: "Descripción",
        projectDescriptionPlaceholder: "Describe el proyecto y tu rol...",
        technologies: "Tecnologías",
        technologiesPlaceholder: "Ej: React, Node.js, MongoDB",
        technologiesHelp: "Separa las tecnologías con comas",
        addProject: "Agregar Proyecto",
        certifications: "Certificaciones",
        optional: "Opcional",
        certificationsPlaceholder: "Lista tus certificaciones relevantes...",
        certificationsHelp: "Una por línea o separadas por comas",
        saveData: "Guardar Datos",
        generatePDF: "Generar PDF",
        autoSaveMsg: "Los datos se guardan automáticamente en tu navegador",
        remove: "✕ Eliminar",
        pdfStyle: "Estilo del PDF:",
        styleTurquoise: "Turquesa Moderno",
        styleDarkBlue: "Azul Oscuro",
        styleBlack: "Negro Profesional",
        styleMinimal: "Minimalista Blanco",
        headerIcon: "Icono del Header:",
        iconGear: "Engranaje",
        iconGearDesc: "Tecnología",
        iconCode: "Código",
        iconCodeDesc: "Desarrollador",
        iconBriefcase: "Maletín",
        iconBriefcaseDesc: "Negocios",
        iconChart: "Gráfico",
        iconChartDesc: "Análisis",
        iconPen: "Pluma",
        iconPenDesc: "Diseño",
        iconNone: "Sin icono",
        iconNoneDesc: "Minimalista",
        translatingPDF: "Traduciendo contenido...",
        translationError: "Error al traducir. El PDF se generará en el idioma actual.",
        pdfLanguage: "Idioma del PDF:"
    },
    en: {
        title: "Professional CV Generator",
        subtitle: "Create your CV optimized for LinkedIn and job portals",
        import: "Import from JSON/CSV",
        export: "Export data",
        saveJson: "Save JSON",
        personalInfo: "Personal Information",
        fullName: "Full Name",
        phone: "Phone",
        location: "Location",
        locationPlaceholder: "City, Country",
        linkedinPlaceholder: "https://linkedin.com/in/your-profile",
        portfolio: "Portfolio/GitHub",
        portfolioPlaceholder: "https://github.com/your-username",
        professionalTitle: "Professional Title",
        titleLabel: "Title",
        titlePlaceholder: "Ex: Full Stack Developer | Digital Marketing Specialist",
        professionalSummary: "Professional Summary",
        summary: "Summary",
        summaryPlaceholder: "Describe your experience, achievements and professional goals...",
        experience: "Professional Experience",
        position: "Position",
        company: "Company",
        startDate: "Start Date",
        endDate: "End Date",
        datePlaceholder: "MM/YYYY",
        endDatePlaceholder: "MM/YYYY or Current",
        description: "Description",
        descriptionPlaceholder: "Describe your responsibilities and achievements...",
        addExperience: "Add Experience",
        education: "Education",
        school: "School/University",
        degree: "Degree/Title",
        addEducation: "Add Education",
        skills: "Skills",
        technicalSkills: "Technical Skills",
        technicalSkillsPlaceholder: "E.g: JavaScript, React, Node.js, Python, AWS, Docker",
        softSkills: "Soft Skills",
        softSkillsPlaceholder: "E.g: Leadership, Communication, Teamwork, Problem-solving",
        skillsPlaceholder: "Ex: JavaScript, React, Node.js, Digital Marketing, SEO",
        skillsHelp: "Separate skills with commas",
        languages: "Languages",
        language: "Language",
        languagePlaceholder: "E.g: Spanish, English, French",
        proficiency: "Proficiency",
        native: "Native",
        fluent: "Fluent",
        advanced: "Advanced",
        intermediate: "Intermediate",
        basic: "Basic",
        addLanguage: "Add Language",
        projects: "Projects",
        projectName: "Project Name",
        projectNamePlaceholder: "E.g: Inventory Management System",
        projectUrl: "URL",
        projectUrlPlaceholder: "https://",
        projectDescription: "Description",
        projectDescriptionPlaceholder: "Describe the project and your role...",
        technologies: "Technologies",
        technologiesPlaceholder: "E.g: React, Node.js, MongoDB",
        technologiesHelp: "Separate technologies with commas",
        addProject: "Add Project",
        certifications: "Certifications",
        optional: "Optional",
        certificationsPlaceholder: "List your relevant certifications...",
        certificationsHelp: "One per line or separated by commas",
        saveData: "Save Data",
        generatePDF: "Generate PDF",
        autoSaveMsg: "Data is automatically saved in your browser",
        remove: "✕ Remove",
        pdfStyle: "PDF Style:",
        styleTurquoise: "Modern Turquoise",
        styleDarkBlue: "Dark Blue",
        styleBlack: "Professional Black",
        styleMinimal: "Minimal White",
        headerIcon: "Header Icon:",
        iconGear: "Gear",
        iconGearDesc: "Technology",
        iconCode: "Code",
        iconCodeDesc: "Developer",
        iconBriefcase: "Briefcase",
        iconBriefcaseDesc: "Business",
        iconChart: "Chart",
        iconChartDesc: "Analytics",
        iconPen: "Pen",
        iconPenDesc: "Design",
        iconNone: "No icon",
        iconNoneDesc: "Minimalist",
        translatingPDF: "Translating content...",
        translationError: "Translation error. PDF will be generated in current language.",
        pdfLanguage: "PDF Language:"
    },
    fr: {
        title: "Générateur de CV Professionnel",
        subtitle: "Créez votre CV optimisé pour LinkedIn et les portails d'emploi",
        import: "Importer depuis JSON/CSV",
        export: "Exporter les données",
        saveJson: "Enregistrer JSON",
        personalInfo: "Informations Personnelles",
        fullName: "Nom Complet",
        phone: "Téléphone",
        location: "Localisation",
        locationPlaceholder: "Ville, Pays",
        linkedinPlaceholder: "https://linkedin.com/in/votre-profil",
        portfolio: "Portfolio/GitHub",
        portfolioPlaceholder: "https://github.com/votre-utilisateur",
        professionalTitle: "Titre Professionnel",
        titleLabel: "Titre",
        titlePlaceholder: "Ex: Développeur Full Stack | Spécialiste en Marketing Digital",
        professionalSummary: "Résumé Professionnel",
        summary: "Résumé",
        summaryPlaceholder: "Décrivez votre expérience, vos réalisations et vos objectifs professionnels...",
        experience: "Expérience Professionnelle",
        position: "Poste",
        company: "Entreprise",
        startDate: "Date de Début",
        endDate: "Date de Fin",
        datePlaceholder: "MM/AAAA",
        endDatePlaceholder: "MM/AAAA ou Actuel",
        description: "Description",
        descriptionPlaceholder: "Décrivez vos responsabilités et réalisations...",
        addExperience: "Ajouter une Expérience",
        education: "Éducation",
        school: "École/Université",
        degree: "Diplôme",
        addEducation: "Ajouter une Éducation",
        skills: "Compétences",
        technicalSkills: "Compétences Techniques",
        technicalSkillsPlaceholder: "Ex: JavaScript, React, Node.js, Python, AWS, Docker",
        softSkills: "Compétences Douces",
        softSkillsPlaceholder: "Ex: Leadership, Communication, Travail d'équipe, Résolution de problèmes",
        skillsPlaceholder: "Ex: JavaScript, React, Node.js, Marketing Digital, SEO",
        skillsHelp: "Séparez les compétences par des virgules",
        languages: "Langues",
        language: "Langue",
        languagePlaceholder: "Ex: Espagnol, Anglais, Français",
        proficiency: "Niveau",
        native: "Natif",
        fluent: "Courant",
        advanced: "Avancé",
        intermediate: "Intermédiaire",
        basic: "Basique",
        addLanguage: "Ajouter Langue",
        projects: "Projets",
        projectName: "Nom du Projet",
        projectNamePlaceholder: "Ex: Système de Gestion d'Inventaire",
        projectUrl: "URL",
        projectUrlPlaceholder: "https://",
        projectDescription: "Description",
        projectDescriptionPlaceholder: "Décrivez le projet et votre rôle...",
        technologies: "Technologies",
        technologiesPlaceholder: "Ex: React, Node.js, MongoDB",
        technologiesHelp: "Séparez les technologies par des virgules",
        addProject: "Ajouter Projet",
        certifications: "Certifications",
        optional: "Optionnel",
        certificationsPlaceholder: "Listez vos certifications pertinentes...",
        certificationsHelp: "Une par ligne ou séparées par des virgules",
        saveData: "Enregistrer les Données",
        generatePDF: "Générer le PDF",
        autoSaveMsg: "Les données sont sauvegardées automatiquement dans votre navigateur",
        remove: "✕ Supprimer",
        pdfStyle: "Style du PDF:",
        styleTurquoise: "Turquoise Moderne",
        styleDarkBlue: "Bleu Foncé",
        styleBlack: "Noir Professionnel",
        styleMinimal: "Minimaliste Blanc",
        headerIcon: "Icône de l'En-tête:",
        iconGear: "Engrenage",
        iconGearDesc: "Technologie",
        iconCode: "Code",
        iconCodeDesc: "Développeur",
        iconBriefcase: "Mallette",
        iconBriefcaseDesc: "Affaires",
        iconChart: "Graphique",
        iconChartDesc: "Analyse",
        iconPen: "Plume",
        iconPenDesc: "Design",
        iconNone: "Sans icône",
        iconNoneDesc: "Minimaliste",
        translatingPDF: "Traduction en cours...",
        translationError: "Erreur de traduction. Le PDF sera généré dans la langue actuelle.",
        pdfLanguage: "Langue du PDF:"
    }
};

let currentLang = localStorage.getItem('appLanguage') || 'es';

// Función para traducir texto usando MyMemory Translation API (sin CORS, gratuita)
async function translateText(text, targetLang, sourceLang = 'es') {
    if (!text || text.trim() === '') return text;
    
    // Si el idioma de origen y destino son iguales, no traducir
    if (sourceLang === targetLang) return text;
    
    // Crear clave de cache
    const cacheKey = `${sourceLang}-${targetLang}-${text}`;
    if (translationCache[cacheKey]) {
        return translationCache[cacheKey];
    }
    
    try {
        // MyMemory tiene límite de 500 caracteres por consulta
        // Si el texto es muy largo, dividir en fragmentos
        if (text.length > 400) {
            const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
            const translatedSentences = [];
            
            for (const sentence of sentences) {
                if (sentence.length > 400) {
                    // Si una oración individual es muy larga, usar texto original
                    translatedSentences.push(sentence);
                } else {
                    const translated = await translateText(sentence.trim(), targetLang, sourceLang);
                    translatedSentences.push(translated);
                }
            }
            
            return translatedSentences.join(' ');
        }
        
        // Usar MyMemory Translation API (gratuita, sin CORS, sin API key)
        const langPair = `${sourceLang}|${targetLang}`;
        const encodedText = encodeURIComponent(text);
        const url = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=${langPair}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            console.warn('Translation failed, using original text');
            return text;
        }
        
        const data = await response.json();
        const translatedText = data.responseData?.translatedText || text;
        
        // Guardar en cache
        translationCache[cacheKey] = translatedText;
        
        // Pequeño delay para evitar rate limiting (500 llamadas/día gratis)
        await new Promise(resolve => setTimeout(resolve, 100));
        
        return translatedText;
    } catch (error) {
        console.error('Translation error:', error);
        return text;
    }
}

// Función para traducir todos los datos del formulario
async function translateFormData(sourceLang) {
    const targetLang = currentLang;
    
    // Si es el mismo idioma, no traducir
    if (sourceLang === targetLang) return;
    
    // Mostrar indicador de carga
    showTranslationLoader(true);
    
    try {
        // Traducir campos de texto simples
        const titular = document.getElementById('titular');
        const resumen = document.getElementById('resumen');
        const certificaciones = document.getElementById('certificaciones');
        
        if (titular.value) {
            titular.value = await translateText(titular.value, targetLang, sourceLang);
        }
        if (resumen.value) {
            resumen.value = await translateText(resumen.value, targetLang, sourceLang);
        }
        if (certificaciones.value) {
            certificaciones.value = await translateText(certificaciones.value, targetLang, sourceLang);
        }
        
        // Traducir experiencias
        const expCargos = document.getElementsByName('expCargo[]');
        const expEmpresas = document.getElementsByName('expEmpresa[]');
        const expDescripciones = document.getElementsByName('expDescripcion[]');
        
        for (let i = 0; i < expCargos.length; i++) {
            if (expCargos[i].value) {
                expCargos[i].value = await translateText(expCargos[i].value, targetLang, sourceLang);
            }
            if (expEmpresas[i].value) {
                expEmpresas[i].value = await translateText(expEmpresas[i].value, targetLang, sourceLang);
            }
            if (expDescripciones[i].value) {
                expDescripciones[i].value = await translateText(expDescripciones[i].value, targetLang, sourceLang);
            }
        }
        
        // Traducir educación
        const eduEscuelas = document.getElementsByName('eduEscuela[]');
        const eduGrados = document.getElementsByName('eduGrado[]');
        
        for (let i = 0; i < eduEscuelas.length; i++) {
            if (eduEscuelas[i].value) {
                eduEscuelas[i].value = await translateText(eduEscuelas[i].value, targetLang, sourceLang);
            }
            if (eduGrados[i].value) {
                eduGrados[i].value = await translateText(eduGrados[i].value, targetLang, sourceLang);
            }
        }
        
        // Guardar datos traducidos
        guardarDatos();
        
    } catch (error) {
        console.error('Error translating form data:', error);
        alert('Hubo un error al traducir los datos. Por favor, intenta nuevamente.');
    } finally {
        showTranslationLoader(false);
    }
}

// Función para mostrar/ocultar indicador de traducción
function showTranslationLoader(show) {
    let loader = document.getElementById('translationLoader');
    
    if (show && !loader) {
        loader = document.createElement('div');
        loader.id = 'translationLoader';
        loader.className = 'translation-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="spinner"></div>
                <p>Traduciendo contenido...</p>
            </div>
        `;
        document.body.appendChild(loader);
    } else if (!show && loader) {
        loader.remove();
    }
}

// Función para traducir datos del formulario para PDF
async function translateFormDataForPDF(datos, targetLang) {
    try {
        const sourceLang = currentLang;
        
        // Si es el mismo idioma, no traducir
        if (sourceLang === targetLang) {
            return datos;
        }
        
        // Mostrar indicador de progreso
        const pdfBtn = document.querySelector('#generarPdfBtn');
        const originalButtonText = pdfBtn ? pdfBtn.textContent : '';
        
        if (pdfBtn) {
            pdfBtn.textContent = translations[currentLang].translatingPDF || 'Traduciendo contenido...';
            pdfBtn.disabled = true;
        }
        
        console.log(`🌐 Traduciendo CV de ${sourceLang} a ${targetLang}...`);
        
        // Traducir campos simples
        if (datos.titular) {
            datos.titular = await translateText(datos.titular, targetLang, sourceLang);
        }
        if (datos.resumen) {
            datos.resumen = await translateText(datos.resumen, targetLang, sourceLang);
        }
        if (datos.certificaciones) {
            datos.certificaciones = await translateText(datos.certificaciones, targetLang, sourceLang);
        }
        if (datos.habilidadesTecnicas) {
            datos.habilidadesTecnicas = await translateText(datos.habilidadesTecnicas, targetLang, sourceLang);
        }
        if (datos.habilidadesBlandas) {
            datos.habilidadesBlandas = await translateText(datos.habilidadesBlandas, targetLang, sourceLang);
        }
        
        // Traducir experiencias
        if (datos.experiencias && datos.experiencias.length > 0) {
            for (let i = 0; i < datos.experiencias.length; i++) {
                const exp = datos.experiencias[i];
                if (exp.cargo) exp.cargo = await translateText(exp.cargo, targetLang, sourceLang);
                if (exp.empresa) exp.empresa = await translateText(exp.empresa, targetLang, sourceLang);
                if (exp.descripcion) exp.descripcion = await translateText(exp.descripcion, targetLang, sourceLang);
            }
        }
        
        // Traducir educación
        if (datos.educacion && datos.educacion.length > 0) {
            for (let i = 0; i < datos.educacion.length; i++) {
                const edu = datos.educacion[i];
                if (edu.escuela) edu.escuela = await translateText(edu.escuela, targetLang, sourceLang);
                if (edu.grado) edu.grado = await translateText(edu.grado, targetLang, sourceLang);
            }
        }
        
        // Traducir idiomas
        if (datos.idiomas && datos.idiomas.length > 0) {
            for (let i = 0; i < datos.idiomas.length; i++) {
                const idioma = datos.idiomas[i];
                if (idioma.idioma) idioma.idioma = await translateText(idioma.idioma, targetLang, sourceLang);
                if (idioma.nivel) idioma.nivel = await translateText(idioma.nivel, targetLang, sourceLang);
            }
        }
        
        // Traducir proyectos
        if (datos.proyectos && datos.proyectos.length > 0) {
            for (let i = 0; i < datos.proyectos.length; i++) {
                const proyecto = datos.proyectos[i];
                if (proyecto.nombre) proyecto.nombre = await translateText(proyecto.nombre, targetLang, sourceLang);
                if (proyecto.descripcion) proyecto.descripcion = await translateText(proyecto.descripcion, targetLang, sourceLang);
                if (proyecto.tecnologias) proyecto.tecnologias = await translateText(proyecto.tecnologias, targetLang, sourceLang);
            }
        }
        
        console.log('✅ Traducción completada');
        
        // Restaurar botón
        if (pdfBtn) {
            pdfBtn.textContent = originalButtonText;
            pdfBtn.disabled = false;
        }
        
        return datos;
    } catch (error) {
        console.error('❌ Error al traducir:', error);
        
        // Restaurar botón
        const pdfBtn = document.querySelector('#generarPdfBtn');
        if (pdfBtn) {
            pdfBtn.textContent = translations[currentLang].generatePDF || 'Generar PDF';
            pdfBtn.disabled = false;
        }
        
        alert(translations[currentLang].translationError || 'Error al traducir. El PDF se generará en el idioma actual.');
        return datos;
    }
}

function initializeLanguage() {
    // Activar botón del idioma actual
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
        btn.addEventListener('click', () => changeLanguage(btn.dataset.lang));
    });
    
    // Aplicar traducciones
    applyTranslations();
}

function changeLanguage(lang) {
    const previousLang = currentLang;
    currentLang = lang;
    localStorage.setItem('appLanguage', lang);
    
    // Actualizar botones activos
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    // Sincronizar selector de idioma del PDF
    document.getElementById('pdfLanguage').value = lang;
    
    // Aplicar traducciones de la interfaz
    applyTranslations();
    
    // Traducir los datos del formulario si hay contenido
    const hasContent = document.getElementById('nombre').value || 
                      document.getElementById('titular').value ||
                      document.getElementById('resumen').value;
    
    if (hasContent) {
        // Preguntar al usuario si desea traducir el contenido
        const shouldTranslate = confirm(
            currentLang === 'es' ? '¿Deseas traducir el contenido del formulario al nuevo idioma?' :
            currentLang === 'en' ? 'Do you want to translate the form content to the new language?' :
            'Voulez-vous traduire le contenu du formulaire vers la nouvelle langue?'
        );
        
        if (shouldTranslate) {
            translateFormData(previousLang);
        }
    }
}

function applyTranslations() {
    const t = translations[currentLang];
    
    // Traducir elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (t[key]) {
            element.textContent = t[key];
        }
    });
    
    // Traducir placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            element.placeholder = t[key];
        }
    });
    
    // Traducir elementos dinámicos en experiencias existentes
    experienciaContainer.querySelectorAll('.experiencia-item').forEach((item, index) => {
        // Solo actualizar el texto de los labels, no los valores de los inputs
        const labels = item.querySelectorAll('label span[data-i18n]');
        labels.forEach(label => {
            const key = label.getAttribute('data-i18n');
            if (t[key]) {
                label.textContent = t[key];
            }
        });
        
        // Actualizar placeholders
        const inputs = item.querySelectorAll('[data-i18n-placeholder]');
        inputs.forEach(input => {
            const key = input.getAttribute('data-i18n-placeholder');
            if (t[key]) {
                input.placeholder = t[key];
            }
        });
        
        // Actualizar botón de eliminar si existe
        const removeBtn = item.querySelector('.remove-btn');
        if (removeBtn) {
            removeBtn.textContent = t.remove;
        }
    });
    
    // Traducir elementos dinámicos en educación existente
    educacionContainer.querySelectorAll('.educacion-item').forEach((item, index) => {
        const labels = item.querySelectorAll('label span[data-i18n], label[data-i18n]');
        labels.forEach(label => {
            const key = label.getAttribute('data-i18n');
            if (t[key]) {
                label.textContent = t[key];
            }
        });
        
        // Actualizar placeholders
        const inputs = item.querySelectorAll('[data-i18n-placeholder]');
        inputs.forEach(input => {
            const key = input.getAttribute('data-i18n-placeholder');
            if (t[key]) {
                input.placeholder = t[key];
            }
        });
        
        // Actualizar botón de eliminar si existe
        const removeBtn = item.querySelector('.remove-btn');
        if (removeBtn) {
            removeBtn.textContent = t.remove;
        }
    });
    
    // Actualizar atributo lang del HTML
    document.documentElement.lang = currentLang;
}

// Event listener para importar
importarBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const extension = file.name.split('.').pop().toLowerCase();

    try {
        if (extension === 'json') {
            await importarJSON(file);
        } else if (extension === 'csv') {
            await importarCSV(file);
        } else if (extension === 'zip') {
            await importarLinkedIn(file);
        } else {
            alert('Formato de archivo no soportado. Use JSON, CSV o ZIP (exportación de LinkedIn).');
        }
        // Limpiar input
        fileInput.value = '';
    } catch (error) {
        console.error('Error al importar:', error);
        alert('Error al importar el archivo. Verifica que el formato sea correcto.');
    }
});

// Event listener para exportar
exportarBtn.addEventListener('click', () => {
    exportarDatos();
});

// Event listener para guardar JSON actualizado
guardarJsonBtn.addEventListener('click', () => {
    guardarJsonActualizado();
});

// Event listener para importar desde URL de LinkedIn
const importarLinkedInBtn = document.getElementById('importarLinkedInBtn');
if (importarLinkedInBtn) {
    importarLinkedInBtn.addEventListener('click', async () => {
        await importarDesdeLinkedInURL();
    });
}

// Función para importar desde URL de LinkedIn
async function importarDesdeLinkedInURL() {
    const messages = {
        es: {
            urlPrompt: '🔗 Ingresa la URL de tu perfil de LinkedIn:\n\nEjemplo: https://linkedin.com/in/tu-nombre',
            apiKeyPrompt: '🔑 (Opcional) Ingresa tu API key de RapidAPI:\n\nSi no tienes una, déjalo vacío para intentar importación básica.\n\nObtén una gratis en: https://rapidapi.com/rockapis-rockapis-default/api/linkedin-data-api',
            loading: '⏳ Importando desde LinkedIn...',
            success: '✅ ¡Datos importados correctamente desde LinkedIn!\n\nRevisa y completa la información.',
            error: '❌ Error al importar desde LinkedIn:\n\n',
            noUrl: 'URL de LinkedIn no proporcionada',
            instructions: '💡 CÓMO OBTENER TU API KEY (GRATIS):\n\n' +
                '1. Ve a https://rapidapi.com\n' +
                '2. Crea una cuenta gratis\n' +
                '3. Busca "LinkedIn Data API"\n' +
                '4. Suscríbete al plan gratuito (500 requests/mes)\n' +
                '5. Copia tu API key\n\n' +
                '¿Deseas continuar sin API key? (Funcionalidad limitada)'
        },
        en: {
            urlPrompt: '🔗 Enter your LinkedIn profile URL:\n\nExample: https://linkedin.com/in/your-name',
            apiKeyPrompt: '🔑 (Optional) Enter your RapidAPI key:\n\nIf you don\'t have one, leave it empty for basic import.\n\nGet one free at: https://rapidapi.com/rockapis-rockapis-default/api/linkedin-data-api',
            loading: '⏳ Importing from LinkedIn...',
            success: '✅ Data imported successfully from LinkedIn!\n\nReview and complete the information.',
            error: '❌ Error importing from LinkedIn:\n\n',
            noUrl: 'LinkedIn URL not provided',
            instructions: '💡 HOW TO GET YOUR API KEY (FREE):\n\n' +
                '1. Go to https://rapidapi.com\n' +
                '2. Create a free account\n' +
                '3. Search for "LinkedIn Data API"\n' +
                '4. Subscribe to free plan (500 requests/month)\n' +
                '5. Copy your API key\n\n' +
                'Continue without API key? (Limited functionality)'
        },
        fr: {
            urlPrompt: '🔗 Entrez l\'URL de votre profil LinkedIn:\n\nExemple: https://linkedin.com/in/votre-nom',
            apiKeyPrompt: '🔑 (Optionnel) Entrez votre clé API RapidAPI:\n\nSi vous n\'en avez pas, laissez vide pour import basique.\n\nObtenez-en une gratuite sur: https://rapidapi.com/rockapis-rockapis-default/api/linkedin-data-api',
            loading: '⏳ Importation depuis LinkedIn...',
            success: '✅ Données importées avec succès depuis LinkedIn!\n\nVérifiez et complétez les informations.',
            error: '❌ Erreur lors de l\'importation depuis LinkedIn:\n\n',
            noUrl: 'URL LinkedIn non fournie',
            instructions: '💡 COMMENT OBTENIR VOTRE CLÉ API (GRATUIT):\n\n' +
                '1. Allez sur https://rapidapi.com\n' +
                '2. Créez un compte gratuit\n' +
                '3. Recherchez "LinkedIn Data API"\n' +
                '4. Abonnez-vous au plan gratuit (500 requêtes/mois)\n' +
                '5. Copiez votre clé API\n\n' +
                'Continuer sans clé API? (Fonctionnalité limitée)'
        }
    };

    const msg = messages[currentLang] || messages.es;

    // Solicitar URL de LinkedIn
    const linkedinUrl = prompt(msg.urlPrompt);
    if (!linkedinUrl) {
        alert(msg.noUrl);
        return;
    }

    // Validar URL
    if (!linkedinUrl.includes('linkedin.com/in/')) {
        alert('❌ URL inválida. Debe ser del formato:\nhttps://linkedin.com/in/tu-perfil');
        return;
    }

    // Preguntar por API key
    const wantsApiKey = confirm(msg.instructions);
    let apiKey = null;

    if (wantsApiKey) {
        apiKey = prompt(msg.apiKeyPrompt);
    }

    // Deshabilitar botón y mostrar carga
    importarLinkedInBtn.disabled = true;
    const originalText = importarLinkedInBtn.innerHTML;
    importarLinkedInBtn.innerHTML = `⏳ ${msg.loading}`;

    try {
        // Crear instancia del importador
        const importer = new LinkedInImporter();
        
        // Intentar importar
        const datos = await importer.importFromLinkedIn(linkedinUrl, apiKey);
        
        // Cargar datos en el formulario
        cargarDatosImportados(datos);
        
        // Mostrar éxito
        alert(msg.success);
    } catch (error) {
        console.error('Error:', error);
        
        // Mostrar error y ofrecer alternativa
        const errorMsg = `${msg.error}${error.message}\n\n` +
            '💡 Alternativas:\n' +
            '1. Obtén una API key de RapidAPI (gratuita)\n' +
            '2. Usa la importación manual (copia/pega)\n' +
            '3. Descarga tus datos desde LinkedIn';
        
        alert(errorMsg);
        
        // Preguntar si quiere usar importación manual
        if (confirm('¿Deseas usar la importación manual en su lugar?')) {
            importarLinkedInManual();
        }
    } finally {
        // Restaurar botón
        importarLinkedInBtn.disabled = false;
        importarLinkedInBtn.innerHTML = originalText;
    }
}

// Función para guardar JSON actualizado con los datos del formulario
function guardarJsonActualizado() {
    if (!cvForm.checkValidity()) {
        const messages = {
            es: 'Por favor, completa todos los campos requeridos antes de guardar el JSON.',
            en: 'Please fill in all required fields before saving the JSON.',
            fr: 'Veuillez remplir tous les champs obligatoires avant de sauvegarder le JSON.'
        };
        alert(messages[currentLang] || messages.es);
        cvForm.reportValidity();
        return;
    }
    
    const datos = obtenerDatosFormulario();
    
    // Crear JSON formateado
    const json = JSON.stringify(datos, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CV_${datos.nombre.replace(/\s+/g, '_')}_updated.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    const messages = {
        es: '✅ JSON guardado correctamente',
        en: '✅ JSON saved successfully',
        fr: '✅ JSON sauvegardé avec succès'
    };
    
    // Mostrar confirmación temporal
    const originalText = guardarJsonBtn.innerHTML;
    guardarJsonBtn.innerHTML = messages[currentLang] || messages.es;
    guardarJsonBtn.style.background = '#27ae60';
    
    setTimeout(() => {
        guardarJsonBtn.innerHTML = originalText;
        guardarJsonBtn.style.background = '';
    }, 2000);
}

// Función para importar JSON
async function importarJSON(file) {
    const texto = await file.text();
    const datos = JSON.parse(texto);
    
    // Validar estructura básica
    if (!datos.nombre || !datos.email) {
        alert('El archivo JSON no tiene el formato correcto. Debe contener al menos "nombre" y "email".');
        return;
    }
    
    // Detectar idioma del contenido (simple detección basada en palabras clave)
    const detectedLang = detectLanguage(datos);
    
    cargarDatosImportados(datos);
    guardarDatos();
    
    const messages = {
        es: '✅ Datos importados correctamente desde JSON',
        en: '✅ Data imported successfully from JSON',
        fr: '✅ Données importées avec succès depuis JSON'
    };
    
    alert(messages[currentLang] || messages.es);
    
    // Si el idioma detectado es diferente al actual, ofrecer traducir
    if (detectedLang && detectedLang !== currentLang) {
        const shouldTranslate = confirm(
            currentLang === 'es' ? `El contenido parece estar en ${getLanguageName(detectedLang)}. ¿Deseas traducirlo a ${getLanguageName(currentLang)}?` :
            currentLang === 'en' ? `The content appears to be in ${getLanguageName(detectedLang)}. Do you want to translate it to ${getLanguageName(currentLang)}?` :
            `Le contenu semble être en ${getLanguageName(detectedLang)}. Voulez-vous le traduire en ${getLanguageName(currentLang)}?`
        );
        
        if (shouldTranslate) {
            await translateFormData(detectedLang);
        }
    }
}

// Función auxiliar para detectar el idioma del contenido
function detectLanguage(datos) {
    const content = (datos.titular || '') + ' ' + (datos.resumen || '');
    
    // Palabras clave en español
    const esKeywords = ['desarrollador', 'experiencia', 'habilidades', 'actual', 'empresa', 'años'];
    // Palabras clave en inglés
    const enKeywords = ['developer', 'experience', 'skills', 'current', 'company', 'years'];
    // Palabras clave en francés
    const frKeywords = ['développeur', 'expérience', 'compétences', 'actuel', 'entreprise', 'années'];
    
    const esCount = esKeywords.filter(word => content.toLowerCase().includes(word)).length;
    const enCount = enKeywords.filter(word => content.toLowerCase().includes(word)).length;
    const frCount = frKeywords.filter(word => content.toLowerCase().includes(word)).length;
    
    if (esCount > enCount && esCount > frCount) return 'es';
    if (enCount > esCount && enCount > frCount) return 'en';
    if (frCount > esCount && frCount > enCount) return 'fr';
    
    return null; // No detectado
}

// Función auxiliar para obtener el nombre del idioma
function getLanguageName(lang) {
    const names = {
        es: { es: 'Español', en: 'Spanish', fr: 'Espagnol' },
        en: { es: 'Inglés', en: 'English', fr: 'Anglais' },
        fr: { es: 'Francés', en: 'French', fr: 'Français' }
    };
    return names[lang]?.[currentLang] || lang;
}

// Función para importar datos desde LinkedIn (archivo ZIP)
async function importarLinkedIn(file) {
    const messages = {
        es: '📋 Importando datos de LinkedIn...\n\nPara obtener tus datos:\n1. Ve a linkedin.com/settings\n2. Privacidad > "Obtener una copia de tus datos"\n3. Descarga el archivo ZIP\n4. Selecciona ese archivo aquí\n\nPor ahora, usa la opción de copiar/pegar manual.',
        en: '📋 Importing LinkedIn data...\n\nTo get your data:\n1. Go to linkedin.com/settings\n2. Privacy > "Get a copy of your data"\n3. Download the ZIP file\n4. Select that file here\n\nFor now, use manual copy/paste.',
        fr: '📋 Importation des données LinkedIn...\n\nPour obtenir vos données:\n1. Allez sur linkedin.com/settings\n2. Confidentialité > "Obtenir une copie de vos données"\n3. Téléchargez le fichier ZIP\n4. Sélectionnez ce fichier ici\n\nPour l\'instant, utilisez le copier/coller manuel.'
    };
    
    alert(messages[currentLang] || messages.es);
    
    // Implementación simplificada: pedir datos manualmente
    importarLinkedInManual();
}

// Importación manual de LinkedIn (copiar/pegar desde el perfil)
function importarLinkedInManual() {
    const instructions = {
        es: `📋 IMPORTAR DESDE LINKEDIN - Guía Rápida

1️⃣ Abre tu perfil de LinkedIn en otra pestaña
2️⃣ Copia la información de cada sección
3️⃣ Pega aquí cuando se te solicite

¿Deseas continuar?`,
        en: `📋 IMPORT FROM LINKEDIN - Quick Guide

1️⃣ Open your LinkedIn profile in another tab
2️⃣ Copy information from each section
3️⃣ Paste here when prompted

Do you want to continue?`,
        fr: `📋 IMPORTER DEPUIS LINKEDIN - Guide Rapide

1️⃣ Ouvrez votre profil LinkedIn dans un autre onglet
2️⃣ Copiez les informations de chaque section
3️⃣ Collez ici lorsque demandé

Voulez-vous continuer?`
    };
    
    if (!confirm(instructions[currentLang] || instructions.es)) {
        return;
    }
    
    const datos = {};
    
    // Información básica
    const nombre = prompt('📝 Nombre completo (de tu perfil de LinkedIn):');
    if (!nombre) return;
    datos.nombre = nombre;
    
    const titular = prompt('💼 Titular profesional (debajo de tu nombre en LinkedIn):');
    datos.titular = titular || '';
    
    const ubicacion = prompt('📍 Ubicación (ciudad, país):');
    datos.ubicacion = ubicacion || '';
    
    const email = prompt('📧 Email:');
    datos.email = email || '';
    
    const telefono = prompt('📱 Teléfono:');
    datos.telefono = telefono || '';
    
    const linkedinUrl = prompt('🔗 URL de tu LinkedIn (https://linkedin.com/in/tu-perfil):');
    datos.linkedin = linkedinUrl || '';
    
    const portfolio = prompt('🌐 Portfolio/GitHub URL (opcional):');
    datos.portfolio = portfolio || '';
    
    const resumen = prompt('📄 Acerca de / Resumen profesional (copia la sección "Acerca de" de LinkedIn):');
    datos.resumen = resumen || '';
    
    // Experiencia laboral
    const numExperiencias = parseInt(prompt('💼 ¿Cuántas experiencias laborales quieres agregar?') || '0');
    datos.experiencias = [];
    
    for (let i = 0; i < numExperiencias; i++) {
        alert(`Experiencia #${i + 1}`);
        const cargo = prompt(`  Cargo/Puesto:`);
        if (!cargo) continue;
        
        const empresa = prompt(`  Empresa:`);
        const fechaInicio = prompt(`  Fecha inicio (ej: Ene 2020):`);
        const fechaFin = prompt(`  Fecha fin (ej: Dic 2023 o "Actualidad"):`);
        const descripcion = prompt(`  Descripción (logros, responsabilidades):`);
        
        datos.experiencias.push({
            cargo,
            empresa: empresa || '',
            fechaInicio: fechaInicio || '',
            fechaFin: fechaFin || 'Actualidad',
            descripcion: descripcion || ''
        });
    }
    
    // Educación
    const numEducacion = parseInt(prompt('🎓 ¿Cuántos estudios/títulos quieres agregar?') || '0');
    datos.educacion = [];
    
    for (let i = 0; i < numEducacion; i++) {
        alert(`Educación #${i + 1}`);
        const titulo = prompt(`  Título/Grado:`);
        if (!titulo) continue;
        
        const institucion = prompt(`  Institución:`);
        const fechaInicio = prompt(`  Año inicio:`);
        const fechaFin = prompt(`  Año fin:`);
        
        datos.educacion.push({
            titulo,
            institucion: institucion || '',
            fechaInicio: fechaInicio || '',
            fechaFin: fechaFin || ''
        });
    }
    
    // Habilidades
    const habilidades = prompt('⚙️ Habilidades (separadas por comas):');
    datos.habilidades = habilidades || '';
    
    // Idiomas
    const numIdiomas = parseInt(prompt('🌍 ¿Cuántos idiomas hablas?') || '0');
    datos.idiomas = [];
    
    for (let i = 0; i < numIdiomas; i++) {
        const idioma = prompt(`Idioma #${i + 1}:`);
        if (!idioma) continue;
        
        const nivel = prompt(`  Nivel (Nativo/Fluido/Avanzado/Intermedio/Básico):`);
        
        datos.idiomas.push({
            idioma,
            nivel: nivel || 'Intermedio'
        });
    }
    
    // Proyectos (opcional)
    datos.proyectos = [];
    datos.certificaciones = '';
    
    // Cargar los datos importados
    cargarDatosImportados(datos);
    
    const successMessages = {
        es: '✅ ¡Datos de LinkedIn importados correctamente!\n\nRevisa y completa la información faltante.',
        en: '✅ LinkedIn data imported successfully!\n\nReview and complete any missing information.',
        fr: '✅ Données LinkedIn importées avec succès!\n\nVérifiez et complétez les informations manquantes.'
    };
    
    alert(successMessages[currentLang] || successMessages.es);
}

// Función para importar CSV
async function importarCSV(file) {
    const texto = await file.text();
    const lineas = texto.split('\n').map(l => l.trim()).filter(l => l);
    
    if (lineas.length < 2) {
        alert('El archivo CSV está vacío o no tiene el formato correcto.');
        return;
    }
    
    // Parsear CSV simple
    const headers = lineas[0].split(',').map(h => h.trim().replace(/"/g, ''));
    const valores = lineas[1].split(',').map(v => v.trim().replace(/"/g, ''));
    
    const datos = {};
    headers.forEach((header, index) => {
        datos[header] = valores[index] || '';
    });
    
    // Intentar parsear arrays si existen
    if (datos.experiencias) {
        try {
            datos.experiencias = JSON.parse(datos.experiencias);
        } catch (e) {
            datos.experiencias = [];
        }
    }
    
    if (datos.educacion) {
        try {
            datos.educacion = JSON.parse(datos.educacion);
        } catch (e) {
            datos.educacion = [];
        }
    }
    
    cargarDatosImportados(datos);
    guardarDatos();
    
    alert('✅ Datos importados correctamente desde CSV');
}

// Función para exportar datos
function exportarDatos() {
    const datos = obtenerDatosFormulario();
    
    // Crear menú de opciones
    const formato = confirm('¿Exportar como JSON?\n\nAceptar = JSON\nCancelar = CSV');
    
    if (formato) {
        // Exportar como JSON
        const json = JSON.stringify(datos, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CV_${datos.nombre.replace(/\s+/g, '_')}_datos.json`;
        a.click();
        URL.revokeObjectURL(url);
    } else {
        // Exportar como CSV
        const headers = ['nombre', 'email', 'telefono', 'ubicacion', 'titular', 'resumen', 'habilidades', 'certificaciones', 'experiencias', 'educacion'];
        const valores = headers.map(key => {
            const valor = datos[key];
            if (typeof valor === 'object') {
                return `"${JSON.stringify(valor).replace(/"/g, '""')}"`;
            }
            return `"${(valor || '').replace(/"/g, '""')}"`;
        });
        
        const csv = headers.join(',') + '\n' + valores.join(',');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CV_${datos.nombre.replace(/\s+/g, '_')}_datos.csv`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Función auxiliar para cargar datos importados
function cargarDatosImportados(datos) {
    const t = translations[currentLang];
    
    // Limpiar formulario actual
    cvForm.reset();
    
    // Cargar datos básicos
    document.getElementById('nombre').value = datos.nombre || '';
    document.getElementById('email').value = datos.email || '';
    document.getElementById('telefono').value = datos.telefono || '';
    document.getElementById('ubicacion').value = datos.ubicacion || '';
    document.getElementById('linkedin').value = datos.linkedin || '';
    document.getElementById('portfolio').value = datos.portfolio || '';
    document.getElementById('titular').value = datos.titular || '';
    document.getElementById('resumen').value = datos.resumen || '';
    document.getElementById('habilidadesTecnicas').value = datos.habilidadesTecnicas || datos.habilidades || '';
    document.getElementById('habilidadesBlandas').value = datos.habilidadesBlandas || '';
    document.getElementById('certificaciones').value = datos.certificaciones || '';
    
    // Cargar experiencias
    if (datos.experiencias && Array.isArray(datos.experiencias) && datos.experiencias.length > 0) {
        experienciaContainer.innerHTML = '';
        datos.experiencias.forEach((exp, index) => {
            const expElement = document.createElement('div');
            expElement.className = 'experiencia-item';
            expElement.dataset.index = index;
            expElement.innerHTML = `
                ${index > 0 ? `<button type="button" class="remove-btn" onclick="eliminarExperiencia(this)">${t.remove}</button>` : ''}
                <div class="form-grid">
                    <div class="form-group">
                        <label><span data-i18n="position">${t.position}</span> *</label>
                        <input type="text" name="expCargo[]" value="${exp.cargo || ''}" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="company">${t.company}</span> *</label>
                        <input type="text" name="expEmpresa[]" value="${exp.empresa || ''}" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="startDate">${t.startDate}</span> *</label>
                        <input type="text" name="expFechaInicio[]" value="${exp.fechaInicio || ''}" placeholder="${t.datePlaceholder}" data-i18n-placeholder="datePlaceholder" required>
                    </div>
                    <div class="form-group">
                        <label data-i18n="endDate">${t.endDate}</label>
                        <input type="text" name="expFechaFin[]" value="${exp.fechaFin && exp.fechaFin !== 'Actual' ? exp.fechaFin : ''}" placeholder="${t.endDatePlaceholder}" data-i18n-placeholder="endDatePlaceholder">
                    </div>
                </div>
                <div class="form-group">
                    <label><span data-i18n="description">${t.description}</span> *</label>
                    <textarea name="expDescripcion[]" rows="3" placeholder="${t.descriptionPlaceholder}" data-i18n-placeholder="descriptionPlaceholder" required>${exp.descripcion || ''}</textarea>
                </div>
            `;
            experienciaContainer.appendChild(expElement);
        });
        experienciaCount = datos.experiencias.length;
    }
    
    // Cargar educación
    if (datos.educacion && Array.isArray(datos.educacion) && datos.educacion.length > 0) {
        educacionContainer.innerHTML = '';
        datos.educacion.forEach((edu, index) => {
            const eduElement = document.createElement('div');
            eduElement.className = 'educacion-item';
            eduElement.dataset.index = index;
            eduElement.innerHTML = `
                ${index > 0 ? `<button type="button" class="remove-btn" onclick="eliminarEducacion(this)">${t.remove}</button>` : ''}
                <div class="form-grid">
                    <div class="form-group">
                        <label><span data-i18n="school">${t.school}</span> *</label>
                        <input type="text" name="eduEscuela[]" value="${edu.escuela || ''}" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="degree">${t.degree}</span> *</label>
                        <input type="text" name="eduGrado[]" value="${edu.grado || ''}" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="startDate">${t.startDate}</span> *</label>
                        <input type="text" name="eduFechaInicio[]" value="${edu.fechaInicio || ''}" placeholder="${t.datePlaceholder}" data-i18n-placeholder="datePlaceholder" required>
                    </div>
                    <div class="form-group">
                        <label data-i18n="endDate">${t.endDate}</label>
                        <input type="text" name="eduFechaFin[]" value="${edu.fechaFin && edu.fechaFin !== 'Actual' ? edu.fechaFin : ''}" placeholder="${t.endDatePlaceholder}" data-i18n-placeholder="endDatePlaceholder">
                    </div>
                </div>
            `;
            educacionContainer.appendChild(eduElement);
        });
        educacionCount = datos.educacion.length;
    }

    // Cargar idiomas
    if (datos.idiomas && Array.isArray(datos.idiomas) && datos.idiomas.length > 0) {
        idiomasContainer.innerHTML = '';
        datos.idiomas.forEach((idioma, index) => {
            const idiomaElement = document.createElement('div');
            idiomaElement.className = 'idioma-item';
            idiomaElement.dataset.index = index;
            idiomaElement.innerHTML = `
                ${index > 0 ? `<button type="button" class="remove-btn" onclick="eliminarIdioma(this)">${t.remove}</button>` : ''}
                <div class="form-grid">
                    <div class="form-group">
                        <label><span data-i18n="language">${t.language}</span> *</label>
                        <input type="text" name="idioma[]" value="${idioma.idioma || ''}" placeholder="${t.languagePlaceholder}" data-i18n-placeholder="languagePlaceholder" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="proficiency">${t.proficiency}</span> *</label>
                        <select name="nivelIdioma[]" required>
                            <option value="Nativo" ${idioma.nivel === 'Nativo' ? 'selected' : ''} data-i18n="native">${t.native}</option>
                            <option value="Fluido" ${idioma.nivel === 'Fluido' ? 'selected' : ''} data-i18n="fluent">${t.fluent}</option>
                            <option value="Avanzado" ${idioma.nivel === 'Avanzado' ? 'selected' : ''} data-i18n="advanced">${t.advanced}</option>
                            <option value="Intermedio" ${idioma.nivel === 'Intermedio' ? 'selected' : ''} data-i18n="intermediate">${t.intermediate}</option>
                            <option value="Básico" ${idioma.nivel === 'Básico' ? 'selected' : ''} data-i18n="basic">${t.basic}</option>
                        </select>
                    </div>
                </div>
            `;
            idiomasContainer.appendChild(idiomaElement);
        });
        idiomaCount = datos.idiomas.length;
    }

    // Cargar proyectos
    if (datos.proyectos && Array.isArray(datos.proyectos) && datos.proyectos.length > 0) {
        proyectosContainer.innerHTML = '';
        datos.proyectos.forEach((proyecto, index) => {
            const proyectoElement = document.createElement('div');
            proyectoElement.className = 'proyecto-item';
            proyectoElement.dataset.index = index;
            proyectoElement.innerHTML = `
                ${index > 0 ? `<button type="button" class="remove-btn" onclick="eliminarProyecto(this)">${t.remove}</button>` : ''}
                <div class="form-grid">
                    <div class="form-group">
                        <label><span data-i18n="projectName">${t.projectName}</span></label>
                        <input type="text" name="proyectoNombre[]" value="${proyecto.nombre || ''}" placeholder="${t.projectNamePlaceholder}" data-i18n-placeholder="projectNamePlaceholder">
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="projectUrl">${t.projectUrl}</span></label>
                        <input type="url" name="proyectoUrl[]" value="${proyecto.url || ''}" placeholder="${t.projectUrlPlaceholder}" data-i18n-placeholder="projectUrlPlaceholder">
                    </div>
                </div>
                <div class="form-group">
                    <label><span data-i18n="projectDescription">${t.projectDescription}</span></label>
                    <textarea name="proyectoDescripcion[]" rows="2" placeholder="${t.projectDescriptionPlaceholder}" data-i18n-placeholder="projectDescriptionPlaceholder">${proyecto.descripcion || ''}</textarea>
                </div>
                <div class="form-group">
                    <label><span data-i18n="technologies">${t.technologies}</span></label>
                    <input type="text" name="proyectoTecnologias[]" value="${proyecto.tecnologias || ''}" placeholder="${t.technologiesPlaceholder}" data-i18n-placeholder="technologiesPlaceholder">
                    <small data-i18n="technologiesHelp">${t.technologiesHelp}</small>
                </div>
            `;
            proyectosContainer.appendChild(proyectoElement);
        });
        proyectoCount = datos.proyectos.length;
    }
}

// Agregar experiencia
addExperienciaBtn.addEventListener('click', () => {
    const t = translations[currentLang];
    const nuevaExperiencia = document.createElement('div');
    nuevaExperiencia.className = 'experiencia-item';
    nuevaExperiencia.dataset.index = experienciaCount;
    nuevaExperiencia.innerHTML = `
        <button type="button" class="remove-btn" onclick="eliminarExperiencia(this)">${t.remove}</button>
        <div class="form-grid">
            <div class="form-group">
                <label><span data-i18n="position">${t.position}</span> *</label>
                <input type="text" name="expCargo[]" required>
            </div>
            <div class="form-group">
                <label><span data-i18n="company">${t.company}</span> *</label>
                <input type="text" name="expEmpresa[]" required>
            </div>
            <div class="form-group">
                <label><span data-i18n="startDate">${t.startDate}</span> *</label>
                <input type="text" name="expFechaInicio[]" placeholder="${t.datePlaceholder}" data-i18n-placeholder="datePlaceholder" required>
            </div>
            <div class="form-group">
                <label data-i18n="endDate">${t.endDate}</label>
                <input type="text" name="expFechaFin[]" placeholder="${t.endDatePlaceholder}" data-i18n-placeholder="endDatePlaceholder">
            </div>
        </div>
        <div class="form-group">
            <label><span data-i18n="description">${t.description}</span> *</label>
            <textarea name="expDescripcion[]" rows="3" placeholder="${t.descriptionPlaceholder}" data-i18n-placeholder="descriptionPlaceholder" required></textarea>
        </div>
    `;
    experienciaContainer.appendChild(nuevaExperiencia);
    experienciaCount++;
});

// Agregar educación
addEducacionBtn.addEventListener('click', () => {
    const t = translations[currentLang];
    const nuevaEducacion = document.createElement('div');
    nuevaEducacion.className = 'educacion-item';
    nuevaEducacion.dataset.index = educacionCount;
    nuevaEducacion.innerHTML = `
        <button type="button" class="remove-btn" onclick="eliminarEducacion(this)">${t.remove}</button>
        <div class="form-grid">
            <div class="form-group">
                <label><span data-i18n="school">${t.school}</span> *</label>
                <input type="text" name="eduEscuela[]" required>
            </div>
            <div class="form-group">
                <label><span data-i18n="degree">${t.degree}</span> *</label>
                <input type="text" name="eduGrado[]" required>
            </div>
            <div class="form-group">
                <label><span data-i18n="startDate">${t.startDate}</span> *</label>
                <input type="text" name="eduFechaInicio[]" placeholder="${t.datePlaceholder}" data-i18n-placeholder="datePlaceholder" required>
            </div>
            <div class="form-group">
                <label data-i18n="endDate">${t.endDate}</label>
                <input type="text" name="eduFechaFin[]" placeholder="${t.endDatePlaceholder}" data-i18n-placeholder="endDatePlaceholder">
            </div>
        </div>
    `;
    educacionContainer.appendChild(nuevaEducacion);
    educacionCount++;
});

// Agregar idioma
addIdiomaBtn.addEventListener('click', () => {
    const t = translations[currentLang];
    const nuevoIdioma = document.createElement('div');
    nuevoIdioma.className = 'idioma-item';
    nuevoIdioma.dataset.index = idiomaCount;
    nuevoIdioma.innerHTML = `
        <button type="button" class="remove-btn" onclick="eliminarIdioma(this)">${t.remove}</button>
        <div class="form-grid">
            <div class="form-group">
                <label><span data-i18n="language">${t.language}</span> *</label>
                <input type="text" name="idioma[]" placeholder="${t.languagePlaceholder}" data-i18n-placeholder="languagePlaceholder" required>
            </div>
            <div class="form-group">
                <label><span data-i18n="proficiency">${t.proficiency}</span> *</label>
                <select name="nivelIdioma[]" required>
                    <option value="Nativo" data-i18n="native">${t.native}</option>
                    <option value="Fluido" data-i18n="fluent">${t.fluent}</option>
                    <option value="Avanzado" data-i18n="advanced">${t.advanced}</option>
                    <option value="Intermedio" data-i18n="intermediate">${t.intermediate}</option>
                    <option value="Básico" data-i18n="basic">${t.basic}</option>
                </select>
            </div>
        </div>
    `;
    idiomasContainer.appendChild(nuevoIdioma);
    idiomaCount++;
});

// Agregar proyecto
addProyectoBtn.addEventListener('click', () => {
    const t = translations[currentLang];
    const nuevoProyecto = document.createElement('div');
    nuevoProyecto.className = 'proyecto-item';
    nuevoProyecto.dataset.index = proyectoCount;
    nuevoProyecto.innerHTML = `
        <button type="button" class="remove-btn" onclick="eliminarProyecto(this)">${t.remove}</button>
        <div class="form-grid">
            <div class="form-group">
                <label><span data-i18n="projectName">${t.projectName}</span></label>
                <input type="text" name="proyectoNombre[]" placeholder="${t.projectNamePlaceholder}" data-i18n-placeholder="projectNamePlaceholder">
            </div>
            <div class="form-group">
                <label><span data-i18n="projectUrl">${t.projectUrl}</span></label>
                <input type="url" name="proyectoUrl[]" placeholder="${t.projectUrlPlaceholder}" data-i18n-placeholder="projectUrlPlaceholder">
            </div>
        </div>
        <div class="form-group">
            <label><span data-i18n="projectDescription">${t.projectDescription}</span></label>
            <textarea name="proyectoDescripcion[]" rows="2" placeholder="${t.projectDescriptionPlaceholder}" data-i18n-placeholder="projectDescriptionPlaceholder"></textarea>
        </div>
        <div class="form-group">
            <label><span data-i18n="technologies">${t.technologies}</span></label>
            <input type="text" name="proyectoTecnologias[]" placeholder="${t.technologiesPlaceholder}" data-i18n-placeholder="technologiesPlaceholder">
            <small data-i18n="technologiesHelp">${t.technologiesHelp}</small>
        </div>
    `;
    proyectosContainer.appendChild(nuevoProyecto);
    proyectoCount++;
});

// Eliminar experiencia
function eliminarExperiencia(btn) {
    const experienciaItems = experienciaContainer.getElementsByClassName('experiencia-item');
    if (experienciaItems.length > 1) {
        btn.parentElement.remove();
    } else {
        alert('Debe haber al menos una experiencia profesional');
    }
}

// Eliminar educación
function eliminarEducacion(btn) {
    const educacionItems = educacionContainer.getElementsByClassName('educacion-item');
    if (educacionItems.length > 1) {
        btn.parentElement.remove();
    } else {
        alert('Debe haber al menos una educación');
    }
}

// Eliminar idioma
function eliminarIdioma(btn) {
    const idiomaItems = idiomasContainer.getElementsByClassName('idioma-item');
    if (idiomaItems.length > 1) {
        btn.parentElement.remove();
    } else {
        alert('Debe haber al menos un idioma');
    }
}

// Eliminar proyecto
function eliminarProyecto(btn) {
    btn.parentElement.remove();
}

// Obtener datos del formulario
function obtenerDatosFormulario() {
    const formData = new FormData(cvForm);
    
    const datos = {
        nombre: formData.get('nombre'),
        email: formData.get('email'),
        telefono: formData.get('telefono'),
        ubicacion: formData.get('ubicacion'),
        linkedin: formData.get('linkedin'),
        portfolio: formData.get('portfolio'),
        titular: formData.get('titular'),
        resumen: formData.get('resumen'),
        habilidadesTecnicas: formData.get('habilidadesTecnicas'),
        habilidadesBlandas: formData.get('habilidadesBlandas'),
        certificaciones: formData.get('certificaciones'),
        experiencias: [],
        educacion: [],
        idiomas: [],
        proyectos: []
    };

    // Obtener experiencias
    const expCargos = formData.getAll('expCargo[]');
    const expEmpresas = formData.getAll('expEmpresa[]');
    const expFechasInicio = formData.getAll('expFechaInicio[]');
    const expFechasFin = formData.getAll('expFechaFin[]');
    const expDescripciones = formData.getAll('expDescripcion[]');

    for (let i = 0; i < expCargos.length; i++) {
        datos.experiencias.push({
            cargo: expCargos[i],
            empresa: expEmpresas[i],
            fechaInicio: expFechasInicio[i],
            fechaFin: expFechasFin[i] || 'Actual',
            descripcion: expDescripciones[i]
        });
    }

    // Obtener educación
    const eduEscuelas = formData.getAll('eduEscuela[]');
    const eduGrados = formData.getAll('eduGrado[]');
    const eduFechasInicio = formData.getAll('eduFechaInicio[]');
    const eduFechasFin = formData.getAll('eduFechaFin[]');

    for (let i = 0; i < eduEscuelas.length; i++) {
        datos.educacion.push({
            escuela: eduEscuelas[i],
            grado: eduGrados[i],
            fechaInicio: eduFechasInicio[i],
            fechaFin: eduFechasFin[i] || 'Actual'
        });
    }

    // Obtener idiomas
    const idiomas = formData.getAll('idioma[]');
    const nivelesIdioma = formData.getAll('nivelIdioma[]');

    for (let i = 0; i < idiomas.length; i++) {
        if (idiomas[i]) {
            datos.idiomas.push({
                idioma: idiomas[i],
                nivel: nivelesIdioma[i]
            });
        }
    }

    // Obtener proyectos
    const proyectoNombres = formData.getAll('proyectoNombre[]');
    const proyectoUrls = formData.getAll('proyectoUrl[]');
    const proyectoDescripciones = formData.getAll('proyectoDescripcion[]');
    const proyectoTecnologias = formData.getAll('proyectoTecnologias[]');

    for (let i = 0; i < proyectoNombres.length; i++) {
        if (proyectoNombres[i]) {
            datos.proyectos.push({
                nombre: proyectoNombres[i],
                url: proyectoUrls[i],
                descripcion: proyectoDescripciones[i],
                tecnologias: proyectoTecnologias[i]
            });
        }
    }

    return datos;
}

// Guardar en LocalStorage
function guardarDatos() {
    const datos = obtenerDatosFormulario();
    localStorage.setItem('cvData', JSON.stringify(datos));
    
    // Mostrar confirmación
    const originalText = guardarBtn.textContent;
    guardarBtn.textContent = '✓ Guardado';
    guardarBtn.style.background = '#27ae60';
    
    setTimeout(() => {
        guardarBtn.textContent = originalText;
        guardarBtn.style.background = '';
    }, 2000);
}

// Cargar datos desde LocalStorage
function cargarDatos() {
    const datosGuardados = localStorage.getItem('cvData');
    if (!datosGuardados) return;

    const datos = JSON.parse(datosGuardados);
    const t = translations[currentLang];

    // Cargar datos básicos
    document.getElementById('nombre').value = datos.nombre || '';
    document.getElementById('email').value = datos.email || '';
    document.getElementById('telefono').value = datos.telefono || '';
    document.getElementById('ubicacion').value = datos.ubicacion || '';
    document.getElementById('linkedin').value = datos.linkedin || '';
    document.getElementById('portfolio').value = datos.portfolio || '';
    document.getElementById('titular').value = datos.titular || '';
    document.getElementById('resumen').value = datos.resumen || '';
    document.getElementById('habilidadesTecnicas').value = datos.habilidadesTecnicas || datos.habilidades || '';
    document.getElementById('habilidadesBlandas').value = datos.habilidadesBlandas || '';
    document.getElementById('certificaciones').value = datos.certificaciones || '';

    // Cargar experiencias
    if (datos.experiencias && datos.experiencias.length > 0) {
        experienciaContainer.innerHTML = '';
        datos.experiencias.forEach((exp, index) => {
            const expElement = document.createElement('div');
            expElement.className = 'experiencia-item';
            expElement.dataset.index = index;
            expElement.innerHTML = `
                ${index > 0 ? `<button type="button" class="remove-btn" onclick="eliminarExperiencia(this)">${t.remove}</button>` : ''}
                <div class="form-grid">
                    <div class="form-group">
                        <label><span data-i18n="position">${t.position}</span> *</label>
                        <input type="text" name="expCargo[]" value="${exp.cargo}" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="company">${t.company}</span> *</label>
                        <input type="text" name="expEmpresa[]" value="${exp.empresa}" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="startDate">${t.startDate}</span> *</label>
                        <input type="text" name="expFechaInicio[]" value="${exp.fechaInicio}" placeholder="${t.datePlaceholder}" data-i18n-placeholder="datePlaceholder" required>
                    </div>
                    <div class="form-group">
                        <label data-i18n="endDate">${t.endDate}</label>
                        <input type="text" name="expFechaFin[]" value="${exp.fechaFin !== 'Actual' ? exp.fechaFin : ''}" placeholder="${t.endDatePlaceholder}" data-i18n-placeholder="endDatePlaceholder">
                    </div>
                </div>
                <div class="form-group">
                    <label><span data-i18n="description">${t.description}</span> *</label>
                    <textarea name="expDescripcion[]" rows="3" placeholder="${t.descriptionPlaceholder}" data-i18n-placeholder="descriptionPlaceholder" required>${exp.descripcion}</textarea>
                </div>
            `;
            experienciaContainer.appendChild(expElement);
        });
        experienciaCount = datos.experiencias.length;
    }

    // Cargar educación
    if (datos.educacion && datos.educacion.length > 0) {
        educacionContainer.innerHTML = '';
        datos.educacion.forEach((edu, index) => {
            const eduElement = document.createElement('div');
            eduElement.className = 'educacion-item';
            eduElement.dataset.index = index;
            eduElement.innerHTML = `
                ${index > 0 ? `<button type="button" class="remove-btn" onclick="eliminarEducacion(this)">${t.remove}</button>` : ''}
                <div class="form-grid">
                    <div class="form-group">
                        <label><span data-i18n="school">${t.school}</span> *</label>
                        <input type="text" name="eduEscuela[]" value="${edu.escuela}" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="degree">${t.degree}</span> *</label>
                        <input type="text" name="eduGrado[]" value="${edu.grado}" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="startDate">${t.startDate}</span> *</label>
                        <input type="text" name="eduFechaInicio[]" value="${edu.fechaInicio}" placeholder="${t.datePlaceholder}" data-i18n-placeholder="datePlaceholder" required>
                    </div>
                    <div class="form-group">
                        <label data-i18n="endDate">${t.endDate}</label>
                        <input type="text" name="eduFechaFin[]" value="${edu.fechaFin !== 'Actual' ? edu.fechaFin : ''}" placeholder="${t.endDatePlaceholder}" data-i18n-placeholder="endDatePlaceholder">
                    </div>
                </div>
            `;
            educacionContainer.appendChild(eduElement);
        });
        educacionCount = datos.educacion.length;
    }

    // Cargar idiomas
    if (datos.idiomas && datos.idiomas.length > 0) {
        idiomasContainer.innerHTML = '';
        datos.idiomas.forEach((idioma, index) => {
            const idiomaElement = document.createElement('div');
            idiomaElement.className = 'idioma-item';
            idiomaElement.dataset.index = index;
            idiomaElement.innerHTML = `
                ${index > 0 ? `<button type="button" class="remove-btn" onclick="eliminarIdioma(this)">${t.remove}</button>` : ''}
                <div class="form-grid">
                    <div class="form-group">
                        <label><span data-i18n="language">${t.language}</span> *</label>
                        <input type="text" name="idioma[]" value="${idioma.idioma}" placeholder="${t.languagePlaceholder}" data-i18n-placeholder="languagePlaceholder" required>
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="proficiency">${t.proficiency}</span> *</label>
                        <select name="nivelIdioma[]" required>
                            <option value="Nativo" ${idioma.nivel === 'Nativo' ? 'selected' : ''} data-i18n="native">${t.native}</option>
                            <option value="Fluido" ${idioma.nivel === 'Fluido' ? 'selected' : ''} data-i18n="fluent">${t.fluent}</option>
                            <option value="Avanzado" ${idioma.nivel === 'Avanzado' ? 'selected' : ''} data-i18n="advanced">${t.advanced}</option>
                            <option value="Intermedio" ${idioma.nivel === 'Intermedio' ? 'selected' : ''} data-i18n="intermediate">${t.intermediate}</option>
                            <option value="Básico" ${idioma.nivel === 'Básico' ? 'selected' : ''} data-i18n="basic">${t.basic}</option>
                        </select>
                    </div>
                </div>
            `;
            idiomasContainer.appendChild(idiomaElement);
        });
        idiomaCount = datos.idiomas.length;
    }

    // Cargar proyectos
    if (datos.proyectos && datos.proyectos.length > 0) {
        proyectosContainer.innerHTML = '';
        datos.proyectos.forEach((proyecto, index) => {
            const proyectoElement = document.createElement('div');
            proyectoElement.className = 'proyecto-item';
            proyectoElement.dataset.index = index;
            proyectoElement.innerHTML = `
                ${index > 0 ? `<button type="button" class="remove-btn" onclick="eliminarProyecto(this)">${t.remove}</button>` : ''}
                <div class="form-grid">
                    <div class="form-group">
                        <label><span data-i18n="projectName">${t.projectName}</span></label>
                        <input type="text" name="proyectoNombre[]" value="${proyecto.nombre || ''}" placeholder="${t.projectNamePlaceholder}" data-i18n-placeholder="projectNamePlaceholder">
                    </div>
                    <div class="form-group">
                        <label><span data-i18n="projectUrl">${t.projectUrl}</span></label>
                        <input type="url" name="proyectoUrl[]" value="${proyecto.url || ''}" placeholder="${t.projectUrlPlaceholder}" data-i18n-placeholder="projectUrlPlaceholder">
                    </div>
                </div>
                <div class="form-group">
                    <label><span data-i18n="projectDescription">${t.projectDescription}</span></label>
                    <textarea name="proyectoDescripcion[]" rows="2" placeholder="${t.projectDescriptionPlaceholder}" data-i18n-placeholder="projectDescriptionPlaceholder">${proyecto.descripcion || ''}</textarea>
                </div>
                <div class="form-group">
                    <label><span data-i18n="technologies">${t.technologies}</span></label>
                    <input type="text" name="proyectoTecnologias[]" value="${proyecto.tecnologias || ''}" placeholder="${t.technologiesPlaceholder}" data-i18n-placeholder="technologiesPlaceholder">
                    <small data-i18n="technologiesHelp">${t.technologiesHelp}</small>
                </div>
            `;
            proyectosContainer.appendChild(proyectoElement);
        });
        proyectoCount = datos.proyectos.length;
    }
}

// Auto-guardar cada 30 segundos
function setupAutoSave() {
    setInterval(() => {
        if (cvForm.checkValidity()) {
            guardarDatos();
        }
    }, 30000);
}

// Event listener para guardar manualmente
guardarBtn.addEventListener('click', () => {
    if (cvForm.checkValidity()) {
        guardarDatos();
    } else {
        alert('Por favor, completa todos los campos requeridos antes de guardar.');
        cvForm.reportValidity();
    }
});

// Generar PDF
generarPdfBtn.addEventListener('click', async () => {
    if (!cvForm.checkValidity()) {
        alert('Por favor, completa todos los campos requeridos antes de generar el PDF.');
        cvForm.reportValidity();
        return;
    }

    // Guardar datos primero
    guardarDatos();

    const pdfLanguage = document.getElementById('pdfLanguage').value;
    
    // Deshabilitar botón mientras se genera
    generarPdfBtn.disabled = true;
    
    // Mensaje de carga según si hay traducción o no
    if (pdfLanguage !== currentLang) {
        generarPdfBtn.innerHTML = '🔄 Traduciendo y generando PDF...';
    } else {
        generarPdfBtn.innerHTML = '📄 Generando PDF...';
    }

    try {
        await generarPDF();
    } catch (error) {
        console.error('Error al generar PDF:', error);
        alert('Hubo un error al generar el PDF. Por favor, intenta nuevamente.');
    } finally {
        generarPdfBtn.disabled = false;
        generarPdfBtn.innerHTML = '📄 <span data-i18n="generatePDF">Generar PDF</span>';
    }
});

// Función para generar el PDF
async function generarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    let datos = obtenerDatosFormulario();
    
    // Obtener idioma seleccionado para el PDF
    const pdfLanguage = document.getElementById('pdfLanguage').value;
    
    // Si el idioma del PDF es diferente al idioma actual del formulario, traducir
    if (pdfLanguage !== currentLang) {
        // Crear una copia de los datos para traducir
        const datosATraducir = JSON.parse(JSON.stringify(datos));
        datos = await translateFormDataForPDF(datosATraducir, pdfLanguage);
    }
    
    // Obtener estilo seleccionado
    const selectedStyle = document.getElementById('pdfStyle').value;
    
    // Obtener icono seleccionado
    const selectedIcon = document.getElementById('headerIcon').value;
    
    // Definir colores según el estilo
    let colorHeader, colorSeccion, colorTexto, colorTextoClaroHeader;
    
    switch(selectedStyle) {
        case 'turquoise':
            colorHeader = [23, 162, 184]; // Turquesa
            colorSeccion = [23, 162, 184];
            colorTexto = [40, 40, 40];
            colorTextoClaroHeader = [255, 255, 255];
            break;
        case 'dark-blue':
            colorHeader = [30, 58, 138]; // Azul oscuro
            colorSeccion = [30, 58, 138];
            colorTexto = [31, 41, 55];
            colorTextoClaroHeader = [255, 255, 255];
            break;
        case 'black':
            colorHeader = [31, 41, 55]; // Gris muy oscuro/negro
            colorSeccion = [55, 65, 81];
            colorTexto = [17, 24, 39];
            colorTextoClaroHeader = [255, 255, 255];
            break;
        case 'minimal':
            colorHeader = [248, 249, 250]; // Blanco/gris muy claro
            colorSeccion = [233, 236, 239];
            colorTexto = [33, 37, 41];
            colorTextoClaroHeader = [33, 37, 41]; // Texto oscuro en header claro
            break;
        default:
            // Default a turquoise si no coincide
            colorHeader = [23, 162, 184];
            colorSeccion = [23, 162, 184];
            colorTexto = [40, 40, 40];
            colorTextoClaroHeader = [255, 255, 255];
    }
    
    // Configuración
    const pageWidth = 210;
    const pageHeight = 297;
    const margen = 20;
    const anchoUtil = pageWidth - (margen * 2);
    let yPos = 0;
    
    // Etiquetas de sección según idioma del PDF
    const pdfLabels = {
        es: {
            summary: 'Resumen Profesional',
            experience: 'Experiencia Profesional',
            education: 'Educación',
            technicalSkills: 'Habilidades Técnicas',
            softSkills: 'Habilidades Blandas',
            skills: 'Habilidades',
            languages: 'Idiomas',
            projects: 'Proyectos',
            certifications: 'Certificaciones'
        },
        en: {
            summary: 'Professional Summary',
            experience: 'Professional Experience',
            education: 'Education',
            technicalSkills: 'Technical Skills',
            softSkills: 'Soft Skills',
            skills: 'Skills',
            languages: 'Languages',
            projects: 'Projects',
            certifications: 'Certifications'
        },
        fr: {
            summary: 'Résumé Professionnel',
            experience: 'Expérience Professionnelle',
            education: 'Éducation',
            technicalSkills: 'Compétences Techniques',
            softSkills: 'Compétences Douces',
            skills: 'Compétences',
            languages: 'Langues',
            projects: 'Projets',
            certifications: 'Certifications'
        }
    };
    
    const labels = pdfLabels[pdfLanguage];
    
    // HEADER TURQUESA
    doc.setFillColor(...colorHeader);
    doc.rect(0, 0, pageWidth, 55, 'F');
    
    // Icono decorativo en la esquina
    if (selectedIcon !== 'none') {
        doc.setDrawColor(255, 255, 255);
        doc.setLineWidth(1.5);
        
        // Ajustar color del icono según el estilo
        if (selectedStyle === 'minimal') {
            doc.setDrawColor(...colorTexto); // Icono oscuro en header claro
            doc.setFillColor(...colorTexto);
        } else {
            doc.setFillColor(255, 255, 255);
        }
        
        const iconX = pageWidth - 20;
        const iconY = 20;
        const iconSize = 10;
        
        switch(selectedIcon) {
            case 'gear':
                // Engranaje
                doc.circle(iconX, iconY, iconSize, 'S');
                doc.circle(iconX, iconY, iconSize - 4, 'S');
                for (let i = 0; i < 8; i++) {
                    const angle = (i * 45) * Math.PI / 180;
                    const x1 = iconX + Math.cos(angle) * 7;
                    const y1 = iconY + Math.sin(angle) * 7;
                    const x2 = iconX + Math.cos(angle) * iconSize;
                    const y2 = iconY + Math.sin(angle) * iconSize;
                    doc.line(x1, y1, x2, y2);
                }
                break;
                
            case 'code':
                // Símbolo de código </>
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(16);
                doc.text('</>', iconX - 8, iconY + 5);
                doc.setFont('helvetica', 'normal');
                break;
                
            case 'briefcase':
                // Maletín
                doc.rect(iconX - 8, iconY - 4, 16, 10, 'S');
                doc.rect(iconX - 4, iconY - 7, 8, 3, 'F');
                doc.line(iconX - 8, iconY + 1, iconX + 8, iconY + 1);
                break;
                
            case 'chart':
                // Gráfico de barras
                doc.rect(iconX - 9, iconY + 2, 3, 4, 'F');
                doc.rect(iconX - 5, iconY - 2, 3, 8, 'F');
                doc.rect(iconX - 1, iconY - 5, 3, 11, 'F');
                doc.rect(iconX + 3, iconY, 3, 6, 'F');
                doc.rect(iconX + 7, iconY - 3, 3, 9, 'F');
                break;
                
            case 'pen':
                // Pluma de diseño
                doc.setLineWidth(2);
                doc.line(iconX - 6, iconY + 6, iconX + 6, iconY - 6);
                // Triángulo usando líneas
                doc.line(iconX - 8, iconY + 8, iconX - 6, iconY + 6);
                doc.line(iconX - 6, iconY + 6, iconX - 4, iconY + 4);
                doc.line(iconX - 4, iconY + 4, iconX - 8, iconY + 8);
                doc.setLineWidth(1.5);
                break;
        }
    }
    
    // NOMBRE en el header - ajustar ancho máximo para no llegar al icono
    doc.setTextColor(...colorTextoClaroHeader);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    const nombreUpper = (datos.nombre || 'SIN NOMBRE').toUpperCase();
    const anchoMaxNombre = pageWidth - 50; // Dejar espacio para el icono
    const nombreWidth = doc.getTextWidth(nombreUpper);
    
    // Si el nombre es muy largo, reducir tamaño de fuente
    if (nombreWidth > anchoMaxNombre) {
        doc.setFontSize(18);
    }
    
    const nombreFinalWidth = doc.getTextWidth(nombreUpper);
    doc.text(nombreUpper, (pageWidth - nombreFinalWidth) / 2, 20);
    
    // TITULAR PROFESIONAL - con ancho máximo y multilinea si es necesario
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const anchoMaxTitular = pageWidth - 40;
    const titularTexto = datos.titular || '';
    const titularLineas = doc.splitTextToSize(titularTexto, anchoMaxTitular);
    let yPosTitular = 30;
    
    titularLineas.forEach((linea, index) => {
        const lineaWidth = doc.getTextWidth(linea);
        doc.text(linea, (pageWidth - lineaWidth) / 2, yPosTitular + (index * 5));
    });
    
    yPosTitular += titularLineas.length * 5;
    
    // INFORMACIÓN DE CONTACTO
    doc.setFontSize(9);
    const ubicacionTexto = datos.ubicacion || '';
    if (ubicacionTexto) {
        const contactoWidth = doc.getTextWidth(ubicacionTexto);
        doc.text(ubicacionTexto, (pageWidth - contactoWidth) / 2, yPosTitular + 3);
        yPosTitular += 5;
    }
    
    const telefonoEmail = `${datos.telefono || ''}`;
    if (telefonoEmail.trim()) {
        const telefonoWidth = doc.getTextWidth(telefonoEmail);
        doc.text(telefonoEmail, (pageWidth - telefonoWidth) / 2, yPosTitular + 3);
        yPosTitular += 5;
    }
    
    const emailTexto = datos.email || '';
    if (emailTexto) {
        const emailWidth = doc.getTextWidth(emailTexto);
        doc.text(emailTexto, (pageWidth - emailWidth) / 2, yPosTitular + 3);
        yPosTitular += 5;
    }
    
    // LinkedIn y Portfolio
    const linksContacto = [];
    if (datos.linkedin) linksContacto.push(datos.linkedin);
    if (datos.portfolio) linksContacto.push(datos.portfolio);
    
    if (linksContacto.length > 0) {
        doc.setFontSize(8);
        linksContacto.forEach(link => {
            const linkWidth = doc.getTextWidth(link);
            doc.text(link, (pageWidth - linkWidth) / 2, yPosTitular);
            yPosTitular += 4;
        });
    }
    
    yPos = yPosTitular + 5;
    
    // Función para crear etiqueta con forma de flecha
    function crearEtiquetaSeccion(titulo, yPosition) {
        // Fondo de la etiqueta
        doc.setFillColor(...colorSeccion);
        
        // Rectángulo principal
        const anchoEtiqueta = 70;
        const altoEtiqueta = 10;
        doc.rect(margen - 5, yPosition - 7, anchoEtiqueta, altoEtiqueta, 'F');
        
        // Punta de flecha (usando líneas para crear triángulo)
        const x1 = margen - 5 + anchoEtiqueta;
        const y1 = yPosition - 7;
        const x2 = margen - 5 + anchoEtiqueta;
        const y2 = yPosition - 7 + altoEtiqueta;
        const x3 = margen - 5 + anchoEtiqueta + 6;
        const y3 = yPosition - 7 + (altoEtiqueta / 2);
        
        doc.line(x1, y1, x2, y2);
        doc.line(x2, y2, x3, y3);
        doc.line(x3, y3, x1, y1);
        
        // Texto de la etiqueta
        if (selectedStyle === 'minimal') {
            doc.setTextColor(...colorTexto); // Texto oscuro en etiquetas claras
        } else {
            doc.setTextColor(255, 255, 255); // Texto blanco en etiquetas oscuras
        }
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(titulo, margen, yPosition);
    }
    
    // Función auxiliar para agregar texto justificado
    function agregarTextoJustificado(texto, x, y, maxWidth, fontSize = 10, lineHeight = 5) {
        doc.setFontSize(fontSize);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colorTexto);
        
        const lineas = doc.splitTextToSize(texto, maxWidth);
        lineas.forEach((linea, index) => {
            doc.text(linea, x, y + (index * lineHeight));
        });
        
        return lineas.length * lineHeight;
    }
    
    // Verificar espacio y agregar página si es necesario
    function verificarEspacio(espacioNecesario) {
        if (yPos + espacioNecesario > pageHeight - 20) {
            doc.addPage();
            yPos = 20;
            return true;
        }
        return false;
    }
    
    // RESUMEN PROFESIONAL
    crearEtiquetaSeccion('Professional Summary', yPos);
    yPos += 12;
    
    doc.setTextColor(...colorTexto);
    const alturaResumen = agregarTextoJustificado(datos.resumen, margen, yPos, anchoUtil, 10, 5);
    yPos += alturaResumen + 10;
    
    // EXPERIENCIA PROFESIONAL
    verificarEspacio(30);
    crearEtiquetaSeccion('Professional Experience', yPos);
    yPos += 12;
    
    datos.experiencias.forEach((exp, index) => {
        verificarEspacio(30);
        
        // Cargo en negrita
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...colorTexto);
        doc.text(exp.cargo, margen, yPos);
        yPos += 6;
        
        // Empresa y fechas en la misma línea
        doc.setFontSize(10);
        doc.setFont('helvetica', 'italic');
        doc.text(exp.empresa, margen, yPos);
        
        const fechas = `${exp.fechaInicio} - ${exp.fechaFin}`;
        const anchoFechas = doc.getTextWidth(fechas);
        doc.setFont('helvetica', 'normal');
        doc.text(fechas, pageWidth - margen - anchoFechas, yPos);
        yPos += 6;
        
        // Descripción justificada
        const alturaDesc = agregarTextoJustificado(exp.descripcion, margen, yPos, anchoUtil, 9, 4.5);
        yPos += alturaDesc + 8;
    });
    
    // EDUCACIÓN
    verificarEspacio(25);
    crearEtiquetaSeccion(labels.education, yPos);
    yPos += 12;
    
    datos.educacion.forEach((edu, index) => {
        verificarEspacio(20);
        
        // Título/Grado en negrita
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...colorTexto);
        doc.text(edu.grado, margen, yPos);
        yPos += 6;
        
        // Escuela y fechas
        doc.setFontSize(10);
        doc.setFont('helvetica', 'italic');
        doc.text(edu.escuela, margen, yPos);
        
        const fechas = `${edu.fechaInicio} - ${edu.fechaFin}`;
        const anchoFechas = doc.getTextWidth(fechas);
        doc.setFont('helvetica', 'normal');
        doc.text(fechas, pageWidth - margen - anchoFechas, yPos);
        yPos += 10;
    });
    
    // HABILIDADES TÉCNICAS
    if (datos.habilidadesTecnicas && datos.habilidadesTecnicas.trim()) {
        verificarEspacio(25);
        crearEtiquetaSeccion(labels.technicalSkills, yPos);
        yPos += 12;
        
        const habilidadesTec = datos.habilidadesTecnicas.split(',').map(h => h.trim()).filter(h => h);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colorTexto);
        
        let xPosHab = margen;
        let lineaActual = yPos;
        
        habilidadesTec.forEach((hab, index) => {
            const anchoHab = doc.getTextWidth(hab + ' • ');
            
            if (xPosHab + anchoHab > pageWidth - margen) {
                lineaActual += 5;
                xPosHab = margen;
                verificarEspacio(10);
            }
            
            doc.text(hab, xPosHab, lineaActual);
            xPosHab += anchoHab;
            
            if (index < habilidadesTec.length - 1) {
                doc.setTextColor(150, 150, 150);
                doc.text('•', xPosHab - 5, lineaActual);
                doc.setTextColor(...colorTexto);
            }
        });
        yPos = lineaActual + 10;
    } else if (datos.habilidades && datos.habilidades.trim()) {
        // Compatibilidad con formato antiguo
        verificarEspacio(25);
        crearEtiquetaSeccion(labels.skills, yPos);
        yPos += 12;
        
        const habilidades = datos.habilidades.split(',').map(h => h.trim()).filter(h => h);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colorTexto);
        
        let xPosHab = margen;
        let lineaActual = yPos;
        
        habilidades.forEach((hab, index) => {
            const anchoHab = doc.getTextWidth(hab + ' • ');
            
            if (xPosHab + anchoHab > pageWidth - margen) {
                lineaActual += 5;
                xPosHab = margen;
                verificarEspacio(10);
            }
            
            doc.text(hab, xPosHab, lineaActual);
            xPosHab += anchoHab;
            
            if (index < habilidades.length - 1) {
                doc.setTextColor(150, 150, 150);
                doc.text('•', xPosHab - 5, lineaActual);
                doc.setTextColor(...colorTexto);
            }
        });
        yPos = lineaActual + 10;
    }

    // HABILIDADES BLANDAS
    if (datos.habilidadesBlandas && datos.habilidadesBlandas.trim()) {
        verificarEspacio(25);
        crearEtiquetaSeccion(labels.softSkills, yPos);
        yPos += 12;
        
        const habilidadesBlandas = datos.habilidadesBlandas.split(',').map(h => h.trim()).filter(h => h);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colorTexto);
        
        let xPosHab = margen;
        let lineaActual = yPos;
        
        habilidadesBlandas.forEach((hab, index) => {
            const anchoHab = doc.getTextWidth(hab + ' • ');
            
            if (xPosHab + anchoHab > pageWidth - margen) {
                lineaActual += 5;
                xPosHab = margen;
                verificarEspacio(10);
            }
            
            doc.text(hab, xPosHab, lineaActual);
            xPosHab += anchoHab;
            
            if (index < habilidadesBlandas.length - 1) {
                doc.setTextColor(150, 150, 150);
                doc.text('•', xPosHab - 5, lineaActual);
                doc.setTextColor(...colorTexto);
            }
        });
        yPos = lineaActual + 10;
    }

    // IDIOMAS
    if (datos.idiomas && datos.idiomas.length > 0) {
        verificarEspacio(25);
        crearEtiquetaSeccion(labels.languages, yPos);
        yPos += 12;
        
        datos.idiomas.forEach(idioma => {
            verificarEspacio(10);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...colorTexto);
            doc.text(idioma.idioma, margen, yPos);
            
            doc.setFontSize(9);
            doc.setFont('helvetica', 'italic');
            const nivelWidth = doc.getTextWidth(idioma.nivel);
            doc.text(idioma.nivel, pageWidth - margen - nivelWidth, yPos);
            yPos += 7;
        });
        yPos += 3;
    }

    // PROYECTOS
    if (datos.proyectos && datos.proyectos.length > 0 && datos.proyectos.some(p => p.nombre)) {
        verificarEspacio(25);
        crearEtiquetaSeccion(labels.projects, yPos);
        yPos += 12;
        
        datos.proyectos.forEach(proyecto => {
            if (!proyecto.nombre) return;
            
            verificarEspacio(20);
            
            // Nombre del proyecto
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...colorTexto);
            doc.text(proyecto.nombre, margen, yPos);
            yPos += 5;
            
            // URL si existe
            if (proyecto.url) {
                doc.setFontSize(8);
                doc.setFont('helvetica', 'normal');
                doc.setTextColor(100, 100, 255);
                doc.text(proyecto.url, margen, yPos);
                yPos += 5;
            }
            
            // Descripción
            if (proyecto.descripcion) {
                doc.setFontSize(9);
                doc.setFont('helvetica', 'normal');
                doc.setTextColor(...colorTexto);
                const descLineas = doc.splitTextToSize(proyecto.descripcion, anchoUtil);
                descLineas.forEach(linea => {
                    verificarEspacio(10);
                    doc.text(linea, margen, yPos);
                    yPos += 5;
                });
            }
            
            // Tecnologías
            if (proyecto.tecnologias) {
                doc.setFontSize(8);
                doc.setFont('helvetica', 'italic');
                doc.setTextColor(100, 100, 100);
                doc.text('Tech: ' + proyecto.tecnologias, margen, yPos);
                yPos += 7;
            }
            
            yPos += 3;
        });
    }
    
    // CERTIFICACIONES (si existen)
    if (datos.certificaciones && datos.certificaciones.trim()) {
        verificarEspacio(25);
        crearEtiquetaSeccion(labels.certifications, yPos);
        yPos += 12;
        
        const certificaciones = datos.certificaciones.split('\n').filter(c => c.trim());
        certificaciones.forEach(cert => {
            verificarEspacio(10);
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...colorTexto);
            doc.text('• ' + cert.trim(), margen, yPos);
            yPos += 5;
        });
    }
    
    // Guardar PDF con nombre personalizado
    const nombreLimpio = datos.nombre.replace(/\s+/g, '_');
    const langSuffix = pdfLanguage.toUpperCase();
    const nombreArchivo = `CV_${nombreLimpio}_${langSuffix}_${selectedStyle}.pdf`;
    doc.save(nombreArchivo);
}
