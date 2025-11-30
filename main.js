const nota1 = document.getElementById('nota1');
const nota2 = document.getElementById('nota2');

function calcular_media() {
    const nota1 = parseFloat(document.getElementById('nota1').value) || 0;
    const nota2 = parseFloat(document.getElementById('nota2').value) || 0;

    const media = (36 - (nota1 + (nota2 * 2))) / 3;

    const nota3 = document.getElementById('nota3');
    nota3.value = media.toFixed(1);

    console.log(nota1, nota2, media);

    if (nota3.value > 6){
        nota3.style.color = 'red';
    } else{
        nota3.style.color = 'black';
    }

    if (nota1 === 0 || nota2 === 0){
        nota3.value = '';
    }

    if (nota1 > 10){
        nota1.value = '';
    }
}

nota1.addEventListener('input', calcular_media);
nota2.addEventListener('input', calcular_media);

