// JavaScript básico para upload e player, inspirado na simplicidade do untitled.stream

document.getElementById('uploadBtn').addEventListener('click', function() {
    const fileInput = document.getElementById('audioFile');
    const audioPlayer = document.getElementById('audioPlayer');
    const trackTitle = document.getElementById('trackTitle');
    
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const url = URL.createObjectURL(file);
        audioPlayer.src = url;
        trackTitle.textContent = file.name;
        audioPlayer.play();
    } else {
        alert('Selecione um arquivo de áudio primeiro!');
    }
});

// Exemplo de interação com os botões de play na galeria (pode ser expandido com dados reais)
document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('Reproduzindo faixa... (Integre com backend para funcionalidade real)');
    });
});