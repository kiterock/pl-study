CHAPTERS.push({
  id: "ch13",
  short: "13장 동시성",
  title: "13장 동시성 (Concurrency)",
  readMin: 15,
  summary: `
<h3><span class="s3">★★★</span> 동시성 기본 (Introduction)</h3>
<ul>
<li><b>동시성(concurrency)</b>: 여러 태스크가 <b>겹치는 시간 동안 진행</b>되는 능력. <b>반드시 동시에 실행될 필요는 없음</b></li>
<li><b>논리적 동시성(logical concurrency)</b>: <b>하나의 프로세서를 시분할(time-sharing)</b>해서 물리적 동시성처럼 보이게 함 (교차 실행, interleaved)</li>
<li><b>물리적 동시성(physical concurrency)</b>: <b>여러 독립 프로세서</b>에서 실제로 동시에 실행</li>
<li><b>동시성의 4가지 수준</b>: ① <b>기계어 명령어(instruction)</b> ② <b>고급 언어 문장(statement)</b> ③ <b>단위(unit, 부프로그램)</b> ④ <b>프로그램(program)</b> — 명령어·프로그램 수준은 HW/컴파일러/OS가 담당 → 이 장은 <b>문장 수준과 부프로그램(단위) 수준</b></li>
<li><b>제어 스레드(thread of control)</b>: 프로그램 실행 중 제어가 거쳐 가는 <b>프로그램 지점들의 순서</b> (S1 → S2 → S3 → S4)</li>
<li><b>코루틴</b> = <b>의사-동시성(quasi-concurrency)</b>: <b>단일 제어 스레드</b> / <b>다중 스레드(multithreaded)</b> 프로그램: 제어 스레드가 <b>둘 이상</b></li>
<li>문장 수준 동시성 예: 500번 반복하며 배열 원소 500개를 처리하는 루프를 풀어(unwound) <b>10개 프로세서가 50개씩</b> 동시에 처리</li>
<li><b>동기(motivations)</b>: ① 다중 프로세서 기계에서 <b>실행 속도</b> ② 프로세서가 <b>하나여도</b> 더 빠를 수 있음 ③ 현실 세계 문제에 맞는 <b>다른 소프트웨어 설계 방식</b> ④ 여러 기계(로컬·네트워크)에 <b>분산된 응용</b> (웹 서버, OS)</li>
</ul>

<h3><span class="s3">★★★</span> 다중 프로세서 구조 · Flynn 분류 (Flynn's Taxonomy)</h3>
<ul>
<li>역사: 1950년대 후반 — 범용 프로세서 1개 + 입출력용 특수 프로세서 / 1960년대 초 — <b>여러 완전한 프로세서</b> → <b>프로그램 수준</b> / 1960년대 중반 — <b>여러 부분 프로세서</b> → <b>명령어 수준</b> / 이후 SIMD, MIMD</li>
<li><b>Flynn 분류 (1966)</b>: <b>명령어 흐름(instruction stream)</b> × <b>데이터 흐름(data stream)</b> 두 차원, 각각 Single/Multiple → <b>4가지</b></li>
</ul>
<table>
<tr><th>분류</th><th>특징</th></tr>
<tr><td><b>SISD</b></td><td><b>직렬(비병렬)</b> 컴퓨터, 결정적 실행, <b>가장 오래된</b> 형태 (단일 CPU PC)</td></tr>
<tr><td><b>SIMD</b></td><td>모든 처리 장치가 <b>같은 명령어</b>를 <b>서로 다른 데이터</b>에. <b>동기식(lockstep)</b>, 결정적. <b>이미지 처리</b> 등 규칙적 문제. 프로세서 배열·벡터 파이프라인, <b>GPU</b></td></tr>
<tr><td><b>MISD</b></td><td>하나의 데이터 흐름을 여러 처리 장치가 각자 명령어로. <b>실제 예가 거의 없음</b> (주파수 필터, 암호 해독)</td></tr>
<tr><td><b>MIMD</b></td><td>각 프로세서가 <b>다른 명령어·다른 데이터</b>. 동기/비동기. <b>가장 흔함</b> (슈퍼컴퓨터, 클러스터, 멀티코어). <b>단위 수준 동시성</b> 지원</td></tr>
</table>
<ul><li>현대: <b>CPU</b> = MIMD + SIMD 지원 / <b>GPU</b> = SIMD/SIMT, CUDA·OpenCL·SYCL / <b>NPU</b> = 행렬·텐서 연산 특화, 에너지 효율 / <b>이종 컴퓨팅(heterogeneous computing)</b></li></ul>

<h3><span class="s3">★★★</span> 부프로그램 수준 동시성 · 태스크 (Tasks)</h3>
<ul>
<li><b>태스크(task) = 프로세스(process) = 스레드(thread)</b>: 다른 프로그램 단위와 <b>동시에 실행될 수 있는 프로그램 단위</b></li>
<li><b>일반 부프로그램과 다른 점 3가지</b>: ① <b>묵시적으로 시작</b>될 수 있음 ② 태스크를 시작한 단위가 <b>반드시 일시 중지되지는 않음</b> ③ 실행이 끝나도 <b>제어가 호출자로 돌아오지 않을 수 있음</b></li>
<li><b>중량급 태스크(heavyweight task)</b>: <b>자신만의 주소 공간</b> / <b>경량급 태스크(lightweight task)</b>: 모두 <b>같은 주소 공간</b> → 더 효율적</li>
<li><b>독립 태스크(disjoint task)</b>: 다른 태스크와 <b>통신하지도 영향을 주지도 않음</b> → 동기화 불필요</li>
<li><b>동기화(synchronization)</b>: 실행 순서와 공유 자원 접근을 제어해 동시 태스크의 실행을 <b>조정</b>하는 메커니즘</li>
<li>태스크 통신 수단: ① <b>공유 비지역 변수</b> ② <b>매개변수</b> ③ <b>메시지 전달</b></li>
</ul>
<table>
<tr><th></th><th><b>협동 동기화(cooperation synchronization)</b></th><th><b>경쟁 동기화(competition synchronization)</b></th></tr>
<tr><td>목적</td><td>의존 태스크·연산의 <b>올바른 순서</b> 보장</td><td>공유 자원에 대한 <b>상호 배제(mutually exclusive) 접근</b> 보장</td></tr>
<tr><td>대기</td><td>A가 B의 <b>특정 활동 완료</b>를 기다림</td><td>공유 자원이 <b>사용 가능해질 때까지</b> 기다림</td></tr>
<tr><td>예</td><td><b>생산자-소비자 문제</b></td><td><b>공유 카운터</b></td></tr>
</table>
<ul>
<li><b>경쟁 조건(race condition)</b>: 둘 이상의 태스크가 공유 자원을 쓰려고 <b>경주</b>하고, 프로그램 동작이 <b>누가 먼저 도착하느냐</b>에 따라 달라짐</li>
<li>예: TOTAL = 3, A: <code>TOTAL = TOTAL + 1</code>, B: <code>TOTAL = 2 * TOTAL</code> → <b>8, 7, 6, 4</b> 네 가지 결과</li>
<li>동기화 제공 방법 3가지: <b>세마포(semaphore)</b> — 카운터·대기 큐로 <b>명시적</b> / <b>모니터(monitor)</b> — 공유 데이터 캡슐화, <b>묵시적 상호 배제</b> + 조건 기반 동기화 / <b>메시지 전달(message passing)</b> — 메시지 교환, <b>공유 메모리 불필요</b></li>
<li><b>스케줄러(scheduler)</b>: 태스크 실행을 <b>지연</b>시키는 메커니즘. 태스크 실행을 <b>가용 프로세서에 사상(map)</b></li>
</ul>
<table>
<tr><th>태스크 상태(task states)</th><th>설명</th></tr>
<tr><td><b>신규(new)</b></td><td>생성됐지만 아직 시작 안 함</td></tr>
<tr><td><b>준비(ready)</b></td><td>실행 준비됐지만 가용 프로세서가 없음 → <b>태스크 준비 큐(task-ready queue)</b>에 저장</td></tr>
<tr><td><b>실행(running)</b></td><td>현재 실행 중</td></tr>
<tr><td><b>봉쇄(blocked)</b></td><td>실행 중이었지만 지금은 계속할 수 없음 (보통 <b>이벤트 대기</b>)</td></tr>
<tr><td><b>종료(dead)</b></td><td>어떤 의미로도 더 이상 활성 아님</td></tr>
</table>
<ul>
<li><b>지속성(liveness)</b>: 순차 코드에서 단위가 <b>결국 실행을 완료한다</b>는 특성. 동시 환경에서는 쉽게 잃음</li>
<li><b>교착 상태(deadlock)</b>: 동시 환경의 <b>모든 태스크가 지속성을 잃은</b> 상태</li>
<li>설계 문제: <b>경쟁·협동 동기화(가장 중요)</b>, 스케줄링 제어, 응용이 스케줄링에 영향 주는 방법, 태스크 시작·종료 방법과 시점, 생성 방법과 시점</li>
</ul>

<h3><span class="s3">★★★</span> 세마포 (Semaphores)</h3>
<ul>
<li><b>Dijkstra, 1965</b>. <b>카운터 + 태스크 서술자(task descriptor)를 저장하는 큐</b>로 구성된 자료구조</li>
<li><b>태스크 서술자</b>: 태스크 실행 상태에 관한 <b>모든 관련 정보</b>를 저장하는 자료구조</li>
<li>공유 자료구조에 접근하는 코드에 <b>가드(guard)</b>를 구현하는 데 사용. 연산은 <b>wait과 release 두 개뿐</b> (Dijkstra는 <b>P와 V</b>). <b>경쟁·협동 동기화 둘 다</b> 제공</li>
<li>협동 동기화: 공유 버퍼에 세마포 <b>emptyspots</b>(초기값 BUFLEN)와 <b>fullspots</b>(초기값 0)</li>
<li>경쟁 동기화: 세 번째 세마포 <b>access</b> — 카운터가 <b>0과 1만</b> 가짐 = <b>이진 세마포(binary semaphore)</b>. wait와 release는 <b>원자적(atomic)</b>이어야 함</li>
<li>평가: <b>wait(fullspots)를 빠뜨리면 버퍼 오버플로</b>(협동 실패), <b>release(access)를 빠뜨리면 교착 상태</b>(경쟁 실패). 한 태스크라도 동기화를 빠뜨리면(Task B′의 <code>count++</code>) 깨짐</li>
</ul>
<pre>wait(S)
  counter &gt; 0 → counter 감소
  아니면 → 호출자를 S의 큐에 넣고
           준비된 태스크로 제어 이전
           (준비 큐가 비면 교착 상태)

release(S)
  S의 큐가 비었으면 → counter 증가
  아니면 → 호출자를 태스크 준비 큐에,
           S 큐의 태스크로 제어 이전

producer:            consumer:
  wait(emptyspots)     wait(fullspots)
  wait(access)         wait(access)
  DEPOSIT              FETCH
  release(access)      release(access)
  release(fullspots)   release(emptyspots)</pre>

<h3><span class="s3">★★★</span> 모니터 (Monitors)</h3>
<ul>
<li>지원: <b>Ada, Java, C#</b>. 공유 데이터와 그 연산을 <b>캡슐화</b>해서 접근을 제한</li>
<li><b>모니터</b>: <b>동기화 메커니즘이 내장된 공유 데이터용 추상 데이터 타입(ADT)</b>. 공유 데이터는 모니터 연산으로만 접근. <b>한 번에 한 태스크만</b> 모니터 안에서 실행</li>
<li><b>경쟁 동기화</b>: <b>묵시적 상호 배제</b>. 공유 데이터가 클라이언트가 아닌 <b>모니터 안</b>에 있음. 모니터가 바쁘면 호출이 <b>묵시적으로 큐에</b> 들어감. 클라이언트에서 명시적 lock 불필요</li>
<li><b>협동 동기화</b>: <b>조건 변수(condition variables)</b> (notFull, notEmpty에 wait/signal). 여전히 <b>프로그래머의 일</b> (버퍼 언더플로·오버플로 방지)</li>
<li>평가: 경쟁 동기화는 <b>세마포보다 나음</b>. 세마포로 모니터 구현 가능, 모니터로 세마포 구현 가능. 협동 동기화는 세마포와 비슷해 <b>같은 문제</b></li>
</ul>

<h3><span class="s3">★★★</span> 메시지 전달 (Message Passing)</h3>
<ul>
<li>동시성의 <b>일반 모델(general model)</b>: 세마포와 모니터를 <b>모두 모델링</b> 가능, 경쟁 동기화만을 위한 것이 아님 → 모니터보다 <b>더 일반적</b></li>
<li>핵심 아이디어: <b>의사 진료</b>처럼 대부분 서로 기다리다가 둘 다 준비되면 만남 = <b>랑데뷰(rendezvous)</b></li>
<li>언어에 필요한 것: ① 태스크가 <b>메시지를 받을 의사</b>를 나타내는 메커니즘 (<b>Ada의 accept</b>) ② 누가 기다리는지 기억하고 다음 메시지를 <b>공정(fair)하게 선택</b>하는 방법</li>
<li><b>랑데뷰</b>: 송신 태스크의 메시지가 수신 태스크에 <b>수락(accept)</b>되었을 때의 <b>실제 메시지 전송</b>. 송신자·수신자가 <b>둘 다 준비</b>되었을 때 일어남. <b>데이터 통신 + 실행 동기화</b> 둘 다 제공</li>
</ul>
<pre>task Receiver is
  entry Receive(Item : in Integer);
end Receiver;
-- Receiver 본체
accept Receive(Item : in Integer) do
  Y := Item * 2;
end Receive;
-- Sender
X := 100;
Receiver.Receive(X);  -- 랑데뷰 → Y = 200</pre>

<h3>★★ Java 스레드 (Java Threads)</h3>
<ul>
<li><b>run()</b>: 스레드가 할 일을 정의. <b>Thread 상속</b> 또는 <b>Runnable 구현</b>으로 생성. <b>start()</b>가 새 스레드를 시작해 run() 실행 (<b>run()을 직접 호출하면 새 스레드 X</b>)</li>
<li>Runnable이 있는 이유: Java는 <b>다중 상속이 없어서</b> 이미 다른 부모 클래스를 상속한 클래스는 Thread를 상속할 수 없음</li>
<li><b>yield()</b>: 다른 스레드에 실행 기회를 주라고 스케줄러에 <b>제안</b> (문맥 교환 보장 X) / <b>sleep(ms)</b>: 일시 중지, <b>모니터 락을 놓지 않음</b> / <b>join()</b>: 지정 스레드가 <b>종료할 때까지</b> 호출 스레드 봉쇄 → <b>협동 동기화</b></li>
<li>우선순위: <b>MIN_PRIORITY = 1</b>, <b>NORM_PRIORITY = 5</b>, <b>MAX_PRIORITY = 10</b>. setPriority()로 변경, 생성한 스레드의 우선순위 상속, <b>실행 순서 보장 X</b></li>
<li><b>Semaphore</b> 클래스 (java.util.concurrent): permit 집합, <b>acquire()</b>(획득 또는 봉쇄)와 <b>release()</b>. 프로그래머가 <b>명시적</b>으로 관리</li>
<li>경쟁 동기화: 모든 객체에 <b>고유 모니터 락(intrinsic monitor lock)</b>. <b>synchronized 메서드</b>와 <b>synchronized 블록</b> <code>synchronized (lockObject) { }</code>. synchronized 메서드를 가진 객체 = 모니터</li>
<li>협동 동기화: Object 클래스의 <b>wait()</b>(락을 놓고 대기, 반환 전 락 재획득), <b>notify()</b>(대기 스레드 <b>하나</b> 깨움), <b>notifyAll()</b>(<b>모두</b> 깨움). <b>락을 소유</b>해야 호출 가능</li>
<li>Java 평가: 비교적 <b>단순한</b> 스레드·모니터 모델, <b>OOP와 통합</b>, synchronized로 <b>내장 상호 배제</b>, 풍부한 라이브러리</li>
</ul>

<h3>★★ C# 스레드 (C# Threads)</h3>
<ul>
<li>Java 기반이지만 큰 차이. <b>ThreadStart 대리자(delegate)</b>가 새 스레드의 진입 메서드 정의: <code>new Thread(new ThreadStart(MyRun1))</code></li>
<li><b>어떤 메서드든</b> 자기 스레드에서 실행 가능. <b>Thread 객체</b>를 만들어 생성. 생성만으로는 시작 X → <b>Start</b>. <b>Join</b>(다른 스레드 종료 대기), <b>Sleep</b>(일시 중지), <b>Abort</b>(종료)</li>
<li><b>액터 스레드(actor thread)</b>: 독립적인 작업 수행 / <b>서버 스레드(server thread)</b>: 호출자로부터 작업 요청을 받아 수행하고 <b>결과를 반환</b> (대리자로 호출). C#은 둘 다, Java run은 모두 액터</li>
<li>동기화 3가지: <b>Interlocked</b> 클래스 (정수 <b>증가·감소만</b> 동기화, 원자적) / <b>lock</b> 문 <code>lock (expression) { }</code> (임계 영역 표시) / <b>Monitor</b> 클래스 (Enter, Exit, Wait, Pulse, PulseAll — 더 정교한 동기화)</li>
<li>C# 평가: Java보다 발전 (<b>어떤 메서드든 스레드로</b>), <b>스레드 종료가 더 깔끔</b>, 동기화가 <b>더 정교</b></li>
</ul>

<h3>★★ 문장 수준 동시성 (Statement-Level Concurrency)</h3>
<ul>
<li>목표: 프로그래머가 프로그램을 <b>다중 프로세서 구조에 사상</b>하는 방법을 <b>컴파일러에 알려주는</b> 메커니즘 제공. 프로세서 간·다른 프로세서 메모리와의 <b>통신 최소화</b></li>
<li><b>고성능 Fortran(High-Performance Fortran, HPF)</b>: 컴파일러에 정보를 주는 확장. <b>프로세서 수, 데이터 분배, 데이터 정렬</b> 지정</li>
</ul>
<pre>!HPF$ PROCESSORS procs (n)     ← 프로세서 수
!HPF$ DISTRIBUTE (kind) ONTO procs
      :: identifier_list
  kind = BLOCK  (블록 단위로 분배)
       | CYCLIC (원소 하나씩 돌아가며)
ALIGN array1_element WITH array2_element
  (배열 분배를 다른 배열과 연관)
FORALL (index = 1:1000)
  list_1(index) = list_2(index)
  → 우변 1000개를 모두 평가한 뒤 배정</pre>
<ul>
<li><b>OpenMP</b>: <b>지시어(directive) 기반</b> (<code>#pragma omp parallel for</code>). 컴파일러·런타임이 병렬 실행 관리, 루프 반복을 스레드에 <b>묵시적(implicit)</b>으로 사상</li>
<li><b>CUDA</b>: <b>GPU</b>용 병렬 프로그래밍 모델. 여러 스레드가 실행하는 <b>커널(kernel)</b>(<code>__global__</code>) 정의, 독립 계산을 GPU 스레드에 <b>명시적(explicit)</b>으로 사상. 동기화 예: <code>__syncthreads()</code>. AI(LLM, 딥러닝)·HPC에 사용</li>
</ul>`,
  cards: [
    { id: "13-1", type: "cmp", star: 3, q: "동시성(concurrency)이란? 논리적 동시성(logical concurrency)과 물리적 동시성(physical concurrency)을 구분하시오.", kw: ["겹치는 시간 동안 진행", "한 프로세서 시분할", "여러 프로세서 실제 동시"], a: "<b>동시성</b>: 여러 태스크가 <b>겹치는 시간 동안 진행</b>되는 능력 — <b>반드시 동시에 물리적으로 실행될 필요는 없음</b><br><b>논리적 동시성</b>: <b>하나의 프로세서를 시분할</b>해서 물리적 동시성이 있는 것처럼 보이게 함 (교차 실행, interleaved)<br><b>물리적 동시성</b>: <b>여러 독립 프로세서</b>에서 실제로 동시에 실행 (여러 제어 스레드)" },
    { id: "13-2", type: "desc", star: 3, q: "동시성이 일어날 수 있는 4가지 수준(level)은? 이 장이 다루는 수준은?", kw: ["명령어", "문장", "단위", "프로그램"], a: "① <b>기계어 명령어 수준(machine instruction level)</b><br>② <b>고급 언어 문장 수준(statement level)</b><br>③ <b>단위 수준(unit level)</b> = 부프로그램 수준<br>④ <b>프로그램 수준(program level)</b><br>명령어·프로그램 수준은 HW·컴파일러·OS가 주로 관리 → 이 장은 <b>문장 수준</b>과 <b>부프로그램(단위) 수준</b>에 집중<br>문장 수준 예: 500번 반복 루프를 풀어 <b>10개 프로세서가 50개 원소씩</b> 동시 처리" },
    { id: "13-3", type: "term", star: 3, q: "컴퓨터 구조의 분류를 제안한 사람(과 연도)은? 분류 기준과 종류는 몇 가지인가?", a: "<b>Flynn (1966)</b> — <b>Flynn의 분류(Flynn's taxonomy)</b><br>기준: <b>명령어 흐름(instruction stream)</b>과 <b>데이터 흐름(data stream)</b> 두 독립 차원, 각각 Single 또는 Multiple<br><b>4가지</b>: <b>SISD, SIMD, MISD, MIMD</b>" },
    { id: "13-4", type: "cmp", star: 2, q: "SISD, SIMD, MISD, MIMD의 특징을 각각 서술하시오.", a: "<b>SISD</b>: <b>직렬(비병렬)</b> 컴퓨터, 결정적 실행, <b>가장 오래된</b> 형태 (단일 CPU PC)<br><b>SIMD</b>: 모든 처리 장치가 같은 클록에 <b>같은 명령어</b>를 <b>서로 다른 데이터</b>에 실행. <b>동기식(lockstep)</b>·결정적. <b>이미지 처리</b> 같은 규칙적 문제. 프로세서 배열·벡터 파이프라인, <b>GPU</b><br><b>MISD</b>: 하나의 데이터 흐름을 여러 처리 장치가 각자 명령어로 처리. <b>실제 예가 거의 없음</b> (주파수 필터, 암호 해독)<br><b>MIMD</b>: 각 프로세서가 <b>다른 명령어 흐름·다른 데이터</b>. 동기/비동기. <b>현재 가장 흔함</b> (슈퍼컴퓨터, 클러스터, 멀티코어 PC). SIMD 하위 요소 포함 가능<br>현대: CPU = MIMD + SIMD, GPU = SIMD/SIMT (CUDA·OpenCL·SYCL), NPU = 텐서 연산 특화" },
    { id: "13-5", type: "term", star: 1, q: "MIMD 컴퓨터가 가장 잘 지원하는 프로그램 동시성 수준은? 다중 프로세서 구조의 역사는?", a: "<b>단위 수준 동시성(unit-level concurrency)</b> — MIMD는 SIMD보다 더 일반적<br>역사: 1950년대 후반 — 범용 프로세서 1개 + 입출력용 특수 프로세서 / 1960년대 초 — <b>여러 완전한 프로세서</b> → <b>프로그램 수준</b> / 1960년대 중반 — <b>여러 부분 프로세서</b> → <b>명령어 수준</b>" },
    { id: "13-6", type: "term", star: 2, q: "제어 스레드(thread of control)란? 코루틴이 의사-동시적(quasi-concurrent)이라 불리는 이유는? 다중 스레드 프로그램이란?", a: "<b>제어 스레드</b>: 프로그램 실행 중 제어가 흐르며 도달하는 <b>프로그램 지점들의 순서</b> (예: S1 → S2 → S3 → S4)<br>코루틴: 실행이 교차되지만 <b>단일 제어 스레드</b>만 가짐 → <b>의사-동시성</b><br><b>다중 스레드(multithreaded)</b> 프로그램: <b>둘 이상의 제어 스레드</b>를 갖도록 설계된 프로그램" },
    { id: "13-7", type: "desc", star: 2, q: "동시성을 사용하는(동시 소프트웨어를 설계하는) 동기(motivations) 4가지는?", a: "① 다중 프로세서 기계에서의 <b>실행 속도</b> (물리적 동시성 가능한 기계가 널리 쓰임)<br>② 프로세서가 <b>하나뿐이어도</b> 동시 실행용으로 작성한 프로그램이 <b>더 빠를 수 있음</b><br>③ <b>다른 소프트웨어 설계 방식</b> — 현실 세계의 많은 상황이 동시적<br>④ 많은 응용이 로컬·네트워크로 <b>여러 기계에 분산</b><br>(웹 서버, OS 등 어디에나 쓰임)" },
    { id: "13-8", type: "cmp", star: 3, q: "태스크(task)의 정의는? 태스크가 일반 부프로그램과 다른 점 3가지는?", kw: ["묵시적 시작", "시작한 단위 중지 X", "제어 복귀 X"], a: "<b>태스크 = 프로세스(process) = 스레드(thread)</b>: 다른 프로그램 단위와 <b>동시에 실행될 수 있는 프로그램 단위</b><br>① 태스크는 <b>묵시적으로 시작</b>될 수 있음<br>② 태스크를 시작한 프로그램 단위가 <b>반드시 일시 중지되지는 않음</b><br>③ 태스크 실행이 끝나도 <b>제어가 호출자로 돌아오지 않을 수 있음</b><br>(태스크는 보통 <b>함께 협력</b>함)" },
    { id: "13-9", type: "term", star: 3, q: "중량급 태스크(heavyweight task)와 경량급 태스크(lightweight task)란? 어떤 종류의 태스크가 동기화를 전혀 필요로 하지 않는가?", kw: ["자신만의 주소 공간", "같은 주소 공간, 효율적", "독립 태스크"], a: "<b>중량급 태스크</b>: <b>자신만의 주소 공간</b>에서 실행<br><b>경량급 태스크</b>: 모두 <b>같은 주소 공간</b>에서 실행 → <b>더 효율적</b><br>동기화 불필요: <b>독립 태스크(disjoint task)</b> — 프로그램의 다른 태스크와 <b>통신하지도, 실행에 영향을 주지도 않는</b> 태스크" },
    { id: "13-10", type: "desc", star: 2, q: "동기화(synchronization)의 정의는? 태스크 통신 수단 3가지와 동기화 제공 방법 3가지는?", a: "<b>동기화</b>: <b>실행 순서와 공유 자원 접근</b>을 제어해서 동시 태스크들의 실행을 <b>조정(coordinate)</b>하는 메커니즘<br>통신 수단: ① <b>공유 비지역 변수</b> ② <b>매개변수</b> ③ <b>메시지 전달</b><br>제공 방법: ① <b>세마포</b> — 카운터와 대기 큐로 <b>명시적</b> 동기화 ② <b>모니터</b> — 공유 데이터 캡슐화, <b>묵시적 상호 배제</b> + 조건 기반 동기화 ③ <b>메시지 전달</b> — 메시지 교환, <b>공유 메모리 불필요</b>" },
    { id: "13-11", type: "cmp", star: 3, q: "협동 동기화(cooperation synchronization)와 경쟁 동기화(competition synchronization)를 정의하고 예를 드시오.", kw: ["올바른 순서 / 특정 활동 완료 대기", "상호 배제 접근 / 공유 자원"], a: "<b>협동 동기화</b>: 의존 태스크·연산의 <b>올바른 순서</b> 보장. 태스크 A가 태스크 B의 <b>특정 활동이 끝나기를 기다려야</b> 계속 실행 가능 — 예: <b>생산자-소비자 문제</b><br><b>경쟁 동기화</b>: 공유 자원에 대한 <b>상호 배제(mutually exclusive) 접근</b> 보장. 둘 이상의 태스크가 <b>동시에 쓸 수 없는 자원</b>을 사용 — 예: <b>공유 카운터</b><br>동시성 설계 문제 중 <b>가장 중요</b>한 것 = 경쟁·협동 동기화 (나머지: 스케줄링 제어, 응용의 스케줄링 영향, 태스크 시작·종료·생성 방법과 시점)" },
    { id: "13-12", type: "term", star: 3, q: "경쟁 조건(race condition)이란? TOTAL = 3일 때 태스크 A: <code>TOTAL = TOTAL + 1</code>, 태스크 B: <code>TOTAL = 2 * TOTAL</code>를 동기화 없이 실행하면 가능한 결과는?", a: "<b>경쟁 조건</b>: 둘 이상의 태스크가 공유 자원을 쓰려고 <b>경주</b>하고, 프로그램 동작이 <b>어느 태스크가 먼저 도착하느냐(경주에서 이기느냐)</b>에 따라 달라지는 상황<br>결과 4가지 (각 연산 = 가져오기 → 계산 → 저장):<br>A 다음 B: <b>8</b> / B 다음 A: <b>7</b> / 둘 다 3을 가져와 A가 먼저 저장, B가 덮어씀: <b>6</b> / 둘 다 가져와 B가 먼저 저장, A가 덮어씀: <b>4</b>" },
    { id: "13-13", type: "term", star: 2, q: "스케줄러(scheduler)의 임무는?", a: "동기화를 제공하려면 태스크 실행을 <b>지연</b>시키는 메커니즘이 필요 → 태스크 실행 제어를 맡는 프로그램<br>태스크 실행을 <b>가용 프로세서에 사상(map)</b>" },
    { id: "13-14", type: "desc", star: 3, q: "태스크가 있을 수 있는 5가지 상태(task states)를 서술하시오. 태스크 준비 큐(task-ready queue)의 목적은?", kw: ["new", "ready", "running", "blocked", "dead"], a: "<b>신규(new)</b>: 생성됐지만 아직 시작 안 함<br><b>준비(ready)</b>: 실행 준비는 됐지만 가용 프로세서가 없어 실행 안 됨<br><b>실행(running)</b>: 현재 실행 중<br><b>봉쇄(blocked)</b>: 실행 중이었지만 지금은 계속할 수 없음 (보통 어떤 <b>이벤트 발생을 기다림</b>)<br><b>종료(dead)</b>: 어떤 의미로도 더 이상 활성 아님<br><b>태스크 준비 큐</b>: <b>준비 상태</b>의 태스크들을 저장 → 프로세서가 비면 여기서 꺼내 실행" },
    { id: "13-15", type: "term", star: 3, q: "지속성(liveness)과 교착 상태(deadlock)를 정의하시오.", a: "<b>지속성</b>: 프로그램 단위가 가질 수도 있고 안 가질 수도 있는 특성. 순차 코드에서는 단위가 <b>결국 실행을 완료한다</b>는 뜻. 동시 환경에서는 태스크가 쉽게 지속성을 잃음<br><b>교착 상태</b>: 동시 환경의 <b>모든 태스크가 지속성을 잃은</b> 상태" },
    { id: "13-16", type: "term", star: 3, q: "세마포(semaphore)란? 제안자, 구성, 연산, 용도는? 태스크 서술자(task descriptor)와 가드(guard)란?", kw: ["Dijkstra 1965", "카운터 + 태스크 서술자 큐", "wait/release (P/V)", "경쟁·협동 둘 다"], a: "<b>Dijkstra (1965)</b>. <b>카운터(counter)</b>와 <b>태스크 서술자를 저장하는 큐(queue)</b>로 구성된 자료구조<br><b>태스크 서술자</b>: 태스크 <b>실행 상태에 관한 모든 관련 정보</b>를 저장하는 자료구조<br><b>가드</b>: 공유 자료구조에 접근하는 코드를 보호하는 장치 — 조건이 참일 때만 그 코드 실행 허용. 세마포로 가드를 구현<br>연산은 <b>wait와 release 두 개뿐</b> (Dijkstra는 <b>P와 V</b>)<br><b>경쟁·협동 동기화 둘 다</b> 제공 가능" },
    { id: "13-17", type: "desc", star: 2, q: "세마포의 wait 연산과 release 연산의 동작은?", a: "<b>wait(S)</b>: S의 카운터 &gt; 0이면 <b>카운터 감소</b> / 아니면 호출자를 <b>S의 큐에 넣고</b> 준비된 태스크로 제어 이전 시도 (태스크 준비 큐가 비어 있으면 <b>교착 상태</b>)<br><b>release(S)</b>: S의 큐가 비어 있으면 <b>카운터 증가</b> / 아니면 호출 태스크를 <b>태스크 준비 큐</b>에 넣고 <b>S의 큐에 있는 태스크</b>로 제어 이전" },
    { id: "13-18", type: "desc", star: 2, q: "생산자-소비자 문제(producer-consumer problem)란? 세마포로 협동 동기화를 어떻게 하나?", a: "한 태스크(생산자)가 데이터를 만들어 <b>공유 버퍼</b>에 넣고, 다른 태스크(소비자)가 꺼내 쓰는 문제 → 버퍼가 <b>가득 찼을 때 넣지 않고(오버플로 방지)</b>, <b>비었을 때 꺼내지 않도록(언더플로 방지)</b> 협동해야 함<br>세마포 2개: <b>emptyspots</b>(빈 칸 수, 초기값 <b>BUFLEN</b>), <b>fullspots</b>(찬 칸 수, 초기값 <b>0</b>)<br>DEPOSIT: emptyspots 확인(wait) → 넣기 → fullspots 증가(release)<br>FETCH: fullspots 확인(wait) → 꺼내기 → emptyspots 증가(release)" },
    { id: "13-19", type: "term", star: 3, q: "이진 세마포(binary semaphore)와 계수 세마포(counting semaphore)란? wait와 release에 필요한 성질은?", a: "<b>이진 세마포</b>: 카운터가 <b>0과 1만</b> 갖는 세마포 — 경쟁 동기화용 <b>access</b><br><b>계수 세마포</b>: 카운터가 <b>0 이상 여러 값</b>을 가짐 — 협동 동기화용 <b>emptyspots, fullspots</b> (빈 칸·찬 칸 개수)<br>wait와 release는 <b>원자적(atomic)</b>이어야 함" },
    { id: "13-20", type: "code", star: 2, q: "세마포 access, fullspots, emptyspots를 사용한 생산자·소비자 태스크의 loop 내용을 순서대로 쓰시오. 각 초기값은?", a: "초기값: access = <b>1</b>, fullspots = <b>0</b>, emptyspots = <b>BUFLEN</b> (슬라이드 한 장에 access 0으로 오타, 교재·다른 슬라이드는 1)<br><b>producer</b>: produce VALUE → <b>wait(emptyspots)</b> → <b>wait(access)</b> → DEPOSIT(VALUE) → <b>release(access)</b> → <b>release(fullspots)</b><br><b>consumer</b>: <b>wait(fullspots)</b> → <b>wait(access)</b> → FETCH(VALUE) → <b>release(access)</b> → <b>release(emptyspots)</b> → consume VALUE" },
    { id: "13-21", type: "desc", star: 3, q: "동기화에 세마포를 사용할 때의 주요 문제(평가)는?", kw: ["wait(fullspots) 누락 → 오버플로", "release(access) 누락 → 교착"], a: "<b>오용(misuse)</b>하기 쉬움 — 프로그래머가 wait·release를 <b>명시적으로</b> 관리해야 함<br>협동 동기화 실패: <b>wait(fullspots)를 빠뜨리면 버퍼 오버플로</b><br>경쟁 동기화 실패: <b>release(access)를 빠뜨리면 교착 상태</b><br>한 태스크라도 동기화를 빠뜨리면(Task B′: wait 없이 <code>count++</code>) 상호 배제가 깨짐" },
    { id: "13-22", type: "term", star: 3, q: "모니터(monitor)란? 모니터를 지원하는 언어는? 모니터는 경쟁 동기화를 어떻게 제공하나?", kw: ["동기화 내장 공유 데이터 ADT", "Ada, Java, C#", "묵시적 상호 배제"], a: "<b>동기화 메커니즘이 내장된 공유 데이터용 추상 데이터 타입(ADT)</b> — 공유 데이터와 연산을 <b>캡슐화</b>해 접근 제한. 공유 데이터는 <b>모니터 연산으로만</b> 접근, <b>한 번에 한 태스크만</b> 모니터 안에서 실행<br>언어: <b>Ada, Java, C#</b><br>경쟁 동기화: <b>묵시적 상호 배제(implicit mutual exclusion)</b> — 공유 데이터가 클라이언트가 아닌 <b>모니터 안</b>에 있고, 모니터가 바쁘면 호출이 <b>묵시적으로 봉쇄·큐잉</b>. 클라이언트에서 명시적 lock 불필요" },
    { id: "13-23", type: "cmp", star: 3, q: "모니터의 협동 동기화 방법과 평가는? 모니터가 세마포보다 나은 점은?", a: "협동 동기화: <b>조건 변수(condition variables)</b> 사용 (BoundedBuffer의 notFull·notEmpty에 wait/signal). 하지만 여전히 <b>프로그래머의 일</b> — 버퍼 언더플로·오버플로 방지를 직접 보장해야 함<br>평가: <b>경쟁 동기화는 세마포보다 나음</b> (묵시적 상호 배제로 오용 위험↓) / 세마포로 모니터 구현 가능, <b>모니터로 세마포 구현 가능</b> / 협동 동기화는 세마포와 비슷해 <b>같은 문제</b>" },
    { id: "13-24", type: "cmp", star: 3, q: "모니터를 통한 동시성과 메시지 전달(message passing)을 통한 동시성 중 어느 것이 더 일반적인가? 메시지 전달의 핵심 아이디어는?", a: "<b>메시지 전달</b>이 더 일반적 — 동시성의 <b>일반 모델</b>로 <b>세마포와 모니터를 모두 모델링</b> 가능, 경쟁 동기화만을 위한 것이 아님<br>핵심 아이디어: <b>의사 진료</b>처럼 대부분은 서로 기다리지만, 둘 다 준비되면 만남 = <b>랑데뷰(rendezvous)</b><br>공유 메모리 모델(세마포·모니터)과 달리 <b>공유 메모리 불필요</b>" },
    { id: "13-25", type: "term", star: 3, q: "랑데뷰(rendezvous)란? 메시지 전달로 동시 태스크를 지원하려면 언어에 무엇이 필요한가? (Ada 예: Sender X := 100; Receiver.Receive(X); / accept Receive(Item) do Y := Item * 2;)", kw: ["accept된 실제 메시지 전송", "둘 다 준비", "통신 + 동기화"], a: "<b>랑데뷰</b>: 송신 태스크의 메시지가 수신 태스크에 <b>수락(accept)</b>되었을 때의 <b>실제 메시지 전송</b>. 송신자와 수신자가 <b>둘 다 통신할 준비</b>가 됐을 때 일어나며, <b>데이터 통신 + 실행 동기화</b>를 모두 제공<br>필요한 것: ① 태스크가 <b>메시지를 받을 의사</b>를 나타내는 메커니즘 (<b>Ada의 accept</b>) ② 누가 기다리는지 기억하고 다음 메시지를 <b>공정(fair)하게 선택</b>하는 방법<br>Ada 예: 랑데뷰 중 송신자는 중지, 끝나면 <b>Y = 200</b>, 둘 다 계속 실행" },
    { id: "13-26", type: "desc", star: 2, q: "Java에서 main과 동시에 실행될 수 있는 프로그램 단위는? 스레드 생성 방법 2가지와 Runnable 인터페이스가 있는 이유는?", a: "<b>run 메서드</b> (스레드가 할 일 정의) — <b>start()</b>가 새 스레드를 시작해 run() 실행. <b>run()을 직접 호출하면 새 스레드가 시작되지 않음</b><br>생성: ① <b>Thread 클래스 상속</b> ② <b>Runnable 인터페이스 구현</b> (객체를 Thread 생성자에 전달)<br>Runnable 이유: Java는 <b>다중 상속이 없음</b> → 이미 <b>다른 부모 클래스</b>를 상속한 클래스는 Thread를 상속할 수 없으므로 Runnable 구현<br>Java run 메서드는 모두 <b>액터(actor)</b>" },
    { id: "13-27", type: "desc", star: 2, q: "Java Thread의 yield, sleep, join 메서드는 각각 무엇을 하는가?", kw: ["yield: 제안(보장 X)", "sleep: 락 유지", "join: 종료까지 봉쇄, 협동"], a: "<b>yield()</b>: 다른 스레드에 실행 기회를 주라고 스케줄러에 <b>제안</b> — <b>문맥 교환을 보장하지 않음</b><br><b>sleep(ms)</b>: 현재 스레드를 일시 중지 — <b>보유한 모니터 락을 놓지 않음</b><br><b>join()</b>: 지정된 스레드가 <b>종료할 때까지</b> 호출 스레드를 봉쇄 → <b>협동 동기화</b> 제공" },
    { id: "13-28", type: "term", star: 1, q: "Java 스레드의 최대·최소(·기본) 우선순위는? 우선순위의 특징은?", a: "<b>MIN_PRIORITY = 1</b>, <b>NORM_PRIORITY = 5</b>, <b>MAX_PRIORITY = 10</b><br><b>setPriority()</b>로 변경. 보통 <b>생성한 스레드의 우선순위를 상속</b>. 실제 스케줄링은 JVM·OS에 달려 <b>실행 순서를 보장하지 않음</b>" },
    { id: "13-29", type: "term", star: 1, q: "Java Semaphore 객체에 사용하는 두 메서드는?", a: "<b>acquire()</b>: permit을 획득하거나 <b>봉쇄</b> (wait에 해당)<br><b>release()</b>: permit을 반환 (release에 해당)<br>java.util.concurrent의 <b>Semaphore</b> 클래스, permit 집합 관리. 경쟁·협동 둘 다 지원하지만 프로그래머가 <b>명시적</b>으로 관리" },
    { id: "13-30", type: "desc", star: 2, q: "synchronized로 선언할 수 있는 Java 구조 2가지는? Java에서 모니터는 어떤 객체인가?", a: "① <b>synchronized 메서드</b> ② <b>synchronized 블록(문)</b> <code>synchronized (lockObject) { /* 임계 영역 */ }</code><br>모든 Java 객체는 <b>고유 모니터 락(intrinsic monitor lock)</b>을 가짐. synchronized 인스턴스 메서드는 그 객체의 락을 획득, <b>한 번에 한 스레드만</b> 락 보유 → 같은 객체의 synchronized 메서드들은 동시에 실행 불가<br>모니터 = <b>synchronized 메서드를 가진 객체</b> (예: Counter의 synchronized increment/get)" },
    { id: "13-31", type: "desc", star: 3, q: "Java에서 협동 동기화를 지원하는 세 메서드의 동작은? 사용 조건은?", kw: ["wait: 락 놓고 대기", "notify: 하나", "notifyAll: 모두", "락 소유 필요"], a: "<b>Object 클래스</b>의 메서드, 객체의 <b>모니터 락을 소유</b>해야 호출 가능<br><b>wait()</b>: 객체의 모니터 락을 <b>놓고</b> 호출 스레드를 중지. 반환 전에 락을 <b>다시 획득</b><br><b>notify()</b>: 그 객체에서 기다리는 스레드 <b>하나</b>를 깨움<br><b>notifyAll()</b>: 기다리는 스레드를 <b>모두</b> 깨움<br>(synchronized만으로는 버퍼 오버플로·언더플로를 처리 못함 → 조건이 만족될 때까지 기다리게 하는 데 필요)" },
    { id: "13-32", type: "desc", star: 2, q: "C# 스레드를 만드는 데 쓰는 객체는? C# 스레드의 기본 연산은?", a: "<b>Thread 객체</b> + 진입 메서드를 정의하는 <b>ThreadStart 대리자(delegate)</b>: <code>Thread myThread = new Thread(new ThreadStart(MyRun1));</code><br>① <b>어떤 메서드든</b> 자기 스레드에서 실행 가능 ② 생성만으로는 시작 X → <b>Start</b> ③ <b>Join</b>: 다른 스레드가 끝날 때까지 대기 ④ <b>Sleep</b>: 일시 중지 ⑤ <b>Abort</b>: 종료 (실제로는 ThreadAbortException을 던짐)" },
    { id: "13-33", type: "cmp", star: 2, q: "액터 스레드(actor thread)와 서버 스레드(server thread)란? Java와 C# 스레드는 각각 어느 쪽이 될 수 있나?", a: "<b>액터 스레드</b>: 특별히 호출되지 않고 시작되어 <b>독립적인 작업</b>을 수행 (매개변수·반환값 없음)<br><b>서버 스레드</b>: 호출자로부터 <b>작업 요청을 받아 수행하고 결과를 반환</b> (대리자로 호출: <code>func(10)</code>, <code>func.Invoke(10)</code>)<br>Java: <b>액터만</b> (run 메서드는 모두 액터) / C#: <b>둘 다</b>" },
    { id: "13-34", type: "cmp", star: 2, q: "C# 스레드를 동기화하는 3가지 방법은?", kw: ["Interlocked", "lock", "Monitor"], a: "① <b>Interlocked 클래스</b>: 동기화할 연산이 <b>정수의 증가·감소뿐</b>일 때 (원자적) — <code>Interlocked.Increment(ref counter)</code><br>② <b>lock 문</b>: 스레드 코드의 <b>임계 영역(critical section)</b>을 표시 — <code>lock (token) { counter++; }</code><br>③ <b>Monitor 클래스</b>: 더 <b>정교한</b> 동기화 — <b>Enter, Exit, Wait, Pulse, PulseAll</b>" },
    { id: "13-35", type: "cmp", star: 1, q: "Java 스레드와 C# 스레드(동시성)의 평가는?", a: "<b>Java 장점</b>: 비교적 <b>단순한</b> 스레드·모니터 모델, <b>객체지향과 통합</b>, synchronized로 <b>내장 상호 배제</b>, 풍부한 동시성 라이브러리<br><b>C#</b>: Java 스레드보다 발전 — <b>어떤 메서드든</b> 스레드로 실행 가능, 스레드 <b>종료가 더 깔끔</b>, 동기화가 <b>더 정교</b>" },
    { id: "13-36", type: "desc", star: 2, q: "문장 수준 동시성(statement-level concurrency)의 목표는? 고성능 Fortran(HPF)의 주요 명세는?", a: "목표: 프로그래머가 프로그램을 <b>다중 프로세서 구조에 사상</b>하는 방법을 <b>컴파일러에 알려주는</b> 메커니즘 제공 + 프로세서 간 <b>통신 최소화</b><br><b>HPF</b>: 컴파일러가 다중 프로세서용 코드를 최적화하도록 정보를 주는 <b>확장 모음</b><br>· 프로세서 수: <code>!HPF$ PROCESSORS procs (n)</code><br>· 데이터 분배: <code>!HPF$ DISTRIBUTE (kind) ONTO procs :: identifier_list</code> — kind = <b>BLOCK</b>(블록 단위) 또는 <b>CYCLIC</b>(원소 하나씩 돌아가며)<br>· 정렬: <code>ALIGN array1_element WITH array2_element</code> (한 배열의 분배를 다른 배열과 연관)" },
    { id: "13-37", type: "term", star: 1, q: "HPF의 FORALL 문은 무엇을 지정하는가? <code>FORALL (index = 1:1000) list_1(index) = list_2(index)</code>", a: "<b>동시에 실행될 수 있는</b> 문장 목록을 지정<br>1,000개 배정의 <b>우변(RHS)을 모두 평가한 뒤에</b> 배정이 일어남" },
    { id: "13-38", type: "cmp", star: 2, q: "OpenMP와 CUDA를 비교하시오.", a: "<b>OpenMP</b>: <b>지시어(directive) 기반</b> 병렬 프로그래밍 모델 (<code>#pragma omp parallel for</code>). 프로그래머는 어떤 루프·블록이 동시 실행 가능한지만 지정, 컴파일러·런타임이 관리. 루프 반복을 스레드에 <b>묵시적(implicit)</b>으로 사상<br><b>CUDA</b>: <b>GPU</b>용 병렬 프로그래밍 모델. 여러 스레드가 실행하는 <b>커널(kernel)</b>(<code>__global__</code>, <code>&lt;&lt;&lt;블록 수, 스레드 수&gt;&gt;&gt;</code>) 정의. 독립 계산을 GPU 스레드에 <b>명시적(explicit)</b>으로 사상. 동기화: <code>__syncthreads()</code>. AI(LLM, 딥러닝)·HPC에 사용" }
  ]
});
