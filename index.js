// Função assíncrona com "await"
async function comando() {
  console.log('Comando 4 - dentro da função async (antes do await)')

  // Simulando uma operação assíncrona
  await new Promise(resolve => setTimeout(resolve, 500))
  
  console.log('Comando 5 - dentro da função async (depois do await)')
}

comando()

// setTimeout é colocado na "fila de tarefas" e será executado depois do código principal
setTimeout(() => {
  console.log('Comando 1 - executado após 1 segundo')
}, 1000)

setTimeout(() => {
  console.log('Comando 2 - executado após 1.5 segundos')
}, 1500)

// Esse comando é síncrono e roda imediatamente
console.log('Comando 3 - executado imediatamente')
