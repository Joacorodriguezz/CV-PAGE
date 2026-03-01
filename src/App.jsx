import { useRef } from 'react'
import './App.css'

function App() {
    const cvRef = useRef(null)

    const handleDownload = () => {
        const element = cvRef.current
        const opt = {
            margin: 0,
            filename: 'CV_Joaquin_Eduardo_Rodriguez.pdf',
            image: { type: 'jpeg', quality: 1 },
            html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak: { mode: ['avoid-all'] },
        }

        // Temporarily remove box-shadow so the PDF render is clean
        element.style.boxShadow = 'none'

        window.html2pdf()
            .set(opt)
            .from(element)
            .save()
            .then(() => {
                element.style.boxShadow = ''
            })
            .catch((err) => console.error('Error generating PDF:', err))
    }

    return (
        <>
            {/* Sticky top bar with download button */}
            <div className="controls no-print">
                <button id="downloadBtn" className="download-btn" onClick={handleDownload}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                    >
                        <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5L14 4.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5h-2z" />
                        <path d="M4.5 12.5A.5.5 0 0 1 5 12h3.5v-1H5a.5.5 0 0 1-.5-.5v-1A.5.5 0 0 1 5 9h3.5V8H5a.5.5 0 0 1-.5-.5v-1A.5.5 0 0 1 5 6h6a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H8.5v1H11a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H8.5v1H11a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5v-1z" />
                    </svg>
                    Descargar PDF
                </button>
            </div>

            {/* CV: ATS format – clean semantic structure, standard fonts, selectable text */}
            <main className="cv-wrapper">
                <div className="cv-container" id="cv-content" ref={cvRef}>

                    <header>
                        <h1>JOAQUIN EDUARDO RODRIGUEZ</h1>
                        <h2>Estudiante de Ingeniería en Sistemas</h2>
                        <div className="contact-info">
                            <a href="mailto:joaco.rodriguez800@gmail.com">joaco.rodriguez800@gmail.com</a>
                            <span className="separator">•</span>
                            <span>+54 221 630-3133</span>
                            <span className="separator">•</span>
                            <span>La Plata, Buenos Aires</span>
                            <span className="separator">•</span>
                            <a
                                href="https://www.linkedin.com/in/joaquin-e-rodriguez"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                https://www.linkedin.com/in/joaquin-e-rodriguez
                            </a>
                        </div>
                    </header>

                    {/* ── RESUMEN ────────────────────────────────────────── */}
                    <section>
                        <h3>RESUMEN</h3>
                        <div className="section-content">
                            <p>
                                Estudiante avanzado de Ingeniería en Sistemas de Información, con más del 50 % de la
                                carrera aprobada. Formación en bases de datos relacionales y soporte a sistemas de
                                información, con experiencia en administración básica de bases de datos, ejecución de
                                consultas SQL y soporte técnico a aplicaciones. Participación en proyectos de
                                implementación y mejora de soluciones IT, con foco en la disponibilidad, seguridad y
                                performance de la información, trabajando bajo buenas prácticas y alineado a estándares
                                técnicos y corporativos. Interés en desarrollarme profesionalmente en áreas de
                                infraestructura, bases de datos y soporte tecnológico en entornos productivos.
                            </p>
                        </div>
                    </section>

                    {/* ── EXPERIENCIA ────────────────────────────────────── */}
                    <section>
                        <h3>EXPERIENCIA</h3>
                        <div className="section-content">

                            <article className="job-entry">
                                <div className="job-header">
                                    <div className="job-title-company">
                                        <strong>Lider de Proyecto</strong>
                                        <br />
                                        <span className="company-name">MAPS Seguros</span>
                                    </div>
                                    <div className="job-date-location">
                                        <strong>Ene 2025 - Dic 2025</strong>
                                        <br />
                                        <em>La Plata, Argentina</em>
                                    </div>
                                </div>
                                <ul>
                                    <li>Soporte técnico a aplicaciones internas en entornos productivos.</li>
                                    <li>Mantenimiento básico de bases de datos relacionales.</li>
                                    <li>Ejecución y validación de consultas SQL.</li>
                                    <li>Verificación de integridad y calidad de datos.</li>
                                    <li>Colaboración en proyectos de implementación de sistemas.</li>
                                    <li>Apoyo en tareas de administración básica de bases de datos.</li>
                                    <li>Enfoque en disponibilidad, seguridad y performance de la información.</li>
                                </ul>
                            </article>

                            <article className="job-entry">
                                <div className="job-header">
                                    <div className="job-title-company">
                                        <strong>Soporte técnico</strong>
                                        <br />
                                        <span className="company-name">Maxwell S.A</span>
                                    </div>
                                    <div className="job-date-location">
                                        <strong>Ene 2023 - Jul 2025</strong>
                                        <br />
                                        <em>La Plata, Argentina</em>
                                    </div>
                                </div>
                                <ul>
                                    <li>Soporte técnico a sistemas de información y aplicaciones internas.</li>
                                    <li>Operación y mantenimiento básico de bases de datos relacionales.</li>
                                    <li>Ejecución de consultas SQL para verificación y análisis de datos.</li>
                                    <li>Control de integridad y consistencia de la información.</li>
                                    <li>Asistencia en la implementación de mejoras tecnológicas.</li>
                                    <li>Colaboración en la resolución de incidentes técnicos.</li>
                                    <li>Documentación de procedimientos operativos.</li>
                                </ul>
                            </article>

                        </div>
                    </section>

                    {/* ── EDUCACIÓN ──────────────────────────────────────── */}
                    <section>
                        <h3>EDUCACIÓN</h3>
                        <div className="section-content">
                            <article className="education-entry">
                                <div className="job-header">
                                    <div className="job-title-company">
                                        <strong>Universidad Tecnológica Nacional – FRLP | 2023 – 2027</strong>
                                        <br />
                                        <span className="company-name">Ingeniería en Sistemas de Información</span>
                                    </div>
                                    <div className="job-date-location">
                                        <strong>Mar 2023 - Dic 2027</strong>
                                        <br />
                                        <em>La Plata, Buenos Aires</em>
                                    </div>
                                </div>
                                <p className="edu-details">
                                    - Materias de 1º, 2º y 3º año aprobadas. (2026 – Cursare 4º Año) - Participación en
                                    Rally de Innovación Tecnológica – 1º puesto.
                                </p>
                            </article>
                        </div>
                    </section>

                    {/* ── HABILIDADES ────────────────────────────────────── */}
                    <section>
                        <h3>HABILIDADES</h3>
                        <div className="section-content">
                            <p className="skills-pg">
                                <strong>Habilidades Técnicas:</strong> SQL, PostgreSQL, MySQL, Administración básica de
                                bases de datos, Consultas y optimización SQL, Integridad y validación de datos, Soporte
                                técnico IT, Gestión básica de incidentes, Sistemas de información, Infraestructura IT
                                (nivel básico), Modelado de datos (DER), Documentación técnica, Git, GitHub, Docker
                                (básico), Microsoft Office, Linux (básico), JavaScript, Node.js, HTML, CSS
                            </p>
                            <p className="skills-pg">
                                <strong>Idiomas:</strong> Español (Nativo), Inglés (B2 – Upper Intermediate), Alemán
                                (A1 – Básico)
                            </p>
                            <p className="skills-pg">
                                <strong>Habilidades Adicionales:</strong> Pensamiento analítico, Resolución de
                                problemas, Liderazgo técnico, Trabajo en equipo, Organización del trabajo, Aprendizaje
                                continuo{' '}
                                <strong>Intereses profesionales:</strong> Inteligencia Artificial, Análisis de Datos,
                                Ingeniería de Datos, Automatización de procesos, Sistemas basados en datos
                            </p>
                        </div>
                    </section>

                    {/* ── CERTIFICACIONES ────────────────────────────────── */}
                    <section>
                        <h3>CERTIFICACIONES</h3>
                        <div className="section-content">
                            <ul className="cert-list">
                                <li>
                                    <span className="cert-name">• Bootcamp Desarrollo Web Fullstack JR</span>
                                    <span className="cert-date">Diciembre 2022</span>
                                </li>
                                <li>
                                    <span className="cert-name">• First Certificate - Cambridge</span>
                                    <span className="cert-date">Diciembre 2023</span>
                                </li>
                                <li>
                                    <span className="cert-name">• Certificacion A1 Alemán</span>
                                    <span className="cert-date">Diciembre 2025</span>
                                </li>
                                <li>
                                    <span className="cert-name">• Claude Code in Action</span>
                                    <span className="cert-date">Enero 2026</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                </div>
            </main>
        </>
    )
}

export default App
