const URL = "https://restcountries.com/v3.1/name/"
async function Buscar() {
    let buscar = prompt("Ingrese el nombre del pais que desea buscar")
    Pais(buscar)
}
async function Pais(buscar){
    const consulta = await fetch(URL + buscar)
    let dato = await consulta.json()
    document.getElementById("continente").textContent = `CONTINENTE: ${dato[0].region}`
    document.getElementById("capital").textContent = `CAPITAL: ${dato[0].capital}`
    document.getElementById("bandera").src = dato[0].flags.png
}