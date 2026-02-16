
// State
let resumeData = {
    personal: { name: '', email: '', phone: '', location: '', links: '' },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: { technical: [], soft: [], tools: [] },
    selectedTemplate: 'modern',
    selectedColor: '#6366f1' // Default Indigo
};

// ... (Sample Data remains the same) ...
const SAMPLE_DATA = {
    personal: {
        name: 'Jordan Smith',
        email: 'jordan.smith@example.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        links: 'linkedin.com/in/jordansmith, github.com/jordansmith'
    },
    summary: 'Senior Software Engineer with 6+ years of experience in full-stack development. Proven track record of delivering scalable web applications and leading cross-functional teams. Passionate about AI and cloud technologies.',
    education: [
        { school: 'University of Technology', degree: 'B.S. Computer Science', year: '2016 - 2020', details: 'Graduated with Honors. GPA 3.8/4.0' }
    ],
    experience: [
        { company: 'TechCorp Inc.', title: 'Senior Developer', year: '2022 - Present', details: 'Led migration to microservices architecture. Improved system content by 40%. Managed a team of 5 developers.' },
        { company: 'StartUp Alpha', title: 'Full Stack Developer', year: '2020 - 2022', details: 'Developed core product features using React and Node.js. Mentored junior developers.' }
    ],
    projects: [
        {
            id: 'p1',
            title: 'AI Resume Builder',
            description: 'A premium resume building application using AI. Utilized LocalStorage for persistence. Achieved 95% user satisfaction.',
            techStack: ['JavaScript', 'HTML5', 'CSS3', 'OpenAI API'],
            liveUrl: 'https://ai-resume.demo',
            githubUrl: 'https://github.com/jordan/ai-resume'
        }
    ],
    skills: {
        technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL'],
        soft: ['Leadership', 'Communication', 'Problem Solving'],
        tools: ['Git', 'Docker', 'AWS', 'Jira']
    },
    selectedTemplate: 'modern',
    selectedColor: '#6366f1'
};


// ... (Routes) ...
const routes = {
    '/': renderHome,
    '/builder': renderBuilder,
    '/preview': renderPreview,
    '/proof': renderProof
};

// ... (Action Verbs) ...
const ACTION_VERBS = [
    'Built', 'Developed', 'Designed', 'Implemented', 'Led', 'Improved', 'Created', 'Optimized', 'Automated', 'Managed',
    'Achieved', 'Delivered', 'Architected', 'Engineered', 'Launched', 'Spearheaded', 'Orchestrated', 'Refactored', 'Scaled',
    'Collaborated', 'Mentored', 'Reduced', 'Increased', 'Generated', 'Analyzed'
];

// Color Themes
const COLOR_THEMES = [
    { name: 'Teal', value: '#25a285' }, // hsl(168, 60%, 40%) approx
    { name: 'Indigo', value: '#6366f1' }, // Default
    { name: 'Navy', value: '#234e8f' }, // hsl(220, 60%, 35%) approx
    { name: 'Burgundy', value: '#8f2345' }, // hsl(345, 60%, 35%) approx
    { name: 'Forest', value: '#26734d' }, // hsl(150, 50%, 30%) approx
    { name: 'Charcoal', value: '#404040' } // hsl(0, 0%, 25%) approx
];

function init() {
    loadData();
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
}

