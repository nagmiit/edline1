// كود JavaScript للتفاعلية
document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const aboutLink = document.querySelector('.about-link');
    const aboutSection = document.getElementById('aboutSection');
    const createAccountBtn = document.querySelector('.create-account-btn');
    const accountModal = document.getElementById('accountModal');
    const joinTeacherBtn = document.querySelector('.join-teacher-btn');
    const teacherModal = document.getElementById('teacherModal');
    const closeButtons = document.querySelectorAll('.close');
    const footerToggles = document.querySelectorAll('.footer-toggle');
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    // عرض/إخفاء قسم "من نحن"
    aboutLink.addEventListener('click', function(e) {
        e.preventDefault();
        aboutSection.style.display = aboutSection.style.display === 'block' ? 'none' : 'block';
    });
    
    // فتح نموذج إنشاء حساب
    if (createAccountBtn) {
        createAccountBtn.addEventListener('click', function(e) {
            e.preventDefault();
            accountModal.style.display = 'flex';
        });
    }
    
    // فتح نموذج انضم كمحاضر
    if (joinTeacherBtn) {
        joinTeacherBtn.addEventListener('click', function(e) {
            e.preventDefault();
            teacherModal.style.display = 'flex';
        });
    }
    
    // إغلاق النماذج
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            accountModal.style.display = 'none';
            teacherModal.style.display = 'none';
        });
    });
    
    // إغلاق النماذج عند النقر خارجها
    window.addEventListener('click', function(e) {
        if (e.target === accountModal) {
            accountModal.style.display = 'none';
        }
        if (e.target === teacherModal) {
            teacherModal.style.display = 'none';
        }
    });
    
    // معالجة إرسال النماذج
    document.getElementById('accountForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('تم إنشاء حسابك بنجاح! سنتواصل معك قريباً عبر الواتساب.');
        this.reset();
        accountModal.style.display = 'none';
    });
    
    document.getElementById('teacherForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('تم استلام طلبك بنجاح! سنراجع بياناتك وسنتواصل معك خلال 48 ساعة. إذا لم يتم التواصل معك، يرجى مراسلتنا على الواتساب.');
        this.reset();
        teacherModal.style.display = 'none';
    });
    
    // تفعيل الأسئلة الشائعة
    faqQuestions.forEach(question => {
        question.addEventListener('click', function(e) {
            e.preventDefault();
            const answer = this.nextElementSibling;
            answer.classList.toggle('active');
        });
    });
    
    // تفعيل أقسام التذييل
    footerToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            
            // إذا كان العنصر التالي هو ul أو div، قم بتبديل حالته
            if (content && (content.tagName === 'UL' || content.tagName === 'DIV' || content.classList.contains('footer-links'))) {
                content.classList.toggle('active');
            }
        });
    });
    
    // إضافة تأثيرات عند التمرير
    window.addEventListener('scroll', function() {
        const topNav = document.querySelector('.top-nav');
        if (window.scrollY > 50) {
            topNav.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            topNav.style.boxShadow = 'var(--shadow)';
        }
    });
    
    // محاكاة تحميل الصفحة
    console.log('تم تحميل منصة EdLine بنجاح!');
});