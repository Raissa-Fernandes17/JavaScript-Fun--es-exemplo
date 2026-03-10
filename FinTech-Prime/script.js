/*dados brutos de um formulário*/
const clienteBruto = " josé ramiro da silva";
const valorTransacaoBruto = "1558,45";
const dataVencimentoBruto = "2026-05-10";


/*Limpeza e Formatação de Nome*/
const formatarNomeTitular = (nome) => {

    const partes = nome.trim().split(" ");
    console.log(partes);

    const primeiroNome = partes[0];
    console.log(primeiroNome);

    const ultimoNome = partes[partes.length - 1];
    console.log(ultimoNome);


    /* Transforma em "Título"*/
    const formatarPalavra = (p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase();
    console.log(formatarPalavra(primeiroNome));
    console.log(formatarPalavra(ultimoNome));
    return `${formatarPalavra(primeiroNome)} ${formatarPalavra(ultimoNome)}`;
};
const nomeFormatado = formatarNomeTitular(clienteBruto);
console.log(nomeFormatado);



/*Conversão de Moeda*/
const converterParaNumero = (valorString) => {
    console.log(valorString);

    return parseFloat(valorString.replace(",", "."));
};
const valorTransacaoFormatado = converterParaNumero(valorTransacaoBruto);
console.log(valorTransacaoFormatado);



/*3. Geração de Token de Segurança*/
const gerarTokenSeguranca = () => {
    const min = 1000;
    console.log(min);

    const max = 9999;
    console.log(max);
   
    const numeroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log(numeroAleatorio);

    const anoAtual = new Date().getFullYear().toString();
    console.log(anoAtual);

    const ultimosDigitosAno = anoAtual.slice(-2); 
    console.log(ultimosDigitosAno);

    return `ID-${numeroAleatorio}-${ultimosDigitosAno}`;
};
const tokenSeguranca = gerarTokenSeguranca();
console.log(tokenSeguranca);



/*4. Lógica de Juros e Multa*/
const calcularValorFinal = (valor, dataVencimentoStr) => {
    const hoje = new Date();
    console.log(hoje);
    
    const vencimento = new Date(dataVencimentoStr);
    console.log(vencimento);

    if (hoje > vencimento) {
        const MULTA = 0.10; 
        const valorComJuros = valor + (valor * MULTA);
        console.log(valorComJuros);

        return Math.ceil(valorComJuros);
    }

    return valor;
};
console.log(calcularValorFinal(valorTransacaoFormatado, dataVencimentoBruto));
console.log(calcularValorFinal(valorTransacaoFormatado, "2024-01-01"));




const nomeFinal = formatarNomeTitular(clienteBruto);
const valorNumerico = converterParaNumero(valorTransacaoBruto);
const token = gerarTokenSeguranca();
const valorFinal = calcularValorFinal(valorNumerico, dataVencimentoBruto);

console.log("Clean Code: ");
console.log(`Cliente: ${nomeFinal}`);
console.log(`ID de Segurança: ${token}`);
console.log(`Valor Original: R$ ${valorNumerico.toFixed(2)}`);
console.log(`Valor para Pagamento: R$ ${valorFinal.toFixed(2)}`);