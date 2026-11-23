const video = document.querySelector('.marco-video video');
const titulo = document.querySelector('.titulo-sesion');

if (video && titulo) {
  const marcarInicio = () => titulo.classList.add('video-iniciado');
  video.addEventListener('playing', marcarInicio, { once: true });
  if (!video.paused && video.currentTime > 0) marcarInicio();
}
