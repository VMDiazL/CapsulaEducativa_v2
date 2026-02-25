// --- Variables Globales ---
let quizResponses = {};
let evaluacionFormativaRespuestas = {};

// --- Navegación y Progreso ---
function showSection(sectionId) {
    // Remover clase active de todas las secciones
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    
    const currentSection = document.getElementById(sectionId);
    if (currentSection) {
        currentSection.classList.add('active');
    } else {
        console.error("showSection: No se encontró la sección con ID:", sectionId);
        return;
    }
    
    // Remover clase active de todos los items del menú
    document.querySelectorAll('.floating-menu ul li a').forEach(link => {
        link.classList.remove('active');
    });

    // Agregar clase active al enlace correspondiente del menú
    const activeLink = document.querySelector(`.floating-menu ul li a[href="#${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    updateProgress();

    const floatingMenu = document.getElementById('floatingMenu');
    if (floatingMenu) {
        if (sectionId !== 'formulario') {
            floatingMenu.style.display = 'block';
        } else {
            floatingMenu.style.display = 'none';
        }
    }

    // Pausar video local al salir de 'desarrollo'
    if (sectionId !== 'desarrollo') {
        const video = document.getElementById('localVideo');
        if (video) {
            video.pause();
        }
    }

    // Poblar certificado cuando se navega a esa sección
    if (sectionId === 'certificado') {
        if (typeof populateCertificate === 'function') {
            try { populateCertificate(); } catch (e) { console.error('Error al poblar certificado', e); }
        }
    }

    // Scroll to top al cambiar de sección
    window.scrollTo(0, 0);
}

function updateProgress() {
    const progressBar = document.getElementById('progress');
    if (!progressBar) return;

    const sections = document.querySelectorAll('.section');
    const activeSection = document.querySelector('.section.active');
    if (!activeSection) return;

    const activeIndex = Array.from(sections).findIndex(section => section.id === activeSection.id);
    const progress = ((activeIndex + 1) / sections.length) * 100;
    
    progressBar.style.width = progress + '%';
    progressBar.setAttribute('aria-valuenow', progress);
}

// --- Formulario de Ingreso ---
if (document.getElementById('userForm')) {
    document.getElementById('userForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        let isValid = true;

        const nombreError = document.getElementById('nombre-error');
        if (!nombre) {
            nombreError.textContent = 'El nombre es obligatorio.';
            nombreError.style.display = 'block';
            isValid = false;
        } else {
            nombreError.style.display = 'none';
        }

        const correoError = document.getElementById('correo-error');
        if (!correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            correoError.textContent = 'Ingrese un correo válido.';
            correoError.style.display = 'block';
            isValid = false;
        } else {
            correoError.style.display = 'none';
        }

        if (isValid) {
            localStorage.setItem('userName', nombre);
            localStorage.setItem('userEmail', correo);
            showSection('portada');
        }
    });
}

// --- Funciones Utilitarias ---
function clearLocalStorage() {
    if (confirm('¿Estás seguro de que deseas borrar todos tus datos y progreso?')) {
        localStorage.clear();
        quizResponses = {};
        evaluacionFormativaRespuestas = {};
        location.reload();
    }
}

function openChatbot() {
    window.open('https://chatgpt.com/share/6851af98-8edc-8009-b480-dfbbf507bea7', '_blank');
}

// --- NUEVAS FUNCIONES ---

// Guardar Expectativas (Introducción)
function guardarExpectativas() {
    const expectativas = document.getElementById('expectativas').value.trim();
    const mensaje = document.getElementById('expectativas-guardadas');
    
    if (!expectativas) {
        mensaje.textContent = 'Por favor, escribe tus expectativas.';
        mensaje.style.background = 'rgba(255, 99, 71, 0.2)';
        mensaje.style.borderColor = '#FF6347';
        mensaje.style.display = 'block';
        return;
    }
    
    localStorage.setItem('expectativas', expectativas);
    mensaje.textContent = '✅ Expectativas guardadas exitosamente.';
    mensaje.style.background = 'rgba(50, 205, 50, 0.2)';
    mensaje.style.borderColor = '#32CD32';
    mensaje.style.display = 'block';
    
    setTimeout(() => {
        mensaje.style.display = 'none';
    }, 3000);
}

// Guardar Activación
function guardarActivacion() {
    const q1 = document.getElementById('activacion-q1').value.trim();
    const q2 = document.getElementById('activacion-q2').value.trim();
    const q3 = document.getElementById('activacion-q3').value.trim();
    const mensaje = document.getElementById('activacion-mensaje');
    
    if (!q1 || !q2 || !q3) {
        mensaje.textContent = '⚠️ Por favor, responde todas las preguntas.';
        mensaje.style.background = 'rgba(255, 99, 71, 0.2)';
        mensaje.style.borderColor = '#FF6347';
        mensaje.style.display = 'block';
        return;
    }
    
    const activacion = { q1, q2, q3 };
    localStorage.setItem('activacion', JSON.stringify(activacion));
    
    mensaje.textContent = '✅ Respuestas de activación guardadas.';
    mensaje.style.background = 'rgba(50, 205, 50, 0.2)';
    mensaje.style.borderColor = '#32CD32';
    mensaje.style.display = 'block';
    
    setTimeout(() => {
        mensaje.style.display = 'none';
    }, 3000);
}

// Toggle Accordion
function toggleAccordion(id) {
    const content = document.getElementById(id);
    if (content) {
        content.style.display = content.style.display === 'none' ? 'block' : 'none';
    }
}

// Toggle Element
function toggleElement(id) {
    const element = document.getElementById(id);
    if (element) {
        element.style.display = element.style.display === 'none' ? 'block' : 'none';
    }
}

// Guardar Práctica
function guardarPractica() {
    const entidades = document.getElementById('practica-entidades').value.trim();
    const relaciones = document.getElementById('practica-relaciones').value.trim();
    const atributos = document.getElementById('practica-atributos').value.trim();
    const mensaje = document.getElementById('practica-mensaje');
    
    if (!entidades || !relaciones || !atributos) {
        mensaje.textContent = '⚠️ Por favor, completa todos los campos.';
        mensaje.style.background = 'rgba(255, 99, 71, 0.2)';
        mensaje.style.borderColor = '#FF6347';
        mensaje.style.display = 'block';
        return;
    }
    
    const practica = { entidades, relaciones, atributos };
    localStorage.setItem('practica', JSON.stringify(practica));
    
    mensaje.textContent = '✅ Ejercicio práctico guardado exitosamente.';
    mensaje.style.background = 'rgba(50, 205, 50, 0.2)';
    mensaje.style.borderColor = '#32CD32';
    mensaje.style.display = 'block';
    
    setTimeout(() => {
        mensaje.style.display = 'none';
    }, 3000);
}

// Guardar Caso Práctico
function guardarCasoPractico() {
    const entidades = document.getElementById('caso-entidades').value.trim();
    const atributos = document.getElementById('caso-atributos').value.trim();
    const relaciones = document.getElementById('caso-relaciones').value.trim();
    const normalizacion = document.getElementById('caso-normalizacion').value.trim();
    const mensaje = document.getElementById('caso-mensaje');
    
    if (!entidades || !atributos || !relaciones || !normalizacion) {
        mensaje.textContent = '⚠️ Por favor, completa todos los pasos del análisis.';
        mensaje.style.background = 'rgba(255, 99, 71, 0.2)';
        mensaje.style.borderColor = '#FF6347';
        mensaje.style.display = 'block';
        return;
    }
    
    const caso = { entidades, atributos, relaciones, normalizacion };
    localStorage.setItem('casoPractico', JSON.stringify(caso));
    
    mensaje.textContent = '✅ Análisis del caso práctico guardado exitosamente.';
    mensaje.style.background = 'rgba(50, 205, 50, 0.2)';
    mensaje.style.borderColor = '#32CD32';
    mensaje.style.display = 'block';
    
    setTimeout(() => {
        mensaje.style.display = 'none';
    }, 3000);
}

// Calcular Autoevaluación
function calcularAutoevaluacion() {
    let total = 0;
    let count = 0;
    
    for (let i = 1; i <= 5; i++) {
        const selected = document.querySelector(`input[name="auto-q${i}"]:checked`);
        if (selected) {
            total += parseInt(selected.value);
            count++;
        }
    }
    
    if (count < 5) {
        alert('Por favor, responde todas las preguntas de autoevaluación.');
        return;
    }
    
    const promedio = total / 5;
    const porcentaje = (promedio / 4) * 100;
    
    const resultado = document.getElementById('autoevaluacion-resultado');
    const puntaje = document.getElementById('autoevaluacion-puntaje');
    const nivel = document.getElementById('autoevaluacion-nivel');
    const recomendaciones = document.getElementById('autoevaluacion-recomendaciones');
    
    puntaje.textContent = `Puntaje: ${promedio.toFixed(1)} / 4.0 (${porcentaje.toFixed(0)}%)`;
    
    let nivelTexto = '';
    let recomendacionesTexto = '';
    
    if (promedio >= 3.5) {
        nivelTexto = '🌟 Excelente - Dominas muy bien los conceptos';
        recomendacionesTexto = '<p><strong>Sugerencias:</strong> Estás listo para profundizar en temas avanzados como optimización de consultas, diseño de datawarehouses o bases de datos NoSQL.</p>';
    } else if (promedio >= 3.0) {
        nivelTexto = '✅ Bueno - Tienes una comprensión sólida';
        recomendacionesTexto = '<p><strong>Sugerencias:</strong> Practica más con casos reales y refuerza los conceptos de normalización y diseño físico.</p>';
    } else if (promedio >= 2.0) {
        nivelTexto = '⚠️ Regular - Necesitas reforzar algunos conceptos';
        recomendacionesTexto = '<p><strong>Sugerencias:</strong> Revisa nuevamente el material sobre diseño conceptual y lógico. Practica con ejercicios simples antes de pasar a casos complejos.</p>';
    } else {
        nivelTexto = '📚 Insuficiente - Requiere más estudio';
        recomendacionesTexto = '<p><strong>Sugerencias:</strong> Te recomendamos revisar todo el material desde el inicio. Solicita ayuda al instructor y practica con ejemplos básicos.</p>';
    }
    
    nivel.textContent = nivelTexto;
    recomendaciones.innerHTML = recomendacionesTexto;
    
    resultado.style.display = 'block';
    
    // Guardar autoevaluación
    const autoeval = { promedio, porcentaje, nivel: nivelTexto };
    localStorage.setItem('autoevaluacion', JSON.stringify(autoeval));
}

// Guardar Autoevaluación Completa
function guardarAutoevaluacion() {
    const reflexion = document.getElementById('auto-reflexion').value.trim();
    const mensaje = document.getElementById('auto-mensaje');
    
    if (!reflexion) {
        mensaje.textContent = '⚠️ Por favor, completa tu reflexión personal.';
        mensaje.style.background = 'rgba(255, 99, 71, 0.2)';
        mensaje.style.borderColor = '#FF6347';
        mensaje.style.display = 'block';
        return;
    }
    
    // Obtener respuestas de autoevaluación
    let respuestas = {};
    let total = 0;
    let count = 0;
    
    for (let i = 1; i <= 5; i++) {
        const selected = document.querySelector(`input[name="auto-q${i}"]:checked`);
        if (selected) {
            respuestas[`q${i}`] = selected.value;
            total += parseInt(selected.value);
            count++;
        }
    }
    
    // Calcular nivel si hay respuestas
    let nivelCalculado = 'No calculado';
    let promedio = 0;
    let porcentaje = 0;
    
    if (count === 5) {
        promedio = total / 5;
        porcentaje = (promedio / 4) * 100;
        
        if (promedio >= 3.5) {
            nivelCalculado = '🌟 Excelente - Dominas muy bien los conceptos';
        } else if (promedio >= 3.0) {
            nivelCalculado = '✅ Bueno - Tienes una comprensión sólida';
        } else if (promedio >= 2.0) {
            nivelCalculado = '⚠️ Regular - Necesitas reforzar algunos conceptos';
        } else {
            nivelCalculado = '📚 Insuficiente - Requiere más estudio';
        }
    }
    
    const autoeval = {
        respuestas,
        reflexion,
        promedio,
        porcentaje,
        nivelCalculado,
        fecha: new Date().toISOString()
    };
    
    localStorage.setItem('autoevaluacionCompleta', JSON.stringify(autoeval));
    
    mensaje.textContent = '✅ Autoevaluación guardada exitosamente.';
    mensaje.style.background = 'rgba(50, 205, 50, 0.2)';
    mensaje.style.borderColor = '#32CD32';
    mensaje.style.display = 'block';
    
    setTimeout(() => {
        mensaje.style.display = 'none';
    }, 3000);
}

// Evaluación Formativa
const respuestasFormativas = {
    1: ['doctores', 'pacientes', 'citas', 'medicamentos'],
    2: 'c',
    3: 'c',
    4: 'b',
    5: 'b'
};

function verificarFormativa(num) {
    const feedback = document.getElementById(`ef-feedback-${num}`);
    let correcto = false;
    
    if (num === 1) {
        // Pregunta de checkbox múltiple
        const checkboxes = document.querySelectorAll('input[name="ef-q1"]:checked');
        const seleccionados = Array.from(checkboxes).map(cb => cb.value);
        const correctas = respuestasFormativas[1];
        
        correcto = seleccionados.length === correctas.length && 
                   seleccionados.every(val => correctas.includes(val));
        
        if (correcto) {
            feedback.style.background = 'rgba(50, 205, 50, 0.2)';
            feedback.style.color = '#32CD32';
            feedback.innerHTML = '✅ <strong>Correcto!</strong> Todas son entidades principales en un sistema hospitalario.';
        } else {
            feedback.style.background = 'rgba(255, 99, 71, 0.2)';
            feedback.style.color = '#FF6347';
            feedback.innerHTML = '❌ <strong>Incorrecto.</strong> Las entidades principales son: Doctores, Pacientes, Citas Médicas y Medicamentos. Los diagnósticos son atributos de las citas.';
        }
    } else {
        // Preguntas de radio
        const selected = document.querySelector(`input[name="ef-q${num}"]:checked`);
        
        if (!selected) {
            feedback.style.background = 'rgba(255, 215, 0, 0.2)';
            feedback.style.color = '#FFD700';
            feedback.innerHTML = '⚠️ Por favor, selecciona una respuesta.';
            feedback.style.display = 'block';
            return;
        }
        
        correcto = selected.value === respuestasFormativas[num];
        
        const feedbackTextos = {
            2: {
                correcto: '✅ <strong>Correcto!</strong> La tabla tiene dependencias transitivas porque nombre_curso y profesor_curso dependen de id_curso, no directamente de la clave primaria.',
                incorrecto: '❌ <strong>Incorrecto.</strong> El problema es que hay dependencias transitivas (3FN). Los atributos del curso dependen de id_curso, no de id_alumno.'
            },
            3: {
                correcto: '✅ <strong>Correcto!</strong> Es una relación N:M (muchos a muchos) que requiere una tabla intermedia como INSCRIPCION.',
                incorrecto: '❌ <strong>Incorrecto.</strong> Es una relación N:M porque un estudiante puede tomar múltiples cursos y un curso puede tener múltiples estudiantes.'
            },
            4: {
                correcto: '✅ <strong>Correcto!</strong> Las claves foráneas aseguran que las relaciones entre tablas sean válidas y mantienen la integridad referencial.',
                incorrecto: '❌ <strong>Incorrecto.</strong> Las claves foráneas mantienen la integridad referencial, asegurando que las referencias entre tablas sean válidas.'
            },
            5: {
                correcto: '✅ <strong>Correcto!</strong> La definición de tipos de datos específicos (VARCHAR(50), INT, etc.) pertenece al diseño lógico, no al conceptual.',
                incorrecto: '❌ <strong>Incorrecto.</strong> Los tipos de datos específicos se definen en el diseño lógico. El diseño conceptual trabaja con entidades y relaciones de alto nivel.'
            }
        };
        
        if (correcto) {
            feedback.style.background = 'rgba(50, 205, 50, 0.2)';
            feedback.style.color = '#32CD32';
            feedback.innerHTML = feedbackTextos[num].correcto;
        } else {
            feedback.style.background = 'rgba(255, 99, 71, 0.2)';
            feedback.style.color = '#FF6347';
            feedback.innerHTML = feedbackTextos[num].incorrecto;
        }
    }
    
    feedback.style.display = 'block';
    
    // Guardar respuesta
    evaluacionFormativaRespuestas[`q${num}`] = correcto;
    localStorage.setItem('evaluacionFormativa', JSON.stringify(evaluacionFormativaRespuestas));
}

function mostrarResumenFormativa() {
    const respuestas = JSON.parse(localStorage.getItem('evaluacionFormativa') || '{}');
    const total = Object.keys(respuestas).length;
    
    if (total === 0) {
        alert('Por favor, responde al menos una pregunta antes de ver el resumen.');
        return;
    }
    
    const correctas = Object.values(respuestas).filter(r => r === true).length;
    const porcentaje = (correctas / total) * 100;
    
    const resumen = document.getElementById('eval-formativa-resumen');
    const texto = document.getElementById('ef-resumen-texto');
    const consejo = document.getElementById('ef-resumen-consejo');
    
    texto.textContent = `Has respondido ${total} preguntas, con ${correctas} correctas (${porcentaje.toFixed(0)}%)`;
    
    let consejoTexto = '';
    if (porcentaje >= 80) {
        consejoTexto = '🌟 ¡Excelente trabajo! Estás listo para la evaluación final.';
        consejo.style.color = '#32CD32';
    } else if (porcentaje >= 60) {
        consejoTexto = '✅ Buen desempeño. Revisa los temas donde tuviste dificultades antes de la evaluación final.';
        consejo.style.color = '#FFD700';
    } else {
        consejoTexto = '📚 Te recomendamos revisar el material nuevamente antes de continuar a la evaluación final.';
        consejo.style.color = '#FF6347';
    }
    
    consejo.textContent = consejoTexto;
    resumen.style.display = 'block';
    
    // Guardar resumen de evaluación formativa
    const resumenFormativa = {
        totalPreguntas: total,
        correctas: correctas,
        porcentaje: porcentaje.toFixed(0),
        consejo: consejoTexto,
        fecha: new Date().toISOString()
    };
    
    localStorage.setItem('evaluacionFormativaResumen', JSON.stringify(resumenFormativa));
}

// --- Evaluación Final (original mejorado) ---
if (document.getElementById('finalQuizForm')) {
    document.getElementById('finalQuizForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const correctAnswers = {
            q1: 'b', q2: 'b', q3: 'b', q4: 'b', q5: 'b',
            q6: 'a', q7: 'c', q8: 'b', q9: 'b', q10: 'c'
        };
        
        const questionLabels = {
            q1: '¿Qué representa una entidad en un modelo ER?',
            q2: '¿Cuál es el objetivo principal de la normalización?',
            q3: 'Una relación 1:N significa:',
            q4: '¿Qué fase viene después del diseño conceptual?',
            q5: '¿Qué es una clave primaria?',
            q6: 'La 1FN requiere:',
            q7: '¿Qué tipo de relación requiere una tabla intermedia?',
            q8: 'El diseño físico incluye:',
            q9: 'Una clave foránea sirve para:',
            q10: '¿Qué problema soluciona la 3FN?'
        };
        
        let score = 0;
        let responses = {};
        
        for (let i = 1; i <= 10; i++) {
            const qName = `q${i}`;
            const selected = document.querySelector(`input[name="${qName}"]:checked`);
            const answer = selected ? selected.value : null;
            const correct = answer === correctAnswers[qName];
            
            if (correct) score++;
            
            responses[qName] = {
                question: questionLabels[qName],
                answer: answer,
                correct: correct,
                expected: correctAnswers[qName]
            };
        }
        
        const percentage = (score / 10) * 100;
        localStorage.setItem('finalScore', percentage);
        localStorage.setItem('finalQuizResponses', JSON.stringify(responses));
        
        const feedback = document.getElementById('quizFeedback');
        feedback.innerHTML = '';
        
        const resultHeader = document.createElement('h3');
        resultHeader.textContent = `Resultado: ${score}/10 (${percentage}%)`;
        resultHeader.style.color = percentage >= 70 ? '#32CD32' : '#FF6347';
        feedback.appendChild(resultHeader);
        
        const resultText = document.createElement('p');
        if (percentage >= 70) {
            resultText.innerHTML = '🎉 <strong>¡Felicitaciones!</strong> Has aprobado la evaluación. Puedes continuar al certificado.';
            resultText.style.color = '#32CD32';
        } else {
            resultText.innerHTML = '📚 No has alcanzado el puntaje mínimo (70%). Te recomendamos revisar el material y volver a intentarlo.';
            resultText.style.color = '#FF6347';
        }
        feedback.appendChild(resultText);
        
        // Mostrar respuestas detalladas
        const detailsHeader = document.createElement('h4');
        detailsHeader.textContent = 'Detalle de Respuestas:';
        detailsHeader.style.marginTop = '20px';
        feedback.appendChild(detailsHeader);
        
        const detailsList = document.createElement('ol');
        detailsList.style.textAlign = 'left';
        
        for (let i = 1; i <= 10; i++) {
            const qName = `q${i}`;
            const li = document.createElement('li');
            li.style.marginBottom = '10px';
            
            const response = responses[qName];
            const icon = response.correct ? '✅' : '❌';
            const color = response.correct ? '#32CD32' : '#FF6347';
            
            li.innerHTML = `
                <strong style="color: ${color};">${icon} ${response.question}</strong><br>
                Tu respuesta: ${response.answer || 'No respondida'}<br>
                ${!response.correct ? `Respuesta correcta: ${response.expected}` : ''}
            `;
            
            detailsList.appendChild(li);
        }
        
        feedback.appendChild(detailsList);
        feedback.style.display = 'block';
        
        // Mostrar botón para ir a Cierre
        const btnIrCierre = document.getElementById('btn-ir-cierre');
        if (btnIrCierre) {
            btnIrCierre.style.display = 'block';
        }
        
        // Scroll al feedback
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

// --- Guardar Reflexiones (Cierre) ---
if (document.getElementById('reflectionForm')) {
    document.getElementById('reflectionForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const reflections = {
            r1: document.getElementById('r1').value.trim(),
            r2: document.getElementById('r2').value.trim(),
            r3: document.getElementById('r3').value.trim(),
            r4: document.getElementById('r4').value.trim()
        };
        
        let valid = true;
        ['r1', 'r2', 'r3'].forEach(id => {
            const errorSpan = document.getElementById(`${id}-error`);
            if (!reflections[id]) {
                errorSpan.textContent = 'Este campo es obligatorio.';
                errorSpan.style.display = 'block';
                valid = false;
            } else {
                errorSpan.style.display = 'none';
            }
        });
        
        if (!valid) return;
        
        localStorage.setItem('reflections', JSON.stringify(reflections));
        
        const saveMessage = document.getElementById('saveMessage');
        saveMessage.textContent = '✅ Reflexiones guardadas exitosamente.';
        saveMessage.style.display = 'block';
        
        const savedResponses = document.getElementById('savedResponses');
        savedResponses.innerHTML = `
            <h4>Tus Reflexiones:</h4>
            <p><strong>¿Qué aprendiste?</strong><br>${reflections.r1}</p>
            <p><strong>¿Cómo lo aplicarías?</strong><br>${reflections.r2}</p>
            <p><strong>¿Qué desafíos tuviste?</strong><br>${reflections.r3}</p>
            ${reflections.r4 ? `<p><strong>¿Qué temas te gustaría profundizar?</strong><br>${reflections.r4}</p>` : ''}
        `;
        savedResponses.style.display = 'block';
        
        setTimeout(() => {
            saveMessage.style.display = 'none';
        }, 3000);
    });
}

// --- Guardar y Descargar Datos del Alumno en JSON ---
function descargarDatosAlumno() {
    const nombre = localStorage.getItem('userName') || '';
    const correo = localStorage.getItem('userEmail') || '';
    const expectativas = localStorage.getItem('expectativas') || '';
    const activacion = localStorage.getItem('activacion') || '{}';
    const practica = localStorage.getItem('practica') || '{}';
    const casoPractico = localStorage.getItem('casoPractico') || '{}';
    const autoevaluacion = localStorage.getItem('autoevaluacionCompleta') || '{}';
    const evaluacionFormativa = localStorage.getItem('evaluacionFormativa') || '{}';
    const evaluacionFormativaResumen = localStorage.getItem('evaluacionFormativaResumen') || '{}';
    const reflections = localStorage.getItem('reflections') || '{}';
    const finalScore = localStorage.getItem('finalScore') || '';
    const finalQuizResponses = localStorage.getItem('finalQuizResponses') || '{}';
    
    const datos = {
        nombre,
        correo,
        expectativas,
        activacion: JSON.parse(activacion),
        practica: JSON.parse(practica),
        casoPractico: JSON.parse(casoPractico),
        autoevaluacion: JSON.parse(autoevaluacion),
        evaluacionFormativa: JSON.parse(evaluacionFormativa),
        evaluacionFormativaResumen: JSON.parse(evaluacionFormativaResumen),
        reflections: JSON.parse(reflections),
        finalScore,
        finalQuizResponses: JSON.parse(finalQuizResponses),
        fechaDescarga: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `datos_alumno_${nombre.replace(/\s+/g, '_') || 'sin_nombre'}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 100);
}

