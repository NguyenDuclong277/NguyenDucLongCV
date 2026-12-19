const CONTACT_EMAIL = "23050079@student.bdu.edu.vn";

const translations = {
    vi: {
        "nav.home": "Giới thiệu",
        "nav.skills": "Kỹ năng",
        "nav.projects": "Dự án",
        "nav.education": "Học vấn",
        "nav.goals": "Mục tiêu",
        "nav.contact": "Liên hệ",
        "nav.pdf": "PDF",
        "hero.status": "Sẵn sàng thực tập CNTT",
        "hero.role": "Sinh viên Công Nghệ Thông Tin • Đại học Bình Dương",
        "hero.summary": "Sinh viên năm 3 ngành Công Nghệ Thông Tin với nền tảng lập trình (C#, Python, C++), tư duy cấu trúc dữ liệu và tinh thần chủ động học hỏi qua các dự án thực tế. Mong muốn tìm cơ hội thực tập để đóng góp và phát triển trong môi trường chuyên nghiệp.",
        "hero.copyEmail": "Sao chép email",
        "hero.location": "TP. Thủ Dầu Một, Bình Dương",
        "hero.ctaContact": "Liên hệ với tôi",
        "hero.ctaPdf": "In / Lưu CV (PDF)",
        "skills.title": "Kỹ Năng",
        "skills.subtitle": "Nền tảng kỹ thuật và công cụ hỗ trợ học tập, triển khai dự án phần mềm.",
        "skills.groupProgramming": "Ngôn ngữ lập trình",
        "skills.langs": "Lập trình C#, Python, C++",
        "skills.web": "Phát triển Web (HTML, CSS, JavaScript)",
        "skills.groupFoundation": "Kiến thức nền tảng",
        "skills.dsa": "Cấu trúc dữ liệu & Tư duy giải thuật",
        "skills.tools": "Quản lý mã nguồn (Git / GitHub)",
        "skills.levelBasic": "Cơ bản",
        "skills.levelBasicMid": "Cơ bản – Khá",
        "skills.levelMid": "Khá",
        "skills.groupOther": "Công cụ & Kỹ năng bổ trợ:",
        "skills.tagIt": "Sử dụng máy tính & môi trường dev",
        "skills.tagTeam": "Làm việc nhóm",
        "skills.tagLearn": "Tự học & nghiên cứu",
        "projects.title": "Dự Án Tiêu Biểu",
        "projects.subtitle": "Một số dự án học tập và cá nhân đã thực hiện trong quá trình học tập.",
        "projects.p1Badge": "Dự án nổi bật",
        "projects.p1Title": "Dự án Xe Chung (Ride-Sharing)",
        "projects.p1Desc": "Xây dựng ý tưởng và triển khai mô hình ứng dụng đi xe chung, giúp kết nối người có cùng lộ trình di chuyển nhằm tiết kiệm chi phí và tối ưu phương tiện. Tập trung thiết kế luồng người dùng rõ ràng, quản lý thông tin chuyến đi và giao diện dễ sử dụng.",
        "projects.p1Tag3": "Quản lý chuyến đi",
        "projects.p2Badge": "Cá nhân",
        "projects.p2Title": "Trang CV Cá Nhân Song Ngữ",
        "projects.p2Desc": "Thiết kế và phát triển trang CV trực tuyến hỗ trợ chuyển đổi ngôn ngữ Việt – Anh, hiển thị tương thích trên máy tính và điện thoại (responsive), tích hợp hiệu ứng cuộn mượt và chế độ xuất PDF chuẩn A4 phục vụ ứng tuyển.",
        "projects.viewGithub": "Xem trên GitHub",
        "projects.viewSource": "Mã nguồn",
        "edu.title": "Học Vấn",
        "edu.bduDate": "2023 – Hiện tại",
        "edu.bduName": "Đại học Bình Dương",
        "edu.bduMajor": "Chuyên ngành: Công Nghệ Thông Tin",
        "edu.bduDesc": "Tập trung vào nền tảng lập trình (C#, Python, C++), cấu trúc dữ liệu, phát triển web và các đồ án môn học.",
        "edu.hsName": "Trường THPT Lê Thị Pha",
        "edu.hsDesc": "Tốt nghiệp Trung học Phổ thông — Xếp loại Khá",
        "edu.mapTitle": "Vị trí Trường Đại học Bình Dương",
        "goals.title": "Mục Tiêu",
        "goals.shortTitle": "Ngắn hạn",
        "goals.shortDesc": "Hoàn thiện các kỹ năng chuyên môn còn thiếu, học hỏi quy trình phát triển phần mềm thực tế trong vị trí thực tập sinh.",
        "goals.longTitle": "Dài hạn",
        "goals.longDesc": "Làm việc trong môi trường chuyên nghiệp, phát huy tối đa năng lực để đóng góp vào các sản phẩm công nghệ có giá trị.",
        "hobbies.title": "Sở Thích",
        "hobbies.game": "Chơi Game",
        "hobbies.music": "Nghe Nhạc",
        "hobbies.sport": "Thể Thao",
        "hobbies.travel": "Du Lịch",
        "contact.title": "Liên Hệ",
        "contact.subtitle": "Rất mong được trao đổi về cơ hội thực tập hoặc hợp tác dự án.",
        "contact.emailLabel": "Email",
        "contact.phoneLabel": "Điện thoại & Quyền riêng tư",
        "contact.phoneNote": "0357 ••• 169 (số đầy đủ được cung cấp khi trao đổi qua email / phỏng vấn).",
        "contact.nameLabel": "Họ và tên",
        "contact.namePlaceholder": "Nhập tên của bạn",
        "contact.senderEmailLabel": "Email của bạn",
        "contact.emailPlaceholder": "example@company.com",
        "contact.msgLabel": "Lời nhắn",
        "contact.msgPlaceholder": "Nội dung bạn muốn trao đổi...",
        "contact.sendBtn": "Gửi Email",
        "footer.rights": "Được xây dựng với HTML, CSS & JavaScript.",
        "toast.copied": "Đã sao chép email vào bộ nhớ tạm!",
        "toast.copyFail": "Không thể sao chép tự động. Vui lòng chọn email thủ công.",
        "form.errorMissing": "Vui lòng điền đầy đủ họ tên, email và lời nhắn.",
        "form.errorEmail": "Địa chỉ email chưa đúng định dạng.",
        "form.success": "Đang mở ứng dụng email của bạn để hoàn tất gửi thư..."
    },
    en: {
        "nav.home": "About",
        "nav.skills": "Skills",
        "nav.projects": "Projects",
        "nav.education": "Education",
        "nav.goals": "Goals",
        "nav.contact": "Contact",
        "nav.pdf": "PDF",
        "hero.status": "Open to IT Internship",
        "hero.role": "Information Technology Student • Binh Duong University",
        "hero.summary": "3rd-year Information Technology student with a foundation in programming (C#, Python, C++), data structures, and a proactive mindset built through hands-on projects. Seeking an internship opportunity to contribute and grow in a professional environment.",
        "hero.copyEmail": "Copy email",
        "hero.location": "Thu Dau Mot City, Binh Duong",
        "hero.ctaContact": "Contact Me",
        "hero.ctaPdf": "Print / Save CV (PDF)",
        "skills.title": "Skills",
        "skills.subtitle": "Technical foundation and tools supporting coursework and software projects.",
        "skills.groupProgramming": "Programming Languages",
        "skills.langs": "C#, Python, C++ Programming",
        "skills.web": "Web Development (HTML, CSS, JavaScript)",
        "skills.groupFoundation": "Core Foundations",
        "skills.dsa": "Data Structures & Algorithms",
        "skills.tools": "Version Control (Git / GitHub)",
        "skills.levelBasic": "Basic",
        "skills.levelBasicMid": "Basic – Intermediate",
        "skills.levelMid": "Intermediate",
        "skills.groupOther": "Tools & Soft Skills:",
        "skills.tagIt": "Computing & dev environment",
        "skills.tagTeam": "Teamwork",
        "skills.tagLearn": "Self-learning & research",
        "projects.title": "Featured Projects",
        "projects.subtitle": "Selected academic and personal projects completed during my studies.",
        "projects.p1Badge": "Featured",
        "projects.p1Title": "Carpooling / Ride-Sharing Project (Xe Chung)",
        "projects.p1Desc": "Conceptualized and implemented a ride-sharing application model connecting people along similar routes to save costs and optimize vehicle usage. Focused on clear user flows, trip management, and an intuitive interface.",
        "projects.p1Tag3": "Trip Management",
        "projects.p2Badge": "Personal",
        "projects.p2Title": "Bilingual Personal CV Website",
        "projects.p2Desc": "Designed and built an online resume supporting Vietnamese–English language switching, responsive desktop and mobile layouts, smooth scroll interactions, and A4 PDF export for job applications.",
        "projects.viewGithub": "View on GitHub",
        "projects.viewSource": "Source Code",
        "edu.title": "Education",
        "edu.bduDate": "2023 – Present",
        "edu.bduName": "Binh Duong University",
        "edu.bduMajor": "Major: Information Technology",
        "edu.bduDesc": "Focusing on programming fundamentals (C#, Python, C++), data structures, web development, and coursework projects.",
        "edu.hsName": "Le Thi Pha High School",
        "edu.hsDesc": "High School Diploma — Good Standing",
        "edu.mapTitle": "Binh Duong University Location",
        "goals.title": "Career Goals",
        "goals.shortTitle": "Short-term",
        "goals.shortDesc": "Strengthen core technical skills and learn real-world software development workflows through an internship role.",
        "goals.longTitle": "Long-term",
        "goals.longDesc": "Work in a professional engineering environment, maximizing my skills to contribute to impactful technology products.",
        "hobbies.title": "Hobbies",
        "hobbies.game": "Gaming",
        "hobbies.music": "Music",
        "hobbies.sport": "Sports",
        "hobbies.travel": "Traveling",
        "contact.title": "Contact",
        "contact.subtitle": "Happy to discuss internship opportunities or project collaborations.",
        "contact.emailLabel": "Email",
        "contact.phoneLabel": "Phone & Privacy",
        "contact.phoneNote": "0357 ••• 169 (full number available upon email exchange or interview).",
        "contact.nameLabel": "Full Name",
        "contact.namePlaceholder": "Enter your name",
        "contact.senderEmailLabel": "Your Email",
        "contact.emailPlaceholder": "example@company.com",
        "contact.msgLabel": "Message",
        "contact.msgPlaceholder": "What would you like to discuss...",
        "contact.sendBtn": "Send Email",
        "footer.rights": "Built with HTML, CSS & JavaScript.",
        "toast.copied": "Email copied to clipboard!",
        "toast.copyFail": "Could not copy automatically. Please copy the email manually.",
        "form.errorMissing": "Please fill in your name, email, and message.",
        "form.errorEmail": "Please enter a valid email address.",
        "form.success": "Opening your email client to finish sending..."
    }
};

