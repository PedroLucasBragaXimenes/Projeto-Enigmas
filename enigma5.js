function verificar(){
    let nome = document.getElementById("nome").value;
    nome = nome.toLowerCase()
    

    if(nome == "gohan"){
        window.location.assign("http://127.0.0.1:5500/sextoenigma.html")
    } 
     else{
      alert("eRrOr")
    }
}