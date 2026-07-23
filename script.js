document.querySelectorAll('.tarjetas-chef').forEach(tarjeta => {
    tarjeta.addEventListener('click', function() {
        this.classList.toggle('volteada')
    })
})

document.querySelectorAll('.tarjetas-platos').forEach(tarjeta => {
    tarjeta.addEventListener('click', function() {
        this.classList.toggle('volteada')
    })
})