CHAPTERS.push({
  id: "ch06",
  short: "6장 데이터 타입",
  title: "6장 데이터 타입 (Data Types)",
  readMin: 15,
  summary: `
<h3><span class="s3">★★★</span> 기본 정의 (Introduction)</h3>
<ul>
<li><b>데이터 타입(data type)</b>: <b>데이터 값들의 모임</b>과 그 값들에 대한 <b>미리 정의된 연산들의 집합</b> <span class="s3">(21기출)</span></li>
<li><b>기본 데이터 타입(primitive data type)</b>: <b>다른 타입들의 관점에서 정의되지 않은</b> 타입 <span class="s3">(21기출)</span> — 정수(integer), 부동소수점(floating-point), 복소수(complex), 십진수(decimal), 불리안(Boolean), 문자(character)</li>
<li><b>서술자(descriptor)</b>: 변수의 <b>속성들의 모임</b> (컴파일 시간 / 실행 시간) · <b>객체(object)</b>: 사용자 정의(추상 데이터) 타입의 인스턴스</li>
</ul>

<h3>★★ 기본 타입 한 줄 정리 (Primitive Data Types)</h3>
<table>
<tr><th>타입</th><th>핵심</th></tr>
<tr><td>정수 (integer)</td><td>하드웨어 그대로 반영. Java 부호 정수 4개: <b>byte, short, int, long</b></td></tr>
<tr><td>부동소수점 (floating-point)</td><td>실수의 <b>근사</b>. IEEE 754 (float, double)</td></tr>
<tr><td>복소수 (complex)</td><td>C99, Fortran, Python. 실수부+허수부 두 float. <code>(7 + 3j)</code></td></tr>
<tr><td>십진수(decimal)</td><td>비즈니스(돈)용. COBOL, C#. <b>BCD</b>로 저장. 장점 <b>정확성</b> / 단점 <b>메모리 낭비</b>(+범위 제한)</td></tr>
<tr><td>불리안 (Boolean)</td><td>가장 단순. 비트로 가능하지만 보통 <b>바이트</b>로 구현. 장점 <b>가독성</b></td></tr>
<tr><td>문자 (character)</td><td>ASCII, 유니코드 UCS-2(16비트, Java), UCS-4(32비트)</td></tr>
</table>

<h3><span class="s3">★★★</span> 문자열 (Character String)</h3>
<ul>
<li>대표 연산 <span class="s3">(21기출: 3개 쓰기)</span>: <b>배정/복사(assignment/copying), 비교(comparison), 접합(catenation), 부분문자열 참조(substring reference), 패턴 매칭(pattern matching)</b></li>
<li>C/C++: 기본 타입 아님(char 배열 + 라이브러리) · Java: String 클래스 · Perl/JS/Ruby/PHP: 정규식 패턴매칭 내장</li>
</ul>
<table>
<tr><th>길이 옵션(length options) <span class="s3">(21기출)</span></th><th>설명</th><th>언어</th><th>구현</th></tr>
<tr><td><b>정적 길이 (static length)</b></td><td>길이가 생성 시 <b>고정</b></td><td>COBOL, Ada, Java String</td><td>컴파일 시간 서술자</td></tr>
<tr><td><b>제한된 동적 길이 (limited dynamic length)</b></td><td><b>최대 길이까지</b> 가변. 끝을 특수문자(<b>널 문자</b>)로 표시</td><td>C, C++</td><td>실행 시간 서술자 필요할 수 있음(C/C++은 불필요)</td></tr>
<tr><td><b>동적 길이 (dynamic length)</b></td><td><b>최대 길이 없음</b></td><td>Perl, JavaScript</td><td>실행 시간 서술자, <b>할당/해제가 가장 큰 문제</b></td></tr>
</table>

<h3>★★ 열거 타입 (Enumeration)</h3>
<ul><li>가능한 모든 값(이름 상수, named constant)을 정의에 나열. 장점: <b>가독성(readability)</b>(색을 숫자로 코딩 X), <b>신뢰성(reliability)</b>(연산·범위 검사 가능)</li></ul>

<h3><span class="s3">★★★</span> 배열 (Array)</h3>
<ul><li>정의: <b>동질적(homogeneous)</b> 원소들의 집합체, 원소는 <b>첫 원소로부터의 위치</b>로 식별</li>
<li>첨자 범위 검사(subscript range checking): C, C++, Perl, Fortran <b>안 함</b> / Java, ML, C# <b>함</b></li></ul>
<table>
<tr><th>범주 <span class="s3">(21기출)</span></th><th>첨자 범위(subscript range) 바인딩</th><th>저장공간 할당</th><th>장점</th><th>C 예</th></tr>
<tr><td><b>정적 (static)</b></td><td>정적</td><td>정적 (실행 전)</td><td><b>효율성</b></td><td><code>static int a[3];</code></td></tr>
<tr><td><b>고정 스택-동적 (fixed stack-dynamic)</b></td><td>정적</td><td><b>선언문 실행 시</b>(스택)</td><td><b>공간 효율성</b></td><td><code>int a[3];</code> (지역)</td></tr>
<tr><td><b>고정 힙-동적 (fixed heap-dynamic)</b></td><td>요청 시 동적</td><td>요청 시 <b>힙</b>에서, 할당 후 <b>고정</b></td><td>유연성</td><td><code>malloc/free, new/delete</code></td></tr>
<tr><td><b>힙-동적 (heap-dynamic)</b></td><td>동적</td><td>동적, <b>몇 번이든 변경 가능</b></td><td><b>유연성</b>(늘었다 줄었다)</td><td>C# List, Perl/JS/Python</td></tr>
</table>
<ul>
<li><b>직사각형 배열(rectangular array)</b>: 모든 행(열)의 원소 수 동일 / <b>톱니 배열(jagged array)</b>: 행마다 원소 수 다름 (배열의 배열)</li>
<li><b>슬라이스(slice)</b>: 배열의 부분구조, 단지 <b>참조 메커니즘</b></li>
<li>다차원 배열의 1차원 사상(mapping) <span class="s3">(21기출)</span>: <b>행 우선(row-major)</b> = 행 단위로 저장(대부분 언어) / <b>열 우선(column-major)</b> = 열 단위로 저장(<b>Fortran</b>)</li>
</ul>
<pre>1차원: address(list[k]) = address(list[lb]) + (k - lb) * element_size
2차원(행 우선): loc(a[i,j]) = a[row_lb,col_lb] + ((i - row_lb) * n + (j - col_lb)) * element_size
         (n = 한 행의 원소 수 = 열 개수)
예) a[0,0]=0x1000, n=100, 4바이트 → a[3,4] = 0x1000 + (3*100+4)*4 = 0x1000 + 1216 = 0x14C0</pre>

<h3>★★ 연관 배열 · 레코드 · 튜플 · 리스트 (Associative Arrays · Records · Tuples · Lists)</h3>
<ul>
<li><b>연관 배열(associative array)</b>: <b>키(key)</b>로 인덱싱되는 <b>순서 없는</b> 원소 모임. Perl은 해시로 구현 → "hash"라 부름</li>
<li><b>레코드(record)</b>: <b>이질적일 수 있는</b> 원소 집합체, 원소(필드, field)는 <b>이름</b>으로 식별되고 구조 시작으로부터의 <b>오프셋(offset)</b>으로 접근 (배열과의 근본 차이: 인덱스로 참조 X)</li>
<li>레코드 필드 접근이 배열 원소 접근보다 빠름: 배열 첨자는 <b>동적</b>, 필드명은 <b>정적</b></li>
<li><b>생략 참조(elliptical reference)</b>: 모호하지 않으면 레코드 이름 일부 생략 (COBOL)</li>
<li><b>튜플(tuple)</b>: 레코드와 비슷하지만 <b>원소에 이름이 없음</b>. Python에서 <b>불변(immutable)</b>, 함수가 여러 값 반환할 때</li>
<li>Scheme: <code>CAR</code>=첫 원소, <code>CDR</code>=나머지, <code>CONS</code>=앞에 붙여 새 리스트, <code>LIST</code>=인자로 새 리스트. Python 리스트는 <b>가변(mutable)</b></li>
</ul>

<h3><span class="s3">★★★</span> 유니온 (Union)</h3>
<ul>
<li>정의: 실행 중 <b>서로 다른 시점에 서로 다른 타입의 값</b>을 저장할 수 있는 타입</li>
<li><b>자유 유니온(free union)</b>: 타입 검사 <b>언어 지원 없음</b> (C, C++) → 불안전</li>
<li><b>판별 유니온(discriminated union)</b>: <b>판별자(discriminant)</b>라는 타입 지시자 포함 → 타입 검사 가능 (ML, Haskell, F#)</li>
<li>Java, C#은 유니온 미지원 (안전성)</li>
</ul>

<h3><span class="s3">★★★</span> 포인터 · 참조 타입 (Pointer and Reference Types)</h3>
<ul>
<li><b>포인터(pointer)</b>: 값의 범위 = <b>메모리 주소 + 특수값 nil</b>. 용도: <b>간접 주소지정(indirect addressing)</b>, <b>동적 메모리(힙) 관리(dynamic storage management)</b></li>
<li>기본 연산 2개: <b>배정(assignment)</b>, <b>역참조(dereferencing)</b></li>
<li><b>허상 포인터(dangling pointer)</b> <span class="s3">(21기출 5점)</span>: <b>이미 해제된 힙-동적 변수</b>를 가리키는 포인터</li>
<li><b>분실된 힙-동적 변수(lost heap-dynamic variable, garbage)</b>: 할당되었지만 <b>더 이상 접근할 수 없는</b> 변수 → <b>메모리 누수(memory leakage)</b></li>
<li><b>참조 타입(reference type) vs 포인터(pointer)</b> <span class="s3">(21기출)</span>: 포인터는 <b>메모리 주소</b>를 값으로 가지며 <b>포인터 산술(pointer arithmetic)</b> 가능 / 참조는 <b>객체(값)를 참조</b>, 주소가 아니므로 산술 불가. C++ 참조는 주로 <b>형식 매개변수(formal parameter)</b>용(참조전달+값전달 장점), Java는 참조로 포인터를 완전히 대체</li>
<li>C/C++ 포인터 산술: <code>*(p+5)</code> ≡ <code>stuff[5]</code> ≡ <code>p[5]</code>. <code>void*</code>는 아무 타입이나 가리키지만 역참조 불가</li>
</ul>
<table>
<tr><th>허상 포인터 해결 (solutions to dangling pointer)</th><th>방법</th></tr>
<tr><td><b>비석(tombstone)</b></td><td>힙 변수를 가리키는 여분의 셀(비석)을 두고 포인터는 비석만 가리킴. 해제되면 비석을 nil로. 시간·공간 비용 큼</td></tr>
<tr><td><b>잠금-키(locks-and-keys)</b></td><td>포인터 = (키, 주소) 쌍, 힙 변수에 잠금값. 접근마다 키와 잠금 비교. 해제 시 잠금값을 무효값으로</td></tr>
</table>
<table>
<tr><th>쓰레기 수집 (garbage collection)</th><th>방식</th><th>장점</th><th>단점</th></tr>
<tr><td><b>참조 계수기(reference counter)</b> = <b>성급한(eager)</b> 방식</td><td>셀마다 자신을 가리키는 포인터 수를 저장, 0이 되면 회수. <b>점진적(incremental)</b></td><td>본질적으로 점진적 → 큰 지연 없음</td><td>공간, 실행시간, <b>순환 연결 셀(circularly connected cells)</b> 처리 어려움</td></tr>
<tr><td><b>표시-수집(mark-sweep)</b> = <b>느긋한(lazy)</b> 방식</td><td>가용 공간이 <b>바닥나면</b> 수행: 모두 쓰레기로 표시 → 포인터 추적해 도달 가능한 셀 표시 해제 → 나머지 회수</td><td>순환 구조 OK</td><td>원래 형태는 드물게 수행되어 <b>큰 지연</b> (→ 점진적 mark-sweep)</td></tr>
</table>

<h3><span class="s3">★★★</span> 타입 검사 · 강 타입 · 타입 동등 (Type Checking · Strong Typing · Type Equivalence)</h3>
<ul>
<li><b>타입 검사(type checking)</b>: 연산자의 피연산자들이 <b>호환 가능한 타입</b>인지 보장하는 활동</li>
<li><b>호환 타입(compatible type)</b>: 연산자에 적법하거나, 규칙상 컴파일러 코드로 적법한 타입으로 <b>암묵적 변환</b> 가능한 타입. 이 자동 변환 = <b>강제 변환(coercion)</b></li>
<li><b>타입 오류(type error)</b>: 부적절한 타입의 피연산자에 연산자 적용</li>
<li>타입 바인딩이 정적이면 거의 정적 검사, 동적이면 동적 검사</li>
<li><b>강 타입(strongly typed)</b> <span class="s3">(21기출)</span>: <b>타입 오류가 항상 탐지</b>되는 언어. 장점: 타입 오류를 낳는 변수 오용 탐지. C/C++ X(매개변수 검사 회피 가능, 유니온 미검사), Java·C# 거의(명시적 캐스트 때문), <b>ML·F# O</b>. <b>강제 변환 규칙이 강 타입을 약화</b>시킴</li>
<li><b>이름 타입 동등(name type equivalence)</b>: <b>같은 선언</b> 또는 <b>같은 타입 이름</b>을 쓰는 선언이면 동등. 구현 쉬움 / 매우 제한적(부분범위 타입 ≠ 정수 타입)</li>
<li><b>구조 타입 동등(structure type equivalence)</b>: 타입 <b>구조가 동일</b>하면 동등. 유연 / 구현 어려움, <b>같은 구조의 다른 타입을 구별 못 함</b>(속도 단위 등)</li>
</ul>`,
  cards: [
    { id: "6-1", type: "term", star: 3, exam: true, q: "데이터 값들의 모임과 그 값들에 대한 미리 정의된 연산들의 집합을 정의하는 것을 무엇이라 하는가?", a: "<b>데이터 타입 (data type)</b>" },
    { id: "6-2", type: "term", star: 3, exam: true, q: "다른 타입들의 관점에서 정의되지 않은 데이터 타입을 무엇이라 부르는가?", a: "<b>기본 데이터 타입 (primitive data type)</b>" },
    { id: "6-3", type: "term", star: 2, q: "서술자(descriptor)와 객체(object)를 정의하시오.", a: "서술자: 변수의 <b>속성들의 모임</b> (컴파일 시간/실행 시간 서술자)<br>객체: <b>사용자 정의(추상 데이터) 타입의 인스턴스</b>" },
    { id: "6-4", type: "term", star: 1, q: "Java가 지원하는 부호 있는 정수 타입 4가지는?", a: "<b>byte, short, int, long</b>" },
    { id: "6-5", type: "cmp", star: 2, q: "십진수(decimal) 타입의 저장 방식, 장점, 단점은?", a: "고정된 개수의 십진 숫자를 <b>BCD(binary coded decimal, 이진 코드화 십진수)</b>로 저장. 비즈니스(돈) 용도 — COBOL, C#<br>장점: <b>정확성</b> / 단점: <b>메모리 낭비</b> (범위 제한)" },
    { id: "6-6", type: "desc", star: 1, q: "불리안 타입(Boolean type)은 보통 어떻게 구현되며 장점은?", a: "비트로 구현 가능하지만 보통 <b>바이트</b>로 구현(바이트 단위 주소). 장점: <b>가독성</b>" },
    { id: "6-7", type: "term", star: 3, exam: true, q: "문자 스트링 타입에서 많이 사용되는 스트링 연산을 3개 이상 쓰시오.", a: "<b>배정(assignment)·복사</b>, <b>비교(comparison)</b>(=, > 등), <b>접합(catenation)</b>, <b>부분 문자열 참조(substring reference)</b>, <b>패턴 매칭(pattern matching)</b>(정규식, regular expression) 중 3개" },
    { id: "6-8", type: "desc", star: 3, exam: true, q: "문자 스트링 길이 선택 사항(string length options) 3가지를 간략히 서술하시오.", kw: ["정적", "제한된 동적", "동적"], a: "① <b>정적 길이(static length)</b>: 문자열 생성 시 길이 고정 (COBOL, Ada, Java String)<br>② <b>제한된 동적 길이(limited dynamic length)</b>: 선언된 <b>최대 길이까지</b> 가변. C/C++은 길이 대신 <b>널 문자</b>로 끝 표시<br>③ <b>동적 길이(dynamic length)</b>: <b>최대 길이 제한 없이</b> 가변 (Perl, JavaScript)" },
    { id: "6-9", type: "desc", star: 2, q: "문자열 길이 옵션별 구현(서술자) 방식은?", a: "정적: <b>컴파일 시간 서술자</b><br>제한된 동적: 길이용 <b>실행 시간 서술자</b> 필요할 수 있음 (C/C++은 널 문자로 끝 표시해서 불필요)<br>동적: <b>실행 시간 서술자</b> 필요, <b>할당/해제</b>가 가장 큰 구현 문제" },
    { id: "6-10", type: "cmp", star: 1, q: "C/C++, Java, Perl/JS에서 문자열은 각각 어떻게 제공되는가?", a: "C/C++: 기본 타입 아님 — <b>char 배열 + 함수 라이브러리</b><br>Java(C#, Ruby, Swift): <b>String 클래스</b>로 기본 타입처럼<br>Perl, JS, Ruby, PHP: <b>정규식 패턴 매칭 내장</b>" },
    { id: "6-11", type: "desc", star: 2, q: "열거 타입(enumeration type)이란? 장점 2가지는?", a: "가능한 모든 값(<b>이름 상수, named constant</b>)을 정의 안에 나열하는 타입. 예: <code>enum days {mon, tue, ...};</code><br>장점: <b>가독성(readability)</b>(색을 숫자로 코딩할 필요 X), <b>신뢰성(reliability)</b>(색끼리 더하기 금지, 범위 밖 값 대입 금지 등 컴파일러 검사)" },
    { id: "6-12", type: "term", star: 2, q: "배열(array)을 정의하시오.", a: "<b>동질적(homogeneous)</b> 데이터 원소들의 집합체로, 개별 원소는 <b>첫 원소로부터의 상대적 위치</b>로 식별된다. 원소는 첨자식(subscript expression)으로 참조." },
    { id: "6-13", type: "cmp", star: 3, exam: true, q: "정적 배열(static array)과 고정 힙-동적 배열(fixed heap-dynamic array)을 간략히 서술하시오.", kw: ["정적: 범위·할당 모두 실행 전", "고정 힙-동적: 요청 시 힙 할당, 이후 고정"], a: "<b>정적 배열</b>: 첨자 범위가 정적으로 바인딩되고 저장공간 할당도 <b>정적(실행 전)</b>. 장점: 효율성 (예: C의 <code>static int a[3];</code>)<br><b>고정 힙-동적 배열</b>: 첨자 범위와 저장공간 바인딩이 <b>사용자 프로그램이 요청할 때</b> 동적으로 이루어지고, 저장공간은 <b>힙</b>에서 할당되며 할당 후에는 <b>고정</b>. (예: C의 <code>malloc/free</code>, C++의 <code>new/delete</code>)" },
    { id: "6-14", type: "cmp", star: 3, q: "고정 스택-동적 배열(fixed stack-dynamic array)과 힙-동적 배열(heap-dynamic array)을 정의하고 장점을 쓰시오.", a: "<b>고정 스택-동적</b>: 첨자 범위는 정적 바인딩, 할당은 <b>선언문 실행 시(스택)</b>. 장점: <b>공간 효율성</b> (C 함수의 지역 배열 <code>int a[3];</code>)<br><b>힙-동적</b>: 첨자 범위와 할당이 동적이며 <b>몇 번이든 변경 가능</b>. 장점: <b>유연성</b>(실행 중 크기 증감) (C# List, Perl, JS, Python)" },
    { id: "6-15", type: "code", star: 2, q: "C에서 다음 배열은 각각 어느 범주인가?<br><code>static int a[3];</code> / 함수 안 <code>int a[3];</code> / <code>int* a = malloc(k*sizeof(int));</code>", a: "정적 배열 / 고정 스택-동적 배열 / 고정 힙-동적 배열" },
    { id: "6-16", type: "cmp", star: 1, q: "첨자 범위 검사(subscript range checking)를 하지 않는 언어와 하는 언어는?", a: "안 함: <b>C, C++, Perl, Fortran</b><br>함: <b>Java, ML, C#</b>" },
    { id: "6-17", type: "cmp", star: 2, q: "직사각형 배열(rectangular array)과 톱니 배열(jagged array)의 차이는?", a: "직사각형: 모든 행의 원소 수가 같고 모든 열의 원소 수도 같은 다차원 배열<br>톱니: <b>행마다 원소 수가 다름</b> — 다차원 배열이 '배열의 배열'로 표현될 때 가능 (C, C++, Java). C#, F#은 둘 다 지원" },
    { id: "6-18", type: "term", star: 1, q: "배열의 부분구조로, 단지 참조 메커니즘에 불과한 것은?", a: "<b>슬라이스 (slice)</b> — 배열 연산이 있는 언어에서만 유용" },
    { id: "6-19", type: "desc", star: 3, exam: true, q: "다차원 배열을 1차원으로 사상하는 두 방법, 행 우선 순서(row major order)와 열 우선 순서(column major order)를 서술하시오.", a: "<b>행 우선(row-major)</b>: 첫 행의 원소들을 먼저 차례로 저장하고 다음 행을 이어 저장 — 대부분의 언어<br><b>열 우선(column-major)</b>: 첫 열의 원소들을 먼저 저장하고 다음 열을 이어 저장 — <b>Fortran</b><br>예) 3×3 행렬: 행 우선 a11,a12,a13,a21… / 열 우선 a11,a21,a31,a12…" },
    { id: "6-20", type: "code", star: 3, q: "1차원 배열과 2차원 배열(행 우선)의 접근 함수(access function, 주소 계산식)를 쓰시오.", a: "<pre>address(list[k]) = address(list[lb]) + (k - lb) * element_size\n\nloc(a[i,j]) = address(a[row_lb,col_lb])\n            + ((i - row_lb) * n + (j - col_lb)) * element_size\n(n = 한 행의 원소 수)</pre>" },
    { id: "6-21", type: "code", star: 3, q: "행 우선 2차원 배열. a[0,0]의 주소 = 0x1000, 한 행의 원소 수 n = 100, 원소 크기 4바이트. a[3,4]의 주소는?", a: "0x1000 + (3×100 + 4) × 4 = 0x1000 + 1216 = 0x1000 + 0x4C0 = <b>0x14C0</b>" },
    { id: "6-22", type: "code", star: 2, q: "행 우선 2차원 배열 int a[5][10] (하한 0, 원소 4바이트), a[0][0]의 주소가 1000(10진). a[2][5]의 주소는?", a: "1000 + (2×10 + 5) × 4 = 1000 + 100 = <b>1100</b>" },
    { id: "6-23", type: "term", star: 1, q: "원소들이 같은 타입일 필요가 없는 배열은? 지원 언어는?", a: "<b>이질 배열(heterogeneous array)</b> — Perl, Python, JavaScript, Ruby" },
    { id: "6-24", type: "term", star: 2, q: "키(key)라는 같은 개수의 값으로 인덱싱되는 순서 없는 데이터 원소들의 모임은? Perl에서 hash라 부르는 이유는?", a: "<b>연관 배열 (associative array)</b><br>Perl에서는 원소를 <b>해시 함수</b>로 저장·검색하도록 구현하기 때문 (빠른 검색). 변수명은 %로 시작" },
    { id: "6-25", type: "term", star: 3, q: "레코드(record)를 정의하시오. 배열과의 근본적인 차이는?", a: "<b>이질적일 수 있는</b> 데이터 원소들의 집합체로, 개별 원소(필드, field)는 <b>이름</b>으로 식별되며 구조의 시작으로부터의 <b>오프셋(offset)</b>으로 접근된다.<br>배열과의 차이: 필드는 <b>인덱스로 참조되지 않는다</b>" },
    { id: "6-26", type: "cmp", star: 2, q: "레코드 필드 접근이 배열 원소 접근보다 빠른 이유는?", a: "배열 첨자는 <b>동적</b>이라 실행 중 주소 계산이 필요하지만, 레코드 필드 이름은 <b>정적</b>이라 오프셋이 컴파일 시간에 결정된다." },
    { id: "6-27", type: "term", star: 1, q: "레코드 참조에서, 모호하지 않은 한 레코드 이름 일부를 생략할 수 있게 하는 것은?", a: "<b>생략 참조 (elliptical reference)</b> — COBOL. 반대로 모든 레코드 이름을 포함하면 완전 자격 참조(fully qualified)" },
    { id: "6-28", type: "term", star: 2, q: "레코드와 비슷하지만 원소에 이름이 없는 데이터 타입은? Python에서의 특징은?", a: "<b>튜플 (tuple)</b> — 함수가 여러 값을 반환할 때 사용 (Python, ML, F#)<br>Python 튜플: 리스트와 비슷하지만 <b>불변(immutable)</b>, 첨자 0부터, +로 접합, del로 삭제(원소 삭제는 불가)" },
    { id: "6-29", type: "code", star: 1, q: "Scheme 결과는?<br><code>(CAR '(A B C))</code>, <code>(CDR '(A B C))</code>, <code>(CONS 'A '(B C))</code>, <code>(LIST 'A 'B '(C D))</code>", a: "A / (B C) / (A B C) / (A B (C D))" },
    { id: "6-30", type: "code", star: 1, q: "Python: <code>[x ** 2 for x in range(12) if x % 3 == 0]</code> 의 결과는?", a: "<b>[0, 9, 36, 81]</b> (x = 0, 3, 6, 9)" },
    { id: "6-31", type: "term", star: 3, q: "실행 중 서로 다른 시점에 서로 다른 타입의 값을 저장할 수 있는 타입은?", a: "<b>유니온 (union)</b>" },
    { id: "6-32", type: "cmp", star: 3, q: "자유 유니온(free union)과 판별 유니온(discriminated union)을 구분하시오.", kw: ["타입 검사 지원 X", "판별자(discriminant)"], a: "<b>자유 유니온</b>: 타입 검사를 위한 <b>언어 지원이 없는</b> 유니온 (C, C++) → 불안전<br><b>판별 유니온</b>: 각 유니온에 <b>판별자(discriminant)</b>라는 타입 지시자를 포함해 타입 검사 가능 (ML, Haskell, F#)<br>※ Java, C#은 안전성 때문에 유니온 미지원" },
    { id: "6-33", type: "term", star: 3, q: "포인터 타입 변수의 값의 범위는? 포인터의 두 가지 용도는?", a: "값의 범위: <b>메모리 주소</b> + 특수값 <b>nil</b><br>용도: ① <b>간접 주소지정(indirect addressing)</b> ② <b>동적 메모리(힙) 관리(dynamic storage management)</b>" },
    { id: "6-34", type: "term", star: 2, q: "포인터의 두 가지 기본 연산은?", a: "<b>배정(assignment)</b>: 포인터 변수에 주소 설정<br><b>역참조(dereferencing)</b>: 포인터가 가리키는 위치의 값을 얻음 (C++: <code>j = *ptr</code>). 명시적/묵시적 가능" },
    { id: "6-35", type: "desc", star: 3, exam: true, q: "허상 포인터(dangling pointer)란 무엇이며, 생성되는 상황의 예를 드시오.", kw: ["이미 해제된 힙-동적 변수를 가리킴"], a: "<b>이미 할당 해제된 힙-동적 변수를 가리키고 있는 포인터</b> (위험함)<br>예:<pre>int* ptr1;\nint* ptr2 = new int[10];\nptr1 = ptr2;      // 둘 다 같은 힙 변수를 가리킴\ndelete[] ptr2;    // 해제 → ptr1은 허상 포인터</pre>" },
    { id: "6-36", type: "desc", star: 2, q: "분실된 힙-동적 변수(lost heap-dynamic variable)란? 예와 관련 용어는?", a: "할당되었지만 <b>사용자 프로그램이 더 이상 접근할 수 없는</b> 힙-동적 변수 (= <b>쓰레기, garbage</b>)<br>예: <code>p1 = new int[10]; ... p1 = new int[20];</code> → 첫 배열 분실<br>이렇게 잃어버리는 과정 = <b>메모리 누수(memory leakage)</b>" },
    { id: "6-37", type: "cmp", star: 3, exam: true, q: "참조 타입(reference type)과 포인터(pointer)의 차이점을 서술하시오.", kw: ["포인터: 주소, 산술 가능", "참조: 객체/값 참조, 산술 불가"], a: "<b>포인터</b>는 <b>메모리 주소</b>를 값으로 가지며 임의의 위치를 가리킬 수 있고 <b>포인터 산술(pointer arithmetic)</b>이 가능하다.<br><b>참조 타입</b>은 메모리 주소가 아니라 <b>객체(또는 값)를 참조</b>하므로 산술 연산이 의미 없고 불가능하다 → 더 안전.<br>C++ 참조는 주로 <b>형식 매개변수(formal parameter)</b>에 사용(참조 전달과 값 전달의 장점), Java는 참조로 포인터를 완전히 대체, C#은 둘 다 제공." },
    { id: "6-38", type: "code", star: 2, q: "<code>float stuff[100]; float *p = stuff;</code> 일 때 <code>*(p+5)</code>와 같은 것은?", a: "<code>stuff[5]</code>, <code>p[5]</code> (일반적으로 <code>*(p+i)</code> ≡ <code>stuff[i]</code> ≡ <code>p[i]</code>)" },
    { id: "6-39", type: "cmp", star: 2, q: "허상 포인터 해결책인 비석(tombstone)과 잠금-키(locks-and-keys)를 설명하시오.", a: "<b>비석</b>: 모든 힙-동적 변수마다 그것을 가리키는 여분의 셀(비석)을 두고, 실제 포인터는 <b>비석만</b> 가리킴. 해제되면 비석은 남아 nil로 설정. 시간·공간 비용 큼<br><b>잠금-키</b>: 포인터 값 = <b>(키, 주소)</b> 쌍, 힙 변수에는 <b>잠금값</b> 셀. 접근할 때마다 키와 잠금을 비교. 해제되면 잠금값을 무효값으로" },
    { id: "6-40", type: "cmp", star: 3, q: "쓰레기 수집(garbage collection)의 성급한(eager) 방식과 느긋한(lazy) 방식을 설명하시오.", kw: ["eager = 참조 계수기", "lazy = 표시-수집"], a: "<b>성급한 = 참조 계수기(reference counter)</b>: 모든 셀에 자신을 가리키는 포인터 수를 유지, 회수가 <b>점진적(incremental)</b>. 장점: 큰 지연 없음 / 단점: 공간·시간 비용, <b>순환 연결 셀(circularly connected cells)</b> 문제<br><b>느긋한 = 표시-수집(mark-sweep)</b>: <b>가용 공간이 바닥났을 때</b> 수행. 모든 셀을 쓰레기로 설정 → 포인터를 추적해 도달 가능한 셀을 표시 → 표시 안 된 셀을 가용 리스트로 반환. 단점: 원래 형태는 드물게 수행되어 <b>큰 지연</b> (→ 점진적 표시-수집)" },
    { id: "6-41", type: "desc", star: 1, q: "옵셔널 타입(optional type)이란? C# 예는?", a: "변수가 현재 <b>값이 없음</b>을 나타낼 수 있게 하는 타입 (C#, F#, Swift). C# 값 타입에 <code>int? x;</code>처럼 ?를 붙이면 null 가능. Swift는 nil" },
    { id: "6-42", type: "term", star: 3, q: "타입 검사(type checking), 호환 타입(compatible type), 강제 변환(coercion), 타입 오류(type error)를 정의하시오.", a: "<b>타입 검사</b>: 연산자의 피연산자들이 <b>호환 가능한 타입</b>인지 보장하는 활동<br><b>호환 타입</b>: 연산자에 적법하거나, 언어 규칙상 컴파일러 생성 코드로 적법한 타입으로 <b>암묵적 변환</b>될 수 있는 타입<br><b>강제 변환</b>: 그 자동(암묵적) 변환<br><b>타입 오류</b>: 부적절한 타입의 피연산자에 연산자를 적용하는 것" },
    { id: "6-43", type: "desc", star: 3, exam: true, q: "강 타입 언어(strongly typed language)에 대해 서술하시오.", kw: ["타입 오류가 항상 탐지"], a: "<b>타입 오류가 항상 탐지되는</b> 언어. 장점: 타입 오류를 일으키는 변수의 오용을 탐지할 수 있음.<br>예: C/C++ — 아님(매개변수 타입 검사 회피 가능, 유니온 미검사) / Java·C# — 거의(명시적 캐스트 때문) / <b>ML, F# — 강 타입</b>(강제 변환 없음)<br><b>강제 변환 규칙</b>은 강 타입을 크게 약화시킨다." },
    { id: "6-44", type: "cmp", star: 3, q: "이름 타입 동등(name type equivalence)과 구조 타입 동등(structure type equivalence)을 정의하고 장단점을 쓰시오.", kw: ["이름: 같은 선언/같은 타입 이름", "구조: 같은 구조"], a: "<b>이름 타입 동등</b>: 두 변수가 <b>같은 선언</b>에 있거나 <b>같은 타입 이름</b>을 쓰는 선언에 있으면 동등. 장점: <b>구현 쉬움</b> / 단점: <b>매우 제한적</b>(정수 부분범위 타입 ≠ 정수 타입)<br><b>구조 타입 동등</b>: 타입의 <b>구조가 동일</b>하면 동등. 장점: 유연 / 단점: <b>구현 어려움</b>, <b>같은 구조의 서로 다른 타입을 구별 못 함</b>(예: 서로 다른 속도 단위가 둘 다 float)" },
    { id: "6-45", type: "term", star: 1, q: "두 타입이 '동등(equivalent)'하다는 것의 정의는?", a: "식에서 한 타입의 피연산자를 다른 타입의 피연산자로 <b>강제 변환 없이</b> 대체할 수 있으면 동등" }
  ]
});
