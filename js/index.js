document.addEventListener('DOMContentLoaded', () => {
    const perfis = document.querySelectorAll('.perfil');

    perfis.forEach(perfil => {
        perfil.addEventListener('click', (e) => {
            const img = perfil.querySelector('img');
            const nome = perfil.querySelector('.nome-perfil').textContent;

            localStorage.setItem('perfilAtivoNome', nome);
            localStorage.setItem('perfilAtivoImagem', img.src);
        });
    });
});