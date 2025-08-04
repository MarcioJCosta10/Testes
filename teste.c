#include <stdio.h>
#include <string.h>
#include <math.h>
#include <stdbool.h>
#include <stdlib.h>
#define MAX 9

bool locked[MAX][MAX];
bool hasCicle = false;

int pointWon = 0;
int auxPointWon = 0;
int win;

typedef struct
{
    int winner;
    int loser;

} pair;

void print_locked(void);
void lock_pairs(void);
void print_preferences(void);
bool valid_cycle(int v, int p);
void print_winner(void);
bool has_loss(int v);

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

    // // // // // cenario onde há ciclo
    // pairs[0].winner = 0;
    // pairs[0].loser = 1;
    // pairs[1].winner = 2;
    // pairs[1].loser = 0;
    // pairs[2].winner = 1;
    // pairs[2].loser = 2;

    // // cenario teste print_winer -- winner 2
    pairs[0].winner = 0;
    pairs[0].loser = 1;
    pairs[1].winner = 2;
    pairs[1].loser = 0;
    pairs[2].winner = 2;
    pairs[2].loser = 1;

    // //cenario onde não há ciclo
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
    // define preference total com empate
    // preferences[0][0] = 0;
    // preferences[0][1] = 3;
    // preferences[0][2] = 2;
    // preferences[1][0] = 2;
    // preferences[1][1] = 0;
    // preferences[1][2] = 2;
    // preferences[2][0] = 3;
    // preferences[2][1] = 3;
    // preferences[2][2] = 0;

    // define preference total sem empate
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

    printf("==============================\n");
    print_winner();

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
        // printf("init call lock_pairs \n");
        // printf("----------------------------------------------------------------\n");
        // printf("hasCicle: %i\n", hasCicle);
        if (!valid_cycle(pairs[i].winner, pairs[i].loser)) // seq 2
        {
            // printf("alterou locked[pairs[i].winner][pairs[i].loser] \n");
            locked[pairs[i].winner][pairs[i].loser] = true;
        }
    }
    return;
}

bool valid_cycle(int v, int p)
{
    // printf("init valid_cycle:\n");
    // printf("v: p: %i %i\n", v, p);
    // printf("locked[p][v]: %i \n", locked[p][v]);
    // printf("=======\n");

    for (int i = 0; i < candidate_count; i++)
    {
        printf("p: %i - i: %i\n", p, i);

        if (locked[p][i] == true)
        {
            int p2 = i;
            for (int j = 0; j < candidate_count; j++)
            {
                if (locked[p2][j] == true)
                {
                    hasCicle = true;
                    return hasCicle;
                }
            }
        }
    }
    return false;
}

void print_winner()
{
    int winner;
    for (int i = 0; i < candidate_count; i++)
    {
        for (int j = 0; j < candidate_count; j++)
        {
            if (locked[i][j] == true)
            {
                if (!has_loss(i))
                {
                    winner = i;
                }
            }
        }
    }
    printf("win: %i\n", winner);
    printf("\n");
    return;
}

bool has_loss(int v)
{
    for (int i = 0; i < candidate_count; i++)
    {
        if (locked[i][v] == true)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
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
