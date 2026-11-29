document.addEventListener('DOMContentLoaded', () => {
    const fullData = window.portfolioData;
    const languages = ['en', 'ja', 'zh'];
    const storedLang = localStorage.getItem('portfolio_lang_v2');
    let currentLang = languages.includes(storedLang) ? storedLang : 'en';
    const langSelector = document.getElementById('lang-toggle');

    function renderTimelineItem(container, title, year, institution, details = []) {
        const div = document.createElement('div');
        div.className = "relative group hover:-translate-y-1 transition-transform duration-300";

        const detailHtml = details.length
            ? `<ul class="list-disc list-outside ml-4 space-y-2 text-slate-600 text-sm mt-4 font-light">${details.map(detail => `<li>${detail}</li>`).join('')}</ul>`
            : '';
        const institutionHtml = institution
            ? `<div class="text-sm text-indigo-600 font-medium mt-1.5 flex items-center gap-2"><i class="fa-solid fa-building-columns text-xs opacity-70"></i>${institution}</div>`
            : '';

        div.innerHTML = `
            <div class="absolute w-4 h-4 bg-indigo-500 rounded-full -left-[25px] top-1.5 border-4 border-white shadow-sm group-hover:scale-125 transition-transform duration-300"></div>
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <h3 class="text-lg font-bold text-slate-900">${title}</h3>
                ${year ? `<span class="text-sm text-slate-500 shrink-0">${year}</span>` : ''}
            </div>
            ${institutionHtml}
            ${detailHtml}
        `;
        container.appendChild(div);
    }

    function renderPage(lang) {
        const data = fullData[lang];
        const i18n = fullData.i18n[lang];

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (i18n[key]) {
                el.textContent = i18n[key];
            }
        });

        langSelector.value = lang;
        document.documentElement.lang = { zh: 'zh-CN', en: 'en', ja: 'ja' }[lang];

        document.getElementById('nav-name').textContent = data.personal.name;
        document.getElementById('hero-name').textContent = data.personal.name;
        document.getElementById('hero-bio').textContent = data.personal.bio;

        const avatarImg = document.getElementById('hero-avatar');
        if (avatarImg && data.personal.avatar) {
            avatarImg.src = data.personal.avatar;
        }

        document.getElementById('footer-name').textContent = data.personal.name;
        document.getElementById('year').textContent = new Date().getFullYear();

        const socialContainer = document.getElementById('hero-social');
        socialContainer.innerHTML = '';
        const socials = [
            { key: 'email', icon: 'fa-solid fa-envelope', prefix: 'mailto:' },
            { key: 'github', icon: 'fa-brands fa-github', prefix: '' },
            { key: 'googleScholar', icon: 'fa-solid fa-graduation-cap', prefix: '' },
            { key: 'linkedin', icon: 'fa-brands fa-linkedin', prefix: 'https://' }
        ];

        socials.forEach(social => {
            if (data.personal[social.key]) {
                const link = document.createElement('a');
                link.href = social.prefix + data.personal[social.key];
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.className = "hover:text-indigo-600 transition-colors duration-200 text-2xl text-slate-400";
                link.innerHTML = `<i class="${social.icon}"></i>`;
                socialContainer.appendChild(link);
            }
        });

        const educationContainer = document.getElementById('education-list');
        educationContainer.innerHTML = '';
        data.education.forEach(item => {
            renderTimelineItem(educationContainer, item.degree, item.year, item.institution, item.description ? [item.description] : []);
        });

        const thesisContainer = document.getElementById('thesis-list');
        thesisContainer.innerHTML = '';
        renderTimelineItem(thesisContainer, data.thesis.title, data.thesis.year, data.thesis.institution, data.thesis.description);

        const experienceContainer = document.getElementById('experience-list');
        experienceContainer.innerHTML = '';
        data.experience.forEach(item => {
            renderTimelineItem(experienceContainer, item.role, item.year, item.company, item.achievements);
        });

        const projectsContainer = document.getElementById('projects-list');
        projectsContainer.innerHTML = '';
        data.projects.forEach(item => {
            renderTimelineItem(projectsContainer, item.title, item.year, '', item.description);
        });

        const skillsContainer = document.getElementById('skills-list');
        skillsContainer.innerHTML = '';
        const skillLabels = lang === 'zh'
            ? { languages: "语言", programming: "编程", frameworks: "框架与推理", robotics: "机器人", tools: "工具", hardware: "硬件" }
            : lang === 'ja'
                ? { languages: "言語", programming: "プログラミング", frameworks: "フレームワーク・推論", robotics: "ロボティクス", tools: "ツール", hardware: "ハードウェア" }
                : { languages: "Languages", programming: "Programming", frameworks: "Frameworks & Inference", robotics: "Robotics", tools: "Tools", hardware: "Hardware" };
        Object.entries(data.skills).forEach(([category, skills]) => {
            renderTimelineItem(skillsContainer, skillLabels[category] || category, '', '', skills);
        });

        const certificationsContainer = document.getElementById('certifications-list');
        certificationsContainer.innerHTML = '';
        data.certifications.forEach(item => {
            renderTimelineItem(certificationsContainer, item.title, item.year, item.organization, item.description ? [item.description] : []);
        });

        const interestsContainer = document.getElementById('interests-list');
        interestsContainer.innerHTML = '';
        data.researchInterests.forEach(interest => {
            renderTimelineItem(interestsContainer, interest);
        });

        const personalInterestsContainer = document.getElementById('personal-interests-list');
        const personalInterestSeparator = lang === 'zh' ? '、' : lang === 'ja' ? '・' : ', ';
        personalInterestsContainer.textContent = data.personalInterests.join(personalInterestSeparator);
    }

    renderPage(currentLang);

    langSelector.addEventListener('change', () => {
        currentLang = langSelector.value;
        localStorage.setItem('portfolio_lang_v2', currentLang);
        renderPage(currentLang);
    });
});