function handleRoute() {
    const hash = window.location.hash.slice(1) || '/';
    const appView = document.getElementById('app-view');
    appView.innerHTML = '';

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${hash}`);
    });

    const renderer = routes[hash] || renderHome;
    renderer(appView);
}

function saveData() {
    localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));

    // Update Score everywhere
    updateATSScoreDisplay();
}

function loadData() {
    const saved = localStorage.getItem('resumeBuilderData');
    if (saved) {
        let loaded = JSON.parse(saved);
        // Migrations ... (same as before) ...
        if (!loaded.selectedColor) loaded.selectedColor = '#6366f1';
        if (typeof loaded.skills === 'string') {
            loaded.skills = { technical: loaded.skills.split(',').filter(s => s), soft: [], tools: [] };
        }
        if (loaded.projects && loaded.projects.length > 0 && !loaded.projects[0].techStack) {
            loaded.projects = loaded.projects.map(p => ({
                id: 'p' + Math.random().toString(36).substr(2, 9),
                title: p.name || p.title,
                description: p.details || p.description,
                techStack: [],
                liveUrl: '',
                githubUrl: ''
            }));
        }
        resumeData = { ...resumeData, ...loaded };
    }
}

// ... (renderHome remains same) ...
function renderHome(container) {
    container.innerHTML = `
        <div class="home-container">
            <h1 class="hero-title">Build a Resume That Gets Read.</h1>
            <p style="font-size: 1.25rem; color: var(--text-secondary); margin-bottom: 2rem;">
                Professional, clean, and ATS-ready resumes in minutes.
            </p>
            <a href="#/builder" class="btn-cta">Start Building</a>
        </div>
    `;
}

function renderBuilder(container) {
    container.innerHTML = `
        <div class="builder-container">
            <!-- Left Panel -->
            <div class="left-panel">
                 <div class="header-actions" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <button class="btn-secondary" id="load-sample">Load Sample Data</button>
                </div>

                <!-- ATS Score Mini (Simplified for Builder) -->
                <div class="ats-score-container">
                    <div class="score-header">
                        <span class="score-label">ATS Health</span>
                        <span class="score-value" id="ats-score-value-mini">0</span>
                    </div>
                    <div class="score-bar-bg">
                        <div class="score-bar-fill" id="ats-score-bar-mini"></div>
                    </div>
                </div>

                <!-- PERSONAL -->
                <div class="form-section">
                    <h3 class="form-header">Personal Info</h3>
                    <div class="form-group"><label>Full Name</label><input type="text" class="form-control" data-model="personal.name" value="${resumeData.personal.name || ''}"></div>
                    <div class="form-group"><label>Email</label><input type="email" class="form-control" data-model="personal.email" value="${resumeData.personal.email || ''}"></div>
                    <div class="form-group"><label>Phone</label><input type="tel" class="form-control" data-model="personal.phone" value="${resumeData.personal.phone || ''}"></div>
                    <div class="form-group"><label>Location</label><input type="text" class="form-control" data-model="personal.location" value="${resumeData.personal.location || ''}"></div>
                    <div class="form-group"><label>Links</label><input type="text" class="form-control" data-model="personal.links" value="${resumeData.personal.links || ''}"></div>
                </div>
                
                 <!-- SUMMARY -->
                <div class="form-section">
                     <h3 class="form-header">Summary</h3>
                     <textarea class="form-control" data-model="summary">${resumeData.summary || ''}</textarea>
                </div>

                <!-- SKILLS -->
                <div class="form-section">
                     <h3 class="form-header">Skills <button id="suggest-skills-btn" class="btn-primary-small">✨ Suggest</button></h3>
                     <div class="form-group"><label>Technical Skills</label><div id="skills-tech-input" class="tag-input-container"></div></div>
                     <div class="form-group"><label>Soft Skills</label><div id="skills-soft-input" class="tag-input-container"></div></div>
                     <div class="form-group"><label>Tools</label><div id="skills-tools-input" class="tag-input-container"></div></div>
                </div>

                <!-- EXPERIENCE -->
                <div class="form-section">
                    <h3 class="form-header">Experience</h3>
                    <div class="form-group">
                        <textarea class="form-control" id="exp-input" placeholder="Title at Company (Year): Details" data-model="experience_raw">${resumeData.experience.map(e => `${e.title} at ${e.company} (${e.year}): ${e.details}`).join('\n')}</textarea>
                        <div id="guidance-experience" class="guidance-box"></div>
                    </div>
                </div>

                <!-- PROJECTS -->
                <div class="form-section">
                    <h3 class="form-header">Projects <button id="add-project-btn" class="btn-primary-small">+ Add Project</button></h3>
                    <div id="projects-list"></div>
                     <div id="guidance-projects" class="guidance-box"></div>
                </div>

                <!-- EDUCATION -->
                <div class="form-section">
                    <h3 class="form-header">Education</h3>
                     <textarea class="form-control" placeholder="BS CS, University (2020): GPA 3.8" data-model="education_raw">${resumeData.education.map(e => `${e.degree}, ${e.school} (${e.year})`).join('\n')}</textarea>
                </div>
            </div>

            <!-- Right Panel -->
            <div class="right-panel">
                <div id="live-preview-container"></div>
            </div>
        </div>
    `;

    // Initialize Logic
    setupSkillsInputs(container);
    renderProjectCards(container);
    updatePreview(container.querySelector('#live-preview-container'));
    analyzeBullets('experience');

    // Attach listeners
    attachInputListeners(container);
    updateATSScoreDisplay();
}

function renderTemplateCard(id, label) {
    const isActive = resumeData.selectedTemplate === id ? 'active' : '';
    let sketchHTML = '';
    if (id === 'classic') sketchHTML = '<div class="template-sketch sketch-classic"><div class="sk-header"></div><div class="sk-line"></div><div class="sk-block"></div><div class="sk-block"></div></div>';
    if (id === 'modern') sketchHTML = '<div class="template-sketch sketch-modern"><div class="sk-sidebar"></div><div class="sk-main"><div class="sk-header"></div><div class="sk-block"></div></div></div>';
    if (id === 'minimal') sketchHTML = '<div class="template-sketch sketch-minimal"><div class="sk-header"></div><div class="sk-block"></div><div class="sk-block"></div></div>';

    return `
        <div class="template-card ${isActive}" data-template="${id}">
            <div class="template-thumbnail">
                ${sketchHTML}
                <div class="check-icon">✓</div>
            </div>
            <div class="template-name">${label}</div>
        </div>
    `;
}

function updatePreview(container) {
    if (!container) container = document.getElementById('live-preview-container');
    if (!container) return; // Guard
    container.innerHTML = generateResumeHTML();
}

// ... (Input Listeners, Project Cards, Skills Inputs) ...
function attachInputListeners(container) {
    container.querySelectorAll('input:not(.tag-input-field), textarea:not(.tag-input-field)').forEach(input => {
        input.addEventListener('input', (e) => {
            const field = e.target.dataset.model;
            const val = e.target.value;
            if (field) {
                if (field.includes('.')) {
                    const [cat, key] = field.split('.');
                    resumeData[cat][key] = val;
                } else if (field === 'experience_raw') {
                    resumeData.experience = parseList(val, 'experience');
                } else if (field === 'education_raw') {
                    resumeData.education = parseList(val, 'education');
                } else {
                    resumeData[field] = val;
                }
                saveData();
            }
        });
    });

    document.getElementById('load-sample').addEventListener('click', () => {
        resumeData = JSON.parse(JSON.stringify(SAMPLE_DATA));
        saveData();
        renderBuilder(container);
    });

    document.getElementById('suggest-skills-btn').addEventListener('click', (e) => {
        const btn = e.target;
        btn.classList.add('loading');
        setTimeout(() => {
            const suggestions = {
                technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
                soft: ['Team Leadership', 'Problem Solving', 'Communication'],
                tools: ['Git', 'Docker', 'AWS', 'Jira']
            };
            resumeData.skills.technical = [...new Set([...resumeData.skills.technical, ...suggestions.technical])];
            resumeData.skills.soft = [...new Set([...resumeData.skills.soft, ...suggestions.soft])];
            resumeData.skills.tools = [...new Set([...resumeData.skills.tools, ...suggestions.tools])];
            saveData();
            setupSkillsInputs(container);
            btn.classList.remove('loading');
        }, 1000);
    });

    document.getElementById('add-project-btn').addEventListener('click', () => {
        resumeData.projects.push({
            id: 'p' + Date.now(),
            title: 'New Project',
            description: '',
            techStack: [],
            liveUrl: '',
            githubUrl: ''
        });
        saveData();
        renderProjectCards(container);
    });
}

function setupTagInput(container, tags, onUpdate) {
    if (!container) return;
    container.innerHTML = '';
    tags.forEach((tag, index) => {
        const pill = document.createElement('div');
        pill.className = 'tag-pill';
        pill.innerHTML = `<span>${tag}</span><span class="tag-remove" data-index="${index}">×</span>`;
        container.appendChild(pill);
    });
    const input = document.createElement('input');
    input.className = 'tag-input-field';
    input.placeholder = '+ Add';
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const val = e.target.value.trim();
            if (val && !tags.includes(val)) {
                onUpdate([...tags, val]);
            }
            e.target.value = '';
        }
        if (e.key === 'Backspace' && e.target.value === '' && tags.length > 0) {
            onUpdate(tags.slice(0, -1));
        }
    });
    container.appendChild(input);
    container.querySelectorAll('.tag-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            onUpdate(tags.filter((_, i) => i !== index));
        });
    });
}

function setupSkillsInputs(container) {
    setupTagInput(document.getElementById('skills-tech-input'), resumeData.skills.technical, (newTags) => {
        resumeData.skills.technical = newTags;
        saveData();
    });
    setupTagInput(document.getElementById('skills-soft-input'), resumeData.skills.soft, (newTags) => {
        resumeData.skills.soft = newTags;
        saveData();
    });
    setupTagInput(document.getElementById('skills-tools-input'), resumeData.skills.tools, (newTags) => {
        resumeData.skills.tools = newTags;
        saveData();
    });
}

function renderProjectCards(container) {
    const list = document.getElementById('projects-list');
    list.innerHTML = '';
    resumeData.projects.forEach((proj, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-header" onclick="this.nextElementSibling.classList.toggle('open')">
                <span class="project-title-display">${proj.title}</span>
                <div class="project-actions">
                    <button class="btn-danger-small delete-proj" data-id="${proj.id}">Delete</button>
                    <span style="font-size: 0.8rem">▼</span>
                </div>
            </div>
            <div class="project-body">
                <div class="form-group"><label>Title</label><input type="text" class="form-control" value="${proj.title}" data-field="title" data-id="${proj.id}"></div>
                <div class="form-group"><label>Description</label><textarea class="form-control" maxlength="200" data-field="description" data-id="${proj.id}">${proj.description}</textarea><div class="char-counter">${(proj.description || '').length}/200</div></div>
                 <div class="form-group"><label>Tech Stack</label><div class="tag-input-container project-tech-input" data-id="${proj.id}"></div></div>
                <div class="form-group"><label>Live URL</label><input type="text" class="form-control" value="${proj.liveUrl || ''}" data-field="liveUrl" data-id="${proj.id}"></div>
                <div class="form-group"><label>GitHub</label><input type="text" class="form-control" value="${proj.githubUrl || ''}" data-field="githubUrl" data-id="${proj.id}"></div>
            </div>
        `;
        list.appendChild(card);
        setupTagInput(card.querySelector('.project-tech-input'), proj.techStack || [], (newTags) => {
            proj.techStack = newTags;
            saveData();
        });
        card.querySelectorAll('input[data-field], textarea[data-field]').forEach(input => {
            input.addEventListener('input', (e) => {
                const field = e.target.dataset.field;
                proj[field] = e.target.value;
                if (field === 'title') card.querySelector('.project-title-display').innerText = e.target.value;
                saveData();
            });
            input.addEventListener('click', e => e.stopPropagation());
        });
        card.querySelector('.delete-proj').addEventListener('click', (e) => {
            e.stopPropagation();
            resumeData.projects.splice(index, 1);
            saveData();
            renderProjectCards(container);
        });
    });
}

