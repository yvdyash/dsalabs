import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();

        int missing = n;
        for (int i = 0; i < n; i++) missing ^= i ^ a[i];
        System.out.println(missing);
    }
}
