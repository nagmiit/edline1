// كود JavaScript للتفاعلية
document.addEventListener('DOMContentLoaded', function() {
    // معالجة إرسال النماذج
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('تم تسجيل الدخول بنجاح! سيتم توجيهك إلى لوحة التحكم.');
        this.reset();
    });
    
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('تم إنشاء حسابك بنجاح! سيتم التواصل معك لتأكيد التسجيل.');
        this.reset();
    });
    
    // تأثير التمرير للصور
    const serviceSlides = document.querySelectorAll('.service-slide');
    
    serviceSlides.forEach(slide => {
        slide.addEventListener('mouseenter', function() {
            this.querySelector('img').style.transform = 'scale(1.1)';
        });
        
        slide.addEventListener('mouseleave', function() {
            this.querySelector('img').style.transform = 'scale(1)';
        });
    });
    
    // سحب تلقائي لصور الطلاب كل 3 ثوان
    const studentSlides = document.querySelectorAll('.students-slide');
    let currentSlide = 0;
    
    function showSlide(index) {
        studentSlides.forEach(slide => slide.classList.remove('active'));
        studentSlides[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % studentSlides.length;
        showSlide(currentSlide);
    }
    
    setInterval(nextSlide, 3000);
    
    // فتح نافذة المواد الدراسية
    document.getElementById('browseSubjects').addEventListener('click', function() {
        document.getElementById('subjectsModal').style.display = 'flex';
    });
    
    // فتح نافذة عن المنصة
    document.getElementById('aboutPlatform').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('aboutModal').style.display = 'flex';
    });
    
    // إغلاق النوافذ
    document.querySelectorAll('.close-modal').forEach(button => {
        button.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // إغلاق النافذة عند النقر خارج المحتوى
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
    
    // تفعيل القوائم في الفوتر للجوال
    if (window.innerWidth <= 768) {
        document.getElementById('subjectsToggle').addEventListener('click', function() {
            document.getElementById('subjectsList').classList.toggle('show');
        });
        
        document.getElementById('teachersToggle').addEventListener('click', function() {
            document.getElementById('teachersList').classList.toggle('show');
        });
        
        document.getElementById('faqToggle').addEventListener('click', function() {
            document.getElementById('faqList').classList.toggle('show');
        });
    }
    
    // محاكاة تحميل الصفحة
    console.log('تم تحميل منصة EdLine لطلاب المدارس بنجاح!');
});