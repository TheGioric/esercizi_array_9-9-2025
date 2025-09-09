let spesa=["pane","latte","uova"]
spesa.push("pasta","olio")
//rimuove il primo elemento
spesa.shift();
if(spesa.includes("olio")){
    console.log(spesa);
}