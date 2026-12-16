import { attachImplementations } from './attachImplementations';

export const euclideanGcd = {
  id: 'euclidean-gcd',
  patternId: 'math-geometry',
  title: 'GCD and LCM',
  subtitle: 'Euclid’s Remainder Invariant',
  type: 'euclidean-gcd',
  difficulty: 'Easy',
  coreConcept: {
    what: 'The gcd is the largest integer dividing both inputs; the lcm is the smallest positive common multiple.',
    why: 'Euclid’s identity gcd(a,b)=gcd(b,a mod b) shrinks the problem quickly. For positive inputs, lcm(a,b)=a/gcd(a,b)*b.',
    when: 'Reduce fractions, test divisibility, combine repeating cycles, or simplify modular arithmetic.',
    properties: ['Normalize inputs to non-negative values.', 'gcd(a,0)=|a|.', 'Divide before multiplying for lcm to reduce overflow risk.', 'Euclid runs in O(log min(a,b)) time.'],
  },
  patternRecognition: {
    clues: ['Common divisor / multiple', 'Reduce a fraction', 'Two periodic events repeat together'],
    inputs: ['Integers'],
    constraints: ['Define behavior for (0,0); this implementation returns gcd 0 and lcm 0.'],
  },
  steps: [
    { id: 0, title: 'Start with (48, 18)', explanation: 'We need gcd(48,18). Divide 48 by 18: remainder 12. Euclid’s identity lets us replace the pair by (18,12) without changing the gcd.', state: { array: [48, 18, 12], currentIdx: 0, action: '48 mod 18 = 12. Replace (a,b) with (18,12).' } },
    { id: 1, title: 'Reduce to (18, 12)', explanation: '18 mod 12 = 6, so gcd(18,12)=gcd(12,6). Each remainder is smaller than the previous divisor, guaranteeing progress.', state: { array: [18, 12, 6], currentIdx: 1, action: '18 mod 12 = 6.' } },
    { id: 2, title: 'Remainder Reaches Zero', explanation: '12 mod 6 = 0. The last non-zero divisor, 6, is the gcd. Then lcm(48,18)=48/6*18=144.', state: { array: [12, 6, 0], currentIdx: 2, maxSum: 6, action: 'gcd = 6; lcm = 144.', found: true } },
  ],
  javaExplanation: [
    { line: 'while (b != 0)', note: 'Each remainder step reduces the second argument until it reaches zero.' },
    { line: 'long lcm = a / gcd * b;', note: 'Divide before multiplying to reduce intermediate overflow risk.' },
  ],
  complexity: { time: 'O(log min(a,b))', space: 'O(1)', aux: 'O(1)', explanation: 'The Euclidean remainder sequence shrinks geometrically.' },
  bruteForce: { time: 'O(min(a,b))', space: 'O(1)', note: 'Try divisors downward from the smaller absolute input.' },
  commonMistakes: [
    { title: 'Multiply before dividing for LCM', detail: 'a*b can overflow even when the final lcm fits; compute (a/gcd)*b.' },
    { title: 'Forget zero and signs', detail: 'Normalize signs and define gcd(a,0) explicitly.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Find Greatest Common Divisor of Array', url: 'https://leetcode.com/problems/find-greatest-common-divisor-of-array/' },
    { level: 'Medium', title: 'Fraction Addition and Subtraction', url: 'https://leetcode.com/problems/fraction-addition-and-subtraction/' },
  ],
  quickRevision: ['gcd(a,b)=gcd(b,a mod b).', 'Stop at b=0.', 'lcm(a,b)=|a/gcd(a,b)*b|.', 'Handle zero and overflow.'],
};
attachImplementations(euclideanGcd, {
  pseudocode: `GCD(a, b):
    a ← ABS(a); b ← ABS(b)
    WHILE b != 0:
        (a, b) ← (b, a MOD b)
    RETURN a
LCM(a, b):
    IF a == 0 OR b == 0: RETURN 0
    RETURN ABS(a / GCD(a,b) * b)`,
    java: `public class NumberTheory {
    public static long gcd(long a, long b) {
      a = Math.abs(a); b = Math.abs(b);
      while (b != 0) { long remainder = a % b; a = b; b = remainder; }
      return a;
    }
    public static long lcm(long a, long b) {
      if (a == 0 || b == 0) return 0;
      return Math.abs(a / gcd(a, b) * b);
    }
  }`,
  python: `def gcd(a: int, b: int) -> int:
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a

def lcm(a: int, b: int) -> int:
    return 0 if a == 0 or b == 0 else abs(a // gcd(a, b) * b)`,
  cpp: `#include <cstdlib>
#include <numeric>
using namespace std;

long long gcdValue(long long a, long long b) {
    a = llabs(a); b = llabs(b);
    while (b != 0) { long long remainder = a % b; a = b; b = remainder; }
    return a;
}

long long lcmValue(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    return llabs(a / gcdValue(a, b) * b);
}`,
});

