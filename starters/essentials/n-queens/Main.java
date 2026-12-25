import java.util.*;

public class Main {
    static int columns;

    static int countWays(int cols, int left, int right) {
        if (cols == columns) return 1;
        int free = columns & ~(cols | left | right);
        int ways = 0;
        while (free != 0) {
            int bit = free & -free;
            free ^= bit;
            ways += countWays(cols | bit, (left | bit) << 1, (right | bit) >> 1);
        }
        return ways;
    }

    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        if (n < 1 || n > 6) return;
        columns = (1 << n) - 1;
        System.out.println(countWays(0, 0, 0));
    }
}
