import { attachImplementations } from './attachImplementations';

// ============================================================
// EUCLIDEAN GCD / LCM
// ============================================================
export const euclideanGcd = {
  id: 'euclidean-gcd',
  patternId: 'math-geometry',
  title: 'GCD and LCM',
  subtitle: "Euclid's Remainder Invariant",
  type: 'euclidean-gcd',
  difficulty: 'Easy',
  prerequisites: [],
  coreConcept: {
    what: 'The gcd is the largest integer dividing both inputs; the lcm is the smallest positive common multiple.',
    why: "Euclid's identity gcd(a,b)=gcd(b,a mod b) shrinks the problem quickly. For positive inputs, lcm(a,b)=a/gcd(a,b)*b.",
    when: 'Reduce fractions, test divisibility, combine repeating cycles, or simplify modular arithmetic.',
    properties: [
      'Normalize inputs to non-negative values.',
      'gcd(a,0)=|a|.',
      'Divide before multiplying for lcm to reduce overflow risk.',
      'Euclid runs in O(log min(a,b)) time.',
    ],
  },
  patternRecognition: {
    clues: [
      'Two integers + "greatest common divisor" / "highest common factor".',
      'Two integers + "least common multiple" / "when do two cycles align".',
      'Fraction reduction: divide numerator and denominator by their gcd.',
      'Divisibility test: x divides y iff gcd(x, y) === x.',
      'Modular inverse existence check: gcd(a, p) === 1.',
    ],
    inputs: ['Two integers a, b (may be negative, zero, or mixed sign)'],
    constraints: [
      'Define gcd(0,0) explicitly — this implementation returns gcd=0, lcm=0.',
      'LCM overflow: compute |a/gcd| first before multiplying by |b|.',
    ],
  },
  steps: [
    {
      id: 0,
      title: 'Start with (48, 18)',
      explanation: 'We need gcd(48,18). Divide 48 by 18: remainder 12. Euclid\'s identity lets us replace the pair by (18,12) without changing the gcd.',
      state: { array: [48, 18, 12], currentIdx: 0, action: '48 % 18 = 12. Replace (a,b) with (18,12).' },
    },
    {
      id: 1,
      title: 'Reduce to (18, 12)',
      explanation: '18 mod 12 = 6, so gcd(18,12)=gcd(12,6). Each remainder is strictly smaller than the previous divisor, guaranteeing progress.',
      state: { array: [18, 12, 6], currentIdx: 1, action: '18 % 12 = 6.' },
    },
    {
      id: 2,
      title: 'Remainder Reaches Zero',
      explanation: '12 mod 6 = 0. The last non-zero divisor, 6, is the gcd. Then lcm(48,18)=48/6*18=144.',
      state: { array: [12, 6, 0], currentIdx: 2, maxSum: 6, action: 'gcd = 6; lcm = 144.', found: true },
    },
  ],
  javascriptExplanation: [
    { line: 'while (b !== 0)', note: 'Each remainder step shrinks the second argument until it reaches zero.' },
    { line: 'a = Math.abs(a); b = Math.abs(b);', note: 'JS % preserves sign, so negative inputs must be normalized before the loop.' },
    { line: 'BigInt(reduced) * BigInt(Math.abs(b))', note: 'Only the overflow path uses BigInt; Number path stays fast for typical inputs.' },
  ],
  javaExplanation: [
    { line: 'while (b != 0)', note: 'Each remainder step reduces the second argument until it reaches zero.' },
    { line: 'long lcm = a / gcd * b;', note: 'Divide before multiplying to reduce intermediate overflow risk.' },
  ],
  alignmentNotes: [
    { rule: 'Number precision for lcm of large co-prime inputs', fix: 'Check if |a/g| * |b| > Number.MAX_SAFE_INTEGER; if so, compute via BigInt and return BigInt', why: 'Number.MAX_SAFE_INTEGER ≈ 9.007e15; lcm(1e9, 1e9-1) ≈ 1e18 silently loses precision as Number' },
    { rule: 'Negative remainder from %', fix: 'Apply Math.abs to both inputs before the loop', why: '(-5) % 3 === -2 in JS (sign follows dividend); gcd(-5, 3) would return -1 without normalization' },
    { rule: 'Zero inputs', fix: 'Handle gcd(0,0)=0 and lcm(0,n)=0 explicitly before the loop', why: 'While loop terminates with a=0 for gcd(0,0) — correct by convention, but lcm must be short-circuited' },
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
    { level: 'Easy', title: 'GCD of Odd and Even Sums', url: 'https://leetcode.com/problems/gcd-of-odd-and-even-sums/' },
  ],
  quickRevision: ['gcd(a,b)=gcd(b,a % b).', 'Stop at b=0.', 'lcm(a,b)=|a/gcd(a,b)*b|.', 'Handle zero and overflow.'],
};

