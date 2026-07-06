const btn = document.getElementById('theme-toggle');
const body = document.body;


btn.onclick = function(){
    console.log(body.style.background)
    if (body.style.background === "white") {
        body.style.background = 'black';
        body.style.color = 'white';
        btn.textContent = '☀️';
    } else {
        body.style.background = 'white';
        body.style.color = 'black';
        btn.textContent = '🌒';

    }

}




const inp2 = document.getElementById('inp2');
const h2 = document.getElementById('myH2');

inp2.addEventListener('input', function(){
    let uzs_ils = 3500;

    let result = +inp2.value / uzs_ils;
    console.log(result);

    h2.textContent = `$${result.toFixed(2)}`
});

let now1 = new Date();

const h22 = document.getElementById(`h22`);
h2.textContent = `${now1.getHours()}.${now1.getMinutes()}.${now1.getSeconds()}.${now1.getFullYear()}`