function verificar(){
    let nome = document.getElementById("nome").value;
    nome = nome.toLowerCase()

    if(nome == "101x100"){
        window.location.assign("http://127.0.0.1:5500/enigmafinal.html")
    } else {
        alert("eRrOr")
    }


}