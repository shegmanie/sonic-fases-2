function cambiarFase(tipo){
    const personaje = document.getElementById("personaje")
    const cuerpo = document.body;

    switch (tipo){
        case "esmeraldas":
            personaje.src = "img/super-sonic.gif";
            cuerpo.style.backgroundImage = "url('img/fondoSUPER2.jpg')";
            break;
        
        case "lobo":
            personaje.src = "img/werewolfsonic.gif";
            cuerpo.style.backgroundImage = "url('img/fondoLOBO.jpg')";
            break;

        case "demonio":
            personaje.src = "img/sonic exe.gif";
            cuerpo.style.backgroundImage = "url('img/fondoEXE.jpg')";
            break;
    
        default:
        personaje.src = "img/sonic normal.gif";
        cuerpo.style.backgroundColor = "#a3d8f4";
    }

    cuerpo.style.backgroundSize = "cover";
    cuerpo.style.backgroundPosition = "center";
}
