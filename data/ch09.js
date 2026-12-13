CHAPTERS.push({
  id: "ch09",
  short: "9장 부프로그램",
  title: "9장 부프로그램 (Subprograms)",
  readMin: 15,
  summary: `
<h3><span class="s3">★★★</span> 부프로그램 기본 (Fundamentals of Subprograms)</h3>
<ul>
<li>두 가지 추상화 기능: <b>프로세스 추상화(process abstraction)</b> = 부프로그램 (이 장) / <b>데이터 추상화(data abstraction)</b> = 11장 (1980년대 강조)</li>
<li><b>부프로그램의 일반적 특성 3가지</b>: ① <b>단일 진입점(single entry point)</b> ② 호출된 부프로그램 실행 중 <b>호출자는 일시 중지(suspended)</b> ③ 호출된 부프로그램 실행이 끝나면 <b>제어는 항상 호출자로 복귀</b></li>
</ul>
<table>
<tr><th>용어</th><th>정의</th></tr>
<tr><td><b>부프로그램 정의(subprogram definition)</b> <span class="s3">(21기출)</span></td><td>부프로그램 추상화의 <b>인터페이스와 동작(actions)</b>을 서술</td></tr>
<tr><td><b>부프로그램 호출(subprogram call)</b></td><td>부프로그램 실행을 위한 <b>명시적 요청</b></td></tr>
<tr><td><b>부프로그램 머리부(header)</b></td><td>정의의 첫 부분: <b>이름, 종류(프로시저/함수), 형식 매개변수</b></td></tr>
<tr><td><b>매개변수 프로파일(parameter profile) = 시그니처(signature)</b> <span class="s3">(21기출)</span></td><td>형식 매개변수의 <b>개수, 순서, 타입</b></td></tr>
<tr><td><b>프로토콜(protocol)</b></td><td>매개변수 프로파일 + (함수면) <b>반환 타입</b></td></tr>
<tr><td><b>부프로그램 선언(declaration)</b></td><td>프로토콜은 제공하지만 <b>몸체(body)는 없음</b>. C/C++의 함수 선언 = <b>프로토타입(prototype)</b> (보통 헤더 파일에)</td></tr>
<tr><td><b>형식 매개변수(formal parameter)</b></td><td>머리부에 나열되어 부프로그램 안에서 쓰이는 <b>더미(dummy) 변수</b></td></tr>
<tr><td><b>실매개변수(actual parameter)</b></td><td>호출문에서 사용되는 <b>값 또는 주소</b></td></tr>
</table>
<ul>
<li>Python: 함수 정의가 <b>실행문(executable)</b> (다른 언어는 비실행) / Ruby: 클래스 밖에서 정의한 메서드는 <b>Object의 메서드</b> / Lua: 모든 함수가 <b>익명(anonymous)</b></li>
</ul>

<h3><span class="s3">★★★</span> 매개변수 (Parameters)</h3>
<ul>
<li><b>위치 매개변수(positional parameter)</b> <span class="s3">(21기출)</span>: 실매개변수와 형식 매개변수의 바인딩이 <b>위치</b>에 따름 (첫 번째 ↔ 첫 번째). <b>안전하고 효과적</b></li>
<li><b>키워드 매개변수(keyword parameter)</b>: 실매개변수와 함께 바인딩될 <b>형식 매개변수의 이름</b>을 지정. 장점: <b>순서 무관</b> → 대응 오류 방지 / 단점: 사용자가 <b>형식 매개변수 이름을 알아야</b> 함. Python은 둘 다 혼용 가능</li>
<li><b>기본값(default value)</b>: C++, Python, Ruby, PHP. 실매개변수가 없으면 사용. <b>C++는 기본값 매개변수가 맨 뒤</b>에 와야 함 (키워드 매개변수가 없고 위치로만 대응하므로)</li>
<li><b>가변 개수 매개변수</b>: C# — <b>같은 타입</b>이면 가능, 형식 매개변수는 <code>params</code>가 붙은 <b>배열</b> / Python — <code>*</code> 붙은 이름 / Lua — <b>생략 부호(ellipsis) <code>...</code></b> / C — <code>printf(const char*, ...)</code></li>
<li><b>프로시저(procedure)</b> <span class="s3">(21기출)</span>: <b>매개변수화된 계산</b>을 정의하는 문장들의 모음 (값 반환 X) / <b>함수(function)</b>: 구조는 비슷하지만 의미적으로 <b>수학 함수를 모델</b>로 함 → 값 반환, <b>부작용이 없어야</b> 함 (실제로는 부작용 있음)</li>
</ul>

<h3>★★ 지역 참조 환경 (Local Referencing Environments)</h3>
<table>
<tr><th></th><th>스택-동적 지역변수 (stack-dynamic)</th><th>정적 지역변수 (static)</th></tr>
<tr><td>장점</td><td><b>재귀(recursion)</b> 지원, 지역변수 저장공간을 여러 부프로그램이 <b>공유</b></td><td rowspan="2">스택-동적과 <b>정반대</b><br>(빠름, 직접 주소지정, 과거 민감 O / 재귀 X)</td></tr>
<tr><td>단점</td><td><b>할당·해제·초기화 시간</b>, <b>간접 주소지정</b>, <b>과거 민감(history sensitive) 불가</b></td></tr>
</table>
<ul><li>대부분 현대 언어는 스택-동적. C 계열은 기본 스택-동적이지만 <code>static</code> 선언 가능. C++·Java·Python·C# <b>메서드</b>는 스택-동적만</li>
<li>설계 문제: 지역변수 정적/동적? 중첩 정의 허용? 전달 방법? 타입 검사? 전달된 부프로그램의 참조환경? 중복? 포괄형? 클로저?</li></ul>

<h3><span class="s3">★★★</span> 매개변수 전달 방법 (Parameter-Passing Methods)</h3>
<ul>
<li><b>의미 모델(semantic models) 3가지</b> <span class="s3">(21기출 5점)</span>: <b>입력 모드(in mode)</b> — 실매개변수로부터 데이터를 <b>받음</b> / <b>출력 모드(out mode)</b> — 실매개변수로 데이터를 <b>보냄</b> / <b>입출력 모드(inout mode)</b> — <b>둘 다</b></li>
<li>전달 개념 모델 2가지: ① 실제 <b>값을 복사</b> ② 값에 대한 <b>접근 경로(access path)</b>를 전달</li>
</ul>
<table>
<tr><th>방법</th><th>모드</th><th>장점</th><th>단점</th></tr>
<tr><td><b>값-전달(pass-by-value)</b></td><td>in</td><td>보통 복사로 구현</td><td>물리적 이동: <b>추가 저장공간</b>(2번 저장) + 큰 매개변수 <b>복사 비용</b><br>접근 경로: 피호출자에서 <b>쓰기 보호</b> 필요 + <b>간접 주소지정</b>으로 접근 비용↑</td></tr>
<tr><td><b>결과-전달(pass-by-result)</b></td><td>out</td><td>—</td><td>추가 저장공간·복사. ① <code>sub(p1, p1)</code>: 나중에 복사된 값이 p1 ② <code>sub(list[sub], sub)</code>: list[sub] 주소를 <b>시작 시/끝날 때</b> 계산?</td></tr>
<tr><td><b>값-결과-전달(pass-by-value-result)</b> = <b>복사-전달(pass-by-copy)</b></td><td>inout</td><td><b>별칭(aliasing) 문제 없음</b></td><td>값-전달 + 결과-전달의 단점 <b>모두</b></td></tr>
<tr><td><b>참조-전달(pass-by-reference)</b> = <b>공유-전달(pass-by-sharing)</b></td><td>inout</td><td><b>효율적</b> (복사 X, 중복 저장 X)</td><td>형식 매개변수 <b>접근이 느림</b>(간접), 원치 않는 <b>부작용</b>, 원치 않는 <b>별칭(alias)</b></td></tr>
<tr><td><b>이름-전달(pass-by-name)</b></td><td>inout</td><td><b>늦은 바인딩</b>의 유연성</td><td><b>텍스트 치환</b>. 호출자의 참조환경을 함께 전달해야 함</td></tr>
</table>
<ul>
<li>참조-전달 별칭 예: <code>fun(total, total)</code>, <code>fun(list[i], list[j])</code> (i == j일 때), <code>fun(list[i], list)</code></li>
<li>구현: 대부분 <b>런타임 스택(run-time stack)</b>으로. 참조-전달이 <b>가장 단순</b> (주소만 스택에)</li>
</ul>
<table>
<tr><th>언어</th><th>전달 방식</th></tr>
<tr><td>C</td><td>값-전달. 참조-전달은 <b>포인터</b>를 매개변수로</td></tr>
<tr><td>C++</td><td>참조-전달용 특수 포인터 = <b>참조 타입(reference type)</b> <code>int &amp;p</code></td></tr>
<tr><td>Java</td><td><b>모든 매개변수가 값-전달</b>. 객체는 참조(값)가 전달 → 객체 매개변수는 참조-전달처럼 동작</td></tr>
<tr><td>C#</td><td>기본 값-전달. 참조-전달은 형식·실매개변수 <b>둘 다 ref</b>. 출력 모드는 <b>out</b> 수정자</td></tr>
<tr><td>PHP</td><td>C#과 비슷, 형식 <b>또는</b> 실매개변수에 <code>&amp;</code></td></tr>
<tr><td>Perl</td><td>모든 실매개변수가 배열 <code>@_</code>에 묵시적으로</td></tr>
<tr><td>Python, Ruby</td><td><b>배정-전달(pass-by-assignment)</b> (모든 값이 객체, 실매개변수를 형식 매개변수에 배정)</td></tr>
</table>
<ul>
<li><b>매개변수 타입 검사</b>: FORTRAN 77, 원래 C — <b>없음</b> / Pascal, Java — <b>항상</b> / ANSI C(C89), C++ — <b>사용자 선택</b>(프로토타입) / Perl, JS, PHP — 요구 안 함 / Python, Ruby — 변수에 타입이 없어 <b>불가능</b></li>
<li><b>다차원 배열 매개변수</b>: 별도 컴파일 시 <b>저장 사상 함수</b>를 만들려면 크기를 알아야 함. C/C++는 <b>첫 번째 첨자를 제외한 모든 크기</b>를 명시 (<code>int matrix[][10]</code>) → 유연성↓. 해결: 포인터 + 크기를 매개변수로. Java/C#: 배열이 객체, <code>length</code>/<code>Length</code> 상속</li>
<li>설계 고려: <b>효율성</b> vs <b>단방향/양방향 전달</b> — 서로 충돌 (좋은 프로그래밍은 단방향, 큰 구조는 참조-전달이 효율적)</li>
</ul>

<h3><span class="s3">★★★</span> 부프로그램 매개변수 · 참조환경 바인딩</h3>
<ul>
<li>부프로그램 이름을 매개변수로 전달할 때 문제 2가지: ① 매개변수 <b>타입 검사</b> ② 전달된 부프로그램의 올바른 <b>참조환경</b>은?</li>
<li><b>피상 바인딩(shallow binding)</b> <span class="s3">(21기출)</span>: 전달된 부프로그램을 <b>실행시키는(enact) 호출문</b>의 환경 — 동적 영역 언어에 자연스러움</li>
<li><b>심층 바인딩(deep binding)</b>: 전달된 부프로그램이 <b>정의된</b> 곳의 환경 — 정적 영역 언어에 자연스러움</li>
<li><b>특이 바인딩(ad hoc binding)</b>: 그 부프로그램을 <b>매개변수로 전달한 호출문</b>의 환경</li>
</ul>
<pre>function sub1() {
  var x;
  function sub2() { alert(x); }
  function sub3() { var x; x = 3; sub4(sub2); }
  function sub4(subx) { var x; x = 4; subx(); }
  x = 1;
  sub3();
}
// sub1 → sub3 → sub4(sub2) → subx() = sub2() → alert(x)
// 피상: 4 (sub4)   심층: 1 (sub1)   특이: 3 (sub3)</pre>
<p>※ 21기출 보너스(10점)는 sub1~sub4 → <b>fun1~fun4</b>로 이름만 바뀐 같은 문제</p>

<h3>★★ 간접 호출 · 함수 설계</h3>
<ul>
<li><b>간접 호출(calling subprograms indirectly)</b>: 호출할 부프로그램을 <b>실행 시간까지 모를 때</b>. 포인터, <b>대리자(delegate)</b>, 람다를 통해 호출. 용도: <b>GUI 이벤트 처리</b>, <b>콜백(callback)</b></li>
<li>C/C++: <b>함수 포인터</b> <code>float (*pfun)(float, int);</code> / C++: <code>std::function</code>, <b>람다(익명 함수)</b> / Python: 함수 변수 <code>say_hi = greet</code></li>
<li>C#: 메서드 포인터 = <b>대리자(delegate, 위임자)</b> 객체. 둘 이상의 주소를 저장하면 <b>다중 대리자(multicast delegate)</b></li>
<li>함수 설계 문제: ① 부작용 허용? (Ada처럼 매개변수를 <b>in 모드만</b>) ② 반환 타입: C — <b>배열·함수 제외</b> 모든 타입, C++ — + 사용자 정의 타입, Java/C# — 모든 타입(메서드는 타입이 아니라 반환 X), Python/Ruby — 메서드가 <b>일급 객체</b>라 반환 O ③ 반환 값 개수: <b>Ruby, Lua는 여러 개</b>, Python은 <b>한 객체</b>(주로 튜플)</li>
</ul>

<h3><span class="s3">★★★</span> 중복 부프로그램 · 다형성 · 포괄형 부프로그램</h3>
<ul>
<li><b>중복 부프로그램(overloaded subprogram)</b>: <b>같은 참조환경</b>에서 다른 부프로그램과 <b>같은 이름</b>. 각 버전은 <b>고유한 프로토콜</b>. 호출 의미는 실매개변수 목록 (및 반환 타입)으로 결정</li>
<li><b>포괄형(generic) / 다형적(polymorphic) 부프로그램</b>: 다른 활성화에서 <b>다른 타입</b>의 매개변수를 받음 → 재사용</li>
</ul>
<table>
<tr><th>다형성 종류</th><th>설명</th></tr>
<tr><td><b>ad hoc 다형성(ad hoc polymorphism)</b></td><td><b>중복 부프로그램</b>으로 제공. 부프로그램마다 코드가 다름, 컴파일러는 완전히 다른 함수로 취급</td></tr>
<tr><td><b>부타입 다형성(subtype polymorphism)</b></td><td>타입 T의 객체뿐 아니라 T의 <b>부타입 S</b>의 객체에도 올바르게 동작 (OOP 가상 함수)</td></tr>
<tr><td><b>매개변수 다형성(parametric polymorphism)</b> <span class="s3">(21기출 5점)</span></td><td><b>포괄형 매개변수(generic parameter)</b>를 받아 <b>어떤 타입에도 같은 코드</b>를 실행. 인스턴스화마다 다른 포괄형 매개변수 → 다른 타입의 매개변수를 받는 부프로그램 생성. <b>C++ 템플릿</b>, C#·Java·Delphi <b>제네릭</b></td></tr>
</table>
<ul>
<li>C++ 템플릿 함수: <code>template &lt;class Type&gt;</code>. 부프로그램이 <b>호출에서 이름이 쓰이거나</b>, <b><code>&amp;</code>로 주소가 취해질 때</b> 묵시적으로 인스턴스화</li>
<li><b>사용자 정의 중복 연산자</b>: Ada, C++, Python, Ruby. Python <code>x + y</code> → <code>x.__add__(y)</code></li>
</ul>

<h3><span class="s3">★★★</span> 클로저 (Closure)</h3>
<ul>
<li><b>클로저</b> <span class="s3">(21기출)</span>: <b>부프로그램 + 그것이 정의된 참조환경</b></li>
<li>필요한 경우: 부프로그램이 <b>중첩 영역의 변수에 접근</b>할 수 있고 <b>어디서든 호출</b>될 수 있을 때만 (중첩 부프로그램이 없는 정적 영역 언어는 불필요)</li>
<li>지원하려면 일부 변수에 <b>무제한 존속기간(unlimited extent)</b> = 프로그램 전체 존속기간 필요 → 보통 <b>힙-동적</b></li>
</ul>
<pre>function makeAdder(x) { return function(y) { return x + y; } }
var add10 = makeAdder(10);   // add10(20) → 30
var add5  = makeAdder(5);    // add5(20)  → 25
// 클로저 = makeAdder가 반환한 익명 함수</pre>

<h3><span class="s3">★★★</span> 코루틴 (Coroutine)</h3>
<ul>
<li><b>코루틴</b> <span class="s3">(21기출 5점)</span>: <b>다중 진입점(multiple entries)</b>을 갖고 <b>스스로 제어</b>하는 부프로그램 (Lua 직접 지원)</li>
<li>일반 부프로그램의 <b>주종(master-slave) 관계</b> 대신 호출자와 피호출 코루틴이 <b>대등</b> → <b>대칭적 단위 제어 모델(symmetric unit control model)</b></li>
<li>호출 = <b>재개(resume)</b>. 첫 resume은 처음부터, 이후는 <b>마지막 실행 문장 바로 다음</b>부터 → 활성화 간 상태 유지 (<b>과거 민감</b>, 정적 지역변수)</li>
<li><b>의사-동시(quasi-concurrent)</b> 실행: 실행이 <b>교차(interleaved)되지만 겹치지(overlapped) 않음</b>. 코루틴이 아닌 <b>마스터 단위(master unit)</b>가 생성</li>
<li>Python <b>제너레이터(generator)</b>: yield로 값을 내고 상태를 유지하며 멈춤 → 코루틴의 한 형태</li>
</ul>`,
  cards: [
    { id: "9-1", type: "desc", star: 3, q: "부프로그램의 일반적 특성(general subprogram characteristics) 3가지는?", kw: ["단일 진입점", "호출자 일시 중지", "호출자로 복귀"], a: "① 각 부프로그램은 <b>단일 진입점(single entry point)</b>을 가짐<br>② 호출된 부프로그램이 실행되는 동안 <b>호출자는 일시 중지(suspended)</b>됨<br>③ 호출된 부프로그램의 실행이 끝나면 <b>제어는 항상 호출자로 복귀</b>" },
    { id: "9-2", type: "term", star: 3, exam: true, q: "부프로그램 추상화의 인터페이스와 동작을 서술하는 것을 무엇이라고 하는가?", a: "<b>부프로그램 정의 (subprogram definition)</b><br>참고: Python은 함수 정의가 <b>실행 가능(executable)</b>, 다른 언어는 비실행" },
    { id: "9-3", type: "term", star: 2, q: "부프로그램 호출(subprogram call)과 부프로그램 머리부(subprogram header)를 정의하시오.", a: "<b>부프로그램 호출</b>: 부프로그램을 실행하라는 <b>명시적 요청(explicit request)</b><br><b>부프로그램 머리부</b>: 정의의 첫 부분. <b>이름, 부프로그램 종류(프로시저/함수), 형식 매개변수</b>를 포함" },
    { id: "9-4", type: "term", star: 3, exam: true, q: "부프로그램에서 형식 매개변수의 개수, 순서 및 타입을 무엇이라고 하는가?", a: "<b>매개변수 프로파일 (parameter profile)</b> = <b>시그니처 (signature)</b>" },
    { id: "9-5", type: "term", star: 2, q: "프로토콜(protocol)과 부프로그램 선언(subprogram declaration)을 정의하시오. C/C++에서 함수 선언을 무엇이라 부르나?", a: "<b>프로토콜</b>: 매개변수 프로파일 + (함수라면) <b>반환 타입</b><br><b>부프로그램 선언</b>: 프로토콜은 제공하지만 <b>몸체(body)는 제공하지 않음</b><br>C/C++ 함수 선언 = <b>프로토타입(prototype)</b> — 보통 <b>헤더 파일</b>에 위치" },
    { id: "9-6", type: "cmp", star: 2, q: "형식 매개변수(formal parameter)와 실매개변수(actual parameter)를 구분하시오.", a: "<b>형식 매개변수</b>: 부프로그램 <b>머리부</b>에 나열되고 부프로그램 안에서 사용되는 <b>더미(dummy) 변수</b> — 예: <code>int add(int x, int y)</code>의 x, y<br><b>실매개변수</b>: <b>호출문</b>에서 사용되는 <b>값 또는 주소</b> — 예: <code>add(3, 4)</code>의 3, 4" },
    { id: "9-7", type: "cmp", star: 1, q: "Python, Ruby, Lua 부프로그램의 독특한 특징은?", a: "Python: 함수 정의가 <b>실행 가능(executable)</b> (다른 언어는 비실행)<br>Ruby: 클래스 밖에서 정의하면 <b>Object의 메서드</b> → 객체 없이 함수처럼 호출 가능<br>Lua: 모든 함수가 <b>익명(anonymous)</b> — <code>cube = function (x) return x*x*x end</code>" },
    { id: "9-8", type: "cmp", star: 3, exam: true, q: "위치 매개변수(positional parameter)와 키워드 매개변수(keyword parameter)를 서술하시오.", kw: ["위치로 바인딩", "형식 매개변수 이름 지정", "순서 무관 / 이름 알아야 함"], a: "<b>위치 매개변수</b>: 실매개변수와 형식 매개변수의 바인딩이 <b>위치</b>에 의해 결정 (첫 번째 실매개변수 ↔ 첫 번째 형식 매개변수 ...). <b>안전하고 효과적</b><br><b>키워드 매개변수</b>: 실매개변수와 함께 그것이 바인딩될 <b>형식 매개변수의 이름</b>을 지정<br>　장점: <b>어떤 순서</b>로든 쓸 수 있어 <b>대응 오류 방지</b> / 단점: 사용자가 <b>형식 매개변수 이름을 알아야</b> 함<br>(Python은 둘을 혼용 가능)" },
    { id: "9-9", type: "desc", star: 2, q: "형식 매개변수의 기본값(default value)의 용도는? C++에서 기본값 매개변수 사용 규칙은?", a: "용도: 호출 시 <b>실매개변수가 전달되지 않으면</b> 기본값을 사용 (C++, Python, Ruby, PHP)<br>C++ 규칙: 기본값 매개변수는 <b>맨 뒤(last)</b>에 와야 함 — C++는 키워드 매개변수가 없어 <b>위치로만</b> 대응하기 때문<br>예: <code>void compute_pay(float income, float tax_rate, int exemption = 1)</code>" },
    { id: "9-10", type: "desc", star: 2, q: "가변 개수 매개변수(variable number of parameters)를 C#, Python, Lua는 어떻게 지원하나?", a: "C#: 매개변수들이 <b>같은 타입</b>이면 가능. 형식 매개변수는 <b><code>params</code>가 앞에 붙은 배열</b> — <code>Sum(params int[] numbers)</code><br>Python: 형식 매개변수 이름 앞에 <b><code>*</code></b> (실매개변수는 값들의 리스트)<br>Lua: <b>생략 부호(ellipsis) <code>...</code></b><br>(C: <code>printf(const char *format, ...)</code> — ellipsis 부분은 타입 검사 회피)" },
    { id: "9-11", type: "cmp", star: 3, exam: true, q: "부프로그램에서 프로시저(procedure)와 함수(function)의 차이점을 서술하시오.", kw: ["매개변수화된 계산", "수학 함수 모델", "값 반환·부작용 없음"], a: "<b>프로시저</b>: <b>매개변수화된 계산(parameterized computation)</b>을 정의하는 문장들의 모음. 값을 반환하지 않고, 매개변수나 비지역 변수 변경으로 결과를 냄<br><b>함수</b>: 구조적으로 프로시저와 비슷하지만 의미적으로 <b>수학 함수를 모델</b>로 함 → <b>값을 반환</b>하고 이상적으로는 <b>부작용(side effect)이 없어야</b> 함 (실제로는 부작용 있는 경우 많음)" },
    { id: "9-12", type: "cmp", star: 3, q: "스택-동적(stack-dynamic) 지역변수의 장점 2가지와 단점 3가지는? 정적 지역변수는?", kw: ["재귀", "공유", "할당/초기화 시간", "간접 주소지정", "과거 민감 X"], a: "장점: ① <b>재귀(recursion)</b> 지원 ② 지역변수 저장공간을 여러 부프로그램이 <b>공유</b><br>단점: ① <b>할당·해제·초기화 시간</b> ② <b>간접 주소지정(indirect addressing)</b> ③ 부프로그램이 <b>과거 민감(history sensitive)할 수 없음</b><br>정적 지역변수: 장단점이 <b>정반대</b><br>언어: C 계열은 기본 스택-동적이나 <code>static</code> 선언 가능 / C++·Java·Python·C# 메서드는 <b>스택-동적만</b>" },
    { id: "9-13", type: "desc", star: 3, exam: true, q: "형식 매개변수의 세 가지 의미 모델(semantic models)인 입력 모드(in mode), 출력 모드(out mode), 입출력 모드(inout mode)를 각각 서술하시오.", kw: ["in: 받음", "out: 보냄", "inout: 둘 다"], a: "<b>입력 모드(in)</b>: 형식 매개변수가 대응하는 <b>실매개변수로부터 데이터를 받음</b><br><b>출력 모드(out)</b>: 형식 매개변수가 <b>실매개변수로 데이터를 보냄(전송)</b><br><b>입출력 모드(inout)</b>: <b>둘 다</b> 수행 (받고 보냄)" },
    { id: "9-14", type: "cmp", star: 2, q: "각 매개변수 전달 방법의 모드는? 데이터 전달의 두 가지 개념 모델은?", a: "값-전달(pass-by-value) → <b>in</b><br>결과-전달(pass-by-result) → <b>out</b><br>값-결과-전달(pass-by-value-result) → <b>inout</b><br>참조-전달(pass-by-reference) → <b>inout</b><br>이름-전달(pass-by-name) → <b>inout</b><br>개념 모델 2가지: ① 실제 <b>값을 복사</b> ② 값에 대한 <b>접근 경로(access path)</b>를 전달" },
    { id: "9-15", type: "desc", star: 3, q: "값-전달(pass-by-value)의 방식과 단점(물리적 이동 vs 접근 경로 구현)은?", a: "실매개변수의 값으로 대응하는 형식 매개변수를 <b>초기화</b> (in 모드). 보통 <b>복사</b>로 구현<br>물리적 이동으로 구현 시 단점: <b>추가 저장공간</b>(2번 저장), 큰 매개변수는 <b>이동 비용</b>이 큼<br>접근 경로로 구현 시 단점: 피호출 부프로그램에서 <b>쓰기 보호(write-protect)</b>가 필요하고, <b>간접 주소지정</b>으로 접근 비용 증가 (권장 X)" },
    { id: "9-16", type: "desc", star: 2, q: "결과-전달(pass-by-result)의 방식과 잠재적 문제 2가지는?", a: "부프로그램으로 <b>값을 전달하지 않음</b>. 형식 매개변수는 <b>지역변수</b>처럼 동작하고, 제어가 호출자로 돌아갈 때 그 값이 실매개변수로 <b>물리적으로 이동</b> (out 모드). 추가 저장공간·복사 필요<br>문제 ① <code>sub(p1, p1)</code>: 어느 형식 매개변수가 나중에 복사되느냐에 따라 p1 값이 결정됨<br>문제 ② <code>sub(list[sub], sub)</code>: list[sub]의 주소를 부프로그램 <b>시작 시</b> 계산할지 <b>끝날 때</b> 계산할지" },
    { id: "9-17", type: "code", star: 1, q: `C# 결과-전달 예. 각 호출 후 결과는?<pre>void Fixer(out int x, out int y) { x = 17; y = 35; }
... f.Fixer(out a, out a);

void DoIt(out int x, ref int index) { x = 17; index = 42; }
... sub = 21; f.DoIt(out list[sub], ref sub);</pre>`, a: "Fixer: 복사 순서에 따라 다름 — x 먼저, y 나중이면 <b>a = 35</b> / y 먼저, x 나중이면 <b>a = 17</b><br>DoIt: list[sub] 주소 계산 시점에 따라 다름 — <b>시작 시</b>면 <b>list[21] = 17</b> / <b>끝날 때</b>면 (sub가 42로 바뀐 후) <b>list[42] = 17</b>" },
    { id: "9-18", type: "desc", star: 3, q: "값-결과-전달(pass-by-value-result)의 다른 이름과 장단점은?", kw: ["복사-전달", "별칭 문제 없음", "두 방식 단점 모두"], a: "값-전달 + 결과-전달의 조합 (inout 모드). 다른 이름: <b>복사-전달(pass-by-copy)</b>. 형식 매개변수가 지역 저장공간을 가짐<br>장점: 참조-전달과 달리 <b>별칭(aliasing) 문제가 없음</b> (별칭이 없으면 참조-전달과 의미가 같음)<br>단점: <b>결과-전달의 단점 + 값-전달의 단점 모두</b> (추가 저장공간, 복사 비용 등)" },
    { id: "9-19", type: "desc", star: 3, q: "참조-전달(pass-by-reference)의 다른 이름, 장점, 단점 3가지는?", kw: ["공유-전달", "효율적", "느린 접근", "부작용", "별칭"], a: "<b>접근 경로(주소)</b>를 전달 (inout 모드). 다른 이름: <b>공유-전달(pass-by-sharing)</b><br>장점: 전달 과정이 <b>효율적</b> (복사 X, 중복 저장공간 X)<br>단점: ① 형식 매개변수 <b>접근이 느림</b>(간접 주소지정) ② 원치 않는 <b>부작용(side effects)</b> 가능 ③ 원치 않는 <b>별칭(aliases)</b> 생성 (접근 범위 확대)" },
    { id: "9-20", type: "code", star: 2, q: "참조-전달에서 별칭(alias)이 생기는 경우를 예로 서술하시오. (<code>void fun(int &amp;first, int &amp;second)</code>)", a: "① <code>fun(total, total)</code> — first와 second가 <b>같은 변수</b>의 별칭<br>② <code>fun(list[i], list[j])</code> — <b>i == j</b>이면 별칭<br>③ <code>fun1(list[i], list)</code> — 배열 원소와 배열 전체가 충돌<br>④ 형식 매개변수와 부프로그램에서 보이는 <b>비지역 변수</b>가 같은 변수일 때" },
    { id: "9-21", type: "desc", star: 1, q: "이름-전달(pass-by-name)을 서술하시오.", a: "<b>텍스트 치환(textual substitution)</b>에 의한 전달 (inout 모드). 형식 매개변수는 호출 시점에 접근 방법에 바인딩되고, 실제 값/주소 바인딩은 <b>참조나 배정 시점</b>에 일어남 → <b>늦은 바인딩(late binding)</b>의 유연성<br>구현: 실매개변수 주소를 계산할 수 있도록 <b>호출자의 참조환경</b>을 함께 전달해야 함" },
    { id: "9-22", type: "desc", star: 1, q: "매개변수 전달은 보통 어떻게 구현되는가? 가장 구현이 단순한 방법은?", a: "대부분 <b>런타임 스택(run-time stack)</b>을 통해 구현<br>값-전달: 값을 스택에 복사 / 결과-전달: 그 반대 / 값-결과: 둘의 조합<br><b>참조-전달이 가장 단순</b>: <b>주소만</b> 스택에 둠 (리터럴은 리터럴의 주소, 식은 평가 코드 생성. 피호출자가 리터럴·식을 바꾸지 못하게 해야 함)" },
    { id: "9-23", type: "cmp", star: 2, q: "주요 언어(C, C++, Java, C#, PHP, Perl, Python/Ruby)의 매개변수 전달 방법은?", a: "C: <b>값-전달</b>, 참조-전달은 <b>포인터</b>를 매개변수로<br>C++: <b>참조 타입(reference type)</b>으로 참조-전달<br>Java: <b>모든 매개변수 값-전달</b> (객체는 참조가 전달)<br>C#: 기본 값-전달, 참조-전달은 형식·실매개변수 <b>모두 ref</b>, 출력 모드는 <b>out</b><br>PHP: 형식 또는 실매개변수에 <b>&amp;</b><br>Perl: 모든 실매개변수가 배열 <b>@_</b>에<br>Python·Ruby: <b>배정-전달(pass-by-assignment)</b><br>예(Python): <code>plus_1(a)</code>에서 <code>x = x + 1</code>은 a(10)를 못 바꿈, 리스트 원소 변경은 반영됨 ([1,2,3,4] → [2,3,4,5])" },
    { id: "9-24", type: "cmp", star: 2, q: "매개변수 타입 검사(type checking)를 언어별로 정리하시오. 원래 C와 C89의 차이는?", a: "FORTRAN 77, <b>원래 C</b>: 타입 검사 <b>없음</b><br>Pascal, Java: <b>항상</b> 요구<br>ANSI C(C89), C++: <b>사용자가 선택</b> — 프로토타입 형식이면 검사(필요 시 강제 변환), 옛날 형식이면 검사 X<br>Perl, JavaScript, PHP: 요구하지 않음<br>Python, Ruby: 변수에 타입이 없어(객체에 있음) <b>불가능</b>" },
    { id: "9-25", type: "desc", star: 1, q: "다차원 배열을 매개변수로 전달할 때의 문제는? C/C++와 Java/C#의 해결은? 매개변수 전달 설계의 두 고려사항은?", a: "부프로그램이 따로 컴파일되면, 컴파일러가 <b>저장 사상 함수(storage mapping function)</b>를 만들기 위해 배열 크기를 알아야 함<br>C/C++: <b>첫 번째 첨자를 제외한 모든 크기</b>를 명시 (<code>int matrix[][10]</code>) → 유연한 부프로그램 작성 불가. 해결: 포인터 + 차원 크기를 매개변수로<br>Java/C#: 배열이 객체, <b>length / Length</b> 상수를 가짐<br>설계 고려: <b>효율성</b> vs <b>단방향/양방향 전달</b> (서로 충돌)" },
    { id: "9-26", type: "desc", star: 2, q: "부프로그램 이름이 매개변수로 전달될 때 생기는 두 가지 문제는?", a: "① 매개변수 <b>타입 검사</b>를 하는가?<br>② 매개변수로 전달된 부프로그램을 실행할 때 올바른 <b>참조환경(referencing environment)</b>은 무엇인가? → 피상/심층/특이 바인딩" },
    { id: "9-27", type: "cmp", star: 3, exam: true, q: "부프로그램을 매개변수로 가질 때, 전달된 부프로그램 실행에 사용되는 참조환경의 세 가지 선택인 피상 바인딩(shallow binding), 심층 바인딩(deep binding), 특이 바인딩(ad hoc binding)을 서술하시오.", kw: ["실행시키는 호출문", "정의된 곳", "전달한 호출문"], a: "<b>피상 바인딩</b>: 전달된 부프로그램을 <b>실행시키는(enact) 호출문</b>의 환경 — <b>동적 영역</b> 언어에 자연스러움<br><b>심층 바인딩</b>: 전달된 부프로그램이 <b>정의된(definition) 곳</b>의 환경 — <b>정적 영역</b> 언어에 자연스러움<br><b>특이 바인딩</b>: 그 부프로그램을 <b>매개변수로 전달한 호출문</b>의 환경" },
    { id: "9-28", type: "code", star: 3, exam: true, q: `sub1이 sub3을, sub3이 sub4에 sub2를 전달하고, sub4에서 sub2가 호출된다. 피상/심층/특이 바인딩에 따른 alert(x)의 값은? (21기출은 fun1~fun4)<pre>function sub1() {
  var x;
  function sub2() { alert(x); }
  function sub3() { var x; x = 3; sub4(sub2); }
  function sub4(subx) { var x; x = 4; subx(); }
  x = 1;
  sub3();
}</pre>`, a: "<b>피상 바인딩: 4</b> — sub2를 실행시키는 호출문(subx())이 있는 <b>sub4</b>의 환경<br><b>심층 바인딩: 1</b> — sub2가 정의된 <b>sub1</b>의 환경<br><b>특이 바인딩: 3</b> — sub2를 매개변수로 전달한 호출문(sub4(sub2))이 있는 <b>sub3</b>의 환경" },
    { id: "9-29", type: "desc", star: 2, q: "부프로그램 간접 호출(calling subprograms indirectly)은 언제 발생하는가? 흔한 용도와 언어별 방법은?", a: "호출할 부프로그램을 <b>실행 시간까지 알 수 없을 때</b>. 실행 중 미리 설정된 <b>포인터, 대리자(delegate), 람다</b>를 통해 호출<br>용도: <b>GUI 이벤트 처리</b>(버튼 클릭 등), <b>콜백(callback)</b><br>C/C++: <b>함수 포인터</b> <code>float (*pfun)(float, int);</code> / C++: <code>std::function</code>과 <b>람다(익명 함수)</b> / Python: 함수 변수 <code>say_hi = greet</code>" },
    { id: "9-30", type: "term", star: 2, q: "C#에서 메서드 포인터를 구현하는 객체는? 둘 이상의 주소를 저장하는 것은?", a: "<b>대리자 (delegate, 위임자)</b> — <code>public delegate int Change(int x);</code> → int를 받아 int를 반환하는 어떤 메서드로도 인스턴스화 가능<br>둘 이상의 주소 저장: <b>다중 대리자 (multicast delegate)</b>" },
    { id: "9-31", type: "desc", star: 2, q: "함수의 설계 문제 3가지와 언어별 답은?", a: "① <b>부작용 허용?</b> → 줄이려면 매개변수를 항상 <b>in 모드</b>로 (Ada)<br>② <b>반환 타입?</b> → C: <b>배열·함수 제외</b> 모든 타입 / C++: C + 사용자 정의 타입 / Java·C#: 모든 타입 (메서드는 타입이 아니라 반환 X) / Python·Ruby: 메서드가 <b>일급 객체</b>라 반환 가능<br>③ <b>반환 값 개수?</b> → <b>Ruby, Lua는 여러 개</b> / Python은 <b>정확히 한 객체</b>(주로 튜플)" },
    { id: "9-32", type: "term", star: 2, q: "같은 참조환경에서 다른 부프로그램과 같은 이름을 갖는 부프로그램은? 조건과 호출 의미 결정 방법은?", a: "<b>중복 부프로그램 (overloaded subprogram)</b><br>각 버전은 <b>고유한 프로토콜(unique protocol)</b>을 가져야 함<br>호출의 의미는 <b>실매개변수 목록</b> (및 경우에 따라 <b>반환 타입</b>)으로 결정<br>주의: <code>void fun(float b = 0.0); void fun();</code> → <code>fun();</code>은 <b>모호(ambiguous)</b> → 컴파일 오류" },
    { id: "9-33", type: "cmp", star: 3, q: "다형성(polymorphism)의 세 가지 주요 종류를 서술하시오.", kw: ["ad hoc = 중복", "부타입 = T와 부타입 S", "매개변수 = 포괄형 매개변수"], a: "<b>ad hoc 다형성</b>: <b>중복 부프로그램</b>으로 제공. 부프로그램마다 코드가 다르고 컴파일러는 완전히 다른 함수로 취급<br><b>부타입 다형성(subtype polymorphism)</b>: 타입 T의 객체뿐 아니라 T의 <b>부타입 S</b>에 속한 객체에서도 올바르게 동작 (예: Shape의 area()를 Circle, Rect에 가상 호출)<br><b>매개변수 다형성(parametric polymorphism)</b>: <b>포괄형 매개변수</b>로 <b>어떤 타입에도 같은 코드</b> 실행 (포괄형 부프로그램)" },
    { id: "9-34", type: "desc", star: 3, exam: true, q: "매개변수 다형성(parametric polymorphism)에 대해서 서술하시오. 포괄형 부프로그램(generic subprogram)이란?", kw: ["포괄형 매개변수", "어떤 타입에도 같은 코드", "C++ 템플릿, 제네릭"], a: "부프로그램의 매개변수 타입을 서술하는 타입 식에 쓰이는 <b>포괄형 매개변수(generic parameter)</b>를 받는 부프로그램이 제공하는 다형성. <b>어떤 타입에 대해서도 같은 코드</b>를 실행할 수 있게 함. 인스턴스화마다 <b>다른 포괄형 매개변수</b>를 주면 <b>다른 타입의 매개변수</b>를 받는 부프로그램이 만들어짐<br>이런 부프로그램 = <b>포괄형 부프로그램(generic subprogram)</b>: 다른 활성화에서 다른 타입의 매개변수를 받음<br>예: <b>C++ 템플릿</b>, <b>C#·Java·Delphi 제네릭</b>" },
    { id: "9-35", type: "code", star: 2, q: "C++ 템플릿 함수(template function)는 언제 인스턴스화되는가?<pre>template &lt;class Type&gt;\nType max(Type first, Type second) {\n  return first &gt; second ? first : second;\n}</pre>", a: "부프로그램이 <b>호출에서 이름이 쓰일 때</b> 또는 <b><code>&amp;</code> 연산자로 주소가 취해질 때</b> 묵시적으로(implicitly) 버전이 생성됨<br>포괄형 부프로그램 앞에는 포괄형 변수(타입 이름 또는 클래스 이름)를 나열한 <b>template 절</b>이 옴" },
    { id: "9-36", type: "term", star: 1, q: "사용자가 연산자를 중복(overload)할 수 있는 언어는? Python에서 <code>x + y</code>는 어떻게 계산되나?", a: "<b>Ada, C++, Python, Ruby</b><br>Python: <code>x.__add__(y)</code> — 특수 메서드 <code>__add__</code>를 정의 (<code>__sub__</code>, <code>__mul__</code>, <code>__eq__</code>, <code>__lt__</code> 등)" },
    { id: "9-37", type: "term", star: 3, exam: true, q: "부프로그램과 부프로그램이 정의된 참조 환경을 의미하는 것을 무엇이라고 하는가?", a: "<b>클로저 (closure)</b><br>예: JS <code>makeAdder</code>가 반환하는 익명 함수, Python <code>make_counter</code>가 반환하는 <code>increment</code>" },
    { id: "9-38", type: "desc", star: 2, q: "클로저가 필요한 경우(유용하게 만드는 언어 특성)는? 무제한 존속기간(unlimited extent)이란?", a: "필요: 부프로그램이 <b>중첩 영역(nesting scopes)의 변수에 접근</b>할 수 있고, <b>프로그램 어디서든 호출</b>될 수 있을 때만 (정적 영역 + 중첩 부프로그램 + 부프로그램을 매개변수/반환값으로). 중첩 부프로그램이 없는 정적 영역 언어는 불필요<br><b>무제한 존속기간</b>: 변수의 존속기간이 <b>프로그램 전체</b>인 것. 둘러싼 부프로그램이 끝나 원래는 사라졌을 비지역 변수에 접근해야 하므로 필요 → 보통 <b>힙-동적</b>" },
    { id: "9-39", type: "code", star: 2, q: `출력은? 클로저는 무엇인가?<pre>function makeAdder(x) {
  return function(y) { return x + y; }
}
var add10 = makeAdder(10);
var add5 = makeAdder(5);
add10(20);  add5(20);</pre>`, a: "<b>add10(20) = 30</b>, <b>add5(20) = 25</b><br>클로저 = makeAdder가 반환한 <b>익명 함수</b>. makeAdder가 끝난 뒤에도 정의 당시의 x(10 또는 5)에 접근<br>Python <code>make_counter</code>(nonlocal count) → <code>counter()</code>를 3번 호출하면 <b>1, 2, 3</b>" },
    { id: "9-40", type: "term", star: 2, q: "다중 진입점을 갖고 스스로 그것을 제어하는 부프로그램은? 그 제어 모델과 호출의 이름은?", a: "<b>코루틴 (coroutine)</b> — Lua가 직접 지원<br>제어 모델: <b>대칭적 단위 제어 모델 (symmetric unit control model)</b> — 호출자와 피호출 코루틴이 더 <b>대등한</b> 관계<br>호출 = <b>재개(resume)</b>. 첫 resume은 <b>처음부터</b>, 이후는 <b>마지막으로 실행된 문장 바로 다음</b>부터" },
    { id: "9-41", type: "cmp", star: 3, exam: true, q: "코루틴(coroutine)이 전통적인 부프로그램과 어느 면에서 다른지 서술하시오.", kw: ["주종 vs 대칭", "다중 진입점", "resume", "상태 유지(과거 민감)"], a: "① 전통적 부프로그램은 호출자-피호출자가 <b>주종(master-slave) 관계</b>지만, 코루틴은 <b>대등</b>함 → <b>대칭적 단위 제어 모델</b><br>② 전통적 부프로그램은 <b>단일 진입점</b>, 코루틴은 <b>다중 진입점</b>을 갖고 <b>스스로 제어</b><br>③ 코루틴은 활성화 사이에 <b>상태를 유지</b> → <b>과거 민감</b>(정적 지역변수). 두 번째 실행부터는 처음이 아닌 곳(마지막 실행 문장 다음)에서 시작 → 호출을 <b>resume</b>이라 부름<br>④ 코루틴은 서로를 반복해서 resume → <b>의사-동시(quasi-concurrent)</b> 실행" },
    { id: "9-42", type: "desc", star: 2, q: "코루틴의 의사-동시(quasi-concurrent) 실행이란? 코루틴은 누가 생성하나? Python의 무엇이 코루틴의 한 형태인가?", a: "코루틴들의 실행이 <b>교차(interleaved)되지만 겹치지(overlapped) 않음</b> (서로를 반복적으로 resume, 무한히 가능)<br>생성: 코루틴이 아닌 <b>마스터 단위(master unit)</b>라는 프로그램 단위가 생성<br>Python <b>제너레이터(generator)</b>: yield로 값을 내고 상태를 유지하며 실행을 멈춤 → 코루틴의 한 형태" }
  ]
});
