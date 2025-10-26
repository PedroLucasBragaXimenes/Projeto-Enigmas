function verificar(){
    let nome = document.getElementById("nome").value;
    

    if(nome == "757"){
        window.location.assign("http://127.0.0.1:5500/nonoenigma.html")
    } else{
        alert("eRrOr")
    }
}