export const sievePrimes = {
  id: 'sieve-primes',
  patternId: 'math-geometry',
  title: 'Sieve of Eratosthenes',
  subtitle: 'Cross Out Composite Multiples',
  type: 'sieve-primes',
  difficulty: 'Easy',
  coreConcept: {
    what: 'Generate every prime up to N by marking multiples of each discovered prime as composite.',
    why: 'A composite number has a prime factor at most its square root, so marking can stop at p*p.',
    when: 'Many primality queries share a bounded maximum input, or all primes through N are required.',
    properties: ['Initialize 0 and 1 as non-prime.', 'For each unmarked p through sqrt(N), mark p*p, p*p+p, ...', 'Time O(N log log N), space O(N).'],
  },
  patternRecognition: {
    clues: ['Find all primes up to a limit', 'Many primality checks under a known maximum'],
    inputs: ['Non-negative integer N'],
    constraints: ['For a single very large number, use a primality test instead of allocating an N-sized table.'],
  },
  steps: [
    { id: 0, title: 'Initialize Candidates', explanation: 'For N=20, mark every value from 2 through 20 as a prime candidate. Zero and one are not prime.', state: { array: Array.from({length: 21}, (_, i) => i), currentIdx: 2, action: 'Candidates: 2 through 20.' } },
    { id: 1, title: 'Cross Out Multiples of 2', explanation: '2 is unmarked, so it is prime. Start at 2²=4 and mark 4,6,8,...,20 composite. Starting at p² avoids repeating work already done by smaller factors.', state: { array: ['0','1','2','3','x','5','x','7','x','9','x','11','x','13','x','15','x','17','x','19','x'], currentIdx: 2, action: 'Mark multiples of 2 from 4 onward.' } },
    { id: 2, title: 'Finish with Prime Factors', explanation: 'The next unmarked value is 3; mark 9,15. The next unmarked value is 5, and 5² exceeds 20, so marking is finished. Remaining unmarked values are the primes.', state: { array: ['0','1','2','3','x','5','x','7','x','x','x','11','x','13','x','x','x','17','x','19','x'], currentIdx: 19, action: 'Primes: 2, 3, 5, 7, 11, 13, 17, 19.', found: true } },
  ],
  javaExplanation: [
    { line: 'for (int multiple = prime * prime; multiple <= n; multiple += prime)', note: 'Start from the square; smaller multiples already have a smaller prime factor.' },
    { line: 'if (isPrime[value]) primes.add(value);', note: 'Unmarked values after sieving are prime.' },
  ],
  complexity: { time: 'O(N log log N)', space: 'O(N)', aux: 'O(N)', explanation: 'Each prime marks its multiples; the harmonic sum over primes is O(N log log N).' },
  bruteForce: { time: 'O(N sqrt(N))', space: 'O(1)', note: 'Test each number independently by trial division.' },
  commonMistakes: [
    { title: 'Start marking at 2p', detail: 'Start at p² because every smaller multiple of p has already been marked by a smaller factor.' },
    { title: 'Overflow in p*p', detail: 'For large integer limits, widen the multiplication or use p <= N / p.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Count Primes', url: 'https://leetcode.com/problems/count-primes/' },
    { level: 'Medium', title: 'Closest Prime Numbers in Range', url: 'https://leetcode.com/problems/closest-prime-numbers-in-range/' },
  ],
  quickRevision: ['Mark 0 and 1 non-prime.', 'For each prime p, cross out from p².', 'Stop at p² > N.', 'Unmarked values are prime.'],
};
attachImplementations(sievePrimes, {
  pseudocode: `isPrime[0..N] ← true; isPrime[0] ← isPrime[1] ← false
FOR p from 2 while p*p <= N:
    IF isPrime[p]:
        FOR multiple from p*p to N step p: isPrime[multiple] ← false
RETURN all i where isPrime[i]`,
  java: `import java.util.ArrayList;
import java.util.List;

public class Sieve {
  public List<Integer> primesUpTo(int n) {
    List<Integer> result = new ArrayList<>();
    if (n < 2) return result;
    boolean[] prime = new boolean[n + 1];
    java.util.Arrays.fill(prime, true);
    prime[0] = prime[1] = false;
    for (long p = 2; p * p <= n; p++) if (prime[(int) p])
      for (long multiple = p * p; multiple <= n; multiple += p) prime[(int) multiple] = false;
    for (int value = 2; value <= n; value++) if (prime[value]) result.add(value);
    return result;
  }
}`,
  python: `def sieve_of_eratosthenes(n: int) -> list[int]:
    if n < 2:
        return []
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    prime = 2
    while prime * prime <= n:
        if is_prime[prime]:
            for multiple in range(prime * prime, n + 1, prime):
                is_prime[multiple] = False
        prime += 1
    return [value for value in range(2, n + 1) if is_prime[value]]`,
  cpp: `#include <vector>
using namespace std;

vector<int> sieve(int n) {
    if (n < 2) return {};
    vector<bool> prime(n + 1, true);
    prime[0] = prime[1] = false;
    for (long long p = 2; p * p <= n; p++) if (prime[p])
        for (long long multiple = p * p; multiple <= n; multiple += p) prime[multiple] = false;
    vector<int> result;
    for (int value = 2; value <= n; value++) if (prime[value]) result.push_back(value);
    return result;
}`,
});

