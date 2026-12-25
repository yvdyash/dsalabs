import java.util.*;

public class Main {
    static void swap(int[] a, int i, int j) {
        int temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }

    static boolean next(int[] a) {
        int i = a.length - 2;
        while (i >= 0 && a[i] >= a[i+1]) i--;
        if (i < 0) return false;
        int j = a.length - 1;
        while (a[j] <= a[i]) j--;
        swap(a, i, j);
        for (int l = i+1, r = a.length-1; l < r; l++, r--) swap(a, l, r);
        return true;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int[] a = new int[in.nextInt()];
        for (int i = 0; i < a.length; i++) {
            a[i] = in.nextInt();
            for (int j = i; j > 0 && a[j] < a[j-1]; j--) swap(a, j, j-1);
        }
        do {
            for (int x : a) System.out.print(x + " ");
            System.out.println();
        } while (next(a));
    }
}
