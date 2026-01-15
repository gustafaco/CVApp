# 📄 MiCVPro - Versión Simple

Generador de CV profesional - **100% sin instalación, funciona directo en el navegador**

## ✨ Características

- ✅ **Sin instalación** - Solo abre `index.html` en tu navegador
- ✅ **Sin backend** - Todo funciona localmente en tu navegador
- ✅ **Guardado automático** - Tus datos se guardan en localStorage
- ✅ **Multi-idioma** - Interfaz en Español, Inglés y Francés
- ✅ **Generación de PDF** - Genera CVs profesionales en PDF
- ✅ **4 estilos de PDF** - Turquesa, Azul Oscuro, Negro, Minimalista
- ✅ **Importar/Exportar** - JSON, CSV, y desde LinkedIn
- ✅ **Traducción automática** - Genera PDFs en diferentes idiomas
- ✅ **Responsive** - Funciona en desktop, tablet y móvil

## 🚀 Inicio Rápido

1. **Abre el archivo:**
   ```
   Haz doble clic en index.html
   ```

2. **Completa tu información:**
   - Información personal
   - Experiencia profesional
   - Educación
   - Habilidades
   - Idiomas
   - Proyectos

3. **Genera tu PDF:**
   - Selecciona el estilo que prefieras
   - Elige el idioma del PDF
   - Haz clic en "Generar PDF"

¡Eso es todo! No necesitas instalar nada más.

## 📥 Importar Datos

### Desde LinkedIn (Recomendado)

**Opción A: Con API (Automático)**
1. Haz clic en "🔗 Importar desde URL de LinkedIn"
2. Ingresa la URL de tu perfil
3. (Opcional) Ingresa tu API key de RapidAPI
4. Ver guía completa: [API-LINKEDIN-GUIDE.md](../CvApp/API-LINKEDIN-GUIDE.md)

**Opción B: Manual**
1. Haz clic en "📥 Importar desde JSON/CSV/LinkedIn"
2. Sigue el asistente guiado
3. Copia y pega desde tu perfil de LinkedIn

### Desde Archivo

- **JSON**: Exporta/importa todos tus datos
- **CSV**: Compatible con Excel
- **ZIP**: Exportación oficial de LinkedIn

## 🎨 Estilos de PDF Disponibles

1. **Turquesa Moderno** - Profesional y moderno
2. **Azul Oscuro** - Elegante y corporativo
3. **Negro Profesional** - Clásico y serio
4. **Minimalista Blanco** - Limpio y simple

## 🌐 Idiomas Soportados

### Interfaz
- 🇪🇸 Español
- 🇬🇧 Inglés
- 🇫🇷 Francés

### PDFs
Genera tu CV en cualquiera de los 3 idiomas, sin importar el idioma de la interfaz.

## 💾 Almacenamiento

Todos tus datos se guardan automáticamente en **localStorage** de tu navegador:

- ✅ **Privado**: Solo tú tienes acceso
- ✅ **Sin internet**: Funciona offline
- ✅ **Persistente**: Los datos permanecen hasta que los borres

**Nota**: Si borras los datos del navegador, se perderán tus CVs. Exporta regularmente a JSON como respaldo.

## 📁 Estructura de Archivos

```
CvApp-Simple/
│
├── index.html              # Página principal
├── styles.css              # Estilos de la aplicación
├── app.js                  # Lógica principal
├── linkedin-scraper.js     # Importación de LinkedIn
└── README.md              # Esta guía
```

## 🔒 Privacidad y Seguridad

- ✅ **100% local**: Ningún dato se envía a servidores externos
- ✅ **Sin tracking**: No recopilamos ninguna información
- ✅ **Sin cookies**: Solo localStorage para tus datos
- ✅ **Sin registro**: No necesitas crear cuenta
- ✅ **Open source**: Código completamente auditable

## 📤 Exportar Datos

### Formato JSON (Recomendado)
- Contiene todos tus datos
- Fácil de importar de nuevo
- Respaldo completo

### Formato CSV
- Compatible con Excel/Google Sheets
- Editable en hojas de cálculo
- Solo datos básicos

### PDF
- CV final formateado
- Listo para enviar
- 4 estilos profesionales

