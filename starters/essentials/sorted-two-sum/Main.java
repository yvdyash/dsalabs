import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int target = in.nextInt();

        int left = 0, right = n - 1;
        while (left < right) {
            long sum = (long)a[left] + a[right];
            if (sum == target) {
                System.out.println(left + " " + right);
                return;
            }
            if (sum < target) left++;
            else right--;
        }
        System.out.println(-1);
    }
}
