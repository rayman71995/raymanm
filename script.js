// Example script for added interactivity, if needed
// For now, it adds a subtle effect to headings on hover
document.querySelectorAll('h2').forEach(heading => {
  heading.addEventListener('mouseenter', () => {
    heading.style.color = '#fff';
    heading.style.transform = 'scale(1.05)';
  });
  heading.addEventListener('mouseleave', () => {
    heading.style.color = '#90ee90';
    heading.style.transform = 'none';
  });
});