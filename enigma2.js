function verificar(){
    let resposta = document.getElementById("resposta").value;
    resposta = resposta.toLowerCase()

    if(resposta == "gemeos"){
        window.location.assign("http://127.0.0.1:5500/terceiroenigma.html")
    } else{
        alert("eRroR")
    }

}

