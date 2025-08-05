let nombre = document.getElementById('nombre');
nombre.innerHTML = '';
let usuario = prompt('¿Cual es tu nombre?');
nombre.innerHTML = `${usuario} ya puedes registrar tus operaciones bancarias`;
let registrar = document.getElementById('registrar');
let listar = document.getElementById('listar');
let reiniciar = document.querySelector('#reiniciar');
let titulo = document.querySelector('#titulo');
let listado = document.querySelector('#listado');
let totalDepositos = document.querySelector('#depositos');
let totalRetiros = document.querySelector('#retiros');
let totalSaldo = document.querySelector('#saldo');
let depositos = 0;
let retiros = 0;
let saldo = 0;
let operaciones = [];
let continuar = true;
let monto = 0;
function registrarOperaciones(){
    do {
        monto = Number(prompt('Indica tu monto de la operacion - (Si es un retiro debe anteponer el signo -)'));
        if (monto === 0) {
            alert('El monto debe ser un valor mayor a 0');
            continue;
        }
        operaciones.push(monto);
        //console.log(operaciones);
        continuar = confirm('Desea continuar)');
    } while (continuar === true);
}

registrar.onclick = registrarOperaciones;

listar.addEventListener('click', function(){
    console.log(operaciones);
    titulo.innerHTML='';
    titulo.innerHTML = 'Movimientos de tu cuenta bancaria';
    for(let i=0; i < operaciones.length; i++){
        if (operaciones[i] > 0) {
            listado.innerHTML += `<li style='color: green'>${operaciones[i]} </li>`;
            depositos = depositos + operaciones[i]; 
        } else{
            listado.innerHTML += `<li style='color: red'>${operaciones[i]} </li>`;
            retiros = retiros + operaciones[i]; 
        }
    }
    saldo = depositos + retiros;
    totalDepositos.innerHTML = `Total de depositos: S/ ${depositos}`;
    totalRetiros.innerHTML = `Total de retiros: S/${retiros}`;
    totalSaldo.innerHTML = `Tu saldo: S/ ${saldo}`;
})

reiniciar.addEventListener('click', function(){
    window.location.href = 'index.html';
})

