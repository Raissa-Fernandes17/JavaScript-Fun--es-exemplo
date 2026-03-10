let nomeSujo = "  Maria da Silva  ";
console.log(nomeSujo);

const formatarNomeParaExibicao = (nomeSujo) => {
    const nomeLimpo = nomeSujo.trim().toLowerCase();
    console.log(nomeLimpo);

    const partes = nomeLimpo.split(" ");
    console.log(partes);
    // Pega o primeiro e o último nome com elegância

    const primeiroNome = partes[0];
    console.log(primeiroNome);

    const ultimoNome = partes[partes.length - 1];
    console.log(ultimoNome);

    console.log(`${primeiroNome} ${ultimoNome}`.toUpperCase());
};

formatarNomeParaExibicao(nomeSujo);

