const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function toggleMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}
toggle.addEventListener('click', () => toggleMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    toggleMenu(false);
    toggle.focus();
  }
});