// --- Cargar Datos de Usuario desde JSON ---
function mostrarModalCargarDatos() {
    const modal = document.createElement('div');
    modal.id = 'modal-cargar-datos';
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100vw';
    modal.style.height = '100vh';
    modal.style.background = 'rgba(0,0,0,0.7)';
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.zIndex = '9999';
    modal.innerHTML = `
      <div style="background:#fff;color:#222;padding:30px 20px;border-radius:12px;max-width:350px;text-align:center;position:relative;">
        <h3 style='margin-top:0'>Cargar datos de usuario</h3>
        <input type='file' id='input-json-cargar' accept='.json' style='margin:15px 0;'>
        <br>
        <button id='btn-cargar-json' style='margin:10px 5px;'>Cargar</button>
        <button id='btn-cerrar-modal' style='margin:10px 5px;'>Cancelar</button>
        <div id='mensaje-carga-json' style='color:#006657;margin-top:10px;'></div>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('btn-cerrar-modal').onclick = () => document.body.removeChild(modal);
    document.getElementById('btn-cargar-json').onclick = () => {
        const input = document.getElementById('input-json-cargar');
        const mensaje = document.getElementById('mensaje-carga-json');
        if (!input.files.length) {
            mensaje.textContent = 'Selecciona un archivo JSON.';
            return;
        }
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
    try {
        const datos = JSON.parse(e.target.result);
        if (datos.nombre) localStorage.setItem('userName', datos.nombre);
        if (datos.correo) localStorage.setItem('userEmail', datos.correo);
        if (datos.expectativas) localStorage.setItem('expectativas', datos.expectativas);
        if (datos.activacion) localStorage.setItem('activacion', JSON.stringify(datos.activacion));
        if (datos.practica) localStorage.setItem('practica', JSON.stringify(datos.practica));
        if (datos.casoPractico) localStorage.setItem('casoPractico', JSON.stringify(datos.casoPractico));
        if (datos.autoevaluacion) localStorage.setItem('autoevaluacionCompleta', JSON.stringify(datos.autoevaluacion));
        if (datos.evaluacionFormativa) localStorage.setItem('evaluacionFormativa', JSON.stringify(datos.evaluacionFormativa));
        if (datos.evaluacionFormativaResumen) localStorage.setItem('evaluacionFormativaResumen', JSON.stringify(datos.evaluacionFormativaResumen));
        if (datos.reflections) localStorage.setItem('reflections', JSON.stringify(datos.reflections));
        if (datos.finalScore !== undefined) localStorage.setItem('finalScore', datos.finalScore);
        if (datos.finalQuizResponses) localStorage.setItem('finalQuizResponses', JSON.stringify(datos.finalQuizResponses));
        
        mensaje.textContent = '¡Datos cargados correctamente!';
        
        setTimeout(()=>{ 
            document.body.removeChild(modal);
            // Ir a portada en lugar de recargar
            showSection('portada');
        }, 1200);
    } catch (err) {
        mensaje.textContent = 'Archivo inválido.';
    }
};
        reader.readAsText(file);
    };
}

// --- CORRECCIÓN: Descargar Reporte Final Completo ---
function downloadFinalReport() {
    try {
        const nombre = localStorage.getItem('userName') || 'Participante';
        const correo = localStorage.getItem('userEmail') || 'N/A';
        const expectativas = localStorage.getItem('expectativas') || 'N/A';
        
        // Activación
        const activacion = JSON.parse(localStorage.getItem('activacion') || '{}');
        
        // Caso práctico
        const practica = JSON.parse(localStorage.getItem('practica') || '{}');
        
        // Autoevaluación COMPLETA (mejorada)
        const autoevaluacionCompleta = JSON.parse(localStorage.getItem('autoevaluacionCompleta') || '{}');
        const nivelAutoevaluacion = autoevaluacionCompleta.nivelCalculado || 'No calculado';
        const reflexionAutoevaluacion = autoevaluacionCompleta.reflexion || 'No registrada';
        const puntajeAutoevaluacion = autoevaluacionCompleta.promedio ? 
            `${autoevaluacionCompleta.promedio.toFixed(1)}/4.0 (${autoevaluacionCompleta.porcentaje.toFixed(0)}%)` : 'No calculado';
        
        // Evaluación Formativa COMPLETA (mejorada)
        const evalFormativaResumen = JSON.parse(localStorage.getItem('evaluacionFormativaResumen') || '{}');
        let textoFormativa = 'No se registraron respuestas.';
        if (evalFormativaResumen.totalPreguntas) {
            textoFormativa = `Respondidas: ${evalFormativaResumen.totalPreguntas} preguntas\n`;
            textoFormativa += `Correctas: ${evalFormativaResumen.correctas}\n`;
            textoFormativa += `Porcentaje: ${evalFormativaResumen.porcentaje}%\n`;
            textoFormativa += `Evaluación: ${evalFormativaResumen.consejo}`;
        }

        // Reflexiones finales
        const reflections = JSON.parse(localStorage.getItem('reflections') || '{}');
        
        // Evaluación final
        const finalQuizResponses = JSON.parse(localStorage.getItem('finalQuizResponses') || '{}');
        const finalScore = localStorage.getItem('finalScore') || 'N/A';
        const fecha = new Date().toLocaleString();

        // Construcción del documento pdfmake
        const docDefinition = {
            pageSize: 'A4',
            pageOrientation: 'portrait',
            pageMargins: [50, 60, 50, 60],
            header: { 
                text: 'Reporte Final - Cápsula: Diseño de Bases de Datos', 
                style: 'header', 
                margin: [50, 30, 50, 0] 
            },
            footer: function(currentPage, pageCount) {
                return { 
                    text: `Página ${currentPage} de ${pageCount} | Generado el ${fecha}`, 
                    style: 'footer', 
                    margin: [50, 0, 50, 30] 
                };
            },
            content: [
                { text: `Participante: ${nombre}`, style: 'subheader' },
                { text: `Correo: ${correo}`, style: 'subheader', margin: [0, 0, 0, 20] },

                { text: '1. Expectativas Iniciales', style: 'sectionHeader' },
                { text: expectativas, margin: [0, 0, 0, 15] },

                { text: '2. Activación de Conocimientos', style: 'sectionHeader' },
                { ul: [
                    `¿Qué sabes de bases de datos? ${activacion.q1 || 'N/A'}`,
                    `¿Por qué es importante el diseño? ${activacion.q2 || 'N/A'}`,
                    `Ejemplo personal: ${activacion.q3 || 'N/A'}`
                ], margin: [0, 0, 0, 15] },

                { text: '3. Caso Práctico', style: 'sectionHeader' },
                { ul: [
                    `Entidades identificadas: ${practica.entidades || 'N/A'}`,
                    `Relaciones definidas: ${practica.relaciones || 'N/A'}`,
                    `Atributos: ${practica.atributos || 'N/A'}`
                ], margin: [0, 0, 0, 15] },

                { text: '4. Autoevaluación', style: 'sectionHeader' },
                { text: `Puntaje: ${puntajeAutoevaluacion}`, bold: true, margin: [0, 5, 0, 5] },
                { text: `Nivel alcanzado: ${nivelAutoevaluacion}`, bold: true, margin: [0, 0, 0, 5] },
                { text: 'Reflexión personal:', italics: true, margin: [0, 5, 0, 0] },
                { text: reflexionAutoevaluacion, margin: [0, 0, 0, 15] },

                { text: '5. Evaluación Formativa', style: 'sectionHeader' },
                { text: textoFormativa, margin: [0, 0, 0, 15] },

                { text: '6. Reflexiones Finales', style: 'sectionHeader' },
                { ul: [
                    `¿Qué aprendiste? ${reflections.r1 || 'N/A'}`,
                    `¿Cómo lo aplicarías? ${reflections.r2 || 'N/A'}`,
                    `¿Qué desafíos encontraste? ${reflections.r3 || 'N/A'}`,
                    reflections.r4 ? `¿Qué temas te gustaría profundizar? ${reflections.r4}` : ''
                ].filter(Boolean), margin: [0, 0, 0, 15] },

                { text: '7. Evaluación Final', style: 'sectionHeader' },
                { text: `Puntaje obtenido: ${finalScore}%`, style: 'score', margin: [0, 5, 0, 10] },
                
                // Tabla de respuestas de la evaluación final (si hay datos)
                Object.keys(finalQuizResponses).length > 0 ? {
                    table: {
                        headerRows: 1,
                        widths: ['*', 'auto', 'auto'],
                        body: [
                            ['Pregunta', 'Tu respuesta', 'Correcta?'],
                            ...Object.values(finalQuizResponses).map(r => [
                                r.question || 'Pregunta',
                                r.answer || '—',
                                r.correct ? 'Sí' : `No (correcta: ${r.expected || '?'})`
                            ])
                        ]
                    },
                    layout: 'lightHorizontalLines',
                    margin: [0, 0, 0, 20]
                } : { text: 'No se registraron respuestas en la evaluación final.', italics: true }
            ],
            styles: {
                header: { fontSize: 18, bold: true, alignment: 'center', color: '#006657' },
                subheader: { fontSize: 14, bold: true, margin: [0, 20, 0, 5] },
                sectionHeader: { fontSize: 13, bold: true, margin: [0, 20, 0, 8], color: '#691C32' },
                score: { fontSize: 16, bold: true, color: '#BC955C' },
                footer: { fontSize: 10, italics: true, alignment: 'center' }
            }
        };

        pdfMake.createPdf(docDefinition).download(`reporte_final_${nombre.replace(/\s+/g,'_') || 'participante'}.pdf`);
    } catch (e) {
        console.error('Error generando Reporte con pdfmake:', e);
        alert('Error al generar el reporte final. Revisa la consola para más detalles.');
    }
}

// --- Poblar certificado y preparar QR ---
function populateCertificate() {
    const certText = document.getElementById('cert-text');
    const qrContainer = document.getElementById('qr-code');
    if (!certText) return;

    const nombre = localStorage.getItem('userName') || 'Nombre del participante';
    const score = localStorage.getItem('finalScore');
    const fecha = new Date().toLocaleDateString();

    certText.innerHTML = `
        <div style="color:#006657">
          <p style="font-size:1.2em; margin:0"><strong>${nombre}</strong></p>
          <br    
          <p style=""margin-top:10px; margin-bottom:25px;">Ha completado la cápsula <em>Diseño de Bases de Datos</em></p>

          ${score ? `<p style="margin:6px 0"><strong>Puntaje:</strong> ${score}%</p>` : ''}
          <p style="margin:55px 0">Fecha: ${fecha}</p>
        </div>
    `;

    // Generar QR base64 para pdfmake
    let qrBase64 = '';
    if (window.QRious) {
        const qr = new QRious({ value: JSON.stringify({ nombre, score, fecha }), size: 85 });
        qrBase64 = qr.toDataURL();
    }
    // Guardar temporalmente para download
    window.qrBase64 = qrBase64; // O usa localStorage si prefieres
}

// --- Descargar certificado como PDF usando html2pdf ---
async function downloadCertificate() {
    const certificateEl = document.getElementById('certificate');
    if (!certificateEl) {
        alert('No se encontró el certificado.');
        return;
    }

    // Asegurar que esté poblado
    populateCertificate();

    try {
        // Clonar para no afectar la vista en pantalla
        const clone = certificateEl.cloneNode(true);
        clone.style.position = 'absolute';
        clone.style.left = '-9999px';
        clone.style.top = '-9999px';
        clone.style.width = '842pt';          // Ancho A4 landscape
        clone.style.minHeight = '595pt';
        clone.style.padding = '40pt';
        clone.style.boxSizing = 'border-box';
        clone.style.backgroundColor = '#ffffff'; // Fondo blanco forzado
        document.body.appendChild(clone);

        // Pequeño delay para que el DOM y QR se rendericen
        await new Promise(resolve => setTimeout(resolve, 500));

        // Capturar con html2canvas
        const canvas = await html2canvas(clone, {
            scale: 3,                  // Mayor calidad
            useCORS: true,
            logging: false,
            allowTaint: true,
            backgroundColor: '#ffffff',
            windowWidth: clone.scrollWidth,
            windowHeight: clone.scrollHeight
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.98);

        // jsPDF landscape A4
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'landscape',
            unit: 'pt',
            format: 'a4'
        });

        // Añadir imagen completa (ajusta márgenes si corta)
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const ratio = Math.min(pdfWidth / canvas.width, pdfHeight / canvas.height);
        const imgW = canvas.width * ratio;
        const imgH = canvas.height * ratio;

        pdf.addImage(imgData, 'JPEG', 
            (pdfWidth - imgW) / 2,   // Centrar horizontal
            (pdfHeight - imgH) / 2,  // Centrar vertical
            imgW, imgH
        );

        pdf.save('certificado_diseño_bases_datos.pdf');

        // Limpiar
        document.body.removeChild(clone);
    } catch (err) {
        console.error('Error en downloadCertificate:', err);
        alert('No se pudo generar el certificado. Revisa la consola (F12) para detalles.');
    }
}

// Cargar datos al iniciar si existen
window.addEventListener('DOMContentLoaded', function() {
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    
    if (userName && userEmail) {
        // Si hay datos guardados, ir directo a la portada
        // showSection('portada'); // Comentado para permitir ver el formulario primero
    }
});