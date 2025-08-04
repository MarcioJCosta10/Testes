/*
>> Contar votos:
Começamos contando os votos.

>> ver cada par e ver o campeão:
Uma vez que todos tenham indicado suas preferências, olhar cada par de candidatos e determinar quem seria o vencedor da eleição para aquele par especifico;

>> classificar os pares em ordem decrescente:
Após ter todos este pares, o próximo passo é classificar estes pares, vamos classificar em força decrescente de vitoria, onde a margem de vitoria for mais forte ou mais ampla
é a primeira e desceremos para a menor margem de vitoria no final.

>> trave os pares do mais forte para o mais fraco adicionando aresta apenas se não criar criculo:
Após classificar os pares, o próximo passo é bloquear esses pares um de cada vez, começando pelo par mais forte, vamos travar cada par, ou seja, adicione uma aresta ao gráfico, desde que esta aresta
não crie um círculo.

>> se criar um circulo pule o par:
Se criar um circulo vamos pular essa aresta e passar para o próximo par;

>> determinar vencedor com o gráfico verificando a fonte que não tem seta apontando para si:
Depois que tivermos o gráfico resultante, podemos determirar o vencedor da eleição:
apenas verifcando quem é a fonte do gráfico: ou seja que não tem seta apontando para si.

Estruturas de dados:
array de nomes de candidatos
candidates = [ "Alice", "Bob", "Charlie" ]
------------------------------------------------------------------------------------------------
array de preferencias [i][j] --> numero de eleitores que preferem o candidato i sobre o candidato j;
captura todos os dados que precisamos sobre as preferencias individuais do eleitor para determinar quem são os pares e quem é o vencedor;

preferences = [i][j]

Exemplo:
cadidates = ["Alice","Bob","Charlie"]
eleitores:
   0         1           2         3
  VOTO      VOTO       VOTO       VOTO
1 Alice     Alice      Charlie    Bob
2 Charlie   Charlie    Alice      Alice
3 Bob       Bob        Bob        Charlie

preferences =           A             B             C
             A   [      0     ][      3      ][     3      ] --> esta linha é preferência por Alice   A > A        A > B         A > C
             B   [      1     ][      0      ][     1      ] --> esta linha é preferência por Bob     B > A        B > B         B > C
             C   [      1     ][      3      ][     0      ] --> esta linha é preferência por Charlie C > A        C > B         C > C


-----------------------------------------------------------------------------
Estrutura para representar um par:
Representa o index do candidato na matriz de candidatos que é o vencedor ou o perdedor;

typedef struct
{
    int winner;  --> index candidato vencedor
    int loser;   --> index candidato perdedor
} pair;

-------------------------------------------------------------------------------------
Esse pares serão adicionados aos pares: >> apenas se não empatar
pair pairs[9 * (MAX - 1) / 2];

É uma matriz de todos os pares em que cada um dos candidatos pode ser preferido em detrimento do outro:
Em outras palavras se houver um par em que os dois candidatos empatam e nenhuma pessoa é favorecida em relação a outra
não vamos nos encomodar em adicionar esse para a matriz;

--------------------------------------------------------------------------------------
if(i de f == true ){blockarest que aponta de i para j}
Usarei a matriz de pares para gerar um gráfico chamado:
Loked um array bool bidimensional representando o grafo canditato;

loked = [i][j]         --> se bloqueado de i de j for verdadeiro significa que bloqueamos a aresta ou seta apontando do candidade i para o candidato j; i==>j
loked = [false][false] --> iniciamente todos os valores de loked será false porque não temos setas apontando para lugar nenhum;
                           mas toda vez que você quiser adicionar uma seta ou uma borda apontando para de um candoidato  para outro,
                           você deve alterar o valor de loked [i][j] para verdadeiro, para alguns candidatos i e j;

----------------------------------------------------------------------------------------
Funções que devo implementar
vote
record_preferences
add_pairs
sort_pairs
lock_pairs
print_winer

--------------------------------------------------------------------------------------------
vote:
Será chamada toda vez que um eleitor indicar que um candidato tem alguma classificação em suas preferencias;

int rank     --> classificação em si
string name  --> nome do candidato
int ranks    --> matriz de todas as classificações desse eleitor em particular

O que devo fazer é:
procurar na matriz de candidato um candidato com o mesmo nome == name;
se encontrar:
atualizar a matriz de classificação para esse eleitor em especifico e return true;
ranks[i] representa a í-enésima preferencia do eleitor, portanto:
0 é a preferncia do candidato A,
1 é a prefrencia do candidato B e assim por diante;

se não encontrar:
você não deve atualizar nenhuma classificação apenas return false;


bool vote ( int rank, string name, int ranks[])
{
    //TODO
}
------------------------------------------------------------------------------------------------------------
record_preferences:
Essa classificação será a entrada de record_preferences:
Será chamada uma vez para cada eleitor.
Leva como entrada o que os usuários classificaram.
Todas as suas classificações para todos os candidatos.

O que vou fazer é:
Atulizar a matriz preference com base nas classificações atuais do eleitor.
Será chamada para cada um dos eleitores:


Exemplo da classificação de um eleitor:

ranks de escolha dos candidatos deste eleitor: [ 3 , 0 , 4 , 1 , 2]
cadidato 3 é preferido sobre os outros candidatos: 0 4 1 2
cadidado 0 é preferido sobre os outros candidatos: 4 1 2
cadidado 4 é preferido sobre os outros candidatos: 1 2
cadidado 1 é preferido sobre os outros candidatos: 2
cadidato 2 não é preferido sobre nenhum:

Preciso determinar quem são os mais preferidos em relação aos outros, neste caso:

1º --> 3
2º --> 0
3º --> 4
4º --> 1
5º --> 2

Assim teremos uma representação da classificação de cada candidato em relação aos outros.
----------------------------------------------------------------------------------------------------------------
add_pairs:

O proximo passo é olhar para cada par de candidatos e determinar o vencedor e o perdedor do especifico par.
Adicionalos aos pares matriz na função add_pairs:

O add_pairs vai fazer é adicionar cada par de candidato ao array pairs, se um dos candidatos realmente for preferido em relação ao outro para este par.
add_pairs --> pairs;

Atualizar a conta de pares de variaveis globais: pair_count, para representar o número total de pares que você adicionou a matriz de pares.

add_pars:

exemplo:
Caso a matriz de preferencia seja essa:
------------------
Entendimento sobre a matriz de preferencia:
[0 e 0  , 0 e 1 , 0 e 2]
[1 e 0  , 1 e 1 , 1 e 2]
[2 e 0  , 2 e 1 , 2 e 2]



preferences:
[0 , 3 , 1]
[1 , 0 , 2]
[3 , 2 , 0]
------------------

result para add_pairs

winner: 0  |  winner: 2
Loser:  1  |  Loser:  0

Existe o par 0 e 1: onde o candidato 0 é preferido ao candidato 1.
Sabemos disso pois se olharmos para  matriz preferences podemos ver que:
0 e 1:
Três acham: candidato 0 melhor que o candidato 1.
Um acha:  o candidato 1 e melhor  que o candidato 0.

Outro par que podemos adicionar a matriz de pares é o para 2 e 0:
2 e 0:
onde 2 é o vencedor e 0 o perdedor.
Sabemos disso observando a matriz preference onde:
Três eleitores acham que o candidato 2 é melhor que o candidato 0.
Apenas 1 eleitor pensa que o 0 é melhor que candidato 2.

----------------------------------------------------------------------------------------------------------------
sort_pairs:
Próximo passo depois de adicionarmos todos os pares a matriz pairs é classificar todos esses pares com sort_pairs:

O essa função fará é:
Classificar os pares em ordem decrescente de força da vitoria;
para medir a força da vitoria, observamos quantas pessoas, peferiram o vencedor daquele par ao perdedor.
Se mais pessoas preferiram o vencedor é uma vitoria mais forte.

Podemos usar qualquer algoritmo de classificação que gostaria para classificar esses pares.
No final a matriz pairs deve ser classificada em: da vitoria mais forte para a vitória mais fraca;
void sort_pairs( void )
{
    // TODO:

}
---------------------------------------------
use o array ordenado nessa proxima função lock_pairs:

Passar por esses pares, um de cada vez e bloqueá-los no gráfico.

Em particular a função lock_pairs é responsável por atualizar a matriz boleana bidimensional (locked), para criar o gráfico bloqueado.
Adicionar todas as arestas em ordem decrescente de força da vitoria.

Desde que adicionar essa vantagem, não crie um circulo.

Se adicionar uma vantagem especifica entre um candidato e outro acabar criando um circulo dentro do gráfico do candidato,
você não deve adicionar essa vantagem, devo pular e passar para o proximo.

Vou precisar de algum mecanismo dentro lock_pairs para detectar se a adição de uma aresta levará ou não a um circulo,
em que você poderá seguir um caminho para voltar ao candidato original.



Exmplo:
candidates = [Alice, Bob, Charlie]
locked =       0      1      2
        0  [ false  true   false ]
        1  [ false  false  false ]  >> Exemplo do gráfico de bloqueados.
        2  [ true   true   false ]

charlie ==> alice ==> bob       >> Aqui a representação grafica do gráfico de bloqueados.
        ==> bob

Toda vez que aparecer true dentro de desse array bidimensional locked, que representa uma seta apontando de um candidato para o outro então,
porque bloqueado 0 e 1 == true: isso signifgica que há uma seta apontando de Alice para Bob;
porque bloqueado 2 e 0 == true: significa que há seta apontando de Charlie para Alice e
porque 2 e 1 também == true há a seta de charlie para bob;

[0 , 3 , 1]
[1 , 0 , 2]
[3 , 2 , 0]

Rank 1: Charlie
Rank 2: Alice
Rank 3: Bob


Eleitor: 1
Rank 1: Bob
Rank 2: Charlie
Rank 3: Alice

Eleitor: 2
Rank 1: Charlie
Rank 2: Alice
Rank 3: Bob

Eleitor: 3
Rank 1: Alice
Rank 2: Bob
Rank 3: Charlie

void lock_pairs( void )
{
    // TODO

}

A) pairs[i].winner:  0
A) pairs[i].loser:  1
vitoria: pairs[i].winner - pairs[i].loser:  1

A) pairs[i].winner:  2
A) pairs[i].loser:  0
vitoria: pairs[i].winner - pairs[i].loser:  2

I: 1 nextVictory: 1
B) pairs[i].winner:  0
B) pairs[i].loser:  1

0 pairs winner: 2
0 pairs loser: 0
1 pairs winner: 0
1 pairs loser: 1
2 pairs winner: 0
2 pairs loser: 0

--------------------------------------------------------------
Depois que gerar este gráfico de bloqueados o passo final é imprimir o vencedor print_winner:
Lembre se que o vencedor da eleição é a fonte, será o candidato que não tem setas apontando para ele.

Exemplo:
gráfico onde determinado candidato é a fonte:

candidates = [Alice, Bob, Charlie]
locked =       0      1      2
        0  [ false  true   false ]
        1  [ false  false  false ]  >> Exemplo do gráfico de bloqueados.
        2  [ true   true   false ]

charlie ==> alice ==> bob       >> Aqui a representação grafica do gráfico de bloqueados.
        ==> bob

void print_winner( void )
{
    // TODO
}



    // printf("Rank 1: Rank 2: Rank 3:\n");
    //     for (int I = 0; I < voter_count; I++)
    //     {

    //     for (int J = 0; J < candidate_count; J++)
    //         {
    //             printf(" I: %i J: %i\n", I, J);
    //         }

    //     }




    // for (int a = 0; a < pair_count; a++)
    // {
    //     printf(" A: %i pairs[a].winner antes %i\n", a, pairs[a].winner);
    //     printf(" A: %i pairs[a].loser antes %i\n", a, pairs[a].loser);
    // }

     for (int d = 0; d < pair_count; d++)
    {

        printf(" D: %i pairs[i].winner depois %i\n", d, pairs[d].winner);
        printf(" D: %i pairs[i].loser depois %i\n", d, pairs[d].loser);
    }

    // Sort pairs in decreasing order by strength of victory
void sort_pairs(void)
{
    // TODO
    int firstElement = pairs[0].winner - pairs[0].loser;
    if(firstElement < 0)
    {
        firstElement = firstElement * -1;
    }
    int lowerVictoryIndex = 0;
    //printf("Teste Inicializando: %i\n",lowerVictoryIndex);
    pair auxPair;



    for (int i = 0; i < pair_count; i++)
    {

        int vitoria = pairs[i].winner - pairs[i].loser;
        if(vitoria < 0){
            vitoria = vitoria * -1;
        }
        printf("vitoria: pairs[i].winner - pairs[i].loser:  %i\n", vitoria);
        if (firstElement < vitoria)
        {
            printf("firstElement: %i\n",firstElement);
            printf("vitoria: %i\n",vitoria);
            lowerVictoryIndex = i;
            firstElement = vitoria;
        }
    }
    // inverter posicões se o indice de menor vitoria for diferente de 0, caso for igual a 0 já está certo
    if (lowerVictoryIndex != 0)
    {
        auxPair.winner = pairs[0].winner;
        auxPair.loser = pairs[0].loser;
        pairs[0].winner = pairs[lowerVictoryIndex].winner;
        pairs[0].loser = pairs[lowerVictoryIndex].loser;
        pairs[lowerVictoryIndex].winner = auxPair.winner;
        pairs[lowerVictoryIndex].loser = auxPair.loser;
    }
    printf("Teste: %i\n",lowerVictoryIndex);
    // colocar a menor forca no primeiro índice
    for (int i = 1; i < pair_count; i++)
    {
        int nextVictory = pairs[i].winner - pairs[i].loser;
        if(nextVictory < 0 )
        {
            nextVictory = nextVictory * -1;
        }
        printf("I: %i nextVictory: %i\n", i, nextVictory);
        for (int j = i + 1; j < pair_count; j++)
        {

            int nextToVictory = pairs[j].winner - pairs[j].loser;
            printf("J: %i nextToVictory: %i\n", j, nextToVictory);
            if (nextVictory < nextToVictory)
            {
                auxPair.winner = pairs[i].winner;
                auxPair.loser = pairs[i].loser;
                pairs[i].winner = pairs[j].winner;
                pairs[i].loser = pairs[j].loser;
                pairs[j].winner = auxPair.winner;
                pairs[j].loser = auxPair.loser;
                continue;
            }
        }
    }


    return;
}