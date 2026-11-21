package dsa.tracer;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class InstrumenterTest {

    @Test
    void instrumentsSnapshotCalls() {
        String src = """
            class Main {
                public static void main(String[] args) {
                    int x = 1;
                    System.out.println(x);
                }
            }
            """;
        String out = Instrumenter.instrument(src);
        assertTrue(out.contains("Tracer.snapshot"));
        assertTrue(out.contains("Tracer.init"));
        assertTrue(out.contains("Tracer.enter(\"main\""));
        assertTrue(out.contains("finally"));
        assertTrue(out.contains("Tracer.dumpToFile"));
        assertTrue(out.contains("import dsa.tracer.Tracer"));
    }

    @Test
    void doesNotLeakForLoopVariablesOutsideTheirScope() {
        String src = """
            class Main {
                public static void main(String[] args) {
                    int[] nums = {2, 7, 11, 15};
                    int target = 9;
                    for (int i = 0; i < nums.length; i++) {
                        for (int j = i + 1; j < nums.length; j++) {
                            if (nums[i] + nums[j] == target) {
                                System.out.println(i + " " + j);
                                return;
                            }
                        }
                    }
                }
            }
            """;

        String out = Instrumenter.instrument(src);

        assertFalse(out.contains("Tracer.snapshot(5, \"args\", args, \"i\", i, \"j\", j"));
        assertFalse(out.contains("Tracer.snapshot(1, \"args\", args, \"i\", i, \"j\", j"));
        assertTrue(out.contains("\"i\", i"));
        assertTrue(out.contains("\"j\", j"));
    }

    @Test
    void snapshotsLoopHeaderOnEveryIteration() {
        String src = """
            class Main {
                public static void main(String[] args) {
                    int[] nums = {2, 7, 11, 15};
                    int target = 9;
                    for (int i = 0; i < nums.length; i++) {
                        for (int j = i + 1; j < nums.length; j++) {
                            if (nums[i] + nums[j] == target) {
                                System.out.println(i + " " + j);
                                return;
                            }
                        }
                    }
                }
            }
            """;

        String out = Instrumenter.instrument(src);
        assertTrue(out.contains("Tracer.snapshot(5"));
        assertTrue(out.contains("Tracer.snapshot(6"));
        assertTrue(out.contains("\"i\", i"));
        assertTrue(out.contains("\"j\", j"));
    }

    @Test
    void instrumentsRecursiveCallsAndReturns() {
        String src = """
            class Main {
                static int fact(int n) {
                    if (n <= 1) return 1;
                    return n * fact(n - 1);
                }
                public static void main(String[] args) {
                    System.out.println(fact(3));
                }
            }
            """;

        String out = Instrumenter.instrument(src);

        assertTrue(out.contains("Tracer.enter(\"fact\""));
        assertTrue(out.contains("\"n\", n"));
        assertTrue(out.contains("Tracer.returnLine"));
    }
}
