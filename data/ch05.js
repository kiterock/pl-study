CHAPTERS.push({
  id: "ch05",
  short: "5장 Scope",
  title: "5장 (후반) 영역 · 참조환경 · 이름상수",
  readMin: 8,
  summary: `
<h3><span class="s3">★★★</span> 영역 (Scope)</h3>
<ul>
<li><b>영역(scope)</b>: 변수가 <b>가시적인(visible) 문장들의 범위</b></li>
<li><b>지역변수(local variable)</b>: 그 단위 안에서 <b>선언된</b> 변수 / <b>비지역변수(nonlocal variable)</b>: 그 단위에서 <b>보이지만 선언되지 않은</b> 변수</li>
<li><b>전역변수(global variable)</b>: 비지역변수의 특수한 범주</li>
</ul>

<h3><span class="s3">★★★</span> 정적 영역 vs 동적 영역 (Static Scope vs Dynamic Scope)</h3>
<table>
<tr><th></th><th>정적 영역 (static scope)</th><th>동적 영역 (dynamic scope)</th></tr>
<tr><td>기준</td><td><b>프로그램 텍스트</b> (공간적)</td><td><b>부프로그램 호출 순서</b> (시간적)</td></tr>
<tr><td>탐색</td><td>지역 → 점점 더 큰 <b>둘러싼(enclosing) 영역</b> 순으로 선언 탐색</td><td><b>호출 체인을 거꾸로</b> 따라가며 선언 탐색</td></tr>
<tr><td>장점</td><td>대부분 잘 동작, 정적 타입 검사 가능</td><td><b>편리성(convenience)</b></td></tr>
<tr><td>단점</td><td>① 너무 많은 접근이 허용됨<br>② 프로그램이 진화하면 초기 구조가 무너지고 변수·부프로그램이 전역화되는 경향</td><td>① 실행 중인 부프로그램의 변수가 <b>그것이 호출한 모든 부프로그램에 보임</b><br>② <b>정적 타입 검사 불가</b><br>③ <b>가독성 나쁨</b></td></tr>
</table>
<ul>
<li><b>정적 조상(static ancestors)</b>: 어떤 영역을 둘러싼 정적 영역들 / <b>정적 부모(static parent)</b>: 가장 가까운 정적 조상</li>
<li><b>동적 조상(dynamic ancestor)</b>: 호출 순서상 자신을 (직·간접) 호출한 부프로그램</li>
</ul>
<pre>function big() {
  function sub1() { var x = 7; sub2(); }
  function sub2() { var y = x; }   // ← 이 x는?
  var x = 3;
  sub1();
}</pre>
<p>정적 영역: sub2의 x = <b>big의 x (3)</b> / 동적 영역: big→sub1→sub2 호출이므로 <b>sub1의 x (7)</b></p>

<h3>★★ 블록 (Blocks) · let 구문 (let Construct) · 선언 순서 (Declaration Order)</h3>
<ul>
<li><b>블록(block)</b>: 프로그램 단위 <b>내부에 정적 영역을 만드는 방법</b> (ALGOL 60에서 시작). C/C++는 중첩 블록에서 같은 이름 재선언 허용, <b>Java·C#은 불허</b>(오류 유발 위험)</li>
<li><b>let 구문(let construct)</b>(함수형): 두 부분 — ① 이름을 값에 바인딩 ② 그 이름을 사용</li>
<li>선언 순서(declaration order): C99·C++·Java는 <b>선언 지점부터 블록 끝</b>까지, C#은 <b>블록 전체</b>. for 문에서 선언한 변수는 for 구문 안에서만</li>
<li>Python: 전역변수는 함수에서 참조는 가능하지만 <b>대입하려면 global 선언</b> 필요</li>
</ul>

<h3>★★ 영역 vs 존속기간 (scope vs lifetime)</h3>
<ul><li>서로 다른 개념. 예: C 함수 안의 <b>static 변수</b> → 영역은 그 함수(지역), 존속기간은 <b>프로그램 전체</b></li></ul>

<h3><span class="s3">★★★</span> 참조환경 (Referencing Environment)</h3>
<ul>
<li>어떤 문장의 참조환경 = 그 문장에서 <b>가시적인 모든 이름들의 모임</b></li>
<li>정적 영역 언어: <b>지역변수 + 둘러싼 모든 영역의 가시적 변수</b></li>
<li>동적 영역 언어: <b>지역변수 + 모든 활성(active) 부프로그램의 가시적 변수</b></li>
<li><b>활성(active)</b> 부프로그램: 실행이 <b>시작되었지만 아직 종료되지 않은</b> 부프로그램</li>
</ul>

<h3><span class="s3">★★★</span> 이름 상수 (Named Constant)</h3>
<ul>
<li>정의: <b>저장공간에 바인딩될 때 단 한 번만 값에 바인딩되는 변수</b></li>
<li>장점: <b>가독성(readability)</b>과 <b>수정 용이성(modifiability)</b> / 프로그램을 매개변수화하는 데 사용</li>
<li>값 바인딩이 정적이면 <b>명시 상수(manifest constant)</b>. C#: <code>const</code>=컴파일 시간, <code>readonly</code>=동적 바인딩</li>
</ul>`,
  cards: [
    { id: "5-1", type: "term", star: 3, q: "변수가 가시적인(visible) 문장들의 범위를 무엇이라 하는가?", a: "<b>영역 (scope)</b>" },
    { id: "5-2", type: "cmp", star: 2, q: "지역변수(local variable)와 비지역변수(nonlocal variable)를 구분하시오. 전역변수(global variable)는 어디에 속하는가?", a: "지역변수(local): 그 프로그램 단위 안에서 <b>선언된</b> 변수<br>비지역변수(nonlocal): 그 단위에서 <b>보이지만 선언되지는 않은</b> 변수<br>전역변수는 <b>비지역변수의 특수한 범주</b>" },
    { id: "5-3", type: "desc", star: 3, q: "정적 영역(static scope)을 설명하고, 비지역 변수 참조가 선언과 연결되는 방법을 쓰시오.", kw: ["프로그램 텍스트 기반", "지역 → 둘러싼 영역 순 탐색"], a: "프로그램 <b>텍스트(구조)</b>에 기반한 영역 규칙. 이름 참조를 만나면 먼저 <b>지역</b>에서 선언을 찾고, 없으면 점점 더 큰 <b>둘러싼(enclosing) 정적 영역</b> 순으로 선언을 찾을 때까지 탐색한다." },
    { id: "5-4", type: "term", star: 2, q: "정적 조상(static ancestors), 정적 부모(static parent), 동적 조상(dynamic ancestors)을 각각 정의하시오.", a: "정적 조상: 특정 영역을 <b>둘러싸는</b> 정적 영역들<br>정적 부모: 가장 가까운 정적 조상<br>동적 조상: <b>호출 순서상</b> 그 부프로그램을 (직·간접적으로) 호출한 부프로그램들" },
    { id: "5-5", type: "desc", star: 2, q: "정적 영역(static scope)의 일반적인 문제점(평가)은?", a: "① 대부분의 경우 <b>너무 많은 접근이 가능</b>하다.<br>② 프로그램이 발전하면서 초기 구조가 깨지고, 지역변수가 <b>전역</b>이 되며 부프로그램도 중첩되기보다 전역으로 옮겨가는 경향이 있다." },
    { id: "5-6", type: "desc", star: 3, q: "동적 영역(dynamic scope)을 설명하시오.", kw: ["호출 순서 기반(시간적)", "호출 체인 역탐색"], a: "프로그램 텍스트 배치가 아니라 <b>부프로그램들의 호출 순서</b>에 기반한 영역 규칙(공간적이 아니라 시간적). 변수 참조는 현재 지점까지 실행을 이끈 <b>호출 체인을 거꾸로</b> 탐색하여 선언과 연결된다." },
    { id: "5-7", type: "cmp", star: 3, q: "동적 영역(dynamic scope)의 장점 1개와 단점 3개를 쓰시오.", a: "장점: <b>편리성(convenience)</b><br>단점: ① 부프로그램 실행 중 그 변수들이 <b>그것이 호출하는 모든 부프로그램에게 보임</b>(신뢰성↓) ② <b>정적 타입 검사 불가</b> ③ <b>가독성(readability) 저하</b> (변수의 타입/선언을 정적으로 알 수 없음)" },
    { id: "5-8", type: "code", star: 3, q: `big이 sub1을, sub1이 sub2를 호출한다. sub2의 x는 정적 영역/동적 영역에서 각각 어느 x인가?<pre>function big() {
  function sub1() { var x = 7; sub2(); }
  function sub2() { var y = x; }
  var x = 3;
  sub1();
}</pre>`, a: "정적 영역: sub2의 정적 부모는 big → <b>big의 x (3)</b><br>동적 영역: 호출 체인 sub2 ← sub1 ← big에서 가장 최근 선언 → <b>sub1의 x (7)</b>" },
    { id: "5-9", type: "term", star: 2, q: "프로그램 단위 내부에 정적 영역을 만드는 방법(ALGOL 60에서 도입)은? C와 Java에서 차이는?", a: "<b>블록 (block)</b><br>C/C++: 중첩 블록에서 바깥 변수와 같은 이름 재선언 <b>허용</b> / Java·C#: 오류 유발 위험 때문에 <b>불허</b>" },
    { id: "5-10", type: "desc", star: 1, q: "함수형 언어의 let 구문(let construct)의 목적과 구성은?", a: "이름에 값을 바인딩하고 그 이름을 사용하는 지역 영역을 만든다. 두 부분: ① 이름을 값(식)에 <b>바인딩</b> ② 첫 부분에서 정의된 이름을 <b>사용</b>하는 식" },
    { id: "5-11", type: "cmp", star: 1, q: "블록 안 중간에 선언된 지역변수의 영역: C99/C++/Java vs C#?", a: "C99·C++·Java: <b>선언 지점부터 블록 끝까지</b><br>C#: 선언 위치와 무관하게 <b>블록 전체</b><br>(어느 쪽이든 사용 전에 선언은 되어 있어야 함)" },
    { id: "5-12", type: "desc", star: 2, q: "영역(scope)과 존속기간(lifetime)이 다르다는 것을 예를 들어 설명하시오.", a: "둘은 관련 있지만 다른 개념이다. 예: C/C++ 함수 안에 선언된 <b>static 변수</b>는 영역은 그 함수 안(지역)이지만, 존속기간은 <b>프로그램 실행 전체</b>이다. (또는 compute 안의 sum은 printheader 실행 중에 영역 밖이지만 여전히 살아 있다.)" },
    { id: "5-13", type: "term", star: 3, q: "어떤 문장에서 가시적인 모든 이름들의 모임을 무엇이라 하는가? 정적/동적 영역 언어에서 각각 무엇으로 구성되는가?", kw: ["참조환경"], a: "<b>참조환경 (referencing environment)</b><br>정적 영역: <b>지역변수 + 둘러싼 모든 영역의 가시적 변수</b><br>동적 영역: <b>지역변수 + 모든 활성 부프로그램의 가시적 변수</b>" },
    { id: "5-14", type: "term", star: 2, q: "부프로그램이 '활성(active)'이라는 것은 무슨 뜻인가?", a: "실행이 <b>시작되었지만 아직 종료되지 않은</b> 상태" },
    { id: "5-15", type: "code", star: 2, q: `동적 영역 언어. main → sub2 → sub1 순으로 호출되었다. sub1 안에서의 참조환경(referencing environment)은?<pre>void sub1() { int a, b; ... }
void sub2() { int b, c; ... sub1(); }
void main() { int c, d; ... sub2(); }</pre>`, a: "sub1: <b>a, b</b> (sub1의 것), <b>c</b> (sub2의 것), <b>d</b> (main의 것)<br>※ sub2의 b, main의 c는 가려짐(hidden)<br>참고 — sub2 안: b, c (sub2), d (main) / main 안: c, d" },
    { id: "5-16", type: "term", star: 3, q: "저장공간에 바인딩될 때 단 한 번만 값에 바인딩되는 변수는? 장점 2가지는?", kw: ["이름 상수", "가독성", "수정 용이성"], a: "<b>이름 상수 (named constant)</b><br>장점: <b>가독성(readability)</b>, <b>수정 용이성(modifiability)</b> — 프로그램을 매개변수화하는 데 사용 (예: 배열 크기 100을 상수로)" },
    { id: "5-17", type: "cmp", star: 1, q: "C#의 const와 readonly 이름 상수의 차이는? 정적으로 값이 바인딩된 이름 상수를 뭐라 부르나?", a: "const: 값이 <b>컴파일 시간</b>에 바인딩 / readonly: 값이 <b>동적으로</b> 바인딩<br>정적 바인딩 이름 상수 = <b>명시 상수(manifest constant)</b>" },
    { id: "5-18", type: "code", star: 1, q: `Python에서 실행 결과는?<pre>day = "Monday"
def tester():
    print("The global day is:", day)
    day = "Tuesday"
tester()</pre>`, a: "<b>오류</b>(UnboundLocalError). 함수 안에서 day에 대입하므로 day는 지역변수가 되고, 대입 전에 참조했기 때문. 전역변수에 대입하려면 함수 안에서 <code>global day</code> 선언이 필요하다." }
  ]
});