function parseList(text, type) {
    if (!text) return [];
    return text.split('\n').filter(line => line.trim() !== '').map(line => {
        if (type === 'experience') return { title: line.split(' at ')[0] || 'Role', company: 'Company', year: 'Year', details: line };
        if (type === 'education') return { degree: line.split(',')[0] || 'Degree', school: 'School', year: 'Year', details: line };
        return {};
    });
}

function analyzeBullets(type) {
    if (type !== 'experience') return;
    const el = document.getElementById('exp-input');
    const box = document.getElementById('guidance-experience');
    if (!el || !box) return;
    const text = el.value;
    const lines = text.split('\n').filter(l => l.trim().length > 0);
    let warnings = [];
    if (lines.some(line => !ACTION_VERBS.some(v => v.toLowerCase() === (line.includes(':') ? line.split(':')[1].trim() : line).split(' ')[0].toLowerCase()))) warnings.push("Start bullets with action verbs.");
    if (!(/[0-9]/.test(text) || /%/.test(text)) && lines.length > 0) warnings.push("Add measurable impact.");
    if (warnings.length > 0) { box.innerHTML = warnings.join('<br>'); box.classList.add('show'); } else { box.classList.remove('show'); }
}

// ---------------- ATS SCORING (UPDATED) ----------------
function calculateATSScore() {
    let score = 0;
    let improvements = [];

    // Basic Info
    if (resumeData.personal.name) score += 10;
    else improvements.push({ text: "Add Full Name (+10)", priority: 0 });

    if (resumeData.personal.email) score += 10;
    else improvements.push({ text: "Add Email (+10)", priority: 0 });

    if (resumeData.personal.phone) score += 5;
    else improvements.push({ text: "Add Phone Number (+5)", priority: 5 });

    const allLinks = (resumeData.personal.links || '').toLowerCase() +
        resumeData.projects.map(p => p.githubUrl || '').join(' ') +
        resumeData.projects.map(p => p.liveUrl || '').join(' ');

    if (allLinks.includes('linkedin')) score += 5;
    else improvements.push({ text: "Add LinkedIn Link (+5)", priority: 5 });

    if (allLinks.includes('github')) score += 5;
    else improvements.push({ text: "Add GitHub Link (+5)", priority: 4 });

    // Summary
    if ((resumeData.summary || '').length > 50) score += 10;
    else improvements.push({ text: "Write summary > 50 chars (+10)", priority: 1 });

    const summaryHasAction = ACTION_VERBS.some(v => (resumeData.summary || '').toLowerCase().includes(v.toLowerCase()));
    if (summaryHasAction) score += 10;
    else improvements.push({ text: "Use action verbs in summary (+10)", priority: 2 });

    // Experience
    if (resumeData.experience.length > 0) score += 15;
    else improvements.push({ text: "Add Experience with bullets (+15)", priority: 0 });

    // Education
    if (resumeData.education.length > 0) score += 10;
    else improvements.push({ text: "Add Education (+10)", priority: 1 });

    // Skills
    const totalSkills = resumeData.skills.technical.length + resumeData.skills.soft.length + resumeData.skills.tools.length;
    if (totalSkills >= 5) score += 10;
    else improvements.push({ text: "Add at least 5 skills (+10)", priority: 1 });

    // Projects
    if (resumeData.projects.length >= 1) score += 10;
    else improvements.push({ text: "Add at least 1 project (+10)", priority: 2 });

    return { score: Math.min(score, 100), improvements };
}

