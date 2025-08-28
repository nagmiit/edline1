// إضافة تفاعلية بسيطة للنماذج
document.addEventListener('DOMContentLoaded', function() {
  // إغلاق التفاصيل الأخرى عند فتح واحدة
  const detailsElements = document.querySelectorAll('details');
  detailsElements.forEach(detail => {
    detail.addEventListener('click', () => {
      if (detail.open) {
        detailsElements.forEach(otherDetail => {
          if (otherDetail !== detail && otherDetail.open) {
            otherDetail.open = false;
          }
        });
      }
    });
  });
  
  // تأثير سلس للتمرير إلى الأقسام
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
        
        // إذا كان عنصر تفاصيل، نفتحه
        if (targetElement.tagName === 'DETAILS') {
          targetElement.open = true;
        }
      }
    });
  });
  
  // معالجة إرسال النماذج
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // هنا يمكنك إضافة كود إرسال البيانات إلى الخادم
      alert('تم إرسال البيانات بنجاح! سنتواصل معك قريباً.');
      form.reset();
    });
  });
  
  // إضافة تأثيرات عند التمرير
  window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
      header.style.boxShadow = 'var(--shadow)';
    }
  });
});