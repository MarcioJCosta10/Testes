#include <stdio.h>
#include <string.h>
#include <math.h>
#include <stdbool.h>
#include <stdlib.h>
#define MAX 9

bool locked[MAX][MAX];

typedef struct
{
    int winner;
    int loser;

} pair;

void print_locked(void);
void lock_pairs(void);
void print_preferences(void);
bool valid_cycle(int v, int p);

int pair_count = 3;
int candidate_count = 3;
int candidates[MAX];
int preferences[MAX][MAX];

pair pairs[MAX * (MAX - 1) / 2];

int main()
{

    // printf("Teste a: %i\n", a);
    candidates[0] = 0;
    candidates[1] = 1;
    candidates[2] = 2;

    // // // cenario onde há ciclo
    pairs[0].winner = 0;
    pairs[0].loser = 1;
    pairs[1].winner = 2;
    pairs[1].loser = 0;
    pairs[2].winner = 1;
    pairs[2].loser = 2;

    // cenario onde não há ciclo
    // pairs[0].winner = 0;
    // pairs[0].loser = 1;
    // pairs[1].winner = 2;
    // pairs[1].loser = 1;
    // pairs[2].winner = 0;
    // pairs[2].loser = 2;

    // cenario onde não há ciclo
    //  pairs[0].winner = 0;  pairs[0].loser = 1;
    //  pairs[1].winner = 2;  pairs[1].loser = 1;
    //  pairs[2].winner = 0;  pairs[2].loser = 2;

    // loked all pairs
    for (int i = 0; i < candidate_count; i++)

    {
        for (int j = 0; j < candidate_count; j++)
        {
            locked[i][j] = false;
        }
    }

    printf("pairs = [ \n\n");
    for (int a = 0; a < pair_count; a++)
    {
        printf("{pairs[%i].winner: %i , pairs[%i].loser: %i}\n", a, pairs[a].winner, a, pairs[a].loser);
    }
    printf("\n] \n");

    printf("\nlocked antes:\n");
    print_locked();
    printf("\n");

    printf("call main:\n");
    lock_pairs();

    printf("\nlocked: \n");
    print_locked();

    // definir primeiro elemento

    printf("==============================\n");
    // define preference total
    preferences[0][0] = 0;
    preferences[0][1] = 7;
    preferences[0][2] = 3;
    preferences[1][0] = 2;
    preferences[1][1] = 0;
    preferences[1][2] = 5;
    preferences[2][0] = 6;
    preferences[2][1] = 4;
    preferences[2][2] = 0;

    printf("preferences:\n");
    print_preferences();

    return 0;
}

void print_locked(void)
{
    for (int a = 0; a < candidate_count; a++)
    {
        int space = 32;
        for (int b = 0; b < candidate_count; b++)
        {
            if (locked[a][b] == 0)
            {
                printf("false %c", space);
            }
            else if (locked[a][b] == 1)
            {
                printf(" true %c", space);
            }
        }
        printf("\n");
    }
    return;
}

void lock_pairs(void)
{

    for (int i = 0; i < pair_count; i++)
    {  
        printf("----------------------------------------------------------------\n");
        printf("init call lock_pairs \n" );
        printf("winner: loser: %i %i\n", pairs[i].winner,  pairs[i].loser);// seq 1
        printf("----------------------------------------------------------------\n");
        //int result = valid_cycle(pairs[i].winner, pairs[i].loser);
        //printf("início result: %i\n", result);
        if (!valid_cycle(pairs[i].winner, pairs[i].loser))//seq 2
            printf("%i - %i\n", pairs[i].winner, pairs[i].loser);
        {  printf("alterou locked[pairs[i].winner][pairs[i].loser] \n");
       ;
            locked[pairs[i].winner][pairs[i].loser] = true;
        }
    }

    return;
}
               // pass 0    1  
bool valid_cycle(int v, int p)
{       printf("|\n");
        printf("|\n");
        printf("V\n");
    printf("call valid_cycle:\n");//1
    printf("v: p: %i %i\n", v, p);//0-1  
    printf("=======\n");
     
    // printf("chegando: locked[p][v]: %i \n", locked[p][v]);// 0 == false
    /*
        {pairs[0].winner: 0 , pairs[0].loser: 1}
        {pairs[1].winner: 2 , pairs[1].loser: 0}
        {pairs[2].winner: 1 , pairs[2].loser: 2}
    */
    if (locked[p][v] == true) // seq //0-1 menor possibilidade que é já estar true
    {   
        printf("p: v: %i %i\n", p, v);
        printf("Saiu no caso base\n");// não sai na primeira 1º
        printf("________________________________________________________________\n");

        return true;
    }
    else
    {
        for (int i = 0; i < candidate_count; i++) //seq 4
        {   
            printf("loop recursão:\n");//0 -1 - 2
            printf("locked[p][i] == true: %i %i \n", p,i);//1-0  
            if(locked[p][i] == true){
                printf("locked[p][i]: true\n");
                printf("valid_cycle(v, i):    %i %i \n", v ,i);//
            }else if(locked[p][i] == false){
                 printf("locked[p][i]: false\n");
            }      

            printf("_____________\n");
                 //            v  0
              //seq 5  locked[1][0] ok -->  seq 6   0  0          i  0-1-2  
            if (locked[p][i] == true && valid_cycle(v, i))  //executa e armazena 
            {   
                printf("retornando true\n");//0
                printf("________________________________________________________________\n");

                return true;
            }
        }
    }
    return false;
}

void print_preferences(void)
{

    for (int a = 0; a < candidate_count; a++)
    {
        for (int b = 0; b < candidate_count; b++)
        {
            printf(" %d ", preferences[a][b]);
        }
        printf("  ----> Candidate: %i\n", candidates[a]);
        printf("\n");
    }

    printf("}\n");
}
/*
vencedor e perdedor
diferenca dos votos entre perdedor e vencedor
pegar ver se esse perdedor tem alguma vitoria
ver se o cara que perdeu tem outra vitoria e se leva ao que ganhou dele

*/

/*
    // pairs[0].winner = 2;
    // pairs[0].loser = 0;
    // pairs[1].winner = 0; --> 1ª vitora mais forte
    // pairs[1].loser = 1;
    // pairs[2].winner = 1;
    // pairs[2].loser = 2;

    Preferences:
    0  7  3   ----> Candidate: Alice

    2  0  5   ----> Candidate: Bob

    6  4  0   ----> Candidate: Charlie

    O algoritmo bloqueia as arestas mais fortes primeiro,
    Em particular, o algoritmo Tideman especifica que as arestas de matchup devem ser “travadas” no gráfico uma de cada vez, com base na “força” da vitória
*/

