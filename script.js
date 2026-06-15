// Variável para guardar em qual slide estamos (começa no 0, que é o primeiro)
let currentSlideIndex = 0;

// Seleciona todos os elementos com a classe 'slide'
const slides = document.querySelectorAll('.slide');

// Seleciona os botões
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const sliderContainer = document.querySelector('.slider-container');

// Função para mudar de slide
function changeSlide(direction) {
    currentSlideIndex += direction;
    updateSlider();
}

// Função para ir para um slide específico (usada no botão de reiniciar)
function goToSlide(index) {
    currentSlideIndex = index;
    updateSlider();
}

// Função principal que move a tela e atualiza os botões
function updateSlider() {
    // Calcula o quanto a tela precisa "andar" para o lado
    // Ex: Se o índice for 1 (segundo slide), ele move -100vw para a esquerda
    const translateXValue = -(currentSlideIndex * 100);
    
    // Aplica o movimento no container pelo CSS
    sliderContainer.style.transform = `translateX(${translateXValue}vw)`;

    // Desativa o botão "Anterior" se estiver no primeiro slide
    if (currentSlideIndex === 0) {
        prevBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
    }

    // Desativa o botão "Próximo" se estiver no último slide
    if (currentSlideIndex === slides.length - 1) {
        nextBtn.disabled = true;
    } else {
        nextBtn.disabled = false;
    }
}

// Executa a função uma vez assim que a página carrega para arrumar os botões
updateSlider();