
const fetchApi = async () =>{
    const response = await fetch('https://api.github.com/users/MarcioAlex-x')
    const data = await response.json()

    const imagem = document.querySelector('.imagem')
    const titulo = document.querySelector('.titulo')
    const subtitulo = document.querySelector('.subtitulo')
    const bio = document.querySelector('.bio')
    const seguidores = document.querySelector('.seguidores')
    const seguindo = document.querySelector('.seguindo')
    const anc1 = document.querySelector('.anc1')
    const anc2 = document.querySelector('.anc2')

    imagem.setAttribute('src', data.avatar_url)
    imagem.setAttribute('alt', `imagem de ${data.name}`)
    titulo.innerHTML = data.name
    subtitulo.innerHTML = data.login
    bio.innerHTML = data.bio
    seguidores.innerHTML = data.followers
    seguindo.innerHTML = data.following
    anc1.setAttribute('href', data.html_url)
    anc2.setAttribute('href', data.blog)
}

fetchApi()
