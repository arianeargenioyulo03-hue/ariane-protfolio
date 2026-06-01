(function(){
  // EMAILJS CONFIGURATION - FULLY WORKING CONTACT FORM
  const EMAILJS_PUBLIC_KEY = "lS9PZ4-2wDFWDj7Ht";
  const EMAILJS_SERVICE_ID = "service_3v0z6fq";
  const EMAILJS_TEMPLATE_ID = "template_982eud7";
  
  // Initialize EmailJS
  emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY,
  });
  
  const sendBtn = document.getElementById('sendBtn');
  const feedbackDiv = document.getElementById('feedback');
  const nameInput = document.getElementById('cName');
  const emailInput = document.getElementById('cEmail');
  const msgInput = document.getElementById('cMsg');

  function showFeedback(message, isError = false) {
    feedbackDiv.style.color = isError ? '#f87171' : '#34d399';
    feedbackDiv.innerHTML = message;
    setTimeout(() => {
      if (feedbackDiv.innerHTML === message) feedbackDiv.innerHTML = '';
    }, 5000);
  }

  async function sendEmailViaJS() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = msgInput.value.trim();

    if (!name) { showFeedback('❌ Please enter your name.', true); nameInput.focus(); return; }
    if (!email || !email.includes('@') || !email.includes('.')) { showFeedback('❌ Valid email address required.', true); emailInput.focus(); return; }
    if (!message) { showFeedback('❌ Please write a message.', true); msgInput.focus(); return; }

    const originalText = sendBtn.innerHTML;
    sendBtn.innerHTML = '<i class="fas fa-circle-notch loader-icon"></i> Sending...';
    sendBtn.disabled = true;

    try {
      const templateParams = {
        to_name: "Ariane Yulo",
        from_name: name,
        from_email: email,
        message_html: message,
        reply_email: email,
        subject: `Portfolio Contact from ${name}`,
        timestamp: new Date().toLocaleString()
      };
      
      const result = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
      
      if (result.status === 200) {
        showFeedback('✨ Message sent successfully! Ariane will reply within 48 hours.', false);
        nameInput.value = '';
        emailInput.value = '';
        msgInput.value = '';
      } else {
        throw new Error(`Unexpected status: ${result.status}`);
      }
    } catch (error) {
      console.error('EmailJS error details:', error);
      showFeedback('⚠️ Unable to send message. Please email directly: arianeargenioyulo03@gmail.com', true);
    } finally {
      sendBtn.innerHTML = originalText;
      sendBtn.disabled = false;
    }
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', sendEmailViaJS);
  }

  // Intersection Observer for reveal animations & active nav
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        navLinks.forEach(a => a.classList.remove('active'));
        const link = document.querySelector(`nav a[href="#${e.target.id}"]`);
        if(link) link.classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => io.observe(s));

  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(entries => { 
    entries.forEach(e => { 
      if(e.isIntersecting){ 
        e.target.classList.add('in-view'); 
        revealObs.unobserve(e.target); 
      } 
    }); 
  }, { threshold: 0.1 });
  reveals.forEach(r => revealObs.observe(r));

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const hash = a.getAttribute('href');
      if(hash && hash !== '#') {
        const target = document.querySelector(hash);
        if(target){ e.preventDefault(); target.scrollIntoView({ behavior:'smooth', block:'start' }); }
      }
    });
  });

  console.log('Portfolio ready — EmailJS configured and contact form active.');
})();