function updateATSScoreDisplay() {
    const { score, improvements } = calculateATSScore();

    // 1. Mini Display (Builder)
    const miniVal = document.getElementById('ats-score-value-mini');
    const miniBar = document.getElementById('ats-score-bar-mini');
    if (miniVal && miniBar) {
        miniVal.textContent = score;
        miniBar.style.width = `${score}%`;
        miniBar.className = 'score-bar-fill ' + (score >= 71 ? 'high' : score >= 41 ? 'med' : 'low');
    }

    // 2. Main Dashboard (Preview)
    const dashScore = document.getElementById('main-ats-score');
    const dashCircle = document.getElementById('main-ats-circle');
    const dashLabel = document.getElementById('main-ats-label');
    const dashBadge = document.getElementById('main-ats-badge');

    if (dashScore && dashCircle) {
        dashScore.textContent = score;

        // CSS Variable Update for Gradient
        let colorVar = '#ef4444'; // default red
        let status = 'Needs Work';
        let statusClass = 'score-low';

        if (score >= 71) {
            colorVar = '#10b981'; status = 'Strong Resume'; statusClass = 'score-high';
        } else if (score >= 41) {
            colorVar = '#f59e0b'; status = 'Getting There'; statusClass = 'score-med';
        }

        dashCircle.style.setProperty('--score-color', colorVar);
        dashCircle.style.setProperty('--score-percent', `${score}%`);

        dashLabel.textContent = status;
        dashBadge.textContent = status;
        dashBadge.style.backgroundColor = colorVar;

        // Improvements List
        const listDiv = document.getElementById('main-ats-suggestions');
        if (listDiv) {
            listDiv.innerHTML = improvements.map(imp => `
                <div class="suggestion-item">
                    <span class="suggestion-points">${imp.text.match(/\+(\d+)/)[0]}</span>
                    <span>${imp.text.replace(/\(\+\d+\)/, '')}</span>
                </div>
            `).join('');
        }
    }
}

