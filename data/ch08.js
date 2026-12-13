CHAPTERS.push({
  id: "ch08",
  short: "8장 제어구조",
  title: "8장 문장-수준 제어 구조 (Statement-Level Control Structures)",
  readMin: 10,
  summary: `
<h3><span class="s3">★★★</span> 제어 구조 (Control Structure) 기본</h3>
<ul>
<li><b>제어 구조(control structure)</b> <span class="s3">(21기출)</span>: <b>제어문(control statement)</b>과 그 제어문이 <b>실행을 제어하는 문장들의 집합</b></li>
<li>모든 선택·반복 제어문에 공통인 유일한 설계 문제: <b>제어 구조가 다중 진입(multiple entries)을 허용해야 하는가?</b> (다중 진입 = goto + 문장 레이블)</li>
<li><b>Böhm–Jacopini 결과</b>(1966): 순서도로 표현되는 모든 알고리즘은 <b>2방향 선택(two-way selection)</b>과 <b>사전 검사 논리 루프(pretest logical loop)</b>만으로 코딩 가능 → <b>무조건 분기(goto)는 불필요(superfluous)</b>
<br>오용(misuse): 이 결과를 근거로 선택 + 사전검사 루프 <b>외의 제어 구조를 전부 빼자</b>고 주장하는 것 (작성력·가독성↓)</li>
<li>제어 흐름 수준: 식 내부(7장) / 프로그램 단위 사이(9장) / <b>문장 사이(8장)</b></li>
</ul>

<h3><span class="s3">★★★</span> 선택문 (Selection Statements)</h3>
<ul>
<li><b>선택문(selection statement)</b>: 둘 이상의 <b>실행 경로 중 하나를 선택</b>하는 수단. 두 범주: <b>2방향 선택자(two-way selector)</b>, <b>다중 선택자(multiple-way selector)</b></li>
<li>2방향 일반형: <code>if control_expression then clause else clause</code></li>
<li><b>제어식(control expression)</b>: C89·C99·Python·C++는 <b>산술식</b>도 가능 / 대부분 다른 언어는 <b>불리안</b>이어야 함. then 같은 예약어가 없으면 제어식을 <b>괄호</b>로 감쌈</li>
<li><b>절 형태(clause form)</b>: Perl은 모든 절을 <b>중괄호</b>로(복합문 필수), Python·Ruby는 절이 <b>문장 시퀀스</b>, <b>Python은 들여쓰기(indentation)</b>로 절을 정의</li>
<li><b>선택자 중첩(nesting selectors)</b>: else가 어느 if에 붙는가? <b>Java의 정적 의미 규칙(static semantics rule)</b>: else는 <b>가장 가까운 이전 if</b>와 짝. 다르게 하려면 <b>복합문(중괄호)</b> 사용 (C, C++, C#). Ruby는 <code>end</code>, Python은 들여쓰기로 해결</li>
</ul>
<pre>if (sum == 0)
  if (count == 0)
    result = 0;
else result = 1;     // ← 안쪽 if (count == 0)의 else</pre>

<h3><span class="s3">★★★</span> 다중 선택문 (Multiple-Way Selection)</h3>
<ul>
<li><b>다중 선택문</b> <span class="s3">(21기출)</span>: <b>임의 개수의 문장/문장 그룹 중 하나</b>의 선택을 허용. <b>선택자의 일반화</b></li>
<li>한 번 실행에 여러 구간 실행을 허용할지 = <b>신뢰성(reliability) vs 유연성(flexibility)</b>의 trade-off</li>
</ul>
<table>
<tr><th></th><th>C switch</th><th>C# switch</th></tr>
<tr><td>제어식</td><td><b>정수 타입만</b></td><td>정수 + <b>문자열(string)</b>도 가능</td></tr>
<tr><td>여러 구간 실행</td><td><b>가능</b> — 구간 끝에 묵시적 분기가 없음 → <b>fall-through</b></td><td><b>불가</b> — 정적 의미 규칙으로 금지. 각 구간은 <b>무조건 분기(break / goto)</b>로 끝나야 함</td></tr>
<tr><td>default</td><td colspan="2"><b>표현되지 않은 값(unrepresented values)</b> 처리. default가 없으면 아무것도 실행 안 함</td></tr>
</table>
<ul>
<li>switch 안의 <b>break</b>: switch 문을 빠져나가는 (제한된) 무조건 분기</li>
<li>구현: ① <b>다중 조건 분기(multiple conditional branches)</b> ② 케이스 값을 <b>테이블</b>에 저장 후 <b>선형 탐색(linear search)</b> — 케이스가 적을 때(<b>10개 미만</b>) ③ 케이스 <b>10개 초과</b>면 <b>해시 테이블(hash table)</b></li>
<li>if를 이용한 다중 선택: Python <code>elif</code> (else-if 절)</li>
</ul>

<h3><span class="s3">★★★</span> 반복문 (Iterative Statements)</h3>
<ul>
<li>반복 실행 = <b>반복(iteration)</b> 또는 <b>재귀(recursion)</b>. 설계 문제: ① 반복을 어떻게 제어? ② 제어 메커니즘이 루프의 어디에?</li>
<li><b>루프 몸체(body)</b>: 반복문이 실행을 제어하는 문장들 / <b>사전 검사(pretest)</b>: 몸체 실행 <b>전</b> 종료 검사 / <b>사후 검사(posttest)</b>: 몸체 실행 <b>후</b> 검사</li>
<li><b>계수기 제어 루프(counter-controlled loop)</b>: <b>루프 변수(loop variable)</b> + 초기값(initial)·종료값(terminal)·<b>증분값(stepsize)</b> = <b>루프 매개변수(loop parameters)</b></li>
<li><b>C for</b> <code>for ([expr1]; [expr2]; [expr3])</code>: <b>명시적 루프 변수 없음</b> / 루프 안에서 <b>모두 변경 가능</b> / expr1은 <b>1번</b>, 나머지 둘은 <b>매 반복</b> 평가 / <b>2번째 식이 없으면 무한 루프</b> / 몸체로 분기 진입 합법</li>
<li>C++: 제어식이 <b>불리안</b>도 가능 + 초기식에서 <b>변수 정의</b> 가능 / Java·C#: 제어식이 <b>반드시 불리안</b></li>
<li>Python: <code>for x in range(5)</code> → <b>0,1,2,3,4</b>. 종료 후 루프 변수는 마지막 값 유지. <b>else 절은 루프가 정상 종료</b>되면 실행</li>
<li><b>논리 제어 루프(logically-controlled loop)</b>: 불리안 식으로 반복 제어. C/C++ <code>while</code>(사전), <code>do-while</code>(사후), 제어식 산술 가능, 몸체로 분기 진입 합법. <b>Java는 불리안만, goto 없음</b></li>
</ul>

<h3><span class="s3">★★★</span> 사용자-지정 루프 제어 (User-Located Loop Control)</h3>
<ul>
<li>동기: 루프 <b>맨 위나 맨 아래가 아닌</b> 곳에서 루프 제어 위치를 프로그래머가 정하고 싶을 때</li>
<li><b>break</b> <span class="s3">(21기출)</span>: <b>루프를 빠져나감(exit)</b> / <b>continue</b>: <b>현재 반복의 나머지를 건너뛰고</b> 루프는 빠져나가지 않음 (다음 반복으로)</li>
<li>무조건·<b>레이블 없는(unlabeled)</b> break: C, C++, Python, Ruby, C# / <b>레이블 있는(labeled)</b> 탈출: <b>Java(break label), Perl(last)</b> → 바깥 루프까지 탈출 가능</li>
<li>continue(레이블 없음): C, C++, Python / 레이블 있는 continue: Java, Perl</li>
</ul>

<h3>★★ 데이터 구조 기반 반복 · yield</h3>
<ul>
<li>데이터 구조의 원소 수가 반복을 제어. <b>반복자 함수(iterator)</b>가 다음 원소를 반환, 없으면 종료</li>
<li>PHP: <code>current</code>, <code>next</code>, <code>reset</code> / Java 5.0: <code>for (String s : myList)</code> — <b>Iterable</b> 구현 클래스 / C#: <code>foreach</code>, 사용자 컬렉션은 <b>IEnumerator</b> 구현</li>
<li>Python <b>yield</b>: 함수 의미를 완전히 바꿈. 자신의 제어 스레드에서 실행, 첫 호출 외에는 <b>재개(resume)</b>처럼 마지막 상태에서 시작 → <b>과거 민감(history sensitive)</b></li>
</ul>

<h3>★★ 무조건 분기 · 보호 명령</h3>
<ul>
<li><b>무조건 분기(unconditional branching, goto)</b>: 주된 우려 = <b>가독성(readability)</b>. Java는 goto 없음, C#은 goto 있음(switch에서 사용). 루프 탈출문은 <b>제한되고 위장된(camouflaged) goto</b></li>
<li><b>보호 명령(guarded commands)</b>: <b>Dijkstra</b> 설계. 목적: 개발 중 <b>검증(verification, 정확성)</b>을 지원하는 프로그래밍 방법론. <b>CSP</b> 동시성 메커니즘의 기반</li>
<li>각 줄 = <b>가드(guard, 불리안 식)</b> + <b>보호된 명령(guarded command)</b>. 절 구분자 <code>[]</code> = <b>fatbar</b></li>
</ul>
<table>
<tr><th></th><th>선택 (if ... fi)</th><th>루프 (do ... od)</th></tr>
<tr><td>평가</td><td colspan="2"><b>모든 불리안 식을 평가</b>, 둘 이상 참이면 <b>비결정적(nondeterministic)</b>으로 하나 선택</td></tr>
<tr><td>모두 거짓이면</td><td><b>런타임 오류</b></td><td><b>루프 종료</b></td></tr>
</table>
<ul><li>근거: goto가 있으면 검증 <b>불가능</b> / 선택 + 사전검사 루프만 있으면 <b>가능</b> / 보호 명령만 있으면 <b>비교적 단순</b></li></ul>`,
  cards: [
    { id: "8-1", type: "term", star: 3, exam: true, q: "제어문과 그 제어문이 실행을 제어하는 문장들의 집합을 무엇이라고 하는가?", a: "<b>제어 구조 (control structure)</b><br>설계 문제: 제어 구조가 <b>다중 진입(multiple entries)</b>을 허용해야 하는가?" },
    { id: "8-2", type: "desc", star: 2, q: "Böhm–Jacopini 결과(1966)는 무엇인가? 그 결과의 대표적 오용(misuse)은?", a: "순서도로 표현되는 모든 알고리즘은 <b>2방향 선택(two-way selection)</b>과 <b>사전 검사 논리 루프(pretest logical loop)</b>만으로 코딩할 수 있다 → <b>무조건 분기(goto)는 불필요(superfluous)</b>하다.<br>오용: 이를 근거로 선택과 사전검사 루프 <b>외의 제어 구조를 전부 배제</b>하자고 주장하는 것 (작성력·가독성 저하)" },
    { id: "8-3", type: "term", star: 2, q: "둘 이상의 실행 경로 중 하나를 선택하는 수단을 제공하는 문장은? 두 범주는? 2방향의 일반형은?", a: "<b>선택문 (selection statement)</b><br>두 범주: <b>2방향 선택자(two-way selector)</b>, <b>다중 선택자(multiple-way selector)</b><br>일반형: <code>if control_expression then clause else clause</code>" },
    { id: "8-4", type: "cmp", star: 2, q: "선택문의 제어식(control expression)으로 산술식을 쓸 수 있는 언어는? 절(clause) 형태에서 Perl과 Python의 특징은?", a: "산술식 가능: <b>C89, C99, Python, C++</b> (대부분 다른 언어는 <b>불리안</b>만)<br>Perl: 모든 절을 <b>중괄호</b>로 감싸야 함 (복합문 필수)<br>Python: <b>들여쓰기(indentation)</b>로 절(복합문)을 지정. Python·Ruby는 절이 문장 시퀀스" },
    { id: "8-5", type: "code", star: 2, q: `Java에서 else는 어느 if와 짝인가? 바깥 if와 짝짓게 하려면?<pre>if (sum == 0)
  if (count == 0)
    result = 0;
else result = 1;</pre>`, a: "Java의 <b>정적 의미 규칙(static semantics rule)</b>: else는 <b>가장 가까운 이전 if</b>(= <code>if (count == 0)</code>)와 짝.<br>바깥 if와 짝짓기: 안쪽 if를 <b>복합문(중괄호)</b>으로 감쌈 → <code>if (sum == 0) { if (count == 0) result = 0; } else result = 1;</code> (C, C++, C#도 같은 방식)<br>Ruby는 <code>end</code>, Python은 들여쓰기로 모호성 해결" },
    { id: "8-6", type: "term", star: 3, exam: true, q: "임의 개수의 문장들이나 문장 그룹들 중에서 한 개의 선택을 허용하고, 선택자의 일반화라고도 하는 문장은?", a: "<b>다중 선택문 (multiple-way selection statement, multiple selector)</b><br>예: C 계열의 <code>switch</code>, Python의 <code>if-elif</code>" },
    { id: "8-7", type: "term", star: 2, q: "다중 선택문의 한 번 실행에서 둘 이상의 선택 가능 구간(segment)을 실행할지 결정할 때, 어떤 두 언어 특성 사이의 trade-off인가?", a: "<b>신뢰성(reliability)</b> vs <b>유연성(flexibility)</b><br>C: fall-through 허용 → 유연하지만 덜 신뢰적 / C#: 금지 → 신뢰적" },
    { id: "8-8", type: "desc", star: 3, q: "C switch 문의 설계 선택(design choices) 4가지는?", kw: ["정수 타입만", "fall-through", "default"], a: "① 제어식은 <b>정수 타입만</b> 가능<br>② 선택 구간은 문장 시퀀스, 블록, 복합문 가능<br>③ 한 번 실행에 <b>여러 구간이 실행될 수 있음</b> — 구간 끝에 묵시적 분기가 없음 (<b>fall-through</b>). 빠져나오려면 <b>break</b><br>④ <b>default</b> 절은 <b>표현되지 않은 값(unrepresented values)</b>을 위한 것. default가 없으면 switch 전체가 아무것도 안 함" },
    { id: "8-9", type: "cmp", star: 3, q: "C#의 switch 문이 C보다 안전한(safer) 이유는?", kw: ["정적 의미 규칙", "fall-through 금지", "break/goto 필수"], a: "C#은 <b>정적 의미 규칙</b>으로 <b>둘 이상의 구간이 묵시적으로 실행되는 것(fall-through)을 금지</b>한다. 각 선택 구간은 반드시 <b>무조건 분기(break 또는 goto)</b>로 끝나야 한다.<br>추가: C#은 제어식과 case 상수로 <b>문자열(string)</b>도 사용 가능" },
    { id: "8-10", type: "desc", star: 2, q: "다중 선택자의 구현 방법 3가지는? 선형 탐색은 언제 허용되고, 케이스가 10개 이상이면?", a: "① <b>다중 조건 분기(multiple conditional branches)</b><br>② 케이스 값과 레이블을 <b>테이블</b>에 저장하고 <b>선형 탐색(linear search)</b><br>③ 케이스가 <b>10개 초과</b>면 케이스 값의 <b>해시 테이블(hash table)</b><br>조건 분기나 선형 탐색은 단순하지만 비효율적 → <b>케이스 수가 적을 때(10개 미만)</b>만 허용" },
    { id: "8-11", type: "term", star: 2, q: "반복문 용어: 루프 몸체(body), 사전 검사(pretest), 사후 검사(posttest)를 정의하시오.", a: "<b>몸체(body)</b>: 반복문이 실행을 제어하는 문장들의 모임<br><b>사전 검사(pretest)</b>: 루프 종료 검사가 몸체 실행 <b>전</b>에 일어남 (예: while)<br><b>사후 검사(posttest)</b>: 몸체 실행 <b>후</b>에 일어남 (예: do-while) → 몸체가 최소 1번 실행" },
    { id: "8-12", type: "term", star: 2, q: "계수기 제어 루프(counter-controlled loop)에서 루프 변수(loop variable), 증분값(stepsize), 루프 매개변수(loop parameters)란?", a: "<b>루프 변수</b>: 반복 횟수를 세는 변수 (계수 값을 유지)<br><b>증분값(stepsize)</b>: 루프 변수 값 사이의 차이 (매 반복 증가/감소량)<br><b>루프 매개변수</b>: <b>초기값(initial), 종료값(terminal), 증분값(stepsize)</b>의 지정" },
    { id: "8-13", type: "desc", star: 3, q: "C의 for 문 <code>for ([expr1]; [expr2]; [expr3])</code>의 설계 선택은? 2번째 식이 없으면? C++/Java와의 차이는?", kw: ["명시적 루프 변수 없음", "expr1은 1번", "2번째 식 없으면 무한루프"], a: "① <b>명시적 루프 변수가 없음</b><br>② 루프 안에서 <b>모든 것을 변경 가능</b><br>③ <b>expr1은 한 번만</b>, expr2·expr3은 <b>매 반복</b> 평가<br>④ for 몸체로 <b>분기해 들어가는 것이 합법</b><br>2번째 식(제어식)이 없으면 <b>무한 루프</b><br>C++: 제어식이 불리안도 가능 + 초기식에서 <b>변수 정의</b> 가능 / Java·C#: 제어식이 <b>반드시 불리안</b>" },
    { id: "8-14", type: "code", star: 2, q: "Python의 <code>range(5)</code>가 반환하는 값은? for 문의 else 절은 언제 실행되는가?", a: "<code>range(5)</code> → <b>0, 1, 2, 3, 4</b><br>else 절은 루프가 <b>정상 종료(normally terminate)</b>되면 실행 (break로 빠져나가면 실행 X)<br>루프 종료 후 루프 변수는 <b>마지막으로 배정된 값</b>을 유지" },
    { id: "8-15", type: "desc", star: 1, q: "논리 제어 루프(logically-controlled loop)의 설계 문제 2가지는? Java에서 C/C++과 다른 점은?", a: "설계 문제: ① <b>사전 검사 vs 사후 검사</b>? ② 계수 루프의 <b>특수한 경우</b>로 할지 <b>별도 문장</b>으로 할지?<br>C/C++: while(사전), do-while(사후), 제어식이 <b>산술식</b> 가능, 몸체로 분기 진입 합법<br>Java: 제어식은 <b>불리안만</b>, <b>goto가 없어</b> 몸체는 처음으로만 진입 (goto 대신 <b>레이블 있는 break/continue</b>)" },
    { id: "8-16", type: "desc", star: 2, q: "사용자-지정 루프 제어 문장(user-located loop control)이 만들어진 주된 이유는? 중첩 루프에서의 설계 문제는?", a: "이유: 루프 제어 위치를 루프의 <b>맨 위나 맨 아래가 아닌 곳</b>으로 프로그래머가 정하는 것이 편리할 때가 있음 (goto의 가장 흔한 용도인 <b>조기 탈출</b>을 대체)<br>설계 문제: ① 조건이 탈출의 일부여야 하는가? ② 한 루프 몸체만 탈출하는가, <b>둘러싼 루프</b>도 탈출할 수 있는가?" },
    { id: "8-17", type: "cmp", star: 3, exam: true, q: "사용자-지정 루프 제어 메커니즘(user-located loop control mechanisms)에서 break와 continue의 차이점을 서술하시오.", kw: ["break: 루프 탈출", "continue: 현재 반복 나머지 건너뜀, 탈출 X"], a: "<b>break</b>: 루프를 <b>완전히 빠져나감(exit)</b>. 루프 다음 문장으로 제어 이동<br><b>continue</b>: <b>현재 반복의 나머지 부분을 건너뛰고</b>, 루프는 빠져나가지 않고 <b>다음 반복</b>으로 진행<br>(C, C++, Python은 레이블 없는 continue, Java·Perl은 레이블 있는 continue도 지원)" },
    { id: "8-18", type: "cmp", star: 2, q: "레이블 없는(unlabeled) 탈출과 레이블 있는(labeled) 탈출을 지원하는 언어는? C++와 Java의 break 차이는?", a: "<b>레이블 없는 무조건 탈출(break)</b>: C, C++, Python, Ruby, C#<br><b>레이블 있는 무조건 탈출</b>: <b>Java (break 레이블)</b>, <b>Perl (last)</b><br>차이: C++ break는 <b>가장 안쪽 루프 하나</b>만 탈출 / Java는 <code>break outerLoop;</code>처럼 <b>레이블로 바깥(둘러싼) 루프까지</b> 탈출 가능" },
    { id: "8-19", type: "desc", star: 2, q: "데이터 구조 기반 반복(iteration based on data structures)의 제어 메커니즘은? 언어별 예는?", a: "데이터 구조의 원소 수가 반복을 제어. <b>반복자 함수(iterator)</b>를 호출해 정해진 순서로 <b>다음 원소</b>를 반환하고, 없으면 루프 종료<br>PHP: <code>current</code>(현재 원소), <code>next</code>(다음으로), <code>reset</code>(처음으로)<br>Java 5.0: <code>for (String e : myList)</code> — 배열과 <b>Iterable</b> 구현 클래스<br>C#·F#: <code>foreach</code>, 사용자 컬렉션은 <b>IEnumerator</b> 인터페이스 구현" },
    { id: "8-20", type: "desc", star: 2, q: "Python의 yield 문은 함수의 의미를 어떻게 바꾸는가?", a: "yield는 return처럼 다음 값을 반환하지만, 함수가 <b>자신의 제어 스레드(thread of control)</b>에서 실행된다. 첫 호출 외의 호출은 <b>재개(resume)</b>처럼 <b>마지막 실행이 끝난 상태에서 시작</b> → <b>과거 민감(history sensitive)</b><br>예: <code>g = counter(); next(g) → 1, next(g) → 2, next(g) → 3</code>" },
    { id: "8-21", type: "desc", star: 2, q: "무조건 분기(unconditional branching, goto)의 주된 우려는? Java와 C#은? 루프 탈출문과의 관계는?", a: "주된 우려: <b>가독성(readability)</b><br>Java: goto <b>없음</b> / C#: goto 있음 (<b>switch 문에서</b> 사용 가능)<br>루프 탈출문(break 등)은 <b>제한되고 위장된(camouflaged) goto</b>이다." },
    { id: "8-22", type: "desc", star: 3, q: "보호 명령(guarded commands)의 설계자와 목적은? 구성 요소와 fatbar란?", kw: ["Dijkstra", "검증(verification) 지원", "CSP 기반"], a: "설계자: <b>Dijkstra</b><br>목적: 개발 중 <b>검증(verification, 정확성)</b>을 지원하는 새 프로그래밍 방법론 지원. <b>CSP</b>의 동시성 메커니즘 2가지의 기반<br>구성: 각 줄 = <b>가드(guard, 불리안 식)</b> + <b>보호된 명령(guarded command, 문장)</b><br><b>fatbar</b>: 보호된 절들을 구분하는 작은 블록 기호 <code>[]</code>" },
    { id: "8-23", type: "cmp", star: 3, q: "선택 보호 명령(if...fi)과 루프 보호 명령(do...od)의 의미(semantics)를 비교하시오. 검증과의 관계는?", a: "공통: <b>모든 불리안 식(가드)을 평가</b>, 둘 이상 참이면 <b>비결정적(nondeterministically)</b>으로 하나 선택<br>선택(if): 모두 거짓이면 <b>런타임 오류</b><br>루프(do): 하나 실행 후 다시 반복, 모두 거짓이면 <b>루프 종료</b><br>검증: goto가 있으면 <b>불가능</b>, 선택 + 사전검사 루프만이면 <b>가능</b>, 보호 명령만이면 <b>비교적 단순</b>" }
  ]
});
