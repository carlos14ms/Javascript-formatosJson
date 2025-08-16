let datosJson;
fetch('cliente.json')
    .then(res => res.json())
    .then((salida) => {
        datosJson = salida;

        let elementoNombre = document.getElementById('nombre');
        let elementoNrocuenta = document.getElementById('Ncuenta');
        let elementoSaldo = document.getElementById('saldo');
        let elementoCBU = document.getElementById('cbu');
        elementoNombre.textContent = datosJson.nombre;
        elementoNrocuenta.textContent = datosJson.Nrocuenta;
        elementoSaldo.textContent = datosJson.saldo.Montodolares;
        elementoCBU.textContent = datosJson.Cbu;
    })
    .catch(function (error) {
        alert((error))
    })