function renderATSDashboard() {
    return `
        <div class="ats-dashboard">
            <div class="ats-header">
                <span class="ats-title">Resume Score</span>
                <span id="main-ats-badge" class="ats-status-badge">Calculating...</span>
            </div>
            
            <div id="main-ats-circle" class="ats-score-display" style="--score-color: #e2e8f0; --score-percent: 0%;">
                <span id="main-ats-score" class="ats-score-text">0</span>
                <span id="main-ats-label" class="ats-score-label">Checking</span>
            </div>
            
            <div id="main-ats-suggestions" class="ats-suggestions">
                <!-- Dynamic Items -->
            </div>
        </div>
    `;
}

// --------------------------------------------------------

function generateResumeHTML() {
    const tpl = resumeData.selectedTemplate || 'modern';
    const accent = resumeData.selectedColor || '#6366f1';

    // Inject accent color into CSS variable for the paper scope
    const styleVars = `style="--preview-accent: ${accent};"`;

    // MODERN TEMPLATE (Sidebar Layout)
    if (tpl === 'modern') {
        return `
            <div class="preview-paper ${tpl}" ${styleVars}>
                <div class="modern-sidebar">
                    <div class="resume-name" style="font-size: 26px; margin-bottom: 2rem; line-height: 1.2;">
                        ${resumeData.personal.name || 'Your Name'}
                    </div>
                    
                    <div class="resume-section">
                        <div class="resume-section-title" style="border-color: rgba(255,255,255,0.3); color: white;">Contact</div>
                        <div class="resume-text" style="color: rgba(255,255,255,0.9); font-size: 0.85em;">
                            ${resumeData.personal.email}<br>
                            ${resumeData.personal.phone}<br>
                            ${resumeData.personal.location}<br>
                            ${resumeData.personal.links}
                        </div>
                    </div>

                     ${(resumeData.skills.technical.length) ? `
                    <div class="resume-section">
                        <div class="resume-section-title" style="border-color: rgba(255,255,255,0.3); color: white;">Skills</div>
                        <div class="resume-text" style="color: rgba(255,255,255,0.9);">
                            ${resumeData.skills.technical.join(', ')}
                        </div>
                    </div>` : ''}

                    ${resumeData.education.length ? `
                    <div class="resume-section">
                        <div class="resume-section-title" style="border-color: rgba(255,255,255,0.3); color: white;">Education</div>
                        ${resumeData.education.map(edu => `
                            <div style="font-size: 0.85em; margin-bottom: 0.5rem; color: rgba(255,255,255,0.9);">
                                <div style="font-weight: 600;">${edu.degree}</div>
                                <div>${edu.school}, ${edu.year}</div>
                            </div>
                        `).join('')}
                    </div>` : ''}
                </div>

                <div class="modern-main">
                    ${resumeData.summary ? `
                    <div class="resume-section">
                        <div class="resume-section-title">Summary</div>
                        <div class="resume-text">${resumeData.summary}</div>
                    </div>` : ''}

                    ${resumeData.experience.length ? `
                    <div class="resume-section">
                        <div class="resume-section-title">Experience</div>
                        ${resumeData.experience.map(exp => `
                            <div class="resume-item">
                                <div class="resume-item-header">
                                    <span>${exp.title}</span>
                                    <span>${exp.year}</span>
                                </div>
                                <div class="resume-item-sub">${exp.company}</div>
                                <div class="resume-text">${exp.details}</div>
                            </div>
                        `).join('')}
                    </div>` : ''}

                    ${resumeData.projects.length ? `
                    <div class="resume-section">
                        <div class="resume-section-title">Projects</div>
                        ${resumeData.projects.map(proj => `
                            <div class="resume-item">
                                <div class="resume-item-header">
                                    <span>${proj.title}</span>
                                </div>
                                <div class="resume-text">${proj.description}</div>
                                ${(proj.techStack || []).length ? `<div style="font-size: 0.8em; color: #666; margin-top: 2px;">Stack: ${(proj.techStack).join(', ')}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>` : ''}
                </div>
            </div>
        `;
    }

    // CLASSIC & MINIMAL (Single Column)
    return `
        <div class="preview-paper ${tpl}" ${styleVars}>
            <div class="resume-header">
                <div class="resume-name">${resumeData.personal.name || 'Your Name'}</div>
                <div class="resume-contact">
                    ${[resumeData.personal.location, resumeData.personal.email, resumeData.personal.phone, resumeData.personal.links].filter(Boolean).join(' | ')}
                </div>
            </div>

            ${resumeData.summary ? `
            <div class="resume-section">
                <div class="resume-section-title">Professional Summary</div>
                <div class="resume-text">${resumeData.summary}</div>
            </div>` : ''}

             ${resumeData.experience.length ? `
            <div class="resume-section">
                <div class="resume-section-title">Experience</div>
                ${resumeData.experience.map(exp => `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <span>${exp.title} ${(exp.company !== 'Company') ? 'at ' + exp.company : ''}</span>
                            <span>${exp.year}</span>
                        </div>
                        <div class="resume-text">${exp.details}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${resumeData.projects.length ? `
            <div class="resume-section">
                <div class="resume-section-title">Projects</div>
                ${resumeData.projects.map(proj => `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <span>${proj.title}</span>
                        </div>
                        <div class="resume-text">${proj.description}</div>
                        ${(proj.techStack || []).length ? `<div style="font-size: 0.85em; color: #555; font-style: italic;">${(proj.techStack).join(' • ')}</div>` : ''}
                    </div>
                `).join('')}
            </div>` : ''}

             ${(resumeData.skills.technical.length || resumeData.skills.tools.length) ? `
            <div class="resume-section">
                <div class="resume-section-title">Skills</div>
                <div class="resume-text">
                    ${resumeData.skills.technical.length ? `<div><strong>Technical:</strong> ${resumeData.skills.technical.join(', ')}</div>` : ''}
                    ${resumeData.skills.tools.length ? `<div><strong>Tools:</strong> ${resumeData.skills.tools.join(', ')}</div>` : ''}
                    ${resumeData.skills.soft.length ? `<div><strong>Soft:</strong> ${resumeData.skills.soft.join(', ')}</div>` : ''}
                </div>
            </div>` : ''}
        </div>
    `;
}

function renderPreview(container) {
    if (!container) container = document.getElementById('app-view'); // Default if called from route

    container.innerHTML = `
        <div class="builder-container">
            <div class="right-panel" style="width: 100%;">
                
                <!-- ATS DASHBOARD for Preview Route -->
                ${renderATSDashboard()}
                
                <div class="preview-controls-container">
                    <div class="control-group">
                        <div class="control-group-title">Template</div>
                        <div class="template-grid">
                            ${renderTemplateCard('classic', 'Classic')}
                            ${renderTemplateCard('modern', 'Modern')}
                            ${renderTemplateCard('minimal', 'Minimal')}
                        </div>
                    </div>
                    <div class="control-group">
                        <div class="control-group-title">Accent Theme</div>
                         <div class="color-picker-row">
                            ${COLOR_THEMES.map(c => `
                                <div class="color-option ${resumeData.selectedColor === c.value ? 'active' : ''}" 
                                     style="background-color: ${c.value}" 
                                     data-color="${c.value}" 
                                     title="${c.name}"></div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="preview-actions" style="position: relative; margin-bottom: 2rem;">
                     <button class="btn-secondary" id="btn-print"><span>🖨️</span> Save PDF</button>
                     <button class="btn-secondary" id="btn-copy-text"><span>📋</span> Copy Text</button>
                </div>

                <div id="live-preview-container-page">
                    ${generateResumeHTML()}
                </div>
            </div>
            
             <div id="export-toast" class="toast-container hidden toast-success">
                <div class="toast-message">✨ PDF export ready! Check your downloads.</div>
                <div class="toast-actions"><button class="toast-btn confirm">OK</button></div>
            </div>
        </div>
    `;

    // Listeners
    container.querySelectorAll('.template-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const tpl = e.currentTarget.dataset.template;
            resumeData.selectedTemplate = tpl;
            saveData();
            // Re-render whole view to keep state simple
            renderPreview(container);
        });
    });

    container.querySelectorAll('.color-option').forEach(opt => {
        opt.addEventListener('click', (e) => {
            const color = e.target.dataset.color;
            resumeData.selectedColor = color;
            saveData();
            renderPreview(container);
        });
    });

    document.getElementById('btn-print').addEventListener('click', () => {
        const toast = document.getElementById('export-toast');
        toast.classList.remove('hidden');
        toast.querySelector('.confirm').onclick = () => toast.classList.add('hidden');
        setTimeout(() => window.print(), 500);
    });

    document.getElementById('btn-copy-text').addEventListener('click', () => {
        const text = `
${resumeData.personal.name || 'Name'}
${[resumeData.personal.location, resumeData.personal.email, resumeData.personal.phone, resumeData.personal.links].filter(Boolean).join(' | ')}

SUMMARY
${resumeData.summary || ''}

SKILLS
${Object.values(resumeData.skills).flat().join(', ')}

EXPERIENCE
${resumeData.experience.map(e => `${e.title} at ${e.company} (${e.year})\n${e.details}`).join('\n\n')}

PROJECTS
${resumeData.projects.map(p => `${p.title}: ${p.description}`).join('\n\n')}

EDUCATION
${resumeData.education.map(e => `${e.degree}, ${e.school} (${e.year})`).join('\n\n')}
        `.trim();
        navigator.clipboard.writeText(text);
    });

    // Update Score on Load
    updateATSScoreDisplay();
}

function renderProof(container) {
    container.innerHTML = `
        <div class="proof-container">
            <h2 style="color: var(--text-primary); margin-bottom: 2rem;">Proof of Work</h2>
            <div class="proof-placeholder"><p>Artifacts here.</p></div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', init);
