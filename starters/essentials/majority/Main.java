import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();

        int candidate = 0, balance = 0;
        for (int x : a) {
            if (balance == 0) candidate = x;
            balance += x == candidate ? 1 : -1;
        }
        int votes = 0;
        if (balance > 0) {
            for (int x : a) if (x == candidate) votes++;
        }
        if (votes > n/2) System.out.println(candidate);
        else System.out.println("NONE");
    }
}
