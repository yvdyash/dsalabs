import java.util.Scanner;

public class Main {
    static long ways(int n) {
        if (n < 2) return 1;
        return ways(n - 1) + ways(n - 2);
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int n = input.nextInt();
        if (n < 0 || n > 30) throw new IllegalArgumentException("n must be 0–30");
        System.out.println(ways(n));
    }
}