attachImplementations(euclideanGcd, {
  pseudocode: `GCD(a, b):
    a <- ABS(a); b <- ABS(b)
    WHILE b != 0:
        (a, b) <- (b, a MOD b)
    RETURN a
LCM(a, b):
    IF a == 0 OR b == 0: RETURN 0
    g <- GCD(a, b)
    RETURN ABS(a / g * b)`,
  javascript: `function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a;
}

function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  const g = gcd(a, b);
  const reduced = Math.abs(a) / g;
  const other = Math.abs(b);
  // BigInt path only when Number would overflow
  if (reduced > Number.MAX_SAFE_INTEGER / other) {
    return BigInt(reduced) * BigInt(other);
  }
  return reduced * other;
}`,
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

// ============================================================
// SIEVE OF ERATOSTHENES
// ============================================================
export const sievePrimes = {
  id: 'sieve-primes',
  patternId: 'math-geometry',
  title: 'Sieve of Eratosthenes',
  subtitle: 'Cross Out Composite Multiples',
  type: 'sieve-primes',
  difficulty: 'Easy',
  prerequisites: [],
  coreConcept: {
    what: 'Generate every prime up to N by marking multiples of each discovered prime as composite.',
    why: 'A composite number has a prime factor at most its square root, so marking can stop at p*p.',
    when: 'Many primality queries share a bounded maximum input, or all primes through N are required.',
    properties: [
      'Initialize 0 and 1 as non-prime.',
      'For each unmarked p through sqrt(N), mark p*p, p*p+p, ...',
      'Time O(N log log N), space O(N).',
    ],
  },
  patternRecognition: {
    clues: [
      'Single integer N (often up to 1e6 or 1e7) + "count primes up to N".',
      'Multiple primality queries with a known global maximum.',
      '"All primes in range [L, R]" — either segmented sieve or full sieve to R.',
      '"Smallest prime factor of each number" — consider Linear Sieve instead.',
    ],
    inputs: ['Non-negative integer N as the upper bound'],
    constraints: [
      'For a single very large N (1e12+), use Miller-Rabin, not Sieve.',
      'For N up to 1e7, sieve fits in memory; beyond that use segmented sieve.',
    ],
  },
  steps: [
    {
      id: 0,
      title: 'Initialize Candidates',
      explanation: 'For N=20, mark every value from 2 through 20 as a prime candidate. Zero and one are not prime.',
      state: { array: Array.from({ length: 21 }, (_, i) => i), currentIdx: 2, action: 'Candidates: 2 through 20.' },
    },
    {
      id: 1,
      title: 'Cross Out Multiples of 2',
      explanation: '2 is unmarked, so it is prime. Start at 2^2=4 and mark 4,6,8,...,20 composite. Starting at p^2 avoids repeating work already done by smaller factors.',
      state: { array: ['0','1','2','3','x','5','x','7','x','9','x','11','x','13','x','15','x','17','x','19','x'], currentIdx: 2, action: 'Mark multiples of 2 from 4 onward.' },
    },
    {
      id: 2,
      title: 'Finish with Prime Factors',
      explanation: 'The next unmarked value is 3; mark 9,15. The next unmarked value is 5, and 5^2 > 20, so marking is finished. Remaining unmarked values are the primes.',
      state: { array: ['0','1','2','3','x','5','x','7','x','x','x','11','x','13','x','x','x','17','x','19','x'], currentIdx: 19, action: 'Primes: 2, 3, 5, 7, 11, 13, 17, 19.', found: true },
    },
  ],
  javascriptExplanation: [
    { line: 'for (let p = 2; p <= Math.floor(n / p); p++)', note: 'Use n / p instead of p * p <= n to avoid Number overflow for large n.' },
    { line: 'const isPrime = new Uint8Array(n + 1).fill(1);', note: 'Uint8Array uses 1 byte per entry instead of 8; for N=1e7 that is 10 MB vs 80 MB.' },
    { line: 'isPrime[m] = 0;', note: 'Uint8Array assignment to 0 is fast; use 0/1 not true/false for predictable memory layout.' },
  ],
  javaExplanation: [
    { line: 'for (int multiple = prime * prime; multiple <= n; multiple += prime)', note: 'Start from the square; smaller multiples already have a smaller prime factor.' },
    { line: 'if (isPrime[value]) primes.add(value);', note: 'Unmarked values after sieving are prime.' },
  ],
  alignmentNotes: [
    { rule: 'p * p overflow in loop condition', fix: 'Write p <= Math.floor(n / p) instead of p * p <= n', why: 'For n = 1e9, p*p exceeds Number.MAX_SAFE_INTEGER and the condition becomes permanently true' },
    { rule: 'Boolean array memory cost', fix: 'Use Uint8Array(n+1).fill(1) instead of new Array(n+1).fill(true)', why: 'JS boolean array stores references; Uint8Array is 8x more compact for large N' },
    { rule: 'Array index must be Number', fix: 'Keep loop variables as Number, not BigInt', why: 'BigInt cannot be used as array index: arr[1n] throws TypeError' },
  ],
  complexity: { time: 'O(N log log N)', space: 'O(N)', aux: 'O(N)', explanation: 'Each prime marks its multiples; the harmonic sum over primes is O(N log log N).' },
  bruteForce: { time: 'O(N sqrt(N))', space: 'O(1)', note: 'Test each number independently by trial division.' },
  commonMistakes: [
    { title: 'Start marking at 2p', detail: 'Start at p^2 because every smaller multiple of p has already been marked by a smaller factor.' },
    { title: 'Overflow in p*p', detail: 'Use p <= Math.floor(n / p) instead of p*p <= n.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Count Primes', url: 'https://leetcode.com/problems/count-primes/' },
    { level: 'Medium', title: 'Closest Prime Numbers in Range', url: 'https://leetcode.com/problems/closest-prime-numbers-in-range/' },
  ],
  quickRevision: ['Mark 0 and 1 non-prime.', 'For each prime p, cross out from p^2.', 'Stop when p > n/p.', 'Unmarked values are prime.'],
};

attachImplementations(sievePrimes, {
  pseudocode: `isPrime[0..N] <- true; isPrime[0] <- isPrime[1] <- false
FOR p from 2 while p <= floor(N / p):
    IF isPrime[p]:
        FOR multiple from p*p to N step p: isPrime[multiple] <- false
RETURN all i where isPrime[i]`,
  javascript: `function primesUpTo(n) {
  if (n < 2) return [];
  const isPrime = new Uint8Array(n + 1).fill(1);
  isPrime[0] = isPrime[1] = 0;
  for (let p = 2; p <= Math.floor(n / p); p++) {
    if (isPrime[p]) {
      for (let multiple = p * p; multiple <= n; multiple += p) {
        isPrime[multiple] = 0;
      }
    }
  }
  const result = [];
  for (let value = 2; value <= n; value++) {
    if (isPrime[value]) result.push(value);
  }
  return result;
}`,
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

// ============================================================
// BINARY EXPONENTIATION
// ============================================================
export const fastPower = {
  id: 'fast-power',
  patternId: 'math-geometry',
  title: 'Binary Exponentiation',
  subtitle: 'Square the Base, Halve the Exponent',
  type: 'fast-power',
  difficulty: 'Medium',
  prerequisites: [],
  coreConcept: {
    what: 'Compute a^n by repeatedly squaring the base and consuming exponent bits.',
    why: 'Each step halves the exponent, reducing O(n) multiplications to O(log n).',
    when: 'Large exponents, modular powers, repeated squaring, or matrix exponentiation foundations.',
    properties: [
      'For negative exponent, invert the base and use |n|.',
      'For modular arithmetic, reduce after each multiplication.',
      'Use a wide intermediate type to avoid overflow before modulus.',
    ],
  },
  patternRecognition: {
    clues: [
      'Exponent n is large (n > 1e6) — linear multiplication will TLE.',
      'Modular power: "compute x^n mod M" where M is up to 1e9.',
      'Recurrence whose closed form involves a power (e.g., matrix exponentiation, linear recurrences).',
      'Pow(x, n) where x is floating point — LeetCode 50 is the canonical example.',
      'Repeated squaring in a loop: "f(f(f(...x)))" with a huge iteration count.',
    ],
    inputs: ['Base x (number or BigInt)', 'Integer exponent n (can be negative)', 'Optional positive modulus M'],
    constraints: [
      'Modulus M must be positive; base may be negative.',
      'For JS: Number products overflow at ~9e15; use BigInt for modular arithmetic when M >= 1e9.',
    ],
  },
  steps: [
    {
      id: 0,
      title: 'Compute 3^5 via Bit Decomposition',
      explanation: 'Set result=1, base=3, exponent=5 (binary 101). The low bit is 1, so multiply result by base: result=3. Then square base to 9 and halve exponent to 2.',
      state: { array: [1, 3, 5], currentIdx: 2, action: 'Odd exponent: result=3; square base to 9; exponent=2.' },
    },
    {
      id: 1,
      title: 'Square and Halve on Even Bit',
      explanation: 'Exponent 2 is even, so do not multiply result. Square base 9 to 81 and halve exponent to 1.',
      state: { array: [3, 9, 2], currentIdx: 2, action: 'Even exponent: base=81, exponent=1.' },
    },
    {
      id: 2,
      title: 'Finish on Last Set Bit',
      explanation: 'Exponent 1 is odd: result=3*81=243. The exponent becomes zero and the loop ends. Only logarithmically many multiplications were needed.',
      state: { array: [243, 81, 0], currentIdx: 2, maxSum: 243, action: 'Return 243.', found: true },
    },
  ],
  javascriptExplanation: [
    { line: 'if (exp & 1n) result = (result * base) % MOD;', note: 'Bitwise AND on BigInt requires the 1n literal; mixing 1 and 1n throws TypeError.' },
    { line: 'base = (base * base) % MOD;', note: 'BigInt multiplication is exact, so no precision loss before %; with Number this would silently overflow.' },
    { line: 'exp >>= 1n;', note: 'BigInt right-shift requires a BigInt RHS. Using exp >>= 1 throws.' },
  ],
  javaExplanation: [
    { line: 'if ((exponent & 1) == 1) result = result * base;', note: 'A set low bit means the current base power contributes to the result.' },
    { line: 'base *= base; exponent >>= 1;', note: 'Squaring and halving moves one bit to the right.' },
  ],
  alignmentNotes: [
    { rule: 'Number precision for modular power', fix: 'Use BigInt throughout: base, exp, mod, result all BigInt', why: 'For mod ~1e9, base*base ~1e18 exceeds Number.MAX_SAFE_INTEGER and loses precision silently' },
    { rule: 'BigInt / Number mixing', fix: 'Never mix: initialize result = 1n, use 1n literals for bit operations', why: 'JS throws TypeError on mixed arithmetic; every operand must be BigInt or Number uniformly' },
    { rule: 'Negative exponent for modular power', fix: 'First compute modInverse(base, mod), then raise to |exp|', why: 'modPow does not support negative exponents; invert first using Fermat or Extended GCD' },
    { rule: 'Floating-point Pow(x, n) is different', fix: 'Use Number, not BigInt, and handle n = -2^31 edge case by widening exp first', why: 'BigInt cannot hold a float base; LeetCode 50 uses double arithmetic' },
  ],
  complexity: { time: 'O(log |n|)', space: 'O(1)', aux: 'O(1)', explanation: 'The exponent is halved in every iteration.' },
  bruteForce: { time: 'O(|n|)', space: 'O(1)', note: 'Multiply by the base once for each exponent unit.' },
  commonMistakes: [
    { title: 'Ignore negative exponents', detail: 'For floating-point power, invert the base and negate the exponent; widen before negating the minimum integer.' },
    { title: 'Overflow before modulo', detail: 'Use BigInt (JS) or __int128 (C++) before applying the modulus.' },
    { title: 'Mixing Number and BigInt in JS', detail: 'Every operand in a BigInt expression must be BigInt; 1 + 1n throws.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
    { level: 'Medium', title: 'Super Pow', url: 'https://leetcode.com/problems/super-pow/' },
    { level: 'Medium', title: 'Count Good Numbers', url: 'https://leetcode.com/problems/count-good-numbers/' },
  ],
  quickRevision: ['result=1n.', 'If exp bit is set, multiply result.', 'Square base and halve exp.', 'O(log n) multiplications.', 'Use BigInt for mod, Number for float.'],
};

attachImplementations(fastPower, {
  pseudocode: `result <- 1; base <- x; exp <- ABS(n)
WHILE exp > 0:
    IF exp is odd: result <- result * base
    base <- base * base
    exp <- exp // 2
RETURN 1/result if n < 0, otherwise result`,
  javascript: `// Modular power — use BigInt throughout
function modPow(base, exp, mod) {
  const MOD = BigInt(mod);
  let result = 1n;
  let b = ((BigInt(base) % MOD) + MOD) % MOD;   // normalize to [0, MOD)
  let e = BigInt(exp);
  while (e > 0n) {
    if (e & 1n) result = (result * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return result;
}

// Floating-point power — LeetCode 50
function myPow(x, n) {
  let exp = BigInt(n);
  if (exp < 0n) { x = 1 / x; exp = -exp; }
  let result = 1;
  while (exp > 0n) {
    if (exp & 1n) result *= x;
    x *= x;
    exp >>= 1n;
  }
  return result;
}`,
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

// ============================================================
// ORIENTATION (2D CROSS PRODUCT)
// ============================================================
export const orientation = {
  id: 'orientation',
  patternId: 'math-geometry',
  title: '2D Orientation Test',
  subtitle: 'Cross Product Determines Turn Direction',
  type: 'orientation',
  difficulty: 'Medium',
  prerequisites: [],
  coreConcept: {
    what: 'The signed 2D cross product of vectors AB and AC classifies the turn from A->B->C.',
    why: 'Its sign gives counter-clockwise vs clockwise orientation, and zero means collinear points.',
    when: 'Convex hulls, segment intersection, polygon winding, and geometric ordering.',
    properties: [
      'cross = (Bx-Ax)(Cy-Ay) - (By-Ay)(Cx-Ax).',
      'Positive is counter-clockwise in the usual Cartesian coordinate system.',
      'Use 64-bit (or BigInt) intermediates for coordinates up to 1e9.',
    ],
  },
  patternRecognition: {
    clues: [
      'Three 2D points + "does the path turn left or right".',
      '"Are these three points collinear" — orientation === 0.',
      'Convex hull, segment intersection, or polygon winding — orientation is the predicate.',
      'Monotone chain: "while cross <= 0, pop from stack".',
      'Coordinate bounds given in constraints — check whether cross products fit in safe int.',
    ],
    inputs: ['Three 2D points A, B, C as [x, y] pairs'],
    constraints: [
      'Coordinate magnitude: cross can reach ~4*M^2; for M=1e7, that is 4e14 (fits Number).',
      'For M >= 1e8, cross can exceed Number.MAX_SAFE_INTEGER — use BigInt.',
    ],
  },
  steps: [
    {
      id: 0,
      title: 'Build the Vectors',
      explanation: 'For A=(0,0), B=(4,0), C=(2,3), AB=(4,0), AC=(2,3). Compute cross = 4*3 - 0*2 = 12.',
      state: { array: ['AB=(4,0)', 'AC=(2,3)', 'cross=12'], currentIdx: 2, action: 'Cross product is positive.' },
    },
    {
      id: 1,
      title: 'Interpret the Sign',
      explanation: 'A positive cross product means C lies to the left of the directed line A->B: the turn is counter-clockwise. Negative is clockwise; zero is collinear.',
      state: { array: ['A=(0,0)', 'B=(4,0)', 'C=(2,3)'], currentIdx: 2, maxIdx: 2, action: 'Orientation: counter-clockwise.', found: true },
    },
  ],
  javascriptExplanation: [
    { line: '(b[0]-a[0]) * (c[1]-a[1]) - (b[1]-a[1]) * (c[0]-a[0])', note: 'Number is safe when |coordinate| <= 1e7; beyond that, wrap each term in BigInt().' },
    { line: 'return cross > 0 ? 1 : cross < 0 ? -1 : 0;', note: 'Return sign only (1 / -1 / 0) — never return the raw cross value, which can be huge.' },
  ],
  javaExplanation: [
    { line: 'long cross = (long)(bx - ax) * (cy - ay) - (long)(by - ay) * (cx - ax);', note: 'Widen before multiplication so intermediate products do not overflow 32-bit integers.' },
    { line: 'return Long.compare(cross, 0);', note: 'The sign alone classifies counter-clockwise, collinear, or clockwise.' },
  ],
  alignmentNotes: [
    { rule: 'Cross product magnitude', fix: 'Keep coordinates as Number if |coord| <= 1e7, else convert to BigInt before multiplying', why: 'For coord=1e7, cross ~ 4e14 < MAX_SAFE_INTEGER; for coord=1e8, cross ~ 4e16 > MAX_SAFE_INTEGER' },
    { rule: 'Do not return the raw cross value', fix: 'Return only sign: 1, -1, or 0', why: 'Callers compare signs; returning a huge Number can lose precision in downstream comparisons' },
    { rule: 'Do not compare o1 * o2 < 0', fix: 'Check o1 !== o2 explicitly for segment intersection', why: 'If any orientation is 0 (collinear), o1*o2 === 0 which is not < 0, silently missing cases' },
  ],
  complexity: { time: 'O(1)', space: 'O(1)', aux: 'O(1)', explanation: 'A fixed number of arithmetic operations.' },
  bruteForce: { time: 'O(1)', space: 'O(1)', note: 'Slope comparisons require division and special handling for vertical lines; the cross product avoids both.' },
  commonMistakes: [
    { title: 'Use floating-point slopes', detail: 'Slope division introduces precision and vertical-line problems; use the determinant/cross product.' },
    { title: 'Forget coordinate system orientation', detail: 'The sign convention assumes the usual Cartesian y-axis direction.' },
    { title: 'Overflow in JS Number for large coordinates', detail: 'When |coord| >= 1e8, cross products exceed Number.MAX_SAFE_INTEGER; use BigInt.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Erect the Fence', url: 'https://leetcode.com/problems/erect-the-fence/' },
    { level: 'Medium', title: 'Check If It Is a Straight Line', url: 'https://leetcode.com/problems/check-if-it-is-a-straight-line/' },
  ],
  quickRevision: ['Compute cross(AB, AC).', 'Positive = CCW, negative = CW, zero = collinear.', 'Widen integer products.', 'Return sign only, not raw value.'],
};

attachImplementations(orientation, {
  pseudocode: `cross <- (Bx-Ax)*(Cy-Ay) - (By-Ay)*(Cx-Ax)
IF cross > 0: RETURN COUNTER_CLOCKWISE
IF cross < 0: RETURN CLOCKWISE
RETURN COLLINEAR`,
  javascript: `// Number path — safe for |coord| <= 1e7
function orientation(a, b, c) {
  const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  return cross > 0 ? 1 : cross < 0 ? -1 : 0;
}

// BigInt path — use when coordinates can exceed 1e7
function orientationBig(a, b, c) {
  const cross = BigInt(b[0] - a[0]) * BigInt(c[1] - a[1])
              - BigInt(b[1] - a[1]) * BigInt(c[0] - a[0]);
  return cross > 0n ? 1 : cross < 0n ? -1 : 0;
}`,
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
  prerequisites: ['fast-power', 'euclidean-gcd'],
  coreConcept: {
    what: 'The modular inverse of a modulo p is an integer x such that (a * x) === 1 (mod p). It acts as division under modular arithmetic.',
    why: "When p is prime, Fermat's little theorem gives a^(p-1) === 1 (mod p), so a^(p-2) is the inverse. Extended Euclidean works for any coprime (a, p), prime or not.",
    when: 'Computing nCr mod p for large n, dividing under a modulus, or simplifying modular expressions involving fractions.',
    properties: [
      'Inverse exists iff gcd(a, p) = 1.',
      "Fermat's method: inv(a, p) = modPow(a, p-2, p). Requires p prime.",
      'Extended Euclidean: works for any modulus; returns x, y such that ax + py = 1.',
      'Use BigInt (JS) / __int128 (C++) to prevent overflow before modulus.',
    ],
  },
  patternRecognition: {
    clues: [
      '"Compute result modulo p" where the formula involves division: (a / b) mod p.',
      '"Find C(n, r) mod p" for large n, p prime (typically 1e9+7).',
      'Recurrence with division, e.g., probability mod p, expected value mod p.',
      '"Divide both sides by x mod p" in a modular equation.',
      'p is prime (given explicitly or implied by constraint like "p = 1e9+7").',
    ],
    inputs: ['Integer a (can be negative)', 'Modulus p (prime for Fermat, any coprime for Extended GCD)'],
    constraints: [
      'Fermat requires p prime. If p is composite, must use Extended GCD.',
      'gcd(a, p) must be 1; otherwise inverse does not exist.',
      'Intermediate products a * base can reach p^2 ~ 1e18 — use BigInt in JS.',
    ],
  },
  steps: [
    {
      id: 0,
      title: 'Problem: Find inv(3, 7)',
      explanation: "We want x such that 3*x === 1 (mod 7). Using Fermat's little theorem with prime p=7: inv(3,7) = 3^(7-2) mod 7 = 3^5 mod 7.",
      state: { array: [3, 7, 5], currentIdx: 0, action: 'inv(3,7) = 3^5 mod 7.' },
    },
    {
      id: 1,
      title: 'Compute 3^5 mod 7 via Binary Exponentiation',
      explanation: 'Start: result=1, base=3, exp=5. Bit 0 set: result = 1*3 = 3. Square: base=9%7=2, exp=2. Bit 1 not set. Square: base=4, exp=1. Bit 0 set: result = 3*4 = 12%7 = 5.',
      state: { array: [3, 2, 4], currentIdx: 1, action: 'result=3->12%7=5.' },
    },
    {
      id: 2,
      title: 'Verify the Result',
      explanation: '3 * 5 = 15. 15 mod 7 = 1. Confirmed: inv(3,7) = 5. Use case: (10 / 3) mod 7 = (10 * 5) mod 7 = 50 mod 7 = 1.',
      state: { array: [3, 5, 1], currentIdx: 2, action: '3*5=15, 15%7=1. Verified!', found: true },
    },
  ],
  javascriptExplanation: [
    { line: 'return modPow(a, p - 2n, p);', note: 'Fermat: a^(p-1) === 1 (mod p) implies a^(p-2) === a^(-1). Only valid for prime p.' },
    { line: 'return [g, y1, x1 - (a / b) * y1];', note: 'BigInt division is floor division for positive operands; same as C++ / for positive values.' },
    { line: 'return ((x % p) + p) % p;', note: 'JS % returns negative for negative x; the double-mod normalizes to [0, p-1].' },
  ],
  javaExplanation: [
    { line: 'return fastPower(a, p - 2, p);', note: "Fermat: a^(p-1) === 1 (mod p) implies a^(p-2) === a^(-1). Only valid when p is prime." },
    { line: 'if (b == 0) return new long[]{a, 1, 0};', note: 'Base case: gcd(a, 0) = a, with Bezout coefficients x=1, y=0.' },
    { line: 'return new long[]{sub[0], sub[2], sub[1] - (a / b) * sub[2]};', note: 'Back-substitute Bezout coefficients from the recursive call.' },
    { line: 'return (result[1] % p + p) % p;', note: 'The extended GCD can return a negative x; add p to normalize to [0, p-1].' },
  ],
  alignmentNotes: [
    { rule: 'Negative remainder from %', fix: 'Always write ((x % p) + p) % p for normalization', why: 'JS: -3 % 7 === -3 (not 4); C++: -3 % 7 === -3; Python: -3 % 7 === 4' },
    { rule: 'Number overflow in modPow calls', fix: 'modPow must use BigInt for base, exp, mod, result', why: 'For p ~ 1e9, base*base ~ 1e18 > MAX_SAFE_INTEGER' },
    { rule: 'Composite modulus trap', fix: 'Check if p is prime before using Fermat; otherwise use Extended GCD', why: "Fermat's a^(p-1) === 1 (mod p) is false for composite p" },
    { rule: 'Extended GCD recursion depth', fix: 'Convert to iterative or use BigInt-safe recursion', why: 'JS call stack is ~10k frames; O(log p) is fine for p up to 1e15, but iterative is bulletproof' },
    { rule: 'Return -1n vs -1 for missing inverse', fix: 'Keep return type uniform: always BigInt, use -1n for missing', why: 'Mixed Number/BigInt return confuses callers' },
  ],
  complexity: {
    time: 'O(log p)',
    space: 'O(log p)',
    aux: 'O(log p)',
    explanation: "Both methods reduce the problem roughly in half each step. Fermat's method uses fast exponentiation; Extended GCD uses the Euclidean remainder sequence. Stack depth is O(log p) for the recursive form.",
  },
  bruteForce: {
    time: 'O(p)',
    space: 'O(1)',
    note: 'Try every x from 1 to p-1 until (a * x) % p === 1. Completely impractical for large primes.',
  },
  commonMistakes: [
    { title: "Using Fermat's theorem with a composite modulus", detail: "Fermat's little theorem requires p to be prime. For composite moduli, use the Extended Euclidean algorithm." },
    { title: 'Not normalizing the result of Extended GCD', detail: 'The Bezout coefficient x can be negative. Always return ((x % p) + p) % p.' },
    { title: 'Overflow before the modulus reduction', detail: 'Intermediate products a * base can exceed 64-bit range for large p. Use BigInt in JS, __int128 in C++.' },
    { title: 'Inverse does not exist', detail: 'If gcd(a, p) !== 1, the inverse does not exist. Always check the gcd when the modulus may not be prime.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
    { level: 'Medium', title: 'Combination Sum IV', url: 'https://leetcode.com/problems/combination-sum-iv/' },
    { level: 'Hard', title: 'Super Egg Drop', url: 'https://leetcode.com/problems/super-egg-drop/' },
    { level: 'Medium', title: "Pascal's Triangle", url: 'https://leetcode.com/problems/pascals-triangle/' },
  ],
  quickRevision: [
    'Fermat: inv(a,p) = a^(p-2) mod p  — prime p only.',
    'Extended GCD: ax + py = 1; x is the inverse.',
    'Always normalize: ((x % p) + p) % p.',
    'Precompute factorials + inverse factorials for O(1) nCr queries.',
    'O(log p) time for both methods.',
  ],
};

attachImplementations(modularInverse, {
  pseudocode: `// Method 1: Fermat's Little Theorem (p must be prime)
FUNCTION modInverseFermat(a, p):
    RETURN modPow(a, p - 2, p)

// Method 2: Extended Euclidean (works for any coprime a, p)
FUNCTION extGcd(a, b):
    IF b == 0: RETURN (a, 1, 0)
    (g, x1, y1) <- extGcd(b, a MOD b)
    RETURN (g, y1, x1 - (a DIV b) * y1)

FUNCTION modInverseExtGcd(a, p):
    (g, x, _) <- extGcd(a MOD p, p)
    IF g != 1: RETURN -1
    RETURN (x % p + p) % p`,
  javascript: `// Shared modular power (BigInt)
function modPow(base, exp, mod) {
  const MOD = BigInt(mod);
  let result = 1n;
  let b = ((BigInt(base) % MOD) + MOD) % MOD;
  let e = BigInt(exp);
  while (e > 0n) {
    if (e & 1n) result = (result * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return result;
}

// Method 1: Fermat (requires prime p)
function modInverseFermat(a, p) {
  return modPow(a, p - 2n, p);
}

// Method 2: Extended Euclidean (any coprime a, p)
function extGcd(a, b) {
  if (b === 0n) return [a, 1n, 0n];
  const [g, x1, y1] = extGcd(b, a % b);
  return [g, y1, x1 - (a / b) * y1];
}

function modInverseExtGcd(a, p) {
  const P = BigInt(p);
  const A = ((BigInt(a) % P) + P) % P;
  const [g, x] = extGcd(A, P);
  if (g !== 1n) return -1n;
  return ((x % P) + P) % P;
}`,
  java: `public class ModularInverse {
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

    public static long modInverseFermat(long a, long p) {
        return fastPower(a, p - 2, p);
    }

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
  python: `def fast_power(base: int, exp: int, mod: int) -> int:
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            result = result * base % mod
        base = base * base % mod
        exp >>= 1
    return result

def mod_inverse_fermat(a: int, p: int) -> int:
    return fast_power(a, p - 2, p)

def ext_gcd(a: int, b: int) -> tuple[int, int, int]:
    if b == 0:
        return a, 1, 0
    g, x1, y1 = ext_gcd(b, a % b)
    return g, y1, x1 - (a // b) * y1

def mod_inverse_ext_gcd(a: int, p: int) -> int:
    g, x, _ = ext_gcd(a % p, p)
    if g != 1:
        return -1
    return (x % p + p) % p`,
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

long long modInverseFermat(long long a, long long p) {
    return fastPower(a, p - 2, p);
}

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
    if (g != 1) return -1;
    return (x % p + p) % p;
}`,
});

// ============================================================
// COMBINATORICS
// ============================================================
export const combinatorics = {
  id: 'combinatorics',
  patternId: 'math-geometry',
  title: 'Combinatorics',
  subtitle: "Pascal's Triangle & Factorial Modular Arithmetic",
  type: 'combinatorics',
  difficulty: 'Medium',
  prerequisites: ['fast-power', 'modular-inverse'],
  coreConcept: {
    what: 'Compute C(n,r) (combinations) and P(n,r) (permutations) efficiently, including under a prime modulus for large inputs.',
    why: "Pascal's triangle builds C(n,r) = C(n-1,r-1) + C(n-1,r) in O(N^2) with no division. For large n the factorial approach uses precomputed modular inverses for O(N) preprocessing and O(1) per query.",
    when: 'Counting subsets, paths in grids, coefficient extraction from (a+b)^n, or any "choose k from n" contest problem.',
    properties: [
      'C(n,0) = C(n,n) = 1 for all n.',
      'C(n,r) = C(n-1,r-1) + C(n-1,r)  (Pascal recurrence).',
      'P(n,r) = n! / (n-r)! = C(n,r) * r!.',
      'Under modulus p (prime): C(n,r) = n! * inv(r!) * inv((n-r)!) mod p.',
    ],
  },
  patternRecognition: {
    clues: [
      '"How many ways to choose k items from n" — C(n, k).',
      '"Number of unique paths in an m x n grid" — C(m+n-2, m-1).',
      '"Coefficient of x^k in (1+x)^n" — C(n, k).',
      '"Count subsets of size k" — C(n, k).',
      'Large n (>= 1e5) with modular answer — needs factorial + modular inverse, not Pascal.',
      'Small n (<= 1e3) with no modulus — Pascal is simpler and exact.',
    ],
    inputs: ['Non-negative integers n, r with r <= n', 'Optional prime modulus p (typically 1e9+7)'],
    constraints: [
      'O(N^2) Pascal for N <= 1000; O(N) factorial + O(1) query for N up to 1e7.',
      'Fermat-based invFact requires prime modulus. For composite, use Extended GCD per query or Lucas theorem.',
    ],
  },
  steps: [
    {
      id: 0,
      title: "Build Pascal's Triangle Row 0 to 5",
      explanation: "Start with C(0,0)=1. Each subsequent row is built by adding adjacent values from the row above. Row 5 gives C(5,0)..C(5,5) = [1,5,10,10,5,1]. No division needed.",
      state: { array: [1,5,10,10,5,1], currentIdx: 5, action: "Row 5: [1,5,10,10,5,1]. C(5,2)=10." },
    },
    {
      id: 1,
      title: 'Read C(5, 2) from the Table',
      explanation: 'C(5,2) is at row 5, column 2: value is 10. Verification: 5!/(2!*3!) = 120/(2*6) = 10.',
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
      explanation: 'For C(1000, 500) mod 1e9+7: precompute fact[0..1000] and invFact[0..1000], then answer in O(1). C(n,r) = fact[n] * invFact[r] % p * invFact[n-r] % p.',
      state: { array: [1000, 500, 7], currentIdx: 3, action: 'C(1000,500) mod 1e9+7 in O(1) after O(N) precompute.', found: true },
    },
  ],
  javascriptExplanation: [
    { line: 'this.fact[i] = (this.fact[i - 1] * BigInt(i)) % MOD;', note: 'BigInt multiplication is exact; Number would silently lose precision for fact[i] ~ 1e9.' },
    { line: 'this.invFact[n] = modPow(this.fact[n], MOD - 2n, MOD);', note: "Seed with Fermat's inverse of fact[n] — one O(log MOD) call replaces n calls." },
    { line: 'this.invFact[i] = (this.invFact[i + 1] * BigInt(i + 1)) % MOD;', note: 'Back-fill in O(N); this is the key trick that avoids n fastPow calls.' },
    { line: 'return (this.fact[n] * this.invFact[r] % MOD) * this.invFact[n - r] % MOD;', note: 'Chain two multiplications with intermediate mod to avoid BigInt blowup.' },
  ],
  javaExplanation: [
    { line: 'fact[i] = fact[i - 1] * i % MOD;', note: 'Build factorial table incrementally. Each factorial is kept under MOD to prevent overflow.' },
    { line: 'invFact[n] = fastPower(fact[n], MOD - 2, MOD);', note: "Seed the inverse-factorial table using Fermat's little theorem on the largest factorial." },
    { line: 'invFact[i] = invFact[i + 1] * (i + 1) % MOD;', note: 'Back-fill: invFact[i] = invFact[i+1] * (i+1) is cheaper than calling fastPower for every index.' },
    { line: 'return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;', note: 'C(n,r) = n! / (r! * (n-r)!) in modular form. Chain two multiplications with intermediate mod reductions.' },
    { line: 'return fact[n] * invFact[n - r] % MOD;', note: 'P(n,r) = n! / (n-r)!. No r! factor because permutations count ordered arrangements.' },
  ],
  alignmentNotes: [
    { rule: 'Number overflow in factorial table', fix: 'Use BigInt for all fact[i] and invFact[i]', why: 'For MOD=1e9+7, fact[i] ~ 1e9 and fact[i]*i ~ 1e18 > MAX_SAFE_INTEGER' },
    { rule: 'Mixed return types in ncr/npr', fix: 'Return BigInt consistently; callers convert via Number() if needed', why: 'Number and BigInt cannot be compared with === or used interchangeably' },
    { rule: 'Pascal without modulus', fix: 'For n > 30, Pascal entries exceed Number.MAX_SAFE_INTEGER; add % MOD inside recurrence', why: 'C(35, 17) ~ 4.5e9, C(67, 33) ~ 1.4e19 — loses precision as Number' },
    { rule: 'Symmetry optimization', fix: 'Reduce r = Math.min(r, n - r) before lookup', why: 'C(n, r) === C(n, n - r); halves worst-case r and is free' },
    { rule: 'Composite modulus', fix: 'Use Extended GCD per query, or Lucas theorem for arbitrary composite', why: "Fermat's inv(a, p) requires prime p" },
  ],
  complexity: {
    time: "O(N^2) for Pascal's triangle; O(N log MOD) for factorial precomputation, O(1) per query after",
    space: "O(N^2) for Pascal's table; O(N) for factorial arrays",
    aux: 'O(N)',
    explanation: "Pascal's triangle requires O(N^2) to build all entries. The factorial approach pays O(N) to fill tables and one O(log MOD) inverse call; subsequent nCr/nPr queries run in O(1).",
  },
  bruteForce: {
    time: 'O(r) per query using the multiplicative formula C(n,r) = n*(n-1)*...*(n-r+1)/r!',
    space: 'O(1)',
    note: 'The multiplicative formula is fine for small r without a modulus, but requires modular inverse for each query under a prime modulus.',
  },
  commonMistakes: [
    { title: "Applying Pascal's triangle without modular reduction", detail: 'Entries grow exponentially. For large n add % MOD inside the recurrence: C[i][j] = (C[i-1][j-1] + C[i-1][j]) % MOD.' },
    { title: 'Calling fastPower for every invFact entry', detail: 'O(N log N) is avoidable after the seed. Use the back-fill recurrence invFact[i] = invFact[i+1] * (i+1) % p for O(N) total.' },
    { title: 'Forgetting symmetry: C(n,r) === C(n, n-r)', detail: 'Use this identity to reduce r to min(r, n-r) for cache efficiency.' },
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
    'Pascal: C[i][j] = C[i-1][j-1] + C[i-1][j]. O(N^2).',
    'Factorial approach: precompute fact[] and invFact[]. O(N log MOD) build, O(1) query.',
    'C(n,r) = fact[n] * invFact[r] * invFact[n-r] % p.',
    'P(n,r) = fact[n] * invFact[n-r] % p.',
    'Back-fill invFact to avoid N fastPower calls.',
  ],
};

attachImplementations(combinatorics, {
  pseudocode: `// Pascal's Triangle — O(N^2) time and space
FUNCTION buildPascal(n):
    C[0..n][0..n] <- 0
    FOR i from 0 to n:
        C[i][0] <- 1
        FOR j from 1 to i:
            C[i][j] <- C[i-1][j-1] + C[i-1][j]
        C[i][i] <- 1
    RETURN C

// Factorial approach — O(N) precompute, O(1) query
FUNCTION precompute(n, p):
    fact[0] <- 1
    FOR i from 1 to n: fact[i] <- fact[i-1] * i MOD p
    invFact[n] <- modPow(fact[n], p-2, p)
    FOR i from n-1 down to 0: invFact[i] <- invFact[i+1] * (i+1) MOD p

FUNCTION ncr(n, r, p):
    IF r < 0 OR r > n: RETURN 0
    RETURN fact[n] * invFact[r] % p * invFact[n-r] % p

FUNCTION npr(n, r, p):
    IF r < 0 OR r > n: RETURN 0
    RETURN fact[n] * invFact[n-r] % p`,
  javascript: `const MOD = 1000000007n;

function modPow(base, exp, mod) {
  let result = 1n;
  base = ((base % mod) + mod) % mod;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % mod;
    base = (base * base) % mod;
    exp >>= 1n;
  }
  return result;
}

// Pascal's Triangle — exact, no modulus (safe for n <= 60)
function buildPascal(n) {
  const C = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0n));
  for (let i = 0; i <= n; i++) {
    C[i][0] = 1n;
    for (let j = 1; j < i; j++) C[i][j] = C[i - 1][j - 1] + C[i - 1][j];
    C[i][i] = 1n;
  }
  return C;
}

// Factorial + modular inverse (large n, prime MOD)
class Combinatorics {
  constructor(n) {
    this.fact = new Array(n + 1);
    this.invFact = new Array(n + 1);
    this.fact[0] = 1n;
    for (let i = 1; i <= n; i++) this.fact[i] = (this.fact[i - 1] * BigInt(i)) % MOD;
    this.invFact[n] = modPow(this.fact[n], MOD - 2n, MOD);
    for (let i = n - 1; i >= 0; i--) this.invFact[i] = (this.invFact[i + 1] * BigInt(i + 1)) % MOD;
  }
  ncr(n, r) {
    if (r < 0 || r > n) return 0n;
    return (this.fact[n] * this.invFact[r] % MOD) * this.invFact[n - r] % MOD;
  }
  npr(n, r) {
    if (r < 0 || r > n) return 0n;
    return this.fact[n] * this.invFact[n - r] % MOD;
  }
}`,
  java: `public class Combinatorics {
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
  python: `MOD = 10 ** 9 + 7

def build_pascal(n: int) -> list[list[int]]:
    C = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        C[i][0] = 1
        for j in range(1, i):
            C[i][j] = C[i - 1][j - 1] + C[i - 1][j]
        C[i][i] = 1
    return C

def precompute(n: int, p: int = MOD) -> tuple[list[int], list[int]]:
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % p
    inv_fact = [1] * (n + 1)
    inv_fact[n] = pow(fact[n], p - 2, p)
    for i in range(n - 1, -1, -1):
        inv_fact[i] = inv_fact[i + 1] * (i + 1) % p
    return fact, inv_fact

def ncr_mod(n: int, r: int, fact: list[int], inv_fact: list[int], p: int = MOD) -> int:
    if r < 0 or r > n:
        return 0
    return fact[n] * inv_fact[r] % p * inv_fact[n - r] % p

def npr_mod(n: int, r: int, fact: list[int], inv_fact: list[int], p: int = MOD) -> int:
    if r < 0 or r > n:
        return 0
    return fact[n] * inv_fact[n - r] % p`,
  cpp: `#include <vector>
using namespace std;

const int MOD = 1e9 + 7;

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
};`,
});

// ============================================================
// CONVEX HULL (MONOTONE CHAIN)
// ============================================================
export const convexHull = {
  id: 'convex-hull',
  patternId: 'math-geometry',
  title: 'Convex Hull (Monotone Chain)',
  subtitle: 'Andrew\'s Left/Right Scan',
  type: 'convex-hull',
  difficulty: 'Hard',
  prerequisites: ['orientation'],
  coreConcept: {
    what: 'Given a set of 2D points, compute the smallest convex polygon containing all of them, returned in counter-clockwise order.',
    why: 'Andrew\'s monotone chain sorts points by (x, y), then maintains a stack that pops whenever the last three make a non-left turn (cross <= 0). Each point is pushed and popped at most once, giving O(N log N) dominated by the sort.',
    when: 'Fence building, boundary detection, extreme-point queries, rotating calipers foundations, or any "outermost points" problem.',
    properties: [
      'Sorted by (x, y) then deduplicated to handle duplicate points.',
      'Lower hull: left-to-right, pop when cross <= 0.',
      'Upper hull: right-to-left, pop when cross <= 0.',
      'Concatenate lower[:-1] + upper[:-1]; both endpoints appear once.',
      'If all points are collinear, result is the two extreme points.',
    ],
  },
  patternRecognition: {
    clues: [
      'Set of 2D points + "minimum fence" / "outermost boundary" / "hull".',
      'Rotating calipers questions: "minimum width", "diameter" — preprocess with hull.',
      '"Convex polygon vertices in order" — hull after sorting.',
      'Constraint: |coordinates| <= 1e4 to 1e6 — Number cross is safe.',
      'Check if a point lies inside the hull: hull + binary search / ray casting.',
    ],
    inputs: ['Array of 2D points as [x, y] pairs'],
    constraints: [
      'At least 1 point; handle 1-point and 2-point degenerate cases explicitly.',
      'All-collinear input: result has 2 endpoints (not 0, not 1).',
      'Coordinate magnitude up to 1e6 keeps Number cross products safe; beyond 1e7 use BigInt.',
    ],
  },
  steps: [
    {
      id: 0,
      title: 'Sort and Deduplicate',
      explanation: 'Sort points lexicographically: (x, y). Remove consecutive duplicates so the hull algorithm never sees the same point twice.',
      state: { array: ['(0,0)', '(1,1)', '(2,2)', '(2,0)', '(0,2)'], currentIdx: 0, action: 'Sorted: (0,0), (0,2), (1,1), (2,0), (2,2).' },
    },
    {
      id: 1,
      title: 'Build Lower Hull Left-to-Right',
      explanation: 'Push each point. While the last three points make a non-left turn (cross <= 0), pop the middle. At the end, lower contains the bottom boundary from leftmost to rightmost.',
      state: { array: ['(0,0)', '(0,2)', '(2,0)', '(2,2)'], currentIdx: 3, action: 'Lower hull: (0,0), (2,0), (2,2).' },
    },
    {
      id: 2,
      title: 'Build Upper Hull Right-to-Left',
      explanation: 'Same loop in reverse order; gives the top boundary from rightmost to leftmost.',
      state: { array: ['(2,2)', '(0,2)', '(0,0)'], currentIdx: 2, action: 'Upper hull: (2,2), (0,2), (0,0).' },
    },
    {
      id: 3,
      title: 'Concatenate and Drop Duplicate Endpoints',
      explanation: 'Lower[:-1] + upper[:-1] gives the hull in counter-clockwise order. Dropping the last element of each prevents duplicating the leftmost and rightmost points.',
      state: { array: ['(0,0)', '(2,0)', '(2,2)', '(0,2)'], currentIdx: 4, action: 'Hull: (0,0), (2,0), (2,2), (0,2). CCW.', found: true },
    },
  ],
  javascriptExplanation: [
    { line: 'sorted.sort((a, b) => a[0] - b[0] || a[1] - b[1]);', note: 'Lexicographic comparison via subtraction; ties on x broken by y.' },
    { line: 'while (lower.length >= 2 && cross(lower[lower.length-2], lower[lower.length-1], p) <= 0) lower.pop();', note: 'Pop on non-left turn; <= 0 also removes collinear points, giving a strict hull.' },
    { line: 'return lower.slice(0, -1).concat(upper.slice(0, -1));', note: 'Drop one endpoint from each half to avoid duplication.' },
  ],
  javaExplanation: [
    { line: 'while (hull.size() >= 2 && cross(hull.get(size-2), hull.get(size-1), p) <= 0) hull.remove(size-1);', note: 'Monotone chain pop condition; <= 0 removes collinear points.' },
    { line: 'hull.remove(hull.size() - 1);', note: 'Drop the duplicate endpoint before concatenating.' },
  ],
  alignmentNotes: [
    { rule: 'Duplicate points', fix: 'Deduplicate after sort before hull building', why: 'Duplicates cause zero-cross products and inflate the hull' },
    { rule: 'All points collinear', fix: 'If cross === 0 for all triples, return [first, last] only', why: 'Returning 2 points preserves the "endpoints" semantics; returning 1 point confuses downstream' },
    { rule: 'Coordinate magnitude vs Number precision', fix: 'For |coord| <= 1e6, Number cross is safe; for 1e8+, switch to BigInt in cross()', why: 'Cross product scales as coord^2; 1e8^2 = 1e16 > MAX_SAFE_INTEGER' },
    { rule: 'Strict vs non-strict hull', fix: 'Use <= 0 to remove collinear points (strict hull); use < 0 to keep them (non-strict)', why: 'Erect the Fence requires non-strict (keep collinear); most other problems want strict' },
    { rule: 'Winding order', fix: 'Monotone chain produces counter-clockwise order by construction', why: 'CCW is standard for polygon area computation via shoelace formula' },
  ],
  complexity: { time: 'O(N log N)', space: 'O(N)', aux: 'O(N)', explanation: 'Sort dominates; hull building is O(N) with stack operations amortized.' },
  bruteForce: { time: 'O(N^3)', space: 'O(N)', note: 'Check every point against every pair of points: point is on hull if it is on the right side of at least one edge. Impractical.' },
  commonMistakes: [
    { title: 'Forgetting to deduplicate', detail: 'Duplicate points cause zero cross products and break the pop loop.' },
    { title: 'Including collinear points when strict hull is wanted', detail: 'Use <= 0 in the pop condition, not < 0.' },
    { title: 'Sorting only by x', detail: 'Must sort by (x, y) lexicographically; sorting by x alone breaks the lower-hull invariant.' },
    { title: 'Off-by-one in concatenation', detail: 'lower[:-1] + upper[:-1], not lower + upper.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Erect the Fence', url: 'https://leetcode.com/problems/erect-the-fence/' },
    { level: 'Hard', title: 'Convex Polygon', url: 'https://leetcode.com/problems/convex-polygon/' },
    { level: 'Medium', title: 'Minimum Area Rectangle', url: 'https://leetcode.com/problems/minimum-area-rectangle/' },
  ],
  quickRevision: [
    'Sort by (x, y), deduplicate.',
    'Lower hull: pop when cross <= 0.',
    'Upper hull: reverse scan, pop when cross <= 0.',
    'Concatenate lower[:-1] + upper[:-1].',
    'O(N log N) time, O(N) space.',
  ],
};

attachImplementations(convexHull, {
  pseudocode: `FUNCTION cross(O, A, B):
    RETURN (A.x - O.x) * (B.y - O.y) - (A.y - O.y) * (B.x - O.x)

FUNCTION convexHull(points):
    points <- SORT_BY_XY(points)
    points <- DEDUPLICATE(points)
    IF |points| <= 1: RETURN points

    lower <- []
    FOR p in points:
        WHILE |lower| >= 2 AND cross(lower[-2], lower[-1], p) <= 0:
            POP(lower)
        PUSH(lower, p)

    upper <- []
    FOR p in REVERSE(points):
        WHILE |upper| >= 2 AND cross(upper[-2], upper[-1], p) <= 0:
            POP(upper)
        PUSH(upper, p)

    RETURN lower[:-1] CONCAT upper[:-1]`,
  javascript: `function cross(o, a, b) {
  return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
}

function convexHull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const unique = [];
  for (const p of sorted) {
    const last = unique[unique.length - 1];
    if (!last || last[0] !== p[0] || last[1] !== p[1]) unique.push(p);
  }
  if (unique.length <= 1) return unique;

  const lower = [];
  for (const p of unique) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper = [];
  for (let i = unique.length - 1; i >= 0; i--) {
    const p = unique[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}`,
  java: `import java.util.*;

public class ConvexHull {
    static long cross(int[] o, int[] a, int[] b) {
        return (long)(a[0] - o[0]) * (b[1] - o[1]) - (long)(a[1] - o[1]) * (b[0] - o[0]);
    }

    public static List<int[]> hull(int[][] points) {
        Arrays.sort(points, (a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        List<int[]> unique = new ArrayList<>();
        for (int[] p : points) {
            if (unique.isEmpty() || !Arrays.equals(unique.get(unique.size() - 1), p)) unique.add(p);
        }
        if (unique.size() <= 1) return unique;

        List<int[]> lower = new ArrayList<>();
        for (int[] p : unique) {
            while (lower.size() >= 2 && cross(lower.get(lower.size() - 2), lower.get(lower.size() - 1), p) <= 0)
                lower.remove(lower.size() - 1);
            lower.add(p);
        }
        List<int[]> upper = new ArrayList<>();
        for (int i = unique.size() - 1; i >= 0; i--) {
            int[] p = unique.get(i);
            while (upper.size() >= 2 && cross(upper.get(upper.size() - 2), upper.get(upper.size() - 1), p) <= 0)
                upper.remove(upper.size() - 1);
            upper.add(p);
        }
        lower.remove(lower.size() - 1);
        upper.remove(upper.size() - 1);
        lower.addAll(upper);
        return lower;
    }
}`,
  python: `def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

def convex_hull(points: list[tuple[int, int]]) -> list[tuple[int, int]]:
    points = sorted(set(points))
    if len(points) <= 1:
        return points

    lower = []
    for p in points:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)

    upper = []
    for p in reversed(points):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)

    return lower[:-1] + upper[:-1]`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

struct Point { long long x, y; };
long long cross(const Point& o, const Point& a, const Point& b) {
    return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

vector<Point> convexHull(vector<Point>& pts) {
    sort(pts.begin(), pts.end(), [](const Point& a, const Point& b) {
        return a.x != b.x ? a.x < b.x : a.y < b.y;
    });
    pts.erase(unique(pts.begin(), pts.end(), [](const Point& a, const Point& b) {
        return a.x == b.x && a.y == b.y;
    }), pts.end());
    if (pts.size() <= 1) return pts;

    vector<Point> lower, upper;
    for (const auto& p : pts) {
        while (lower.size() >= 2 && cross(lower[lower.size()-2], lower[lower.size()-1], p) <= 0)
            lower.pop_back();
        lower.push_back(p);
    }
    for (int i = pts.size() - 1; i >= 0; i--) {
        const auto& p = pts[i];
        while (upper.size() >= 2 && cross(upper[upper.size()-2], upper[upper.size()-1], p) <= 0)
            upper.pop_back();
        upper.push_back(p);
    }
    lower.pop_back();
    upper.pop_back();
    lower.insert(lower.end(), upper.begin(), upper.end());
    return lower;
}`,
});

// ============================================================
// SEGMENT INTERSECTION
// ============================================================
export const segmentIntersection = {
  id: 'segment-intersection',
  patternId: 'math-geometry',
  title: 'Segment Intersection',
  subtitle: 'Four Orientations + Collinear Fallback',
  type: 'segment-intersection',
  difficulty: 'Medium',
  prerequisites: ['orientation'],
  coreConcept: {
    what: 'Test whether two closed line segments AB and CD share at least one point.',
    why: 'Four orientation tests classify the general case (o1 !== o2 and o3 !== o4); degenerate collinear cases need an explicit "on-segment" check. Combining them covers every configuration.',
    when: 'Detecting crossings in sweepline algorithms, polygon intersection, or self-intersecting paths.',
    properties: [
      'o1 = orient(A, B, C), o2 = orient(A, B, D), o3 = orient(C, D, A), o4 = orient(C, D, B).',
      'General case: o1 !== o2 AND o3 !== o4 — segments properly cross.',
      'Collinear case: one endpoint of one segment lies on the other segment.',
      'Touching endpoints count as intersection (closed segments).',
    ],
  },
  patternRecognition: {
    clues: [
      'Two segments AB and CD + "do they intersect" / "do they cross".',
      'Polygon edge-crossing checks, non-simple polygon detection.',
      'Sweepline: "any pair intersects" — segment intersection is the primitive.',
      '"Does segment AB pass through point P" — degenerate case with C === D.',
    ],
    inputs: ['Four points: A, B (segment 1), C, D (segment 2), each as [x, y]'],
    constraints: [
      'Closed segments: endpoints touching counts as intersection.',
      'Do NOT compare o1 * o2 < 0 — if either is 0, the product is 0 and the check fails.',
      'Use o1 !== o2 instead, and handle collinear cases explicitly.',
    ],
  },
  steps: [
    {
      id: 0,
      title: 'Compute Four Orientations',
      explanation: 'Compute o1 = orient(A, B, C), o2 = orient(A, B, D), o3 = orient(C, D, A), o4 = orient(C, D, B). Each is in {-1, 0, 1}.',
      state: { array: ['o1=1', 'o2=-1', 'o3=1', 'o4=-1'], currentIdx: 0, action: 'Orientations computed.' },
    },
    {
      id: 1,
      title: 'General Case: Proper Crossing',
      explanation: 'If o1 !== o2 AND o3 !== o4, C and D are on opposite sides of line AB, and A and B are on opposite sides of line CD. The segments properly cross.',
      state: { array: ['o1=1', 'o2=-1', 'cross!'], currentIdx: 1, action: 'Segments properly cross.', found: true },
    },
    {
      id: 2,
      title: 'Collinear Fallback',
      explanation: 'If general case fails, check whether an endpoint of one segment lies on the other: o1 === 0 and C on AB, or o2 === 0 and D on AB, or o3 === 0 and A on CD, or o4 === 0 and B on CD. If any holds, they intersect.',
      state: { array: ['collinear?', 'on-seg?'], currentIdx: 2, action: 'Check each collinear endpoint for on-segment.' },
    },
  ],
  javascriptExplanation: [
    { line: 'if (o1 !== o2 && o3 !== o4) return true;', note: 'Do NOT write o1 * o2 < 0 — orientation may be 0 (collinear) and the product becomes 0.' },
    { line: 'const onSeg = (p, q, r) => Math.min(p[0], q[0]) <= r[0] && r[0] <= Math.max(p[0], q[0]) && ...;', note: 'Bounding-box check for "r lies on segment pq" when pq is collinear with r.' },
  ],
  javaExplanation: [
    { line: 'if (o1 != o2 && o3 != o4) return true;', note: 'Proper crossing test; collinear cases handled below.' },
    { line: 'if (o1 == 0 && onSeg(a, b, c)) return true;', note: 'Degenerate collinear overlap: C lies on segment AB.' },
  ],
  alignmentNotes: [
    { rule: 'Don\'t multiply orientations to check sign change', fix: 'Use o1 !== o2 explicitly and fall through to collinear checks', why: 'o1*o2 < 0 fails when either is 0; that is the collinear case, not "no intersection"' },
    { rule: 'Closed vs open segments', fix: 'Include on-segment check with <= / >= (inclusive)', why: 'Standard definition treats endpoints as part of the segment; open-segment variant is rare' },
    { rule: 'Coordinate range', fix: 'Number orientation safe for |coord| <= 1e7; beyond that, switch to BigInt', why: 'Cross ~ coord^2; 1e8^2 = 1e16 > MAX_SAFE_INTEGER' },
    { rule: 'Degenerate segments (A === B or C === D)', fix: 'onSeg handles point-on-segment when one segment collapses; general case still returns true if the point lies on the other segment', why: 'Empty segments are edge cases in sweepline algorithms' },
  ],
  complexity: { time: 'O(1)', space: 'O(1)', aux: 'O(1)', explanation: 'Four orientation calls, each O(1).' },
  bruteForce: { time: 'O(1)', space: 'O(1)', note: 'Parametric line intersection with division works but must special-case parallel and degenerate lines; orientation approach is cleaner.' },
  commonMistakes: [
    { title: 'Using o1 * o2 < 0', detail: 'Fails when either orientation is 0 (collinear); check o1 !== o2 explicitly.' },
    { title: 'Forgetting collinear cases', detail: 'General case misses segments that touch at a collinear endpoint.' },
    { title: 'Overflow in cross products', detail: 'For |coord| > 1e7, use BigInt for orientation.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Intersection of Two Linked Lists (analog)', url: 'https://leetcode.com/problems/intersection-of-two-linked-lists/' },
    { level: 'Hard', title: 'Self Crossing', url: 'https://leetcode.com/problems/self-crossing/' },
    { level: 'Medium', title: 'Valid Boomerang', url: 'https://leetcode.com/problems/valid-boomerang/' },
  ],
  quickRevision: [
    'Four orientations: o1, o2, o3, o4.',
    'Proper crossing: o1 !== o2 && o3 !== o4.',
    'Collinear: onSegment checks with o === 0.',
    'Never use o1 * o2 < 0.',
  ],
};

attachImplementations(segmentIntersection, {
  pseudocode: `FUNCTION orient(P, Q, R):
    RETURN SIGN((Q.x - P.x) * (R.y - P.y) - (Q.y - P.y) * (R.x - P.x))

FUNCTION onSeg(P, Q, R):   // assumes P, Q, R collinear
    RETURN MIN(P.x, Q.x) <= R.x <= MAX(P.x, Q.x)
       AND MIN(P.y, Q.y) <= R.y <= MAX(P.y, Q.y)

FUNCTION segmentsIntersect(A, B, C, D):
    o1 <- orient(A, B, C); o2 <- orient(A, B, D)
    o3 <- orient(C, D, A); o4 <- orient(C, D, B)
    IF o1 != o2 AND o3 != o4: RETURN true
    IF o1 == 0 AND onSeg(A, B, C): RETURN true
    IF o2 == 0 AND onSeg(A, B, D): RETURN true
    IF o3 == 0 AND onSeg(C, D, A): RETURN true
    IF o4 == 0 AND onSeg(C, D, B): RETURN true
    RETURN false`,
  javascript: `function orient(p, q, r) {
  const v = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  return v > 0 ? 1 : v < 0 ? -1 : 0;
}

function onSegment(p, q, r) {
  return Math.min(p[0], q[0]) <= r[0] && r[0] <= Math.max(p[0], q[0])
      && Math.min(p[1], q[1]) <= r[1] && r[1] <= Math.max(p[1], q[1]);
}

function segmentsIntersect(A, B, C, D) {
  const o1 = orient(A, B, C);
  const o2 = orient(A, B, D);
  const o3 = orient(C, D, A);
  const o4 = orient(C, D, B);

  if (o1 !== o2 && o3 !== o4) return true;  // proper crossing
  if (o1 === 0 && onSegment(A, B, C)) return true;
  if (o2 === 0 && onSegment(A, B, D)) return true;
  if (o3 === 0 && onSegment(C, D, A)) return true;
  if (o4 === 0 && onSegment(C, D, B)) return true;
  return false;
}`,
  java: `public class SegmentIntersection {
    static int orient(int[] p, int[] q, int[] r) {
        long v = (long)(q[0] - p[0]) * (r[1] - p[1]) - (long)(q[1] - p[1]) * (r[0] - p[0]);
        return v > 0 ? 1 : v < 0 ? -1 : 0;
    }

    static boolean onSeg(int[] p, int[] q, int[] r) {
        return Math.min(p[0], q[0]) <= r[0] && r[0] <= Math.max(p[0], q[0])
            && Math.min(p[1], q[1]) <= r[1] && r[1] <= Math.max(p[1], q[1]);
    }

    public static boolean intersect(int[] A, int[] B, int[] C, int[] D) {
        int o1 = orient(A, B, C), o2 = orient(A, B, D);
        int o3 = orient(C, D, A), o4 = orient(C, D, B);
        if (o1 != o2 && o3 != o4) return true;
        if (o1 == 0 && onSeg(A, B, C)) return true;
        if (o2 == 0 && onSeg(A, B, D)) return true;
        if (o3 == 0 && onSeg(C, D, A)) return true;
        if (o4 == 0 && onSeg(C, D, B)) return true;
        return false;
    }
}`,
  python: `def orient(p, q, r):
    v = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    return (v > 0) - (v < 0)

def on_segment(p, q, r):
    return (min(p[0], q[0]) <= r[0] <= max(p[0], q[0])
        and min(p[1], q[1]) <= r[1] <= max(p[1], q[1]))

def segments_intersect(A, B, C, D):
    o1 = orient(A, B, C); o2 = orient(A, B, D)
    o3 = orient(C, D, A); o4 = orient(C, D, B)
    if o1 != o2 and o3 != o4:
        return True
    if o1 == 0 and on_segment(A, B, C): return True
    if o2 == 0 and on_segment(A, B, D): return True
    if o3 == 0 and on_segment(C, D, A): return True
    if o4 == 0 and on_segment(C, D, B): return True
    return False`,
  cpp: `#include <algorithm>
using namespace std;

struct Pt { long long x, y; };
int orient(const Pt& p, const Pt& q, const Pt& r) {
    __int128 v = (__int128)(q.x - p.x) * (r.y - p.y) - (__int128)(q.y - p.y) * (r.x - p.x);
    return (v > 0) - (v < 0);
}
bool onSeg(const Pt& p, const Pt& q, const Pt& r) {
    return min(p.x, q.x) <= r.x && r.x <= max(p.x, q.x)
        && min(p.y, q.y) <= r.y && r.y <= max(p.y, q.y);
}
bool segmentsIntersect(const Pt& A, const Pt& B, const Pt& C, const Pt& D) {
    int o1 = orient(A, B, C), o2 = orient(A, B, D);
    int o3 = orient(C, D, A), o4 = orient(C, D, B);
    if (o1 != o2 && o3 != o4) return true;
    if (o1 == 0 && onSeg(A, B, C)) return true;
    if (o2 == 0 && onSeg(A, B, D)) return true;
    if (o3 == 0 && onSeg(C, D, A)) return true;
    if (o4 == 0 && onSeg(C, D, B)) return true;
    return false;
}`,
});

// ============================================================
// LINEAR SIEVE & EULER'S TOTIENT
// ============================================================
export const linearSieve = {
  id: 'linear-sieve',
  patternId: 'math-geometry',
  title: 'Linear Sieve & Euler\'s Totient',
  subtitle: 'Least Prime Factor in O(N)',
  type: 'linear-sieve',
  difficulty: 'Medium',
  prerequisites: ['sieve-primes'],
  coreConcept: {
    what: 'Compute the least prime factor (lp) of every integer up to N in O(N) total time, and use it to derive Euler\'s totient phi(n) for all n.',
    why: 'Each composite i*p is marked exactly once — when p is the smallest prime factor of i*p. This eliminates the O(N log log N) harmonic sum of Eratosthenes and unlocks divisor-counting, Möbius, and totient computations.',
    when: 'N >= 1e6 and you need smallest prime factors, phi(n), or divisor functions for all n.',
    properties: [
      'lp[i] = smallest prime factor of i; lp[i] = i for prime i.',
      'primes[] grows in order; for each i, iterate p in primes until p > lp[i] or i*p > N.',
      'Euler totient: phi(n) = n * product over distinct primes p|n of (1 - 1/p).',
      'Linear sieve computes phi in O(N) directly via the same inner loop.',
    ],
  },
  patternRecognition: {
    clues: [
      'N large (1e6 to 1e7) + "sum of phi(i) for i in [1, N]".',
      '"For each i up to N, count divisors / compute sigma / Mobius" — linear sieve computes the needed arrays in one pass.',
      '"Smallest prime factor of all numbers up to N" — direct output of linear sieve.',
      '"Count pairs (a, b) with gcd(a, b) = 1" — Phi-based formula.',
      'Eratosthenes O(N log log N) accepted, but linear O(N) is required for N = 1e7+ tight TL.',
    ],
    inputs: ['Non-negative integer N as the upper bound'],
    constraints: [
      'Memory: lp array of N+1 32-bit ints = 4*(N+1) bytes; for N = 1e7, 40 MB.',
      'JS: use Uint32Array for lp to keep memory compact.',
    ],
  },
  steps: [
    {
      id: 0,
      title: 'Initialize Arrays',
      explanation: 'lp[0..N] = 0 (0 means unset), primes = []. For i from 2 to N: if lp[i] === 0, mark lp[i] = i and push i to primes — i is prime.',
      state: { array: ['lp=[]', 'primes=[]'], currentIdx: 0, action: 'lp[0..N] = 0; primes = [].' },
    },
    {
      id: 1,
      title: 'Inner Loop: Mark Composites',
      explanation: 'For each p in primes (in order): if p > lp[i] or i*p > N, break. Otherwise lp[i*p] = p. Because p iterates in increasing order and stops at lp[i], each composite is visited exactly once.',
      state: { array: ['i=2', 'p=2', 'lp[4]=2'], currentIdx: 1, action: 'Mark lp[i*p] = p for p <= lp[i].' },
    },
    {
      id: 2,
      title: 'Euler Totient from Same Loop',
      explanation: 'In the same inner loop: if i % p === 0, phi[i*p] = phi[i] * p; otherwise phi[i*p] = phi[i] * (p - 1). Initialize phi[i] = i - 1 when i is prime.',
      state: { array: ['phi[2]=1', 'phi[4]=2', 'phi[6]=2'], currentIdx: 2, action: 'phi[i*p] = phi[i]*(p-1) or phi[i]*p.', found: true },
    },
  ],
  javascriptExplanation: [
    { line: 'const lp = new Uint32Array(n + 1);', note: 'Uint32Array is 4x smaller than Number[] and gives 4-byte aligned memory — critical for N = 1e7.' },
    { line: 'for (let p of primes) { if (p > lp[i] || i * p > n) break; lp[i * p] = p; }', note: 'The break condition p > lp[i] is the invariant that makes the sieve linear.' },
    { line: 'phi[i * p] = phi[i] * (p === lp[i] ? p : p - 1);', note: 'If p divides i, phi[i*p] = phi[i] * p; otherwise phi[i*p] = phi[i] * (p-1).' },
  ],
  javaExplanation: [
    { line: 'if (p > lp[i] || i * p > n) break;', note: 'Stop at the least prime factor of i; ensures each composite is marked once.' },
    { line: 'phi[i * p] = phi[i] * (p == lp[i] ? p : p - 1);', note: 'p divides i vs coprime to i — two cases for totient.' },
  ],
  alignmentNotes: [
    { rule: 'Use Uint32Array for lp and primes', fix: 'new Uint32Array(n+1) instead of new Array(n+1).fill(0)', why: 'For n=1e7, Number[] uses ~80 MB (object overhead) vs 40 MB for Uint32Array' },
    { rule: 'Loop bound i*p <= n', fix: 'Write p <= Math.floor(n / i) instead of i*p <= n', why: 'For n=1e9, i*p can overflow Number.MAX_SAFE_INTEGER' },
    { rule: 'Primes as separate array vs return', fix: 'Return {primes, lp, phi} so callers use what they need', why: 'primes is small (<= N/ln N), lp and phi can be large — separate concerns' },
    { rule: 'phi[1] convention', fix: 'Initialize phi[1] = 1 explicitly before the loop', why: 'phi(1) = 1 by definition; lp[1] = 0 means the loop starts at i=2' },
  ],
  complexity: { time: 'O(N)', space: 'O(N)', aux: 'O(N)', explanation: 'Each composite is marked exactly once; primes list grows to O(N/log N).' },
  bruteForce: { time: 'O(N log log N)', space: 'O(N)', note: 'Eratosthenes sieve gives primes but not lp or phi; linear sieve computes all three in one pass.' },
  commonMistakes: [
    { title: 'Wrong break condition', detail: 'Must break when p > lp[i] (not p >= lp[i]); the <= in the marking condition matters.' },
    { title: 'Forgetting phi[1] = 1', detail: 'phi(1) = 1 by definition; the loop starts at i = 2.' },
    { title: 'Overflow in i * p', detail: 'For N >= 1e9, use p <= Math.floor(N / i) as the loop condition.' },
    { title: 'Mixing Uint32Array and regular Array', detail: 'lp must be Uint32Array for memory; primes can be regular Array or Uint32Array.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Count Primes', url: 'https://leetcode.com/problems/count-primes/' },
    { level: 'Hard', title: 'Closest Prime Numbers in Range', url: 'https://leetcode.com/problems/closest-prime-numbers-in-range/' },
    { level: 'Medium', title: 'Sum of Totients (conceptual)', url: 'https://cp-algorithms.com/algebra/phi-function.html' },
  ],
  quickRevision: [
    'lp[i] = smallest prime factor.',
    'Break inner loop at p > lp[i].',
    'phi[i*p] = phi[i]*p if p | i, else phi[i]*(p-1).',
    'phi[1] = 1 by definition.',
    'O(N) total, Uint32Array for memory.',
  ],
};

attachImplementations(linearSieve, {
  pseudocode: `lp[0..N] <- 0; primes <- []; phi[0..N] <- 0
phi[1] <- 1
FOR i FROM 2 TO N:
    IF lp[i] == 0:
        lp[i] <- i
        primes.APPEND(i)
        phi[i] <- i - 1
    FOR p IN primes:
        IF p > lp[i] OR i * p > N: BREAK
        lp[i * p] <- p
        IF p == lp[i]:
            phi[i * p] <- phi[i] * p
        ELSE:
            phi[i * p] <- phi[i] * (p - 1)
RETURN {primes, lp, phi}`,
  javascript: `function linearSieve(n) {
  const lp = new Uint32Array(n + 1);
  const phi = new Uint32Array(n + 1);
  const primes = [];
  if (n >= 1) phi[1] = 1;
  for (let i = 2; i <= n; i++) {
    if (lp[i] === 0) {
      lp[i] = i;
      primes.push(i);
      phi[i] = i - 1;
    }
    for (const p of primes) {
      if (p > lp[i] || p > Math.floor(n / i)) break;
      lp[i * p] = p;
      phi[i * p] = (p === lp[i]) ? phi[i] * p : phi[i] * (p - 1);
    }
  }
  return { primes, lp, phi };
}`,
  java: `public class LinearSieve {
    public static int[] primes;
    public static int[] lp;
    public static int[] phi;

    public static void compute(int n) {
        lp = new int[n + 1];
        phi = new int[n + 1];
        int[] primesArr = new int[n + 1];
        int primeCount = 0;
        if (n >= 1) phi[1] = 1;
        for (int i = 2; i <= n; i++) {
            if (lp[i] == 0) {
                lp[i] = i;
                primesArr[primeCount++] = i;
                phi[i] = i - 1;
            }
            for (int j = 0; j < primeCount; j++) {
                long p = primesArr[j];
                if (p > lp[i] || i * p > n) break;
                lp[(int)(i * p)] = (int) p;
                phi[(int)(i * p)] = (p == lp[i]) ? (int)(phi[i] * p) : (int)(phi[i] * (p - 1));
            }
        }
        primes = new int[primeCount];
        System.arraycopy(primesArr, 0, primes, 0, primeCount);
    }
}`,
  python: `def linear_sieve(n: int):
    lp = [0] * (n + 1)
    phi = [0] * (n + 1)
    primes = []
    if n >= 1:
        phi[1] = 1
    for i in range(2, n + 1):
        if lp[i] == 0:
            lp[i] = i
            primes.append(i)
            phi[i] = i - 1
        for p in primes:
            if p > lp[i] or i * p > n:
                break
            lp[i * p] = p
            phi[i * p] = phi[i] * p if p == lp[i] else phi[i] * (p - 1)
    return primes, lp, phi`,
  cpp: `#include <vector>
using namespace std;

struct SieveResult {
    vector<int> primes;
    vector<int> lp;
    vector<int> phi;
};

SieveResult linearSieve(int n) {
    vector<int> lp(n + 1, 0);
    vector<int> phi(n + 1, 0);
    vector<int> primes;
    if (n >= 1) phi[1] = 1;
    for (int i = 2; i <= n; i++) {
        if (lp[i] == 0) {
            lp[i] = i;
            primes.push_back(i);
            phi[i] = i - 1;
        }
        for (int p : primes) {
            long long next = (long long) i * p;
            if (p > lp[i] || next > n) break;
            lp[(int) next] = p;
            phi[(int) next] = (p == lp[i]) ? phi[i] * p : phi[i] * (p - 1);
        }
    }
    return {primes, lp, phi};
}`,
});

// ============================================================
// EXPORTS
// ============================================================
export const mathGeometrySubPatterns = [
  euclideanGcd,
  sievePrimes,
  fastPower,
  orientation,
  modularInverse,
  combinatorics,
  convexHull,
  segmentIntersection,
  linearSieve,
];

export const mathGeometryOverview = {
  id: 'math-geometry',
  title: 'Math & Geometry',
  subtitle: 'Number theory and robust geometric predicates',
  introduction:
    'Many interview problems reduce to a small mathematical invariant: a remainder sequence, prime factorization, exponent bits, an orientation determinant, or a Bezout identity. These tools avoid brute-force enumeration and floating-point edge cases. The patterns form a dependency graph: Euclid and Fast Power are the base; Modular Inverse and Combinatorics build on them; Orientation feeds Convex Hull and Segment Intersection; Eratosthenes feeds Linear Sieve.',
  coreConcept: {
    what: 'Use number-theoretic and geometric invariants to simplify computation.',
    why: 'A proof-backed formula or predicate often turns a slow search into logarithmic or constant-time work.',
    when: 'The task involves divisibility, large powers, primes, coordinate turns, or geometric boundaries.',
  },
  whenToUse: [
    'Many primality queries up to a bound -> Eratosthenes or Linear Sieve.',
    'Smallest prime factor or Euler totient for all n up to N -> Linear Sieve.',
    'Large exponentiation or modular powers -> Binary Exponentiation with BigInt.',
    'Modular division or nCr mod p -> Modular Inverse (Fermat if p prime).',
    'Combinations / permutations -> Pascal (small n) or Factorial + invFact (large n).',
    'Common divisors or repeating cycles -> Euclid GCD.',
    'Two or three 2D points + turn / collinearity -> Orientation.',
    'Set of points + outermost boundary -> Convex Hull.',
    'Two segments + do they cross -> Segment Intersection.',
  ],
  recognitionClues: [
    'GCD / LCM / divisibility',
    'Prime generation / smallest prime factor / totient',
    'Large exponent / modular power',
    'Modular division / nCr mod p',
    'Cross product / collinearity / turn direction',
    'Convex hull / segment intersection',
  ],
  importantProperties: [
    'Define integer ranges and overflow behavior upfront — JS Number overflows at ~9e15.',
    'Prefer exact integer predicates to floating-point slope comparisons.',
    'Use the invariant to justify each reduction.',
    'Prerequisite chain: Orientation -> Convex Hull, Segment Intersection; Fast Power -> Modular Inverse -> Combinatorics; Eratosthenes -> Linear Sieve.',
  ],
  comparison: [
    { aspect: 'Euclidean Algorithm', when: 'GCD / LCM', time: 'O(log N)', space: 'O(1)' },
    { aspect: 'Sieve of Eratosthenes', when: 'Primes up to N', time: 'O(N log log N)', space: 'O(N)' },
    { aspect: 'Linear Sieve', when: 'lp + phi up to N', time: 'O(N)', space: 'O(N)' },
    { aspect: 'Binary Exponentiation', when: 'Power / modular power', time: 'O(log N)', space: 'O(1)' },
    { aspect: 'Modular Inverse', when: 'a^(-1) mod p', time: 'O(log p)', space: 'O(log p)' },
    { aspect: 'Combinatorics (factorial)', when: 'nCr mod p, large n', time: 'O(N) build, O(1) query', space: 'O(N)' },
    { aspect: 'Orientation', when: '2D turn predicate', time: 'O(1)', space: 'O(1)' },
    { aspect: 'Convex Hull', when: 'Outer boundary of points', time: 'O(N log N)', space: 'O(N)' },
    { aspect: 'Segment Intersection', when: 'Two segments cross', time: 'O(1)', space: 'O(1)' },
  ],
  commonMistakes: [
    { title: 'Overflow in intermediate arithmetic', detail: 'Widen before multiplying, not after. JS: use BigInt for modular math with p >= 1e9.' },
    { title: 'Using % on negative values without normalization', detail: 'JS -3 % 7 === -3, not 4. Normalize via ((x % p) + p) % p.' },
    { title: 'Using floating slopes for orientation', detail: 'Cross products avoid division and vertical-line special cases.' },
    { title: 'Multiplying orientations to test sign change', detail: 'Use o1 !== o2 explicitly; o1 * o2 < 0 fails when either is 0 (collinear).' },
    { title: 'Using p * p <= n in sieve loops', detail: 'Overflows Number for n >= 1e9. Use p <= Math.floor(n / p).' },
    { title: "Fermat's inverse with composite modulus", detail: 'Requires prime p. Use Extended GCD for composite moduli.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
    { level: 'Medium', title: 'Count Primes', url: 'https://leetcode.com/problems/count-primes/' },
    { level: 'Hard', title: 'Erect the Fence', url: 'https://leetcode.com/problems/erect-the-fence/' },
    { level: 'Medium', title: "Pascal's Triangle", url: 'https://leetcode.com/problems/pascals-triangle/' },
    { level: 'Hard', title: 'Super Egg Drop', url: 'https://leetcode.com/problems/super-egg-drop/' },
  ],
};