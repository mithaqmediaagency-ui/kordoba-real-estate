const socialLinks = document.createElement('aside');
socialLinks.className = 'social-float';
socialLinks.setAttribute('aria-label', 'Social media');
socialLinks.innerHTML = `
  <a class="social-whatsapp" href="https://wa.me/201013480967" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-2.7.7.7-2.6-.3-.4A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.2l-.8 1c-.2.2-.3.2-.6.1a6.5 6.5 0 0 1-3-2.6c-.2-.3 0-.4.1-.6l.5-.6c.2-.2.2-.4.1-.6l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.6 1.2 2.8c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z"/></svg>
  </a>
  <a class="social-facebook" href="https://www.facebook.com/share/1JYq44fdr1/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.7v8Z"/></svg>
  </a>`;
document.body.appendChild(socialLinks);
