#include <stdio.h>
#include <string.h>
#include <math.h>
#include <stdbool.h>
#include <stdlib.h>

#define HEIGHT 8
#define WIDTH 8


int image[HEIGHT][WIDTH];
int temp[HEIGHT][WIDTH];

void print_image(void);

int main()
{
    image[0][0] = 1;
    image[0][1] = 2;
    image[0][2] = 3;
    image[0][3] = 4;
    image[0][4] = 5;
    image[0][5] = 6;
    image[0][6] = 7;
    image[0][7] = 8;

    image[1][0] = 9;
    image[1][1] = 10;
    image[1][2] = 11;
    image[1][3] = 12;
    image[1][4] = 13;
    image[1][5] = 14;
    image[1][6] = 15;
    image[1][7] = 16;

    image[2][0] = 17;
    image[2][1] = 18;
    image[2][2] = 19;
    image[2][3] = 20;
    image[2][4] = 21;
    image[2][5] = 22;
    image[2][6] = 23;
    image[2][7] = 24;

    image[3][0] = 25;
    image[3][1] = 26;
    image[3][2] = 27;
    image[3][3] = 28;
    image[3][4] = 29;
    image[3][5] = 30;
    image[3][6] = 31;
    image[3][7] = 32;

    image[4][0] = 33;
    image[4][1] = 34;
    image[4][2] = 35;
    image[4][3] = 36;
    image[4][4] = 37;
    image[4][5] = 38;
    image[4][6] = 39;
    image[4][7] = 40;

    image[5][0] = 41;
    image[5][1] = 42;
    image[5][2] = 43;
    image[5][3] = 44;
    image[5][4] = 45;
    image[5][5] = 46;
    image[5][6] = 47;
    image[5][7] = 48;

    image[6][0] = 49;
    image[6][1] = 50;
    image[6][2] = 51;
    image[6][3] = 52;
    image[6][4] = 53;
    image[6][5] = 54;
    image[6][6] = 55;
    image[6][7] = 56;

    image[7][0] = 57;
    image[7][1] = 58;
    image[7][2] = 59;
    image[7][3] = 60;
    image[7][4] = 61;
    image[7][5] = 62;
    image[7][6] = 63;
    image[7][7] = 64;

    print_image();
}

void print_image(void)
{      
     int count;         
    for (int i = 0; i <HEIGHT ; i++)
    {      
       
        for (int j = 0; j < WIDTH; j++)
        {
           
            if(i == 0  && j == 0){      
              
                    //    printf("Teste:%i\n", image[i][j]);             
                    //    printf("%i\n",image[i][j]);  
                    //    printf("%i\n",image[i][j+1]);
                    //    printf("%i\n",image[i+1][j]);
                    //    printf("%i\n",image[i+1][j+1]); 
                    //    count++;
                      // printf("count: %i",count);                
                            
            }else if(i == (HEIGHT - 1)  && j == 0){   
                    //  printf("Teste:%i\n", image[i][j]);         
                    //    printf("%i\n",image[i-1][j]);  
                    //    printf("%i\n",image[i-1][j+1]);
                    //    printf("%i\n",image[i][j]);
                    //    printf("%i\n",image[i][j+1]); 
                    //    count++;
                    //    printf("count: %i",count);                 
                            
            }else if(i == 0  && j == (WIDTH - 1)){               
                    // printf("Teste:%i\n", image[i][j]);         
                    //    printf("%i\n",image[i][j-1]);  
                    //    printf("%i\n",image[i][j]);
                    //    printf("%i\n",image[i+1][j-1]);
                    //    printf("%i\n",image[i+1][j]);  
                    //    count++;
                    //    printf("count: %i",count);                
                            
            }else if(i == (HEIGHT - 1)  && j == (WIDTH -1)){  
                    
                    //   printf("Teste:%i\n", image[i][j]);        
                    //    printf("%i\n",image[i-1][j-1]);  
                    //    printf("%i\n",image[i-1][j]);
                    //    printf("%i\n",image[i][j-1]);
                    //    printf("%i\n",image[i][j]);  
                    //    count++;
                    //    printf("count: %i",count);               
                            
            } else if((i > 0 && i < (HEIGHT - 1)) && j == 0 ){
                
                //printf("Teste:%i\n", image[i][j]);   
                // printf("%i\n",image[i-1][j]);                
                // printf("%i\n",image[i-1][j+1]);  
                // printf("%i\n",image[i][j]);

                // printf("%i\n",image[i][j+1]);
                // printf("%i\n",image[i+1][j]);
                // printf("%i\n",image[i+1][j+1]);
                // count++;
                // printf("count: %i",count);
                
                
            }else if((i > 0 && i < (HEIGHT - 1)) && j == (WIDTH - 1)){
                //printf("Teste:%i\n", image[i][j]);   
                // printf("%i\n",image[i-1][j-1]);                
                // printf("%i\n",image[i-1][j]);  
                // printf("%i\n",image[i][j-1]);

                // printf("%i\n",image[i][j]);
                // printf("%i\n",image[i+1][j-1]);
                // printf("%i\n",image[i+1][j]);

                // count++;
                // printf("count: %i",count);
                
                
            }else if(i  ==  0 && j > 0 && j < (WIDTH - 1)){   
                        //printf("Teste:%i\n", image[i][j]); 
                        //  printf("%i\n",image[i][j-1]);    
                        //  printf("%i\n",image[i][j]);
                        //  printf("%i\n",image[i][j+1]);   

                        //  printf("%i\n",image[i+1][j-1]);    
                        //  printf("%i\n",image[i+1][j]);
                        //  printf("%i\n",image[i+1][j+1]);
                        // // count++;
                        // printf("count: %i",count);
                                 
                            
            }else if(i  ==  (HEIGHT - 1) && j > 0 && j < (WIDTH - 1)){  
                        // printf("Teste:%i\n", image[i][j]);          
                        //  printf("%i\n",image[i-1][j-1]);    
                        //  printf("%i\n",image[i-1][j]);
                        //  printf("%i\n",image[i-1][j+1]);   

                        //  printf("%i\n",image[i][j-1]);    
                        //  printf("%i\n",image[i][j]);
                        //  printf("%i\n",image[i][j+1]);
                        // count++;
                        // printf("count: %i",count);
                                
                            
            }else if((i > 0 && i < (HEIGHT -1)) && (j > 0 && j < (WIDTH-1 ))){
                
                   //printf("Teste:%i\n", image[i][j]); 
                   printf("%i\n",image[i-1][j-1]); 
                   printf("%i\n",image[i-1][j]); 
                   printf("%i\n",image[i-1][j+1]);

                   printf("%i\n",image[i][j-1]); 
                   printf("%i\n",image[i][j]); 
                   printf("%i\n",image[i][j+1]);

                   printf("%i\n",image[i+1][j-1]); 
                   printf("%i\n",image[i+1][j]); 
                   printf("%i\n",image[i+1][j+1]);
                //    count++;
                   

            }
            
        }
    }
    //printf("count: %i\n",count);
    return;
}

/*
00  00 01 02 03 04 05 06
01  01 02 03 04 05 06 07 
10  02 03 04 05 06 07 16
11  10 11 12 13 14 15 17 
    11 12 13 14 15 16
    12 13 14 15 16 17

00
01
10
11
20
21

*/


/*
01 02 03 04 05 06 07 08
09 10 11 12 13 14 15 16
17 18 19 20 21 22 23 24
25 26 27 28 29 30 31 32
33 34 35 36 37 38 39 40
41 42 43 44 45 46 47 48
49 50 51 52 53 54 55 56
57 58 59 60 61 62 63 64

*/