let currentLang = "vi";

function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : "vi";
    const dict = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) {
            el.setAttribute("placeholder", dict[key]);
        }
    });

    const langLabel = document.getElementById("langLabel");
    if (langLabel) {
        langLabel.textContent = currentLang === "vi" ? "EN" : "VI";
    }

    try {
        localStorage.setItem("cv-lang", currentLang);
    } catch (_) {
        // Ignore storage errors in restricted contexts
    }
}

function toggleLanguage() {
    const nextLang = currentLang === "vi" ? "en" : "vi";
    applyLanguage(nextLang);
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function copyEmail() {
    const dict = translations[currentLang];
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CONTACT_EMAIL)
            .then(() => showToast(dict["toast.copied"]))
            .catch(() => showToast(dict["toast.copyFail"]));
    } else {
        const temp = document.createElement("textarea");
        temp.value = CONTACT_EMAIL;
        document.body.appendChild(temp);
        temp.select();
        try {
            document.execCommand("copy");
            showToast(dict["toast.copied"]);
        } catch (_) {
            showToast(dict["toast.copyFail"]);
        }
        document.body.removeChild(temp);
    }
}

function fillAllProgressBars() {
    document.querySelectorAll(".progress[data-width]").forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    // Update footer year dynamically
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Load saved language
    let savedLang = "vi";
    try {
        savedLang = localStorage.getItem("cv-lang") || "vi";
    } catch (_) {
        savedLang = "vi";
    }
    applyLanguage(savedLang);

    // Mobile menu toggle
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            }
        });
    }

    // Smooth scrolling with dynamic navbar height
    const navbar = document.getElementById("navbar");
    document.querySelectorAll('.nav-links a[href^="#"], .hero-actions a[href^="#"], .footer-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href").slice(1);
            const targetSection = document.getElementById(targetId);
            if (!targetSection) return;

            e.preventDefault();
            const navOffset = navbar ? navbar.offsetHeight + 16 : 80;
            const top = targetSection.getBoundingClientRect().top + window.scrollY - navOffset;

            window.scrollTo({
                top: Math.max(0, top),
                behavior: "smooth"
            });

            if (navLinks && navLinks.classList.contains("open")) {
                navLinks.classList.remove("open");
                if (menuToggle) {
                    menuToggle.setAttribute("aria-expanded", "false");
                    const icon = menuToggle.querySelector("i");
                    if (icon) icon.className = "fa-solid fa-bars";
                }
            }
        });
    });

    // IntersectionObserver for active nav link (scroll-spy)
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
    const sections = Array.from(navAnchors)
        .map(a => document.getElementById(a.getAttribute("href").slice(1)))
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length > 0) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navAnchors.forEach(a => {
                        a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
                    });
                }
            });
        }, {
            rootMargin: "-25% 0px -60% 0px",
            threshold: 0
        });

        sections.forEach(section => sectionObserver.observe(section));
    }

    // IntersectionObserver for skill bars animation
    const skillsSection = document.getElementById("skills");
    if ("IntersectionObserver" in window && skillsSection) {
        const skillsObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    fillAllProgressBars();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        skillsObserver.observe(skillsSection);
    } else {
        fillAllProgressBars();
    }

    // IntersectionObserver for timeline reveal
    const timelineItems = document.querySelectorAll(".timeline-item");
    if ("IntersectionObserver" in window && timelineItems.length > 0) {
        const timelineObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(timelineItems).indexOf(entry.target);
                    setTimeout(() => {
                        entry.target.classList.add("is-visible");
                    }, index * 120);
                    timelineObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        timelineItems.forEach(item => timelineObserver.observe(item));
    } else {
        timelineItems.forEach(item => item.classList.add("is-visible"));
    }

    // Ensure progress bars and timeline are visible before printing PDF
    window.addEventListener("beforeprint", () => {
        fillAllProgressBars();
        timelineItems.forEach(item => item.classList.add("is-visible"));
    });

    // Contact form validation & clean mailto launcher
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", e => {
            e.preventDefault();
            const dict = translations[currentLang];
            const name = document.getElementById("senderName").value.trim();
            const email = document.getElementById("senderEmail").value.trim();
            const message = document.getElementById("senderMessage").value.trim();

            if (!name || !email || !message) {
                formStatus.textContent = dict["form.errorMissing"];
                formStatus.className = "form-status error";
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                formStatus.textContent = dict["form.errorEmail"];
                formStatus.className = "form-status error";
                return;
            }

            const subject = encodeURIComponent(`[CV Contact] ${name}`);
            const body = encodeURIComponent(`Họ tên: ${name}\nEmail: ${email}\n\nNội dung:\n${message}`);

            formStatus.textContent = dict["form.success"];
            formStatus.className = "form-status success";

            window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        });
    }
});
