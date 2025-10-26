function verificar(){
    let nome = document.getElementById("nome").value;
    nome = nome.toLowerCase()
    

    if(nome == "4anos"){
        window.location.assign("http://127.0.0.1:5500/quintoenigma.html")
    } else if(nome == 4){
        alert("4 o quê?")
    } else{
         alert("eRrOr")
    }
}