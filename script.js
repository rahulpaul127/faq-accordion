document.addEventListener('DOMContentLoaded', () => {
  const faqList = document.querySelector('.faq-list');

  // Add ONE event listener to the parent container
  faqList.addEventListener('click', (event) => {
    // Check if the click originated from inside a question button
    const question = event.target.closest('.faq-question');

    // If it wasn't a question button that was clicked, ignore it
    if (!question) return;

    const faqItem = question.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Toggle current FAQ
    if (isActive) {
      faqItem.classList.remove('active');
      question.setAttribute('aria-expanded', 'false');
      const icon = question.querySelector('.faq-icon');
      icon.src = './assets/images/icon-plus.svg';
      icon.alt = 'Plus icon';
    } else {
      faqItem.classList.add('active');
      question.setAttribute('aria-expanded', 'true');
      const icon = question.querySelector('.faq-icon');
      icon.src = './assets/images/icon-minus.svg';
      icon.alt = 'Minus icon';
    }
  });
});
