// const n1=1;
// const n2=2;
const numero1=document.querySelector("#N1");
const numero2=document.querySelector("#N2");

const total=document.querySelector("#total");
const botao=document.querySelector("#somar")
// let clicou=true;


function somar(){


	const n1= Number(numero1.value);
	const n2= Number(numero2.value);
	total.textContent=n1+n2;


	// console.log(total)

}


botao.addEventListener("click", somar );
// somar()





