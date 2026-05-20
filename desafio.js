const prompt = require('prompt-sync')();

const vitorias = prompt('Digite a quantidade de vitórias do jogador: ');
const derrotas = prompt('Digite a quantidade de derrotas do jogador: ');

const saldoVitorias = parseInt(vitorias) - parseInt(derrotas);

function classificacaoRanqueada(saldoVitorias) {

    const ranks = [
        {limite: 10, rank: 'Ferro'},
        {limite: 20, rank: 'Bronze'},
        {limite: 50, rank: 'Prata'},
        {limite: 80, rank: 'Ouro'},
        {limite: 90, rank: 'Diamante'},
        {limite: 100, rank: 'Lendário'}
    ];

    for(let i=0; i<ranks.length; i++) {
        if (saldoVitorias <= ranks[i].limite){
            return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${ranks[i].rank}`;
        }
    }


    return `O Herói tem de saldo de ${saldoVitorias} está no nível de Imortal`;

}

console.log(classificacaoRanqueada(saldoVitorias));

