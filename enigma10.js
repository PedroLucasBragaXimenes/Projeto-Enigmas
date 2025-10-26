function verificar(){
    let nome = document.getElementById("nome").value;
    nome = nome.toLowerCase()
    
    if(nome == "strikehard"){
        window.location.assign("http://127.0.0.1:5500/fim.html")
     } else{
        window.location.assign("https://youtu.be/dQw4w9WgXcQ?si=2X4O_57SfasWGJIg")
    }
}