## 💡 Consejos de Uso

### Optimiza tu CV
- Usa verbos de acción en descripciones
- Cuantifica logros (números, porcentajes)
- Enfócate en logros, no solo responsabilidades
- Adapta tu CV a cada puesto

### Mejores Prácticas
- Guarda regularmente (Ctrl+S también funciona)
- Exporta un JSON de respaldo
- Genera PDFs en varios idiomas
- Prueba diferentes estilos de PDF

### LinkedIn Import
- Mantén tu LinkedIn actualizado antes de importar
- Revisa los datos después de importar
- Completa información faltante (email, teléfono)

## ❓ Preguntas Frecuentes

### ¿Necesito internet?
Solo para:
- Cargar fuentes de Google
- Traducir a otros idiomas
- Importar desde LinkedIn con API

Todo lo demás funciona offline.

### ¿Se guardan mis datos automáticamente?
Sí, cada vez que haces un cambio, se guardan en localStorage.

### ¿Puedo usar esto en varios dispositivos?
Los datos se guardan por navegador y dispositivo. Para sincronizar:
1. Exporta a JSON en dispositivo A
2. Importa el JSON en dispositivo B

### ¿Es gratis?
Sí, 100% gratis y sin anuncios.

### ¿Puedo modificar el código?
Sí, es open source. Modifica lo que quieras.

### ¿Funciona en móvil?
Sí, la interfaz es responsive. Pero se recomienda desktop para mejor experiencia.

## 🆚 Diferencias con Versión Completa

| Característica | Simple | Completa |
|----------------|--------|----------|
| Backend | ❌ | ✅ |
| Base de datos | ❌ | ✅ MongoDB |
| Login/Registro | ❌ | ✅ |
| Google OAuth | ❌ | ✅ |
| Sync entre dispositivos | ❌ | ✅ |
| Requiere instalación | ❌ | ✅ Node.js |
| Guardado local | ✅ | ✅ |
| Generación PDF | ✅ | ✅ |
| Import LinkedIn | ✅ | ✅ |
| Multi-idioma | ✅ | ✅ |

**Usa la versión Simple si:**
- Quieres algo que funcione inmediatamente
- No necesitas sincronizar entre dispositivos
- Prefieres no instalar nada
- Valoras la privacidad (todo local)

**Usa la versión Completa si:**
- Quieres acceder desde múltiples dispositivos
- Necesitas login con Google
- Quieres backup en la nube
- No te importa instalar Node.js

## 🔄 Migrar a Versión Completa

Si decides usar la versión completa después:

1. **Exporta tus datos:**
   ```
   Clic en "💾 Exportar datos" → Guardar JSON
   ```

2. **Instala la versión completa:**
   ```
   Ver: ../CvApp/README.md
   ```

3. **Importa tus datos:**
   ```
   En versión completa: "📥 Importar" → Selecciona tu JSON
   ```

## 🛠️ Solución de Problemas

### El PDF no se genera
- Verifica que todos los campos requeridos estén completos
- Revisa la consola del navegador (F12) por errores
- Asegúrate de tener conexión a internet (para jsPDF CDN)

### Los datos no se guardan
- Verifica que el navegador permita localStorage
- No uses modo incógnito (los datos se borran al cerrar)
- Revisa que no esté lleno el localStorage (límite ~5-10MB)

### La importación de LinkedIn falla
- Verifica tu API key si usas una
- Comprueba que la URL de LinkedIn sea correcta
- Usa la importación manual como alternativa

### Caracteres raros en el PDF
- Asegúrate de que el texto no tenga emojis complejos
- Verifica que las fuentes estén cargando correctamente

## 📞 Soporte

Para reportar problemas o sugerencias:
- Revisa esta guía completa
- Verifica la consola del navegador (F12)
- Exporta tu JSON como respaldo antes de hacer cambios

## 📜 Licencia

Este proyecto es de código abierto y gratuito para uso personal y comercial.

## 🚀 Versión

**v1.0.0** - Diciembre 2025

---

**¡Gracias por usar MiCVPro!** 🎉

Para la versión completa con backend y base de datos: `../CvApp/`
