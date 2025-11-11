const fetchApi =  async ()=>{
    const response =  await fetch('https://api.github.com/users/MarcioAlex-x')
    const data = await response.json()
    
    const resultado = document.querySelector('.resultado')

    const imagem = document.createElement('img')
    imagem.setAttribute('src',data.avatar_url)
    imagem.setAttribute('alt',data.login)

    imagem.style.borderRadius = '50%'
    imagem.style.width = '100px'

    resultado.appendChild(
        imagem
    )
}

fetchApi()
