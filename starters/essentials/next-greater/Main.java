import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();

        Deque<Integer> waiting = new ArrayDeque<>();
        int[] answer = new int[n];
        Arrays.fill(answer, -1);
        for (int i = 0; i < n; i++) {
            while (!waiting.isEmpty() && a[waiting.peek()] < a[i]) {
                answer[waiting.pop()] = i;
            }
            waiting.push(i);
        }
        for (int x : answer) System.out.print(x + " ");
    }
}
