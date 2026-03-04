function MyFunction() {

    let cuenta = document.getElementById("cuenta").value;
    let pers = document.getElementById("pers").value;

    console.log(`El preu del compte es de ${cuenta}`);
    console.log(`El nombre dels començals es de ${pers}`)
    result = (cuenta / pers).toFixed(2);

    console.log("Heu de pagar " + result);
    document.getElementById("output").innerHTML = `Heu de pagar ${result} € per persona`;

}