CHAPTERS.push({
  id: "ch10",
  short: "10장 부프로그램 구현",
  title: "10장 부프로그램 구현 (Implementing Subprograms)",
  readMin: 12,
  summary: `
<h3>★★ 호출과 복귀의 일반 의미 (General Semantics of Calls and Returns)</h3>
<ul>
<li><b>부프로그램 연결(subprogram linkage)</b>: 언어의 부프로그램 <b>호출(call)과 복귀(return) 연산</b>을 합친 것</li>
<li><b>호출</b>: ① 지역변수 저장공간 할당 ② 변수를 저장공간에 바인딩 ③ 호출자의 <b>실행 상태 저장</b>(레지스터, CPU 상태 비트, <b>환경 포인터 EP</b>) ④ <b>매개변수와 복귀 주소</b> 전달 ⑤ 피호출자로 <b>제어 이전</b></li>
<li><b>복귀</b>: ① <b>out/inout 매개변수 값</b>과 함수 반환값을 돌려줌 ② 스택-동적 지역변수 해제 ③ 호출자의 실행 상태 <b>복원</b> ④ 호출자로 제어 복귀</li>
</ul>

<h3><span class="s3">★★★</span> "단순" 부프로그램 ("Simple" Subprograms)</h3>
<ul>
<li>정의: <b>중첩될 수 없고</b>, <b>모든 지역변수가 정적(static)</b>인 부프로그램 → <b>재귀 지원 X</b> (한 번에 하나의 활성 버전만)</li>
<li>연결에 필요한 저장공간: <b>호출자 상태 정보, 매개변수, 복귀 주소, 함수 반환값, 임시값(temporaries)</b></li>
<li>피호출자의 연결 동작 시점 2가지: <b>프롤로그(prologue)</b> = 실행 <b>시작</b> 시 / <b>에필로그(epilogue)</b> = 실행 <b>끝</b>에. 단순 부프로그램은 모두 끝에 → 프롤로그 불필요</li>
<li>두 부분: <b>코드(code)</b> (상수) + <b>비코드 부분(non-code part)</b> (지역변수·데이터, 변경 가능). 둘 다 <b>고정 크기</b></li>
<li>AR 내용: <b>지역변수, 매개변수, 복귀 주소</b>. 고정 크기 → <b>정적 할당</b> 가능</li>
<li><b>링커(linker)</b>: OS의 일부. 번역된 부프로그램 파일을 찾아 메모리에 적재하고, 호출의 <b>목표 주소를 부프로그램 진입 주소로</b> 설정</li>
</ul>
<table>
<tr><th>용어</th><th>정의</th></tr>
<tr><td><b>활성화 레코드(activation record, AR)</b></td><td>실행 중인 부프로그램의 <b>비코드 부분의 형식(format, layout)</b></td></tr>
<tr><td><b>활성화 레코드 인스턴스(activation record instance, ARI)</b></td><td>AR의 <b>구체적인 예</b> — 특정 부프로그램 활성화에 대한 <b>실제 데이터의 모음</b></td></tr>
</table>

<h3><span class="s3">★★★</span> 스택-동적 지역변수를 갖는 부프로그램 (Stack-Dynamic Local Variables)</h3>
<ul>
<li>단순 부프로그램보다 <b>어려운 이유 2가지</b>: ① 컴파일러가 지역변수의 <b>묵시적 할당·해제 코드</b>를 생성해야 함 ② <b>재귀(recursion)</b> 지원 → 한 부프로그램의 <b>여러 활성화가 동시에</b> 존재 가능 (메모리 크기만큼)</li>
<li>AR <b>형식은 정적</b>이지만 <b>크기는 동적</b>일 수 있음. ARI는 호출 시 <b>런타임 스택(run-time stack)</b>에 동적으로 생성</li>
<li>일반적 AR (아래→위): <b>복귀 주소(return address) → 동적 링크(dynamic link) → 매개변수(parameters) → 지역변수(local variables)</b></li>
<li>복귀 주소·동적 링크·매개변수가 <b>맨 아래</b>인 이유: <b>호출자가 ARI에 넣기 때문에 먼저 와야</b> 함</li>
<li><b>복귀 주소</b>: 호출자 코드에서 <b>호출 다음 명령어</b>를 가리키는 포인터</li>
<li><b>동적 링크</b>: <b>호출자 ARI의 base</b>를 가리키는 포인터. 정적 영역 언어 — 역순 <b>호출 순서 추적(traceback)</b> 정보 / 동적 영역 언어 — <b>비지역 변수 접근</b>에 사용</li>
<li><b>동적 체인(dynamic chain, call chain)</b>: 스택에 있는 동적 링크들의 모음</li>
<li><b>환경 포인터(environment pointer, EP)</b>: 런타임 스택에서 <b>현재 실행 중인 단위의 ARI base</b>를 가리킴. 저장된 EP가 동적 링크가 됨</li>
<li>RISC 기계: 레지스터가 많아 매개변수를 <b>레지스터</b>로 전달하는 경우가 많음</li>
</ul>
<table>
<tr><th>주체</th><th>동작</th></tr>
<tr><td><b>호출자(caller)</b></td><td>ARI 생성 → 실행 상태 저장 → 매개변수 계산·전달 → 복귀 주소 전달 → 제어 이전</td></tr>
<tr><td><b>피호출자 프롤로그</b></td><td>현재 EP를 새 ARI에 <b>동적 링크로 저장</b>, EP를 새 ARI base로 설정 → 지역변수 할당</td></tr>
<tr><td><b>피호출자 에필로그</b></td><td>out/inout 값 이동 → 함수값 이동 → 스택 포인터 = EP − 1, EP = 옛 동적 링크 → 상태 복원 → 제어 복귀</td></tr>
</table>
<pre>int factorial(int n) {          // AR: 함수값 / 매개변수 n / 동적 링크 / 복귀 주소
  if (n &lt;= 1) return 1;
  else return n * factorial(n - 1);
}
value = factorial(3);          // 스택: main ARI, n=3, n=2, n=1 → 1, 2, 6 반환</pre>

<h3><span class="s3">★★★</span> 중첩 부프로그램 · 정적 체인 (Nested Subprograms, Static Chains)</h3>
<ul>
<li>중첩 허용 + 스택-동적: Fortran 95+, Ada, Python, JavaScript, Ruby, Lua. 중첩 불가: <b>C 기반 언어(C, C++, Java, C#)</b></li>
<li><b>비지역 참조 접근 2단계</b>: ① 변수가 할당된 <b>올바른 ARI를 찾기</b> (어려움) ② ARI 안에서 <b>local_offset</b>으로 접근 (쉬움)</li>
<li><b>정적 링크(static link)</b>: ARI에서 <b>정적 부모(static parent)의 ARI 바닥</b>을 가리킴</li>
<li><b>정적 체인(static chain)</b>: ARI들을 연결하는 정적 링크의 체인. ARI를 <b>모든 정적 조상</b>과 연결 → 정적 영역 언어의 비지역 접근 구현</li>
<li><b>static_depth</b>: 정적 영역의 <b>중첩 깊이</b>를 나타내는 정수 (다른 단위에 중첩되지 않은 단위 = 0)</li>
<li><b>chain_offset = nesting_depth</b>: 참조하는 곳의 static_depth − 선언된 영역의 static_depth (= 따라가야 할 <b>링크 수</b>)</li>
<li>변수 참조 표현: <b>(chain_offset, local_offset)</b></li>
<li>유지: 복귀 시 ARI만 제거. <b>호출 시</b> 컴파일러가 피호출자를 선언한 부프로그램과 호출자 사이의 nesting_depth를 계산해 저장</li>
<li><b>문제점 2가지</b>: ① 중첩 깊이가 깊으면 <b>비지역 참조가 느림</b> ② <b>시간이 중요한(time-critical) 코드</b>에 부적합 — 비지역 참조 비용 <b>예측이 어려움</b> (코드 변경 시 깊이·비용 변화)</li>
</ul>
<pre>main → bigsub(a,b,c) → sub2(X; b,e) → sub3(c,e) → sub1(a,d)
지점 1 (sub1: a = b + c)   a=(0,3)  b=(1,4)  c=(1,5)
지점 2 (sub3: e = b + a)   e=(0,4)  b=(1,4)  a=(2,3)
지점 3 (sub2: a = d + e)   a=(1,3)  d=오류(정적 의미 오류)  e=(0,5)</pre>

<h3>★★ 블록 (Blocks)</h3>
<ul>
<li>변수에 대한 <b>사용자 지정 지역 영역</b>. 장점: 다른 곳의 같은 이름 변수와 <b>간섭 없음</b></li>
<li>구현 ① <b>매개변수 없는 부프로그램</b>으로 취급 (항상 같은 위치에서 호출) → 블록마다 AR, 실행마다 인스턴스 생성, 정적 체인 사용</li>
<li>구현 ② 블록 변수에 필요한 <b>최대 저장공간</b>은 정적으로 결정 가능 → AR의 <b>지역변수 뒤에 할당</b>. 오프셋을 정적으로 계산해 지역변수처럼 접근 → <b>더 단순하고 효율적</b></li>
</ul>

<h3><span class="s3">★★★</span> 동적 영역 구현 (Implementing Dynamic Scoping)</h3>
<table>
<tr><th></th><th><b>심층 접근(deep access)</b></th><th><b>피상 접근(shallow access)</b></th></tr>
<tr><td>방법</td><td><b>동적 체인</b>의 ARI들을 가장 최근 것부터 <b>검색</b> (정적 링크 없음)</td><td>지역변수를 <b>중앙</b>에: ① <b>변수 이름마다 별도 스택</b> ② 이름마다 항목을 갖는 <b>중앙 테이블</b></td></tr>
<tr><td>부프로그램 연결</td><td><b>빠름</b></td><td><b>비쌈</b> (변수 스택 유지)</td></tr>
<tr><td>비지역 참조</td><td>먼 비지역 참조는 <b>비쌈</b></td><td><b>훨씬 빠름</b></td></tr>
<tr><td>유리한 경우</td><td>부프로그램 <b>호출이 잦을 때</b></td><td>비지역 <b>참조가 잦을 때</b></td></tr>
</table>
<ul>
<li>심층 접근 vs 정적 체인 <b>차이 2가지</b>: ① 검색할 체인 길이를 <b>컴파일 시간에 알 수 없음</b> → 더 느림 ② ARI에 <b>변수 이름을 저장</b>해야 함 (정적 영역은 (chain_offset, local_offset)이라 이름 불필요)</li>
<li>심층/피상 <b>접근</b>은 심층/피상 <b>바인딩</b>(9장)과 <b>무관</b>: 바인딩은 <b>의미가 달라지지만</b>, 접근은 구현 방법일 뿐 <b>의미는 같음</b></li>
</ul>
<pre>main(v, u) → sub1(v, w) → sub1(v, w) → sub2(w, x) → sub3(x, z)
sub3에서 x = u + v;
심층 접근: x → sub3 지역 / v → 가장 최근 sub1 / u → main까지 검색
피상 접근 스택(top이 오른쪽):
  u: main   v: main sub1 sub1   w: sub1 sub1 sub2   x: sub2 sub3   z: sub3</pre>`,
  cards: [
    { id: "10-1", type: "term", star: 2, q: "언어의 부프로그램 호출과 복귀 연산을 합쳐서 무엇이라 하는가?", a: "<b>부프로그램 연결 (subprogram linkage)</b>" },
    { id: "10-2", type: "desc", star: 2, q: "부프로그램 호출(call)의 일반 의미(general semantics) 5가지와 복귀(return)의 일반 의미 4가지는?", a: "<b>호출</b>: ① 지역변수 저장공간 <b>할당</b> ② 변수를 저장공간에 <b>바인딩</b> ③ 호출자의 <b>실행 상태 저장</b> (레지스터 값, CPU 상태 비트, <b>EP</b>) ④ <b>매개변수와 복귀 주소</b> 전달 ⑤ 피호출자로 <b>제어 이전</b><br><b>복귀</b>: ① <b>out/inout 매개변수 값</b>(+ 함수면 반환값)을 돌려줌 ② 스택-동적 지역변수 <b>해제</b> ③ 호출자의 실행 상태 <b>복원</b> ④ 호출자로 <b>제어 복귀</b>" },
    { id: "10-3", type: "term", star: 3, q: "이 장에서 사용한 \"단순\" 부프로그램(\"simple\" subprogram)의 정의는? 단순 부프로그램은 재귀를 지원하나?", kw: ["중첩 X", "모든 지역변수 정적", "재귀 X"], a: "<b>중첩될 수 없고(cannot be nested)</b>, <b>모든 지역변수가 정적(static)</b>인 부프로그램<br>재귀 <b>지원 X</b> → 한 번에 한 부프로그램의 활성 버전은 <b>하나뿐</b>, AR이 고정 크기라 <b>정적 할당</b> 가능<br>단순 부프로그램 AR 내용: <b>지역변수, 매개변수, 복귀 주소</b>" },
    { id: "10-4", type: "desc", star: 1, q: "호출자와 피호출자 중 누가 실행 상태 정보(execution status)를 저장하는가?", a: "교재: <b>둘 다 가능 (either)</b> — 호출자 상태 저장과 복원은 호출자·피호출자 어느 쪽이든 할 수 있음<br>(슬라이드의 스택-동적 구현 동작에서는 <b>호출자 동작</b>으로 분류: ARI 생성 → <b>실행 상태 저장</b> → 매개변수 → 복귀 주소 → 제어 이전)" },
    { id: "10-5", type: "desc", star: 2, q: "부프로그램 연결(호출과 복귀 동작)을 위해 저장해야 하는 것은?", kw: ["상태 정보", "매개변수", "복귀 주소", "반환값", "임시값"], a: "① 호출자의 <b>상태 정보(status information)</b><br>② <b>매개변수(parameters)</b><br>③ <b>복귀 주소(return address)</b><br>④ 함수의 <b>반환값(return value)</b><br>⑤ 부프로그램 코드가 쓰는 <b>임시값(temporaries)</b>" },
    { id: "10-6", type: "term", star: 2, q: "피호출자의 연결 동작이 일어나는 두 시점을 각각 무엇이라 하는가?", a: "<b>프롤로그 (prologue)</b>: 실행 <b>시작</b> 시의 연결 동작<br><b>에필로그 (epilogue)</b>: 실행 <b>끝</b>의 연결 동작<br>단순 부프로그램은 피호출자 연결 동작이 모두 끝에 일어나 <b>프롤로그 불필요</b>" },
    { id: "10-7", type: "term", star: 1, q: "링커(linker)의 임무는?", a: "OS의 일부. 주 프로그램이 참조하는 <b>번역된 부프로그램 파일을 찾아 메모리에 적재</b>하고, 그 부프로그램들에 대한 모든 <b>호출의 목표 주소를 부프로그램의 진입 주소로 설정</b><br>(loader, linker/loader, link editor라고도 함)" },
    { id: "10-8", type: "cmp", star: 3, q: "활성화 레코드(activation record, AR)와 활성화 레코드 인스턴스(activation record instance, ARI)의 차이는?", kw: ["비코드 부분의 형식", "구체적인 예(실제 데이터)"], a: "<b>AR</b>: 실행 중인 부프로그램의 <b>비코드 부분(non-code part)의 형식(format, layout)</b><br><b>ARI</b>: AR의 <b>구체적인 예(concrete example)</b> — 특정 부프로그램 활성화에 대한 <b>실제 데이터의 모음</b><br>(부프로그램 = <b>코드(constant)</b> + <b>비코드 부분</b>(지역변수·데이터))" },
    { id: "10-9", type: "desc", star: 3, q: "스택-동적 지역변수를 갖는 부프로그램 구현이 단순 부프로그램 구현보다 어려운 두 가지 이유는?", kw: ["묵시적 할당·해제 코드", "재귀 → 여러 활성화 동시 존재"], a: "① 컴파일러가 지역변수의 <b>묵시적 할당·해제(implicit allocation/deallocation)</b>를 일으키는 코드를 생성해야 함<br>② <b>재귀(recursion)</b>를 지원해야 함 → 한 부프로그램의 <b>여러 활성화가 동시에</b> 존재할 수 있음 (외부 호출 1번 + 재귀 호출 여러 번, 개수는 메모리 크기로만 제한)" },
    { id: "10-10", type: "desc", star: 3, q: "스택-동적 지역변수 언어의 일반적인 AR 구성(아래→위)은? 복귀 주소, 동적 링크, 매개변수가 AR 맨 아래에 놓이는 이유는?", kw: ["복귀 주소-동적 링크-매개변수-지역변수", "호출자가 넣으므로 먼저"], a: "아래→위: <b>복귀 주소 → 동적 링크 → 매개변수 → 지역변수</b> (top)<br>이유: 이 셋은 <b>호출자(caller)가 ARI에 넣기</b> 때문에 <b>먼저(first)</b> 와야 함 (지역변수는 피호출자 프롤로그에서 할당)<br>AR <b>형식은 정적</b>, <b>크기는 동적</b>일 수 있음. ARI는 호출 시 <b>런타임 스택</b>에 동적으로 생성" },
    { id: "10-11", type: "term", star: 2, q: "복귀 주소(return address)와 동적 링크(dynamic link)를 정의하시오. 동적 링크는 정적/동적 영역 언어에서 각각 어디에 쓰이나?", a: "<b>복귀 주소</b>: 호출자 코드에서 <b>호출 다음 명령어</b>를 가리키는 포인터<br><b>동적 링크</b>: <b>호출자 ARI의 base(바닥)</b>를 가리키는 포인터<br>정적 영역 언어: 런타임 오류 시 역순 호출 순서 <b>추적(traceback)</b> 정보 / 동적 영역 언어: <b>비지역 변수 접근</b>에 사용<br><b>동적 체인(dynamic chain, call chain)</b> = 스택에 있는 동적 링크들의 모음" },
    { id: "10-12", type: "term", star: 2, q: "EP란 무엇이며 그 목적은?", a: "<b>환경 포인터 (environment pointer, EP)</b><br>런타임 스택에서 <b>현재 실행 중인 프로그램 단위의 ARI base</b>를 가리킴 → 매개변수·지역변수 접근의 기준 (오프셋으로 접근)<br>EP의 <b>저장된 버전</b>만 ARI에 <b>동적 링크</b>로 저장됨" },
    { id: "10-13", type: "desc", star: 2, q: "스택-동적 지역변수 언어에서 호출자 동작, 피호출자의 프롤로그 동작, 에필로그 동작은?", a: "<b>호출자</b>: ARI 생성 → 실행 상태 저장 → 매개변수 계산·전달 → 복귀 주소 전달 → 제어 이전<br><b>프롤로그</b>: 현재(옛) <b>EP를 새 ARI에 동적 링크로 저장</b>하고 EP를 새 ARI base로 설정 → 새 ARI에 <b>지역변수 할당</b><br><b>에필로그</b>: out/inout 값을 실매개변수로 이동 → 함수값을 호출자가 접근할 곳에 → <b>스택 포인터 = EP − 1, EP = 옛 동적 링크</b> → 실행 상태 복원 → 제어 복귀" },
    { id: "10-14", type: "term", star: 1, q: "매개변수를 전달할 때 레지스터를 자주 사용하는 기계는? 이유는?", a: "<b>RISC 기계</b> — CISC보다 <b>레지스터가 훨씬 많기</b> 때문" },
    { id: "10-15", type: "code", star: 1, q: `factorial의 AR 형식은? factorial(3) 호출 시 지점 1(세 번째 호출)의 스택에는 ARI가 몇 개인가?<pre>int factorial(int n) {
  &lt;----- 1
  if (n &lt;= 1) return 1;
  else return (n * factorial(n - 1));
}
void main() { int value; value = factorial(3); }</pre>`, a: "AR 형식 (아래→위): <b>복귀 주소 → 동적 링크 → 매개변수 n → 함수값(functional value)</b> (지역변수 없음)<br>스택: <b>main ARI</b>(value=?) + factorial ARI <b>3개</b> (n=3 복귀→main, n=2 복귀→factorial, n=1 복귀→factorial) = 총 4개<br>복귀: 1 → 2×1=2 → 3×2=<b>6</b>" },
    { id: "10-16", type: "term", star: 2, q: "중첩 부프로그램을 허용하지 않는 널리 쓰이는 언어 3개는? 허용하는 언어는?", a: "불허: <b>C, C++, Java</b> (+ C#) — <b>C 기반 언어</b> (정적 영역은 블록으로만 생김)<br>허용(스택-동적 지역변수 + 중첩): Fortran 95+, <b>Ada, Python, JavaScript, Ruby, Lua</b>" },
    { id: "10-17", type: "desc", star: 3, q: "스택-동적 지역변수와 중첩 부프로그램을 갖는 정적 영역 언어에서 비지역 변수를 찾는 두 단계는?", kw: ["올바른 ARI 찾기", "local_offset으로 접근"], a: "① 변수가 할당된 스택 안의 <b>올바른 ARI를 찾음</b> — <b>어려운</b> 부분<br>② 그 ARI 안에서 변수의 <b>local_offset</b>으로 접근 — <b>쉬운</b> 부분<br>(정적 의미 규칙이 참조 시점에 비지역 변수가 스택의 어떤 ARI에 할당되어 있음을 보장. 올바른 선언 = 가장 가깝게 둘러싼 영역부터 찾아 처음 발견된 것)" },
    { id: "10-18", type: "term", star: 3, q: "정적 링크(static link), 정적 체인(static chain), static_depth, nesting_depth(chain_offset)를 정의하시오.", kw: ["정적 부모 ARI 바닥", "정적 링크의 체인", "중첩 깊이", "static_depth 차이 = 링크 수"], a: "<b>정적 링크</b>: 부프로그램 A의 ARI에서 <b>A의 정적 부모 ARI의 바닥</b>을 가리키는 포인터<br><b>정적 체인</b>: ARI들을 연결하는 <b>정적 링크의 체인</b>. ARI를 <b>모든 정적 조상</b>과 연결 → 정적 영역 언어의 비지역 변수 접근 구현<br><b>static_depth</b>: 정적 영역과 연관된 정수로, 그 영역의 <b>중첩 깊이</b> (다른 단위에 중첩되지 않은 단위 = 0)<br><b>chain_offset = nesting_depth</b>: 비지역 참조의 static_depth와 <b>선언된 영역의 static_depth의 차이</b> (= 올바른 ARI까지 따라갈 <b>링크 수</b>)" },
    { id: "10-19", type: "code", star: 2, q: `정적 체인 방법에서 변수 참조는 어떻게 표현되는가? 아래에서 f3이 f1, f2의 변수를 참조할 때 chain_offset은?<pre>def f1():          # static_depth = 0
    def f2():      # static_depth = 1
        def f3():  # static_depth = 2
            ...</pre>`, a: "<b>(chain_offset, local_offset)</b> 쌍 — local_offset은 참조되는 변수의 AR 내 오프셋<br>f3에서 f1의 변수: chain_offset = <b>2</b> (2 − 0)<br>f3에서 f2의 변수: chain_offset = <b>1</b> (2 − 1)" },
    { id: "10-20", type: "code", star: 2, q: `호출 순서: main → bigsub → sub2(7) → sub3 → sub1. 지점 1, 2, 3에서 각 변수 참조의 (chain_offset, local_offset)은? (ARI: 복귀 주소 0, 정적 링크 1, 동적 링크 2, 그다음 매개변수·지역변수)<pre>function bigsub() {
  var a, b, c;
  function sub1() {
    var a, d;
    a = b + c;      // 1
  }
  function sub2(x) {
    var b, e;
    function sub3() {
      var c, e;
      sub1();
      e = b + a;    // 2
    }
    sub3();
    a = d + e;      // 3
  }
  sub2(7);
}</pre>`, a: "지점 1 (sub1): a = <b>(0, 3)</b>, b = <b>(1, 4)</b>, c = <b>(1, 5)</b> — b, c는 bigsub 것<br>지점 2 (sub3): e = <b>(0, 4)</b>, b = <b>(1, 4)</b> (sub2), a = <b>(2, 3)</b> (bigsub)<br>지점 3 (sub2): a = <b>(1, 3)</b>, d = <b>오류</b> (정적 의미 오류, d는 sub1에만), e = <b>(0, 5)</b><br>sub1 완료 후 ARI 제거, <b>동적 링크</b>로 sub3에 복귀" },
    { id: "10-21", type: "desc", star: 1, q: "정적 체인은 어떻게 유지(maintenance)되는가?", a: "호출·복귀마다 수정 필요<br><b>복귀 시</b>: ARI만 스택에서 제거, 다른 동작 없음<br><b>호출 시</b>: 컴파일러가 피호출 부프로그램을 <b>선언한 부프로그램</b>을 결정 → 호출자와 그 선언 부프로그램 사이의 <b>nesting_depth(chain_offset)</b>를 계산해 저장 → 실행 중 호출이 이를 사용" },
    { id: "10-22", type: "desc", star: 3, q: "정적 체인(static chain) 방법의 두 가지 잠재적 문제는?", kw: ["깊으면 느림", "time-critical 부적합(비용 예측 어려움)"], a: "① 중첩 깊이가 크면 <b>비지역 참조가 느림</b><br>② <b>시간이 중요한(time-critical) 코드</b>에 부적합 — 비지역 참조 <b>비용을 예측하기 어려움</b> (코드 변경으로 중첩 깊이가 바뀌면 비용도 바뀜)" },
    { id: "10-23", type: "desc", star: 2, q: "블록(block)을 구현하는 두 가지 방법은? 더 나은 쪽은?", kw: ["매개변수 없는 부프로그램", "최대 저장공간을 지역변수 뒤에"], a: "① 블록을 항상 같은 위치에서 호출되는 <b>매개변수 없는 부프로그램(parameterless subprogram)</b>으로 취급 → 블록마다 AR, 실행될 때마다 인스턴스 생성, 정적 체인 사용 가능<br>② 블록 변수에 필요한 <b>최대 저장공간</b>은 정적으로 결정 가능 → AR의 <b>지역변수 뒤에 할당</b>. 오프셋을 정적으로 계산해 지역변수처럼 접근 → <b>더 단순하고 효율적</b><br>블록 장점: 다른 곳의 <b>같은 이름 변수와 간섭 없음</b>" },
    { id: "10-24", type: "desc", star: 3, q: "동적 영역 구현의 심층 접근(deep access) 방법을 서술하시오.", kw: ["동적 체인 검색", "가장 최근부터", "깊이 검색"], a: "비지역 참조를 <b>동적 체인(dynamic chain)</b>의 ARI들을 <b>검색</b>해서 찾음 — <b>가장 최근에 활성화된 것부터</b> 현재 활성 부프로그램들의 ARI를 탐색 (ARI에 정적 링크 없음)<br>스택 <b>깊숙이</b> 검색해야 할 수 있어 '심층' 접근<br>특징: 체인 길이를 정적으로 알 수 없음, 모든 ARI에 <b>변수 이름</b>이 있어야 함" },
    { id: "10-25", type: "desc", star: 3, q: "동적 영역 구현의 피상 접근(shallow access) 방법을 서술하시오.", kw: ["변수 이름마다 스택", "중앙 테이블", "top 참조"], a: "지역변수를 <b>중앙(central place)</b>에 둠 (다른 의미가 아니라 다른 <b>구현</b> 방법)<br>① <b>변수 이름마다 별도의 스택</b>: 선언으로 새 변수가 생기면 그 이름 스택의 <b>top</b>에 셀 할당, 참조는 항상 <b>top</b>의 변수, 부프로그램 종료 시 pop<br>② 변수 이름마다 항목을 갖는 <b>중앙 테이블(central table)</b><br>참조는 <b>빠르지만</b> 변수 스택 유지가 <b>비쌈</b>" },
    { id: "10-26", type: "cmp", star: 2, q: "동적 영역 언어의 심층 접근(deep access)과 정적 영역 언어의 정적 체인(static chain) 방법의 두 가지 차이는?", kw: ["체인 길이 컴파일 시간에 모름", "ARI에 변수 이름 저장"], a: "① 동적 영역 언어는 검색할 <b>체인 길이를 컴파일 시간에 결정할 수 없음</b> → 정적 영역 언어보다 실행 속도가 <b>느림</b><br>② 검색을 위해 <b>AR에 변수 이름을 저장</b>해야 함 (정적 영역은 모든 변수를 <b>(chain_offset, local_offset)</b>으로 표현하므로 이름 불필요)" },
    { id: "10-27", type: "cmp", star: 3, q: "심층 접근(deep access)과 피상 접근(shallow access)의 효율을 부프로그램 호출과 비지역 접근 측면에서 비교하시오.", kw: ["심층: 연결 빠름, 참조 느림", "피상: 참조 빠름, 연결 비쌈"], a: "<b>심층 접근</b>: 부프로그램 <b>연결(호출)이 빠름</b>, 먼 비지역 <b>참조는 비쌈</b> → <b>호출이 잦을 때</b> 유리<br><b>피상 접근</b>: 비지역 <b>참조가 훨씬 빠름</b>, 부프로그램 <b>연결은 비쌈</b> → <b>비지역 참조가 잦을 때</b> 유리<br>선택은 호출과 비지역 참조의 <b>상대적 빈도</b>에 달림" },
    { id: "10-28", type: "cmp", star: 2, q: "심층/피상 접근(deep/shallow access)과 심층/피상 바인딩(deep/shallow binding)은 관련 있는가?", a: "<b>관련 없음</b><br>심층·피상 <b>바인딩</b>(9장, 전달된 부프로그램의 참조환경): <b>의미(semantics)가 달라짐</b> → 결과가 다름<br>심층·피상 <b>접근</b>(10장, 동적 영역 구현): 구현 방법일 뿐 <b>의미는 같음</b>" },
    { id: "10-29", type: "code", star: 1, q: `동적 영역 언어, 호출 순서: main → sub1 → sub1 → sub2 → sub3. sub3의 x = u + v에서 각 변수는 어디서 찾나? 피상 접근의 변수 스택은?<pre>void sub3() { int x, z; x = u + v; }
void sub2() { int w, x; }
void sub1() { int v, w; }
void main() { int v, u; }</pre>`, a: "심층 접근 (동적 체인 검색): x → <b>sub3 지역</b> / v → 가장 최근 <b>sub1</b> / u → 끝까지 검색해 <b>main</b><br>피상 접근 스택 (오른쪽이 top):<br>u: main<br>v: main, sub1, sub1<br>w: sub1, sub1, sub2<br>x: sub2, sub3<br>z: sub3" }
  ]
});
