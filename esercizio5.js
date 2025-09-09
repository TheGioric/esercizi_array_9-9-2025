let colori=["rosso","verde","blu","giallo"]
for(let colore of colori)
{
    console.log(colore);
}
colori[2]="nero";
//comando per creare array da un array
let colores=colori.slice(0,2);
console.log(colores);