function verificar(){
    let nome = document.getElementById("nome").value;
    nome = nome.toLowerCase()
    

    if(nome == "helder"){
        window.location.assign("http://127.0.0.1:5500/setimoenigma.html")
    } 
     else{
      alert("eRrOr")
    }
}