export const fastPower = {
  id: 'fast-power',
  patternId: 'math-geometry',
  title: 'Binary Exponentiation',
  subtitle: 'Square the Base, Halve the Exponent',
  type: 'fast-power',
  difficulty: 'Medium',
  coreConcept: {
    what: 'Compute a^n by repeatedly squaring the base and consuming exponent bits.',
    why: 'Each step halves the exponent, reducing O(n) multiplications to O(log n).',
    when: 'Large exponents, modular powers, repeated squaring, or matrix exponentiation foundations.',
    properties: ['For negative exponent, invert the base and use |n|.', 'For modular arithmetic, reduce after each multiplication.', 'Use a wide intermediate type to avoid overflow before modulus.'],
  },
  patternRecognition: {
    clues: ['Exponent is huge', 'Repeated squaring', 'Compute power modulo M'],
    inputs: ['Base x', 'Integer exponent n', 'Optional positive modulus'],
    constraints: ['Define negative-exponent and modulus semantics.'],
  },
  steps: [
    { id: 0, title: 'Compute 3⁵', explanation: 'Set result=1, base=3, exponent=5 (binary 101). The low bit is 1, so multiply result by base: result=3. Then square base to 9 and halve exponent to 2.', state: { array: [1, 3, 5], currentIdx: 2, action: 'Odd exponent: result=3; square base to 9; exponent=2.' } },
    { id: 1, title: 'Square and Halve', explanation: 'Exponent 2 is even, so do not multiply result. Square base 9 to 81 and halve exponent to 1.', state: { array: [3, 9, 2], currentIdx: 2, action: 'Even exponent: base=81, exponent=1.' } },
    { id: 2, title: 'Finish', explanation: 'Exponent 1 is odd: result=3*81=243. The exponent becomes zero and the loop ends. Only logarithmically many multiplications were needed.', state: { array: [243, 81, 0], currentIdx: 2, maxSum: 243, action: 'Return 243.', found: true } },
  ],
  javaExplanation: [
    { line: 'if ((exponent & 1) == 1) result = result * base;', note: 'A set low bit means the current base power contributes to the result.' },
    { line: 'base *= base; exponent >>= 1;', note: 'Squaring and halving moves one bit to the right.' },
  ],
  complexity: { time: 'O(log |n|)', space: 'O(1)', aux: 'O(1)', explanation: 'The exponent is halved in every iteration.' },
  bruteForce: { time: 'O(|n|)', space: 'O(1)', note: 'Multiply by the base once for each exponent unit.' },
  commonMistakes: [
    { title: 'Ignore negative exponents', detail: 'For floating-point power, invert the base and negate the exponent; widen before negating the minimum integer.' },
    { title: 'Overflow before modulo', detail: 'Use a sufficiently wide product type before applying the modulus.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
    { level: 'Medium', title: 'Super Pow', url: 'https://leetcode.com/problems/super-pow/' },
  ],
  quickRevision: ['result=1.', 'If exponent bit is set, multiply result.', 'Square base and halve exponent.', 'O(log n) multiplications.'],
};
attachImplementations(fastPower, {
  pseudocode: `result ← 1; base ← x; exponent ← ABS(n)
WHILE exponent > 0:
    IF exponent is odd: result ← result * base
    base ← base * base
    exponent ← exponent // 2
RETURN 1/result if n < 0, otherwise result`,
  java: `public class Solution {
  public double myPow(double x, int n) {
    long exponent = n;
    if (exponent < 0) { x = 1.0 / x; exponent = -exponent; }
    double result = 1.0;
    while (exponent > 0) {
      if ((exponent & 1L) != 0) result *= x;
      x *= x;
      exponent >>= 1;
    }
    return result;
  }
}`,
  python: `class Solution:
    def myPow(self, x: float, n: int) -> float:
        exponent = abs(n)
        result = 1.0
        base = x
        while exponent:
            if exponent & 1:
                result *= base
            base *= base
            exponent >>= 1
        return 1.0 / result if n < 0 else result`,
  cpp: `class Solution {
public:
    double myPow(double x, int n) {
        long long exponent = n;
        if (exponent < 0) { x = 1.0 / x; exponent = -exponent; }
        double result = 1.0;
        while (exponent > 0) {
            if (exponent & 1LL) result *= x;
            x *= x;
            exponent >>= 1;
        }
        return result;
    }
};`,
});

export const orientation = {
  id: 'orientation',
  patternId: 'math-geometry',
  title: '2D Orientation Test',
  subtitle: 'Cross Product Determines Turn Direction',
  type: 'orientation',
  difficulty: 'Medium',
  coreConcept: {
    what: 'The signed 2D cross product of vectors AB and AC classifies the turn from A→B→C.',
    why: 'Its sign gives counter-clockwise vs clockwise orientation, and zero means collinear points.',
    when: 'Convex hulls, segment intersection, polygon winding, and geometric ordering.',
    properties: ['cross = (Bx-Ax)(Cy-Ay) - (By-Ay)(Cx-Ax).', 'Positive is counter-clockwise in the usual Cartesian coordinate system.', 'Use 64-bit integer intermediates for bounded integer coordinates.'],
  },
  patternRecognition: {
    clues: ['Determine whether points make a left/right turn', 'Test collinearity', 'Convex hull or segment intersection'],
    inputs: ['Three 2D points'],
    constraints: ['Coordinate bounds determine whether 64-bit products suffice.'],
  },
  steps: [
    { id: 0, title: 'Build the Vectors', explanation: 'For A=(0,0), B=(4,0), C=(2,3), AB=(4,0), AC=(2,3). Compute cross = 4*3 - 0*2 = 12.', state: { array: ['AB=(4,0)', 'AC=(2,3)', 'cross=12'], currentIdx: 2, action: 'Cross product is positive.' } },
    { id: 1, title: 'Interpret the Sign', explanation: 'A positive cross product means C lies to the left of the directed line A→B: the turn is counter-clockwise. A negative value is clockwise; zero is collinear.', state: { array: ['A=(0,0)', 'B=(4,0)', 'C=(2,3)'], currentIdx: 2, maxIdx: 2, action: 'Orientation: counter-clockwise.', found: true } },
  ],
  javaExplanation: [
    { line: 'long cross = (long)(bx - ax) * (cy - ay) - (long)(by - ay) * (cx - ax);', note: 'Widen before multiplication so intermediate products do not overflow 32-bit integers.' },
    { line: 'return Long.compare(cross, 0);', note: 'The sign alone classifies counter-clockwise, collinear, or clockwise.' },
  ],
  complexity: { time: 'O(1)', space: 'O(1)', aux: 'O(1)', explanation: 'A fixed number of arithmetic operations.' },
  bruteForce: { time: 'O(1)', space: 'O(1)', note: 'Slope comparisons require division and special handling for vertical lines; the cross product avoids both.' },
  commonMistakes: [
    { title: 'Use floating-point slopes', detail: 'Slope division introduces precision and vertical-line problems; use the determinant/cross product.' },
    { title: 'Forget coordinate system orientation', detail: 'The sign convention assumes the usual Cartesian y-axis direction.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Erect the Fence', url: 'https://leetcode.com/problems/erect-the-fence/' },
    { level: 'Medium', title: 'Check If It Is a Straight Line', url: 'https://leetcode.com/problems/check-if-it-is-a-straight-line/' },
  ],
  quickRevision: ['Compute cross(AB, AC).', 'Positive = CCW, negative = CW, zero = collinear.', 'Widen integer products.'],
};
attachImplementations(orientation, {
  pseudocode: `cross ← (Bx-Ax)*(Cy-Ay) - (By-Ay)*(Cx-Ax)
IF cross > 0: RETURN COUNTER_CLOCKWISE
IF cross < 0: RETURN CLOCKWISE
RETURN COLLINEAR`,
  java: `public class Geometry {
    public static int orientation(long ax, long ay, long bx, long by, long cx, long cy) {
        long cross = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
        return Long.compare(cross, 0);
    }
}`,
  python: `def orientation(a: tuple[int, int], b: tuple[int, int], c: tuple[int, int]) -> int:
    cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return (cross > 0) - (cross < 0)`,
  cpp: `#include <cstdint>
using namespace std;

int orientation(long long ax, long long ay, long long bx, long long by, long long cx, long long cy) {
    __int128 cross = (__int128)(bx - ax) * (cy - ay) - (__int128)(by - ay) * (cx - ax);
    return (cross > 0) - (cross < 0);
}`,
});

// ============================================================
// MODULAR MULTIPLICATIVE INVERSE
// ============================================================
export const modularInverse = {
  id: 'modular-inverse',
  patternId: 'math-geometry',
  title: 'Modular Multiplicative Inverse',
  subtitle: "Fermat's Little Theorem & Extended Euclidean",
  type: 'modular-inverse',
  difficulty: 'Hard',

  coreConcept: {
    what: 'The modular inverse of a modulo p is an integer x such that (a * x) ≡ 1 (mod p). It acts as division under modular arithmetic.',
    why: "When p is prime, Fermat's little theorem gives a^(p-1) ≡ 1 (mod p), so a^(p-2) is the inverse. The Extended Euclidean algorithm works for any coprime (a, p), prime or not.",
    when: 'Computing nCr mod p for large n, dividing under a modulus, or simplifying modular expressions involving fractions.',
    properties: [
      'Inverse exists iff gcd(a, p) = 1.',
      "Fermat's method: inv(a, p) = fast_power(a, p-2, p). Requires p to be prime.",
      'Extended Euclidean: works for any modulus; returns x, y such that ax + py = 1.',
      'Use 64-bit arithmetic to prevent overflow before the modulus step.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Compute result modulo p" where the formula involves division.',
      '"Find nCr mod p" for large n.',
      '"Modular division: (a / b) mod p".',
    ],
    inputs: ['Integer a', 'Prime modulus p'],
    constraints: ['p must be prime for Fermat\'s method; gcd(a,p)=1 required for both methods'],
  },

  steps: [
    {
      id: 0,
      title: 'Problem: Find inv(3, 7)',
      explanation: 'We want x such that 3*x ≡ 1 (mod 7). Using Fermat\'s little theorem with prime p=7: inv(3,7) = 3^(7-2) mod 7 = 3^5 mod 7.',
      state: { array: [3, 7, 5], currentIdx: 0, action: 'inv(3,7) = 3^5 mod 7.' },
    },
    {
      id: 1,
      title: 'Compute 3^5 mod 7 via Binary Exponentiation',
      explanation: 'Start: result=1, base=3, exp=5. Bit 0 set: result = 1*3 = 3. Square: base=9%7=2, exp=2. Bit 1 not set. Square: base=4, exp=1. Bit 0 set: result = 3*4 = 12%7 = 5.',
      state: { array: [3, 2, 4], currentIdx: 1, action: 'result=3→12%7=5.' },
    },
    {
      id: 2,
      title: 'Verify the Result',
      explanation: '3 * 5 = 15. 15 mod 7 = 1. ✓ Confirmed: inv(3,7) = 5. Use case: (10 / 3) mod 7 = (10 * 5) mod 7 = 50 mod 7 = 1.',
      state: { array: [3, 5, 1], currentIdx: 2, action: '3*5=15, 15%7=1. Verified!', found: true },
    },
  ],

  pseudocode: `// Method 1: Fermat's Little Theorem (p must be prime)
FUNCTION modInverseFermat(a, p):
    RETURN fastPower(a, p - 2, p)

// Method 2: Extended Euclidean (works for any coprime a, p)
FUNCTION extGcd(a, b):
    IF b == 0: RETURN (a, 1, 0)
    (g, x1, y1) ← extGcd(b, a MOD b)
    RETURN (g, y1, x1 - (a DIV b) * y1)

FUNCTION modInverseExtGcd(a, p):
    (g, x, _) ← extGcd(a MOD p, p)
    IF g != 1: RETURN -1   // inverse does not exist
    RETURN (x % p + p) % p  // ensure positive`,

  implementations: {
    python: `def fast_power(base: int, exp: int, mod: int) -> int:
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            result = result * base % mod
        base = base * base % mod
        exp >>= 1
    return result


# Method 1: Fermat's Little Theorem (p must be prime)
def mod_inverse_fermat(a: int, p: int) -> int:
    """Returns a^(p-2) mod p. Requires p to be prime."""
    return fast_power(a, p - 2, p)


# Method 2: Extended Euclidean Algorithm (works for any coprime a, p)
def ext_gcd(a: int, b: int) -> tuple[int, int, int]:
    """Returns (gcd, x, y) such that a*x + b*y = gcd."""
    if b == 0:
        return a, 1, 0
    g, x1, y1 = ext_gcd(b, a % b)
    return g, y1, x1 - (a // b) * y1


def mod_inverse_ext_gcd(a: int, p: int) -> int:
    """Returns modular inverse of a mod p, or -1 if it does not exist."""
    g, x, _ = ext_gcd(a % p, p)
    if g != 1:
        return -1  # inverse does not exist
    return (x % p + p) % p  # ensure positive


# Example: nCr mod p using precomputed factorials + inverses
def precompute_factorials(n: int, p: int) -> tuple[list[int], list[int]]:
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % p
    inv_fact = [1] * (n + 1)
    inv_fact[n] = mod_inverse_fermat(fact[n], p)
    for i in range(n - 1, -1, -1):
        inv_fact[i] = inv_fact[i + 1] * (i + 1) % p
    return fact, inv_fact


def ncr_mod_p(n: int, r: int, p: int,
              fact: list[int], inv_fact: list[int]) -> int:
    if r < 0 or r > n:
        return 0
    return fact[n] * inv_fact[r] % p * inv_fact[n - r] % p`,
    cpp: `#include <vector>
using namespace std;

long long fastPower(long long base, long long exp, long long mod) {
    long long result = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) result = result * base % mod;
        base = base * base % mod;
        exp >>= 1;
    }
    return result;
}

// Method 1: Fermat's Little Theorem (mod must be prime)
long long modInverseFermat(long long a, long long p) {
    return fastPower(a, p - 2, p);
}

// Method 2: Extended Euclidean
long long extGcd(long long a, long long b, long long& x, long long& y) {
    if (b == 0) { x = 1; y = 0; return a; }
    long long x1, y1;
    long long g = extGcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - (a / b) * y1;
    return g;
}

long long modInverseExtGcd(long long a, long long p) {
    long long x, y;
    long long g = extGcd(a % p, p, x, y);
    if (g != 1) return -1;  // inverse does not exist
    return (x % p + p) % p;
}

// nCr mod p using precomputed factorials
class Combinatorics {
    int n, p;
    vector<long long> fact, invFact;
public:
    Combinatorics(int n, int p) : n(n), p(p), fact(n + 1), invFact(n + 1) {
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % p;
        invFact[n] = modInverseFermat(fact[n], p);
        for (int i = n - 1; i >= 0; i--) invFact[i] = invFact[i + 1] * (i + 1) % p;
    }
    long long ncr(int n, int r) {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[r] % p * invFact[n - r] % p;
    }
};`,
    java: `public class ModularInverse {

    // Fast modular exponentiation (shared helper)
    public static long fastPower(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            exp >>= 1;
        }
        return result;
    }

    // Method 1: Fermat's Little Theorem — O(log p), requires prime p
    public static long modInverseFermat(long a, long p) {
        return fastPower(a, p - 2, p);
    }

    // Method 2: Extended Euclidean — O(log p), works for any coprime (a, p)
    private static long[] extGcd(long a, long b) {
        if (b == 0) return new long[]{a, 1, 0};
        long[] sub = extGcd(b, a % b);
        long g = sub[0], x1 = sub[1], y1 = sub[2];
        return new long[]{g, y1, x1 - (a / b) * y1};
    }

    public static long modInverseExtGcd(long a, long p) {
        long[] result = extGcd(a % p, p);
        if (result[0] != 1) return -1;  // inverse does not exist
        return (result[1] % p + p) % p;
    }

    // Precomputed factorials for fast nCr mod p queries
    public static long[] fact, invFact;

    public static void precompute(int n, long p) {
        fact = new long[n + 1];
        invFact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % p;
        invFact[n] = modInverseFermat(fact[n], p);
        for (int i = n - 1; i >= 0; i--) invFact[i] = invFact[i + 1] * (i + 1) % p;
    }

    public static long ncr(int n, int r, long p) {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[r] % p * invFact[n - r] % p;
    }
}`,
  },

  javaCode: `public class ModularInverse {

    public static long fastPower(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            exp >>= 1;
        }
        return result;
    }

    // Fermat's Little Theorem — requires prime p
    public static long modInverseFermat(long a, long p) {
        return fastPower(a, p - 2, p);
    }

    // Extended Euclidean — works for any coprime (a, p)
    private static long[] extGcd(long a, long b) {
        if (b == 0) return new long[]{a, 1, 0};
        long[] sub = extGcd(b, a % b);
        return new long[]{sub[0], sub[2], sub[1] - (a / b) * sub[2]};
    }

    public static long modInverseExtGcd(long a, long p) {
        long[] result = extGcd(a % p, p);
        if (result[0] != 1) return -1;
        return (result[1] % p + p) % p;
    }
}`,

  javaExplanation: [
    { line: 'return fastPower(a, p - 2, p);', note: "Fermat: a^(p-1) ≡ 1 (mod p) ⟹ a^(p-2) ≡ a^(-1) (mod p). Only valid when p is prime." },
    { line: 'if (b == 0) return new long[]{a, 1, 0};', note: 'Base case: gcd(a, 0) = a, with Bezout coefficients x=1, y=0.' },
    { line: 'return new long[]{sub[0], sub[2], sub[1] - (a / b) * sub[2]};', note: 'Back-substitute Bezout coefficients from the recursive call.' },
    { line: 'return (result[1] % p + p) % p;', note: 'The extended GCD can return a negative x; add p to normalize to [0, p-1].' },
  ],

  complexity: {
    time: 'O(log p)',
    space: 'O(log p)',
    aux: 'O(log p)',
    explanation: "Both methods reduce the problem by roughly half each step. Fermat's method uses fast exponentiation; Extended GCD uses the Euclidean remainder sequence. Stack depth is O(log p) for the recursive form.",
  },

  bruteForce: {
    time: 'O(p)',
    space: 'O(1)',
    note: 'Try every x from 1 to p-1 until (a * x) % p == 1. Completely impractical for large primes.',
  },

  commonMistakes: [
    { title: "Using Fermat's theorem with a composite modulus", detail: "Fermat's little theorem requires p to be prime. For composite moduli, use the Extended Euclidean algorithm." },
    { title: 'Not normalizing the result of Extended GCD', detail: 'The Bezout coefficient x can be negative. Always return (x % p + p) % p.' },
    { title: 'Overflow before the modulus reduction', detail: 'Intermediate products a * base can exceed 64-bit range for large p. Use __int128 in C++ or Python (arbitrary precision) if needed.' },
    { title: 'Inverse does not exist', detail: 'If gcd(a, p) ≠ 1, the inverse does not exist. Always check the gcd when the modulus may not be prime.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
    { level: 'Medium', title: 'Combination Sum IV', url: 'https://leetcode.com/problems/combination-sum-iv/' },
    { level: 'Hard', title: 'Super Egg Drop', url: 'https://leetcode.com/problems/super-egg-drop/' },
    { level: 'Medium', title: 'Pascal\'s Triangle', url: 'https://leetcode.com/problems/pascals-triangle/' },
  ],

  quickRevision: [
    "Fermat: inv(a,p) = a^(p-2) mod p  — prime p only.",
    'Extended GCD: ax + py = 1; x is the inverse.',
    'Always normalize: (x % p + p) % p.',
    'Precompute factorials + inverse factorials for O(1) nCr queries.',
    'O(log p) time for both methods.',
  ],
};

// ============================================================
// COMBINATORICS — Combinations & Permutations
// ============================================================
export const combinatorics = {
  id: 'combinatorics',
  patternId: 'math-geometry',
  title: 'Combinatorics',
  subtitle: "Pascal's Triangle & Factorial Modular Arithmetic",
  type: 'combinatorics',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Compute C(n,r) (combinations) and P(n,r) (permutations) efficiently, including under a prime modulus for large inputs.',
    why: "Pascal's triangle builds C(n,r) = C(n-1,r-1) + C(n-1,r) in O(N²) with no division. For large n the factorial approach uses precomputed modular inverses for O(N log N) preprocessing and O(1) per query.",
    when: 'Counting subsets, paths in grids, coefficient extraction from (a+b)^n, or any "choose k from n" contest/interview problem.',
    properties: [
      'C(n,0) = C(n,n) = 1 for all n.',
      'C(n,r) = C(n-1,r-1) + C(n-1,r)  (Pascal recurrence).',
      'P(n,r) = n! / (n-r)! = C(n,r) * r!.',
      'Under modulus p (prime): C(n,r) = n! * inv(r!) * inv((n-r)!) mod p.',
    ],
  },

  patternRecognition: {
    clues: [
      '"How many ways to choose k items from n".',
      '"Number of unique paths in a grid".',
      '"Coefficient of x^k in (1+x)^n".',
      '"Count subsets of size k".',
    ],
    inputs: ['Non-negative integers n and r with r ≤ n'],
    constraints: ['O(N²) Pascal precomputation for small N; O(N log N) factorial approach for large N under a prime modulus'],
  },

  steps: [
    {
      id: 0,
      title: 'Build Pascal\'s Triangle Row 0 to 5',
      explanation: "Start with C(0,0)=1. Each subsequent row is built by adding adjacent values from the row above. Row 5 gives C(5,0)..C(5,5) = [1,5,10,10,5,1]. No division needed.",
      state: { array: [1,5,10,10,5,1], currentIdx: 5, action: "Row 5: [1,5,10,10,5,1]. C(5,2)=10." },
    },
    {
      id: 1,
      title: 'Read C(5, 2) from the Table',
      explanation: 'C(5,2) is at row 5, column 2: value is 10. Verification: 5!/(2!*3!) = 120/(2*6) = 10. ✓',
      state: { array: [1,5,10,10,5,1], currentIdx: 2, action: 'C(5,2) = 10.' },
    },
    {
      id: 2,
      title: 'Compute P(5, 2) — Permutations',
      explanation: 'P(n,r) = n!/(n-r)! = 5!/3! = 120/6 = 20. Alternatively P(5,2) = C(5,2) * 2! = 10 * 2 = 20. Order matters in permutations.',
      state: { array: [5, 2, 20], currentIdx: 2, action: 'P(5,2) = 20.' },
    },
    {
      id: 3,
      title: 'Large n: Factorial + Modular Inverse',
      explanation: 'For C(1000, 500) mod 10^9+7: precompute fact[0..1000] and invFact[0..1000], then answer in O(1). C(n,r) = fact[n] * invFact[r] % p * invFact[n-r] % p.',
      state: { array: [1000, 500, 7], currentIdx: 3, action: 'C(1000,500) mod 1e9+7 in O(1) after O(N) precompute.', found: true },
    },
  ],

  pseudocode: `// Pascal's Triangle — O(N²) time and space
FUNCTION buildPascal(n):
    C[0..n][0..n] ← 0
    FOR i from 0 to n:
        C[i][0] ← 1
        FOR j from 1 to i:
            C[i][j] ← C[i-1][j-1] + C[i-1][j]
        C[i][i] ← 1
    RETURN C

// Factorial approach — O(N log N) precompute, O(1) query
FUNCTION precompute(n, p):
    fact[0] ← 1
    FOR i from 1 to n: fact[i] ← fact[i-1] * i MOD p
    invFact[n] ← fastPower(fact[n], p-2, p)
    FOR i from n-1 down to 0: invFact[i] ← invFact[i+1] * (i+1) MOD p

FUNCTION ncr(n, r, p):
    IF r < 0 OR r > n: RETURN 0
    RETURN fact[n] * invFact[r] % p * invFact[n-r] % p

FUNCTION npr(n, r, p):
    IF r < 0 OR r > n: RETURN 0
    RETURN fact[n] * invFact[n-r] % p`,

  implementations: {
    python: `# ── Pascal's Triangle (small n) ──────────────────────────────
def build_pascal(n: int) -> list[list[int]]:
    C = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        C[i][0] = 1
        for j in range(1, i):
            C[i][j] = C[i - 1][j - 1] + C[i - 1][j]
        C[i][i] = 1
    return C


def ncr_pascal(n: int, r: int) -> int:
    if r < 0 or r > n:
        return 0
    C = build_pascal(n)
    return C[n][r]


# ── Factorial + Modular Inverse (large n) ────────────────────
MOD = 10 ** 9 + 7

def precompute(n: int, p: int = MOD) -> tuple[list[int], list[int]]:
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % p
    inv_fact = [1] * (n + 1)
    inv_fact[n] = pow(fact[n], p - 2, p)  # Fermat
    for i in range(n - 1, -1, -1):
        inv_fact[i] = inv_fact[i + 1] * (i + 1) % p
    return fact, inv_fact


def ncr_mod(n: int, r: int, fact: list[int],
            inv_fact: list[int], p: int = MOD) -> int:
    if r < 0 or r > n:
        return 0
    return fact[n] * inv_fact[r] % p * inv_fact[n - r] % p


def npr_mod(n: int, r: int, fact: list[int],
            inv_fact: list[int], p: int = MOD) -> int:
    if r < 0 or r > n:
        return 0
    return fact[n] * inv_fact[n - r] % p


# Example
# fact, inv_fact = precompute(1000)
# print(ncr_mod(5, 2, fact, inv_fact))   # 10
# print(npr_mod(5, 2, fact, inv_fact))   # 20`,
    cpp: `#include <vector>
using namespace std;

const int MOD = 1e9 + 7;

// ── Pascal's Triangle ─────────────────────────────────────────
vector<vector<long long>> buildPascal(int n) {
    vector<vector<long long>> C(n + 1, vector<long long>(n + 1, 0));
    for (int i = 0; i <= n; i++) {
        C[i][0] = 1;
        for (int j = 1; j < i; j++)
            C[i][j] = C[i - 1][j - 1] + C[i - 1][j];
        C[i][i] = 1;
    }
    return C;
}

// ── Factorial + Modular Inverse ───────────────────────────────
long long fastPow(long long base, long long exp, long long mod) {
    long long result = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) result = result * base % mod;
        base = base * base % mod;
        exp >>= 1;
    }
    return result;
}

class Combinatorics {
    int p;
    vector<long long> fact, invFact;
public:
    Combinatorics(int n, int p = MOD) : p(p), fact(n + 1), invFact(n + 1) {
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % p;
        invFact[n] = fastPow(fact[n], p - 2, p);
        for (int i = n - 1; i >= 0; i--) invFact[i] = invFact[i + 1] * (i + 1) % p;
    }

    long long ncr(int n, int r) {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[r] % p * invFact[n - r] % p;
    }

    long long npr(int n, int r) {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[n - r] % p;
    }
};

// Usage: Combinatorics comb(1000); cout << comb.ncr(5, 2); // 10`,
    java: `import java.util.Arrays;

public class Combinatorics {
    private static final long MOD = 1_000_000_007L;
    private final long[] fact;
    private final long[] invFact;

    // O(N log N) precomputation — O(1) per nCr / nPr query afterward
    public Combinatorics(int n) {
        fact = new long[n + 1];
        invFact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        invFact[n] = fastPower(fact[n], MOD - 2, MOD);
        for (int i = n - 1; i >= 0; i--) invFact[i] = invFact[i + 1] * (i + 1) % MOD;
    }

    public long ncr(int n, int r) {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;
    }

    public long npr(int n, int r) {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[n - r] % MOD;
    }

    private static long fastPower(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            exp >>= 1;
        }
        return result;
    }

    // Pascal's Triangle for small n (no modular arithmetic needed)
    public static long[][] buildPascal(int n) {
        long[][] C = new long[n + 1][n + 1];
        for (int i = 0; i <= n; i++) {
            C[i][0] = 1;
            for (int j = 1; j < i; j++) C[i][j] = C[i - 1][j - 1] + C[i - 1][j];
            C[i][i] = 1;
        }
        return C;
    }
}`,
  },

  javaCode: `public class Combinatorics {
    private static final long MOD = 1_000_000_007L;
    private final long[] fact;
    private final long[] invFact;

    public Combinatorics(int n) {
        fact = new long[n + 1];
        invFact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        invFact[n] = fastPower(fact[n], MOD - 2, MOD);
        for (int i = n - 1; i >= 0; i--) invFact[i] = invFact[i + 1] * (i + 1) % MOD;
    }

    public long ncr(int n, int r) {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;
    }

    public long npr(int n, int r) {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[n - r] % MOD;
    }

    private static long fastPower(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            exp >>= 1;
        }
        return result;
    }
}`,

  javaExplanation: [
    { line: 'fact[i] = fact[i - 1] * i % MOD;', note: 'Build factorial table incrementally. Each factorial is kept under MOD to prevent overflow.' },
    { line: 'invFact[n] = fastPower(fact[n], MOD - 2, MOD);', note: "Seed the inverse-factorial table using Fermat's little theorem on the largest factorial." },
    { line: 'invFact[i] = invFact[i + 1] * (i + 1) % MOD;', note: 'Back-fill: invFact[i] = invFact[i+1] * (i+1) is cheaper than calling fastPower for every index.' },
    { line: 'return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;', note: 'C(n,r) = n! / (r! * (n-r)!) in modular form. Chain two multiplications with intermediate mod reductions.' },
    { line: 'return fact[n] * invFact[n - r] % MOD;', note: 'P(n,r) = n! / (n-r)!. No r! factor because permutations count ordered arrangements.' },
  ],

  complexity: {
    time: 'O(N²) for Pascal\'s triangle; O(N log N) for factorial precomputation, O(1) per query',
    space: 'O(N²) for Pascal\'s table; O(N) for factorial arrays',
    aux: 'O(N)',
    explanation: "Pascal's triangle requires O(N²) to build all entries. The factorial approach pays O(N) to fill tables and one O(log N) inverse call; subsequent nCr/nPr queries run in O(1).",
  },

  bruteForce: {
    time: 'O(r) per query using the multiplicative formula C(n,r) = n*(n-1)*...*(n-r+1)/r!',
    space: 'O(1)',
    note: 'The multiplicative formula is fine for small r without a modulus, but requires modular inverse for each query under a prime modulus.',
  },

  commonMistakes: [
    { title: 'Applying Pascal\'s triangle without modular reduction', detail: 'Entries grow exponentially. For large n add % MOD inside the recurrence: C[i][j] = (C[i-1][j-1] + C[i-1][j]) % MOD.' },
    { title: 'Calling fastPower for every invFact entry', detail: 'O(N log N) is avoidable after the seed. Use the back-fill recurrence invFact[i] = invFact[i+1] * (i+1) % p for O(N) total.' },
    { title: 'Forgetting symmetry: C(n,r) == C(n, n-r)', detail: 'Use this identity to reduce r to min(r, n-r) for cache efficiency.' },
    { title: 'Using non-prime moduli with Fermat', detail: "Fermat's little theorem requires a prime modulus. For composite moduli use the Extended Euclidean inverse." },
  ],

  interviewQuestions: [
    { level: 'Easy', title: "Pascal's Triangle", url: 'https://leetcode.com/problems/pascals-triangle/' },
    { level: 'Easy', title: "Pascal's Triangle II", url: 'https://leetcode.com/problems/pascals-triangle-ii/' },
    { level: 'Medium', title: 'Unique Paths', url: 'https://leetcode.com/problems/unique-paths/' },
    { level: 'Medium', title: 'Combinations', url: 'https://leetcode.com/problems/combinations/' },
    { level: 'Hard', title: 'Count of Numbers with Unique Digits', url: 'https://leetcode.com/problems/count-numbers-with-unique-digits/' },
  ],

  quickRevision: [
    'Pascal: C[i][j] = C[i-1][j-1] + C[i-1][j]. O(N²).',
    'Factorial approach: precompute fact[] and invFact[]. O(N log N) build, O(1) query.',
    'C(n,r) = fact[n] * invFact[r] * invFact[n-r] % p.',
    'P(n,r) = fact[n] * invFact[n-r] % p.',
    'Back-fill invFact to avoid N fastPower calls.',
  ],
};

export const mathGeometrySubPatterns = [euclideanGcd, sievePrimes, fastPower, orientation, modularInverse, combinatorics];

export const mathGeometryOverview = {
  id: 'math-geometry',
  title: 'Math & Geometry',
  subtitle: 'Number theory and robust geometric predicates',
  introduction: 'Many interview problems reduce to a small mathematical invariant: a remainder sequence, prime factorization, exponent bits, or an orientation determinant. These tools avoid brute-force enumeration and floating-point edge cases.',
  coreConcept: {
    what: 'Use number-theoretic and geometric invariants to simplify computation.',
    why: 'A proof-backed formula or predicate often turns a slow search into logarithmic or constant-time work.',
    when: 'The task involves divisibility, large powers, primes, coordinate turns, or geometric boundaries.',
  },
  whenToUse: ['Many primality queries up to a bound.', 'Large exponentiation or modular powers.', 'Common divisors or repeating cycles.', 'Convex hull, orientation, or segment geometry.'],
  recognitionClues: ['GCD / LCM / divisibility', 'Prime generation', 'Large exponent', 'Cross product / collinearity / convex hull'],
  importantProperties: ['Define integer ranges and overflow behavior.', 'Prefer exact integer predicates to floating-point slope comparisons.', 'Use the invariant to justify each reduction.'],
  comparison: [
    { aspect: 'Euclidean Algorithm', when: 'GCD / LCM', time: 'O(log N)', space: 'O(1)' },
    { aspect: 'Sieve', when: 'Primes up to N', time: 'O(N log log N)', space: 'O(N)' },
    { aspect: 'Binary Exponentiation', when: 'Power / modular power', time: 'O(log N)', space: 'O(1)' },
    { aspect: 'Orientation', when: '2D turn predicate', time: 'O(1)', space: 'O(1)' },
  ],
  commonMistakes: [
    { title: 'Overflow in intermediate arithmetic', detail: 'Widen before multiplying, not after.' },
    { title: 'Use floating slopes for orientation', detail: 'Cross products avoid division and vertical-line special cases.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
    { level: 'Medium', title: 'Count Primes', url: 'https://leetcode.com/problems/count-primes/' },
    { level: 'Hard', title: 'Erect the Fence', url: 'https://leetcode.com/problems/erect-the-fence/' },
  ],
};
