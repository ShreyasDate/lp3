#include <bits/stdc++.h>
#define N 8
using namespace std;

int board[N][N];

bool isSafe(int row, int col)
{
    for (int i = 0; i < N; i++)
        if (board[row][i] || board[i][col])
            return false;
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            if (board[i][j] && abs(i - row) == abs(j - col))
                return false;
    return true;
}

bool solve(int col, int firstCol)
{
    if (col >= N)
        return true;
    if (col == firstCol)
        return solve(col + 1, firstCol);
    for (int i = 0; i < N; i++)
    {
        if (isSafe(i, col))
        {
            board[i][col] = 1;
            if (solve(col + 1, firstCol))
                return true;
            board[i][col] = 0;
        }
    }
    return false;
}

void printSolution()
{
    for (int i = 0; i < N; i++)
    {
        for (int j = 0; j < N; j++)
            cout << board[i][j] << " ";
        cout << endl;
    }
}

int main()
{
    int row, col;
    cout << "Enter row and column of the first queen (0 to 7): ";
    cin >> row >> col;
    board[row][col] = 1;
    if (solve(0, col))
        printSolution();
    else
        cout << "Solution does not exist" << endl;
    return 0;
}
