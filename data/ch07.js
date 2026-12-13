CHAPTERS.push({
  id: "ch07",
  short: "7장 식·배정문",
  title: "7장 식과 배정문 (Expressions and Assignment Statements)",
  readMin: 10,
  summary: `
<h3><span class="s3">★★★</span> 연산자 우선순위 · 결합 규칙 (Operator Precedence · Associativity)</h3>
<ul>
<li><b>연산자 우선순위 규칙(precedence rules)</b> <span class="s3">(21기출)</span>: <b>우선순위 수준이 다른</b> "인접한" 연산자들이 평가되는 <b>순서</b>를 정의</li>
<li>전형적 순서(C 계열): <code>()</code> → 단항 → <code>**</code> → <code>* / %</code> → <code>+ -</code></li>
<li><b>연산자 결합 규칙(associativity rules)</b>: <b>우선순위가 같은</b> 인접 연산자들의 평가 순서를 정의</li>
<li>전형적: <b>왼쪽→오른쪽</b>, 단 <b><code>**</code>는 오른쪽→왼쪽</b>. <b>APL</b>은 모든 연산자 우선순위 동일 + 모두 오른쪽→왼쪽</li>
<li>괄호로 우선순위·결합 규칙을 무시(override)할 수 있음</li>
<li>단항(unary, 1개)/이항(binary, 2개)/삼항(ternary, 3개) 연산자. 대부분 이항 연산자는 <b>중위(infix)</b>, Scheme/LISP는 <b>전위(prefix)</b>: <code>a + b * c</code> → <code>(+ a (* b c))</code></li>
<li>Ruby: 모든 연산자가 <b>메서드</b>로 구현 → 재정의(override) 가능</li>
<li>조건식(conditional expression): <code>average = (count == 0) ? 0 : sum / count</code></li>
</ul>

<h3><span class="s3">★★★</span> 함수적 부작용 · 참조 투명성 (Functional Side Effects · Referential Transparency)</h3>
<ul>
<li><b>함수적 부작용(functional side effect)</b> <span class="s3">(21기출 5점)</span>: 함수가 <b>양방향 매개변수(two-way parameter)</b>나 <b>비지역 변수(nonlocal variable)</b>를 변경하는 것. 식 안의 함수가 그 식의 다른 피연산자를 바꾸면 <b>피연산자 평가 순서(operand evaluation order)</b>에 따라 결과가 달라짐</li>
</ul>
<pre>int a = 5;
int fun1() { a = 17; return 3; }
a = a + fun1();   // a를 먼저 평가: 5+3 = 8 / fun1을 먼저: 17+3 = 20</pre>
<table>
<tr><th>해결책</th><th>단점</th></tr>
<tr><td>① 언어 정의에서 <b>함수적 부작용 금지</b> (양방향 매개변수 X, 비지역 참조 X)</td><td>단방향 매개변수의 <b>비유연성</b>, 비지역 참조 불가</td></tr>
<tr><td>② 피연산자 <b>평가 순서를 고정</b> (Java: 왼쪽→오른쪽)</td><td>일부 <b>컴파일러 최적화 제한</b></td></tr>
</table>
<ul>
<li><b>참조 투명성(referential transparency)</b>: 같은 값을 갖는 두 식을 프로그램 어디서든 <b>서로 바꿔 써도</b> 프로그램 동작이 변하지 않는 성질. 장점: <b>의미를 이해하기 훨씬 쉬움</b>. <b>순수 함수형 언어(pure functional language)</b>는 변수가 없어 참조 투명. 부작용이 있으면 깨짐</li>
</ul>

<h3>★★ 중복 연산자 (Operator Overloading)</h3>
<ul>
<li>한 연산자를 <b>여러 목적</b>으로 사용 (예: + 를 int, float에). 가독성·신뢰성이 손상되지 않으면 허용</li>
<li>문제 예: C의 <code>&amp;</code>(주소/비트AND), <code>*</code> → 컴파일러 오류 탐지 상실, 가독성 저하</li>
<li>C++, C#, F#은 사용자 정의 중복 연산자 허용. 문제: 무의미한 연산 정의 가능. C++에서 <code>.</code>과 <code>::</code>는 중복 불가</li>
</ul>

<h3><span class="s3">★★★</span> 타입 변환 (Type Conversions)</h3>
<ul>
<li><b>축소 변환(narrowing conversion)</b> <span class="s3">(21기출)</span>: 원래 타입의 <b>모든 값을 포함할 수 없는</b> 타입으로 변환 (예: <b>float → int</b>)</li>
<li><b>확장 변환(widening conversion)</b>: 원래 타입의 모든 값의 <b>최소한 근사값은 포함할 수 있는</b> 타입으로 변환 (예: <b>int → float</b>)</li>
<li><b>혼합형 식(mixed-mode expression)</b>: 피연산자 타입이 서로 다른 식</li>
<li><b>강제 변환(coercion)</b> = <b>암묵적(implicit)</b> 타입 변환. 단점: 컴파일러의 <b>타입 오류 탐지 능력 감소</b>. 대부분 언어는 확장 변환으로 강제 변환, <b>ML·F#은 식에서 강제 변환 없음</b></li>
<li><b>명시적 타입 변환(explicit type conversion)</b> = <b>캐스트(cast)</b>: C <code>(int)angle</code>, F# <code>float(sum)</code></li>
<li>식 오류(expression errors) 원인: 산술의 본질적 한계(0으로 나누기), 컴퓨터 산술의 한계(<b>오버플로(overflow)</b>)</li>
</ul>

<h3><span class="s3">★★★</span> 관계식 · 불리안식 · 단락회로 평가 (Relational &amp; Boolean Expressions · Short-Circuit Evaluation)</h3>
<ul>
<li><b>관계 연산자(relational operator)</b> <span class="s3">(21기출)</span>: <b>두 피연산자의 값을 비교</b>하는 연산자. 관계식 결과는 불리안</li>
<li>JS/PHP의 <code>===</code>, <code>!==</code>: <code>==</code>, <code>!=</code>와 같지만 <b>피연산자를 강제 변환하지 않음</b>. Ruby는 <code>==</code>(강제변환 O), <code>eql?</code>(X)</li>
<li>C89는 불리안 타입 없음(0=거짓, 0 아닌 값=참). <code>a &lt; b &lt; c</code>는 적법하지만 <code>(a&lt;b)</code>의 결과 0/1을 c와 비교</li>
<li><b>단락회로 평가(short-circuit evaluation)</b> <span class="s3">(21기출)</span>: <b>모든 피연산자/연산자를 평가하지 않고</b> 결과가 결정되는 평가. 예: <code>(13*a) * (b/13-1)</code>에서 a=0이면 뒤는 평가 불필요</li>
<li>C/C++/Java: <code>&amp;&amp;</code>, <code>||</code>는 단락, 비트 연산 <code>&amp;</code>, <code>|</code>는 단락 X. Ruby, Perl, ML, F#, Python은 <b>모든</b> 논리 연산 단락</li>
<li>단락회로 평가는 식의 <b>부작용 문제</b>를 드러냄: <code>(a &gt; b) || (b++ / 3)</code> → a&gt;b가 참이면 b가 증가하지 않음</li>
</ul>

<h3>★★ 배정문 (Assignment Statements)</h3>
<ul>
<li>배정 연산자(assignment operator): <code>=</code>(Fortran, BASIC, C 계열), <code>:=</code>(Ada). = 가 동등 관계 연산자와 겹치면 나쁨 → C는 <code>==</code></li>
<li><b>조건 목적지(conditional target)</b>(Perl): <code>($flag ? $total : $subtotal) = 0</code></li>
<li><b>복합 배정 연산자(compound assignment operator)</b>: 흔히 필요한 배정 형태의 <b>축약</b>. <code>a = a + b</code> → <code>a += b</code> (ALGOL에서 도입)</li>
<li><b>단항 배정 연산자(unary assignment operator)</b>: <code>sum = ++count</code>(증가 후 배정), <code>sum = count++</code>(배정 후 증가), <code>-count++</code> = <code>-(count++)</code> (단항 연산자는 오른쪽→왼쪽 결합)</li>
<li><b>식으로서의 배정(assignment as an expression)</b>: <code>while ((ch = getchar()) != EOF)</code>. 단점: 또 다른 <b>식의 부작용</b> → 읽기 어려움, <code>if (x = y)</code> 실수 탐지 못 함</li>
<li><b>다중 배정(multiple assignment)</b>(Perl, Ruby): <code>($first, $second) = ($second, $first)</code> → 교환</li>
<li>함수형: ML <code>val</code>은 이름을 값에 바인딩(다시 val하면 새 이름), F# <code>let</code>은 새 영역도 생성</li>
<li><b>혼합형 배정(mixed-mode assignment)</b>: Fortran, C, Perl, C++ → 어떤 수치 타입이든 배정 가능 / <b>Java, C# → 확장 강제 변환만</b> / <b>Ada → 배정 강제 변환 없음</b></li>
</ul>`,
  cards: [
    { id: "7-1", type: "term", star: 3, exam: true, q: "식 평가를 위해, 다른 우선순위 수준을 갖는 (인접한) 연산자들이 평가되는 순서를 정의한 것을 무엇이라 하는가?", a: "<b>연산자 우선순위 규칙 (operator precedence rules)</b>" },
    { id: "7-2", type: "term", star: 3, q: "같은 우선순위 수준을 갖는 인접한 연산자들의 평가 순서를 정의한 것은?", a: "<b>연산자 결합 규칙 (operator associativity rules)</b>" },
    { id: "7-3", type: "desc", star: 2, q: "전형적인 결합 규칙은? 예외는? APL은?", a: "보통 <b>왼쪽 → 오른쪽</b>. 예외: 지수 연산자 <code>**</code>는 <b>오른쪽 → 왼쪽</b> (단항 연산자도 때때로 오른쪽→왼쪽)<br>APL: <b>모든 연산자의 우선순위가 같고</b>, 모두 <b>오른쪽 → 왼쪽</b> 결합<br>괄호로 우선순위·결합 규칙을 무시할 수 있다." },
    { id: "7-4", type: "term", star: 1, q: "단항(unary)/이항(binary)/삼항(ternary) 연산자, 중위(infix) 연산자란?", a: "단항: 피연산자 1개 / 이항: 2개 / 삼항: 3개 (예: ?:)<br>중위: 연산자가 두 피연산자 <b>사이</b>에 오는 것 (대부분 언어의 이항 연산자). Scheme/LISP는 전위(prefix): <code>(+ a (* b c))</code>" },
    { id: "7-5", type: "desc", star: 3, exam: true, q: "함수적 부작용(functional side effect)을 서술하시오.", kw: ["양방향 매개변수", "비지역 변수 변경", "평가 순서에 따라 결과 달라짐"], a: "함수가 자신의 <b>양방향 매개변수(two-way parameter)</b>나 <b>비지역 변수(nonlocal variable, 전역 등)</b>를 변경하는 것. 식 안에서 호출된 함수가 같은 식의 다른 피연산자를 바꾸면, <b>피연산자 평가 순서(operand evaluation order)</b>에 따라 식의 결과가 달라지는 문제가 생긴다.<br>예: <code>a + fun(a)</code>에서 fun이 a를 변경하는 경우" },
    { id: "7-6", type: "code", star: 3, q: `결과 a의 값은? (피연산자 평가 순서별로)<pre>int a = 5;
int fun1() { a = 17; return 3; }
void main() { a = a + fun1(); }</pre>`, a: "a를 먼저 평가(왼쪽→오른쪽): 5 + 3 = <b>8</b><br>fun1을 먼저 평가: 17 + 3 = <b>20</b><br>→ 함수적 부작용 때문에 평가 순서에 따라 결과가 다름 (Java는 왼쪽→오른쪽으로 고정 → 8)" },
    { id: "7-7", type: "cmp", star: 2, q: "피연산자 평가 순서(operand evaluation order)와 함수적 부작용(functional side effect) 문제의 해결책 2가지와 각각의 단점은?", a: "① 언어 정의에서 <b>함수적 부작용을 금지</b> (양방향 매개변수, 비지역 참조 금지) → 단점: 단방향 매개변수의 <b>비유연성</b>, 비지역 참조 불가<br>② <b>피연산자 평가 순서를 고정</b> (Java: 왼쪽→오른쪽) → 단점: 일부 <b>컴파일러 최적화 제한</b>" },
    { id: "7-8", type: "term", star: 3, q: "같은 값을 갖는 두 식을 프로그램 어디서든 서로 바꿔 써도 프로그램 동작에 영향이 없는 성질은? 장점과 부작용과의 관계는?", kw: ["참조 투명성"], a: "<b>참조 투명성 (referential transparency)</b><br>장점: 프로그램의 <b>의미를 이해하기 훨씬 쉬움</b><br>함수에 부작용이 있으면 참조 투명성이 깨진다. <b>순수 함수형 언어(pure functional language)</b>는 변수가 없어 참조 투명하다." },
    { id: "7-9", type: "code", star: 2, q: `fun에 부작용이 없다면 result1과 result2는? 있다면?<pre>result1 = (fun(a) + b) / (fun(a) - c);
temp = fun(a);
result2 = (temp + b) / (temp - c);</pre>`, a: "부작용 없음: <b>result1 == result2</b> (참조 투명)<br>부작용 있음: 같지 않을 수 있음 → <b>참조 투명성 위반</b>" },
    { id: "7-10", type: "term", star: 2, q: "하나의 연산자를 여러 목적으로 사용하는 것은? 문제점은?", a: "<b>연산자 중복 (operator overloading)</b> — 예: + 를 int, float 덧셈에<br>문제(C의 &amp;, *): 피연산자 누락 같은 <b>컴파일러 오류 탐지 상실</b>, <b>가독성 저하</b><br>사용자 정의 중복(C++, C#, F#): 무의미한 연산 정의 가능, 가독성 저하. C++에서 <code>.</code>과 <code>::</code>는 중복 불가" },
    { id: "7-11", type: "cmp", star: 3, exam: true, q: "축소 변환(narrowing conversion)과 확장 변환(widening conversion)을 서술하시오.", kw: ["축소: 원래 값 모두 포함 X", "확장: 최소한 근사값 포함"], a: "<b>축소 변환</b>: 객체를 원래 타입의 <b>모든 값을 포함할 수 없는</b> 타입으로 변환. 예: <b>float → int</b> (안전하지 않음)<br><b>확장 변환</b>: 원래 타입의 모든 값을 <b>최소한 근사값으로라도 포함할 수 있는</b> 타입으로 변환. 예: <b>int → float</b> (대체로 안전, 정밀도 손실 가능)" },
    { id: "7-12", type: "term", star: 2, q: "피연산자들의 타입이 서로 다른 식은? 이때 일어나는 암묵적 타입 변환은? 그 단점은?", a: "<b>혼합형 식 (mixed-mode expression)</b><br>암묵적 변환 = <b>강제 변환 (coercion)</b><br>단점: 컴파일러의 <b>타입 오류 탐지 능력 감소</b><br>대부분 언어는 수치 타입을 확장 변환으로 강제 변환, <b>ML과 F#은 식에서 강제 변환 없음</b>" },
    { id: "7-13", type: "term", star: 2, q: "명시적 타입 변환(explicit type conversion)을 C 계열 언어에서 무엇이라 하는가? 예는?", a: "<b>캐스트 (cast, casting)</b> — C: <code>(int)angle</code>, F#: <code>float(sum)</code> (함수 호출 형태)" },
    { id: "7-14", type: "term", star: 3, exam: true, q: "두 개의 피연산자의 값을 비교하는 연산자를 무엇이라 하는가?", a: "<b>관계 연산자 (relational operator)</b> — 관계식의 결과는 불리안 값" },
    { id: "7-15", type: "cmp", star: 2, q: "JavaScript에서 == 와 === 의 차이는?", a: "<code>===</code>(와 <code>!==</code>)는 <code>==</code>(와 <code>!=</code>)와 같지만 <b>피연산자를 강제 변환하지 않는다</b>. 예: <code>\"7\" == 7</code> → true, <code>\"7\" === 7</code> → false<br>(Ruby: <code>==</code>는 강제 변환 O, <code>eql?</code>은 X)" },
    { id: "7-16", type: "code", star: 1, q: "C에서 <code>a &lt; b &lt; c</code>는 어떻게 평가되는가?", a: "적법하지만 기대와 다름: 먼저 <code>a &lt; b</code>가 평가되어 <b>0 또는 1</b>이 되고, 그 결과를 c와 비교한다. (C89는 불리안 타입이 없고 0=거짓, 0이 아닌 값=참)" },
    { id: "7-17", type: "desc", star: 3, exam: true, q: "식의 단락회로 평가(short-circuit evaluation)를 서술하시오.", kw: ["모든 피연산자/연산자를 평가하지 않고 결과 결정"], a: "<b>모든 피연산자와 연산자를 평가하지 않고도</b> 식의 결과가 결정되는 평가 방식.<br>예: <code>(13 * a) * (b / 13 - 1)</code>에서 a가 0이면 뒤쪽은 평가할 필요 없음. <code>(index &lt; length) &amp;&amp; (LIST[index] != value)</code>에서 앞이 거짓이면 뒤를 평가하지 않아 범위 밖 인덱싱 방지.<br>C/C++/Java의 <code>&amp;&amp;</code>, <code>||</code>는 단락회로 평가(비트 연산 &amp;, |는 아님)." },
    { id: "7-18", type: "code", star: 2, q: "<code>(a &gt; b) || (b++ / 3)</code> 에서 단락회로 평가가 일으키는 문제는?", a: "a &gt; b가 <b>참이면 오른쪽이 평가되지 않아 b가 증가하지 않는다</b>. 즉 단락회로 평가는 식 안의 <b>부작용</b> 문제를 드러낸다(b++가 실행될지 여부가 a, b 값에 따라 달라짐)." },
    { id: "7-19", type: "cmp", star: 2, q: "단락회로 평가를 하는 연산자/언어를 정리하시오.", a: "C, C++, Java: <code>&amp;&amp;</code>, <code>||</code>는 단락 O / 비트 불리안 연산자 <code>&amp;</code>, <code>|</code>는 단락 X<br>Ruby, Perl, ML, F#, Python: <b>모든</b> 논리 연산자가 단락회로 평가" },
    { id: "7-20", type: "term", star: 1, q: "Perl의 <code>($flag ? $total : $subtotal) = 0</code> 같은 것은?", a: "<b>조건 목적지 (conditional target)</b> — flag가 참이면 total = 0, 아니면 subtotal = 0" },
    { id: "7-21", type: "term", star: 2, q: "<code>a = a + b</code>를 <code>a += b</code>로 쓰게 하는 연산자는? 목적은?", a: "<b>복합 배정 연산자 (compound assignment operator)</b> — 흔히 필요한 배정 형태를 <b>축약</b>해서 표기 (ALGOL에서 도입, C 계열 채택)" },
    { id: "7-22", type: "code", star: 2, q: "count = 5일 때 각각 실행 후 sum과 count는?<br>① <code>sum = ++count;</code> ② <code>sum = count++;</code><br>그리고 <code>-count++</code>는 어떻게 해석되나?", a: "① count 증가 후 배정: sum = 6, count = 6<br>② 배정 후 증가: sum = 5, count = 6<br><code>-count++</code> = <b><code>-(count++)</code></b> (단항 연산자는 오른쪽→왼쪽 결합): count를 증가시키고 원래 값의 부호를 바꿈" },
    { id: "7-23", type: "desc", star: 2, q: "배정문을 식(연산자)처럼 취급할 때(assignment as an expression)의 예와 단점은?", a: "C 계열, Perl, JS에서 배정문은 결과값(배정된 값)을 만들어 피연산자로 쓸 수 있다. 예: <code>while ((ch = getchar()) != EOF)</code><br>단점: 또 다른 형태의 <b>식 부작용</b> → 읽기 어려움 (<code>a = b + (c = d / b) - 1</code>), <code>if (x == y)</code>를 <code>if (x = y)</code>로 잘못 써도 <b>컴파일러가 탐지 못 함</b>" },
    { id: "7-24", type: "term", star: 1, q: "다중 배정(multiple assignment)을 지원하는 두 언어와 예는?", a: "<b>Perl, Ruby</b> — <code>($first, $second, $third) = (20, 30, 40);</code><br><code>($first, $second) = ($second, $first)</code> → 두 값 교환" },
    { id: "7-25", type: "cmp", star: 2, q: "혼합형 배정문(mixed-mode assignment)에서 Fortran/C/C++, Java/C#, Ada는 각각 어떻게 하는가?", a: "Fortran, C, Perl, C++: <b>어떤 수치 타입 값이든</b> 어떤 수치 타입 변수에 배정 가능<br>Java, C#: <b>확장(widening) 배정 강제 변환만</b> 허용<br>Ada: <b>배정 강제 변환 없음</b>" },
    { id: "7-26", type: "desc", star: 1, q: "ML의 val과 F#의 let은 배정과 어떻게 다른가?", a: "함수형 언어의 식별자는 <b>값의 이름</b>일 뿐. ML <code>val fruit = ...</code>은 이름을 값에 바인딩하며, 같은 이름으로 다시 val하면 <b>새로운 다른 이름</b>이 됨. F#의 let은 val과 같지만 <b>새 영역도 생성</b>" }
  ]
});
