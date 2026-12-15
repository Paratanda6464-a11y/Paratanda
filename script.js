const total = 90;

let cont = document.getElementById("catalogo");


function cargar(){

let h = '<div class="grid">';


for(let i=1;i<=total;i++){

let n = String(i).padStart(3,'0');


h += `

<div class="card">

<div class="imagen-producto">

<img src="catalogo/modelo_${n}.jpeg">

</div>


<div class="info-producto">


<div class="modelo">

MODELO #${n}

</div>


<div class="marca">

PARATANDA

</div>


<button class="detalle" onclick="verModelo('${n}')">

VER MODELO

</button>


</div>

</div>

`;

}


h += '</div>';

cont.innerHTML = h;

}



function buscar(){

let v = document
.getElementById("buscador")
.value
.toLowerCase();



document
.querySelectorAll(".card")
.forEach((c)=>{


let texto = c.innerText.toLowerCase();



if(texto.includes(v) || v===""){

c.style.display="block";

}else{

c.style.display="none";

}


});

}




function verModelo(numero){


let ventana = document.createElement("div");


ventana.className="modal";


ventana.innerHTML = `


<div class="modal-contenido">


<button class="cerrar" onclick="cerrarModelo()">

✕

</button>



<img src="catalogo/modelo_${numero}.jpeg">



<h2>

MODELO #${numero}

</h2>



<p>

PARATANDA

</p>



<button class="cerrar-modelo" onclick="cerrarModelo()">

CERRAR

</button>


</div>


`;


document.body.appendChild(ventana);


}



function cerrarModelo(){

let modal=document.querySelector(".modal");

if(modal){

modal.remove();

}

}



cargar();
