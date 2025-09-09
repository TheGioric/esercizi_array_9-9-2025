let libri=["harry potter","il signore degli anelli","1984"]
libri.unshift("il piccolo principe");
libri.splice(2,1);
libri.splice(1,0,"Dune","It");
if(libri.includes("It")){
    console.log(libri);
    alert("BUUUHUHUHU!👻")
}
for(let i=0;i<libri.length;i++)
{
    console.log(libri[i]);
    if(libri[i]=="It")
    {
        alert("georgeeee,la barchetta🤡");
    }
}