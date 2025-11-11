const dataFormatada = (arg) =>{
    const data = new Date()
    arg = data.toLocaleDateString('pt-BR',{
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    })
    return arg
}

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

const fetchRepos = async () =>{
    try {
        const response = await fetch('https://api.github.com/users/MarcioAlex-x/repos')
        const data = await response.json()
        
        console.log(data)
        const repos = document.querySelector('.repos')
        
        let lista = ''
        
        data.forEach((repo)=>{
            lista += `
            <div class="col-4">
                <h2>${repo.name}</h2>
                <p>${repo.allow_forking === true ? 'Repositório permite fork' : 'Repositório não permite fork'}</p>
                <p>URL para clone: ${repo.clone_url}</p>
                <p>Criado em: ${dataFormatada(repo.created_at)}</p>
                <p>Ultima atualização ${repo.updated_at}</p>
                <p>Descrição: ${repo.description === null ? 'Não informada' : repo.visibility}</p>
                <p>Linguagem: ${repo.language}</p>
                <p>Vizibilidade: ${repo.visibility === 'public' ? 'Pública' : 'Privada'}</p>
            </div>
            `
        })
        
        repos.innerHTML = lista
        
    } catch (err) {
        console.error(err)
    }
}

fetchApi()
fetchRepos()
