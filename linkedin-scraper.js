// LinkedIn Profile Scraper - Cliente
// Nota: LinkedIn no tiene API pública. Esta solución usa proxies o servicios alternativos

class LinkedInImporter {
    constructor() {
        this.proxyServices = [
            {
                name: 'RapidAPI - LinkedIn Profile',
                endpoint: 'https://linkedin-data-api.p.rapidapi.com/get-profile-data-by-url',
                requiresKey: true
            },
            {
                name: 'ScraperAPI',
                endpoint: 'https://api.scraperapi.com/',
                requiresKey: true
            },
            {
                name: 'ProxyCrawl',
                endpoint: 'https://api.proxycrawl.com/',
                requiresKey: true
            }
        ];
    }

    // Importar usando RapidAPI (requiere API key)
    async importFromRapidAPI(linkedinUrl, apiKey) {
        const url = 'https://linkedin-data-api.p.rapidapi.com/get-profile-data-by-url';
        
        const options = {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': apiKey,
                'X-RapidAPI-Host': 'linkedin-data-api.p.rapidapi.com'
            }
        };

        try {
            const response = await fetch(`${url}?url=${encodeURIComponent(linkedinUrl)}`, options);
            
            if (!response.ok) {
                throw new Error(`Error: ${response.status}`);
            }

            const data = await response.json();
            return this.parseLinkedInData(data);
        } catch (error) {
            console.error('Error fetching LinkedIn data:', error);
            throw error;
        }
    }

    // Alternativa: Usar LinkedIn Voyager API (no oficial, puede dejar de funcionar)
    async importFromVoyagerAPI(linkedinUrl) {
        // Esta API requiere estar autenticado en LinkedIn
        // Solo funciona si el usuario ya está logueado en LinkedIn en el mismo navegador
        
        const publicIdentifier = this.extractPublicIdentifier(linkedinUrl);
        if (!publicIdentifier) {
            throw new Error('URL de LinkedIn inválida');
        }

        try {
            // Intentar obtener datos del perfil público
            const voyagerUrl = `https://www.linkedin.com/voyager/api/identity/profiles/${publicIdentifier}/profileView`;
            
            const response = await fetch(voyagerUrl, {
                credentials: 'include', // Incluir cookies de sesión
                headers: {
                    'Accept': 'application/vnd.linkedin.normalized+json+2.1',
                    'csrf-token': this.getLinkedInCsrfToken()
                }
            });

            if (!response.ok) {
                throw new Error('No se pudo acceder al perfil. Asegúrate de estar logueado en LinkedIn.');
            }

            const data = await response.json();
            return this.parseVoyagerData(data);
        } catch (error) {
            console.error('Error con Voyager API:', error);
            throw error;
        }
    }

    // Extraer identificador público de la URL
    extractPublicIdentifier(url) {
        const match = url.match(/linkedin\.com\/in\/([^\/\?]+)/);
        return match ? match[1] : null;
    }

    // Obtener CSRF token de LinkedIn (si está logueado)
    getLinkedInCsrfToken() {
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            const [name, value] = cookie.trim().split('=');
            if (name === 'JSESSIONID') {
                return value.replace(/"/g, '');
            }
        }
        return '';
    }

    // Parsear datos de RapidAPI
    parseLinkedInData(data) {
        return {
            nombre: data.name || data.firstName + ' ' + data.lastName || '',
            titular: data.headline || '',
            ubicacion: data.location || '',
            email: '', // No disponible en APIs públicas
            telefono: '',
            linkedin: data.url || '',
            portfolio: data.websites?.[0] || '',
            resumen: data.summary || '',
            experiencias: (data.experience || []).map(exp => ({
                cargo: exp.title || '',
                empresa: exp.company?.name || '',
                fechaInicio: exp.startDate ? `${exp.startDate.month || ''}/${exp.startDate.year || ''}` : '',
                fechaFin: exp.endDate ? `${exp.endDate.month || ''}/${exp.endDate.year || ''}` : 'Actualidad',
                descripcion: exp.description || ''
            })),
            educacion: (data.education || []).map(edu => ({
                titulo: edu.degreeName || '',
                institucion: edu.schoolName || '',
                fechaInicio: edu.startDate?.year || '',
                fechaFin: edu.endDate?.year || ''
            })),
            habilidades: (data.skills || []).map(s => s.name).join(', '),
            idiomas: (data.languages || []).map(lang => ({
                idioma: lang.name || '',
                nivel: lang.proficiency || 'Intermedio'
            })),
            proyectos: (data.projects || []).map(proj => ({
                nombre: proj.title || '',
                url: proj.url || '',
                descripcion: proj.description || '',
                tecnologias: ''
            })),
            certificaciones: (data.certifications || []).map(cert => cert.name).join('\n')
        };
    }

    // Parsear datos de Voyager API
    parseVoyagerData(data) {
        const profile = data.profile || data;
        
        return {
            nombre: `${profile.firstName || ''} ${profile.lastName || ''}`.trim(),
            titular: profile.headline || '',
            ubicacion: profile.locationName || '',
            email: '',
            telefono: '',
            linkedin: `https://linkedin.com/in/${profile.publicIdentifier}`,
            portfolio: '',
            resumen: profile.summary || '',
            experiencias: [],
            educacion: [],
            habilidades: '',
            idiomas: [],
            proyectos: [],
            certificaciones: ''
        };
    }

    // Método principal: intentar múltiples estrategias
    async importFromLinkedIn(linkedinUrl, apiKey = null) {
        // Validar URL
        if (!linkedinUrl.includes('linkedin.com/in/')) {
            throw new Error('URL de LinkedIn inválida. Debe ser del formato: https://linkedin.com/in/tu-perfil');
        }

        // Estrategia 1: Si tiene API key de RapidAPI
        if (apiKey) {
            try {
                console.log('Intentando con RapidAPI...');
                return await this.importFromRapidAPI(linkedinUrl, apiKey);
            } catch (error) {
                console.warn('RapidAPI falló:', error.message);
            }
        }

        // Estrategia 2: Intentar con Voyager API (requiere estar logueado)
        try {
            console.log('Intentando con Voyager API...');
            return await this.importFromVoyagerAPI(linkedinUrl);
        } catch (error) {
            console.warn('Voyager API falló:', error.message);
        }

        // Si todo falla, mostrar opciones al usuario
        throw new Error('No se pudo importar automáticamente. Opciones disponibles:\n\n' +
            '1. Obtén una API key gratuita de RapidAPI (https://rapidapi.com/rockapis-rockapis-default/api/linkedin-data-api)\n' +
            '2. Usa la importación manual (copia y pega desde tu perfil)\n' +
            '3. Descarga tus datos desde LinkedIn y usa importación de archivo');
    }
}

// Exportar para uso en la aplicación
window.LinkedInImporter = LinkedInImporter;
