const hamMenu = document.querySelector(`.ham-menu`);
const offScreenMenu = document.querySelector(`.off-screen-menu`)
const offScreenNav = document.querySelector('.off-screen-nav')

hamMenu.addEventListener('click', () => {
  hamMenu.classList.toggle('active');
  offScreenMenu.classList.toggle('active');
})

offScreenNav.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;

  hamMenu.classList.remove('active')
  offScreenMenu.classList.remove('active')
});
