function control(){
    let clientes;

    clientes=prompt("Cliente que desea consultar");

    switch(clientes){

        case'001':
            alert("El cliente carlos lopez es solvente");
            break;
        case '002':
            alert("El cliente maria gonzalez es solvente");
            break;
        case '003':
            alert("El cliente felipe garcia es insolvente");
            
        if (confirm('Desea notificarle al cliente?')){
            window.location.href='notificacion.html';
            
        }else{
            alert('Hasta otro momento');

        }

        default:("No se encontro el codigo")
        





    }
}

function plan(){
    let atleta;
    let peso;
    let altura;
    let imc;

    atleta=prompt("Nombre del atleta");
    peso=prompt("Peso del atleta en kg");
    altura=prompt("ALtura del atleta en cm");
    imc=peso/(altura*altura);
    alert("El IMC de su cliente es: " + imc);

    if(imc<18){
        alert("Su atleta es ectomorfo");
        window.location.href="../plan/plan1.html";
    }else
        if(imc>=18.5 && imc <=24.9){
            alert("Su atleta es mesomorfo");
            window.location.href="../plan/plan2.html"
        }
        
        {
        
    }
}
