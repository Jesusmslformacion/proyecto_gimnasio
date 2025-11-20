function facturacion(){
    let cliente;
    let descripcion;
    let cantidad;
    const precio = 30;
    let importe;
    let total_neto;
    let iva;
    let total_general;

    cliente=prompt("Nombre del cliente");
    descripcion=prompt("Descripcion del servicio: ");
    cantidad=prompt("Cantidad: ");
    importe=cantidad*precio;
    total_neto=importe;
    iva=importe*0.21;
    total_general=importe+iva;

    document.getElementById('demo5').innerHTML=importe;
    document.getElementById('demo').innerHTML=cliente;
    document.getElementById('demo2').innerHTML=descripcion;
    document.getElementById('demo3').innerHTML=cantidad;
    document.getElementById('demo4').innerHTML=precio;
    document.getElementById('demo6').innerHTML=total_neto;
    document.getElementById('demo7').innerHTML=iva;
    document.getElementById('demo8').innerHTML=total_general;

}

function printDiv(nombreDiv){
    var contenido = document.getElementById(nombreDiv).innerHTML;
    var contenidoOriginal = document.body.innerHTML;

    document.body.innerHTML = contenido;

    window.print();

    document.body.innerHTML = contenidoOriginal;
}

function ingresos(){

    
    let consulta;
    

    consulta = prompt("Que mes desea consultar: ").toLowerCase();

    switch(consulta){

        case "enero":
               document.getElementById('mes').innerHTML=( "<h2>" + "ingresos cuotas mensuales: 8000" +"<br>" +"ingreso de nuevas inscripcione: 1000" +"<br>" + "ingresos servicios: 3000" +"<br>" + "ingresos de alimentos y bebidas: 2000" +"<br>" +"gastos varios: 1500" +"<br>"   +"gastos fijos 5000" +"<br>" + "Ingresos Netos: 7500 del mes" +"</h2>");
               document.getElementById('mes1').innerHTML= consulta;
               break;
     

         case "febrero":
               document.getElementById('mes').innerHTML=( "<h2>" + "ingresos cuotas mensuales: 5000" +"<br>" +"ingreso de nuevas inscripcione: 1000" +"<br>" + "ingresos servicios: 2000" +"<br>" + "ingresos de alimentos y bebidas: 1000" +"<br>" +"gastos varios: 500" +"<br>"   +"gastos fijos 5000" +"<br>" + "Ingresos Netos: 6500 del mes" +"</h2>");
               document.getElementById('mes1').innerHTML= consulta;
               break;

         case "marzo":
               document.getElementById('mes').innerHTML=( "<h2>" + "ingresos cuotas mensuales: 5000" +"<br>" +"ingreso de nuevas inscripcione: 800" +"<br>" + "ingresos servicios: 2000" +"<br>" + "ingresos de alimentos y bebidas: 2000" +"<br>" +"gastos varios: 1000" +"<br>"   +"gastos fijos 5000" +"<br>" + "Ingresos Netos: 4500 del mes" +"</h2>");
               document.getElementById('mes1').innerHTML= consulta;
               break;

         case "abril":
               document.getElementById('mes').innerHTML=( "<h2>" + "ingresos cuotas mensuales: 8000" +"<br>" +"ingreso de nuevas inscripcione: 1000" +"<br>" + "ingresos servicios: 3000" +"<br>" + "ingresos de alimentos y bebidas: 2000" +"<br>" +"gastos varios: 1500" +"<br>"   +"gastos fijos 5000" +"<br>" + "Ingresos Netos: 7500 del mes" +"</h2>");
               document.getElementById('mes1').innerHTML= consulta;
               break;

          case "mayo":
               document.getElementById('mes').innerHTML=( "<h2>" + "ingresos cuotas mensuales: 7000" +"<br>" +"ingreso de nuevas inscripcione: 1000" +"<br>" + "ingresos servicios: 2000" +"<br>" + "ingresos de alimentos y bebidas: 2000" +"<br>" +"gastos varios: 1500" +"<br>"   +"gastos fijos 8000" +"<br>" + "Ingresos Netos: 5500 del mes" +"</h2>");
               document.getElementById('mes1').innerHTML= consulta;
               break;
          
          default:
               document.getElementById('mes1').innerHTML= consulta;
              document.getElementById('mes').innerHTML=(   "<BR>"+"INGRESO NO REGISTRADO EN SISTEMA")
    }









}




function ingreso_neto(){

    let cuotas;
    let incripciones;
    let servicios;
    let dietas;
    let gastos_varios;
    const gastos_fijos = 5000;
    let ingresos;

    cuotas=prompt("TOTAL CUOTAS: ");
    incripciones=prompt("TOTAL INSCRIPCIONES: ");
    servicios=prompt("TOTAL SERVICIOS: ");
    dietas=prompt("TOTAL DIETAS: ");
    gastos_varios=prompt("TOTAL GASTOS VARIOS: ");

    ingresos= (Number(cuotas)+Number(incripciones)+Number(servicios)+Number(dietas))-(Number(gastos_varios)+Number(gastos_fijos));

    document.getElementById('demo22').innerHTML= ingresos;
    document.getElementById('demo23').innerHTML= incripciones;
    document.getElementById('demo24').innerHTML= servicios;
    document.getElementById('demo25').innerHTML= dietas;
    document.getElementById('demo26').innerHTML= gastos_varios;
    document.getElementById('demo27').innerHTML= gastos_fijos;
    document.getElementById('demo28').innerHTML= cuotas;



}

function gastos(){

    let lunes,martes,miercoles,jueves,viernes,sabado;
    let gastos_semanal;
    const gastos_fijos=125;
    let gastos_total;
    const fondo_caja=500;
    let promedio_gastos;
    let caja;
    

    lunes=prompt("gastos del dia lunes: ");
    martes=prompt("gastos del dia martes: ");
    miercoles=prompt("gastos del dia miercoles: ");
    jueves=prompt("gastos del dia jueves: ");
    viernes=prompt("gastos del dia viernes: ");
    sabado=prompt("gastos del dia sabado: ");


    gastos_semanal=Number(lunes)+Number(martes)+Number(miercoles)+Number(jueves)+Number(viernes)+Number(sabado);
    gastos_total=gastos_semanal+gastos_fijos;
    caja=fondo_caja-gastos_semanal;
    promedio_gastos=gastos_total/6;

    if(fondo_caja>gastos_total){
        alert("Felicidades")
    } else{
        alert("Te pasaste")
    }

    document.getElementById('demo29').innerHTML=lunes;
    document.getElementById('demo30').innerHTML=martes;
    document.getElementById('demo31').innerHTML=miercoles;
    document.getElementById('demo32').innerHTML=jueves;
    document.getElementById('demo33').innerHTML=viernes;
    document.getElementById('demo34').innerHTML=sabado;
    document.getElementById('demo35').innerHTML=gastos_semanal;
    document.getElementById('demo36').innerHTML=gastos_total;
    document.getElementById('demo37').innerHTML=caja;
    document.getElementById('demo38').innerHTML=promedio_gastos;













}