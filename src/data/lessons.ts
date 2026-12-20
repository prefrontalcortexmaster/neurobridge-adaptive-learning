import { LessonModule } from '../types';

export const LESSON_MODULES: LessonModule[] = [
  {
    id: 'working-memory',
    order: 1,
    category: { ko: '인지과학 기초', en: 'Cognitive Foundations' },
    title: {
      ko: '작업기억과 인지 부하 관리',
      en: 'Working Memory & Cognitive Load',
    },
    subtitle: {
      ko: '제한된 정보 처리 용량을 이해하고 청킹(묶음화)으로 학습 부담을 줄이는 원리',
      en: 'Understanding limited processing bandwidth and easing mental load through chunking.',
    },
    estimatedMinutes: 15,
    difficulty: { ko: '입문', en: 'Introductory' },
    relatedTracks: ['neuroscience', 'data_literacy'],
    learningObjectives: [
      {
        ko: '작업기억의 용량 제한이 읽기·문제 풀이에 미치는 영향을 설명할 수 있다.',
        en: 'Explain how limited working memory slots shape reading and problem solving.',
      },
      {
        ko: '불필요한 외재적 인지 부하를 줄이는 환경 구성을 적용할 수 있다.',
        en: 'Identify ways to minimize extraneous visual and textual clutter.',
      },
      {
        ko: '청킹(Chunking) 기법을 이용해 긴 정보를 의미 단위로 묶을 수 있다.',
        en: 'Apply chunking to group raw items into meaningful, memorable units.',
      },
    ],
    visualConfig: {
      type: 'working_memory',
      caption: {
        ko: '시뮬레이션: 동시 정보 개수와 청킹 적용 여부에 따른 작업기억 버퍼 점유율 변화',
        en: 'Interactive model: working memory buffer load with and without chunking.',
      },
      interactionHint: {
        ko: '슬라이더를 움직여 정보 개수를 늘린 뒤 청킹 토글을 켜 보세요.',
        en: 'Adjust the item count slider, then toggle chunking to observe buffer relief.',
      },
    },
    written: {
      fullParagraphs: [
        {
          ko: '작업기억(Working Memory)은 우리가 방금 들은 설명이나 화면의 시각 단서를 잠시 붙잡아 두면서 사고하고 조작하는 정신적 작업대입니다. 장기기억과 달리 한 번에 다룰 수 있는 독립적인 정보 단위는 보통 3~5개 수준으로 제한되어 있습니다. 따라서 한 화면에 긴 문단, 복잡한 도표, 잦은 알림이 동시에 나타나면 뇌는 본질적인 개념을 이해하기보다 정보를 붙잡고 정리하는 데 에너지를 소모하게 됩니다.',
          en: 'Working memory acts as a mental workbench where you briefly hold and manipulate information while reading, listening, or solving problems. Unlike long-term storage, its active capacity is typically limited to around three to five independent elements at once. When a screen crowds dense paragraphs, complex diagrams, and alerts together, effort shifts away from comprehension toward simply juggling competing signals.',
        },
        {
          ko: '인지 부하 이론(Cognitive Load Theory)에서는 학습 중 발생하는 부담을 세 가지로 구분합니다. 개념 자체가 지닌 본질적 부하, 산만한 레이아웃에서 오는 외재적 부하, 그리고 새로운 스키마를 연결하는 생산적 부하입니다. 신경다양성을 존중하는 학습 환경은 본질적 내용을 단순화해 깎아내리는 것이 아니라, 불필요한 외재적 부하를 덜어내어 학습자가 의미 형성에 에너지를 쓰도록 돕습니다.',
          en: 'Cognitive Load Theory distinguishes three types of effort: intrinsic load from the complexity of the topic itself, extraneous load caused by cluttered presentation, and germane load invested in building lasting mental models. Neuro-inclusive design does not remove intellectual depth; instead, it strips away extraneous friction so energy can focus on genuine understanding.',
        },
        {
          ko: '가장 실천하기 쉬운 전략은 청킹(Chunking)입니다. 개별 사실들을 따로 기억하는 대신 의미 있는 상위 묶음으로 재구성하면 같은 용량 안에서 훨씬 많은 정보를 안정적으로 다룰 수 있습니다. 예를 들어 무작위 숫자 9개를 외우는 것보다 세 자리씩 의미 있는 코드로 묶는 것이 훨씬 수월하며, 긴 학술 텍스트도 짧은 질문-핵심-예시 단위로 나누면 집중 유지가 쉬워집니다.',
          en: 'One practical strategy is chunking: grouping isolated details into larger meaningful units so they occupy fewer working memory slots. Remembering nine random digits feels strenuous, whereas three familiar clusters feel effortless. In academic reading, separating dense prose into question, core claim, and example blocks lowers processing strain.',
        },
      ],
      chunkedSteps: [
        {
          title: { ko: '01. 작업기억은 제한된 작업대입니다', en: '01. Working memory has limited space' },
          body: {
            ko: '한 번에 3~5개의 독립 단위를 잠시 붙잡아 처리합니다. 동시 자극이 많아지면 이해 속도가 급격히 떨어집니다.',
            en: 'It comfortably handles about 3–5 independent units at once; competing stimuli slow comprehension.',
          },
        },
        {
          title: { ko: '02. 외재적 부하를 먼저 줄입니다', en: '02. Reduce extraneous friction first' },
          body: {
            ko: '불필요한 장식, 알림, 빽빽한 줄글을 정리하면 개념의 깊이를 유지하면서도 집중력을 아낄 수 있습니다.',
            en: 'Clearing visual clutter and walls of text preserves rigor while protecting attention.',
          },
        },
        {
          title: { ko: '03. 청킹으로 정보 단위를 묶습니다', en: '03. Group details into chunks' },
          body: {
            ko: '낱개의 사실을 2~3개의 의미 묶음으로 정리하면 작업기억 슬롯을 효율적으로 사용하고 기억 인출이 쉬워집니다.',
            en: 'Combining individual items into meaningful patterns frees slots and improves recall.',
          },
        },
        {
          title: { ko: '04. 멀티모달 전환을 활용합니다', en: '04. Share load across channels' },
          body: {
            ko: '글로만 읽기 버거울 때 시각 도표나 짧은 음성 낭독으로 전환하면 정보 처리 채널을 분산할 수 있습니다.',
            en: 'Switching to a visual model or audio narration spreads cognitive effort across senses.',
          },
        },
      ],
      summaryBullets: [
        {
          ko: '작업기억 용량은 한 번에 약 3~5개 단위로 유한합니다.',
          en: 'Active working memory handles roughly 3–5 units at a time.',
        },
        {
          ko: '적응형 UI의 핵심은 난이도 하향이 아닌 불필요한 시각·텍스트 노이즈 제거입니다.',
          en: 'Good adaptive design lowers extraneous noise rather than academic depth.',
        },
        {
          ko: '청킹(묶음화)과 단계별 제시는 인지 과부하를 효과적으로 완화합니다.',
          en: 'Chunking and progressive reveal meaningfully reduce processing overload.',
        },
      ],
      glossary: [
        {
          term: { ko: '작업기억 (Working Memory)', en: 'Working Memory' },
          definition: {
            ko: '사고, 읽기, 문제 해결을 수행하는 동안 정보를 일시적으로 유지하고 조작하는 인지 체계.',
            en: 'The short-term cognitive system that holds and manipulates active information during tasks.',
          },
        },
        {
          term: { ko: '외재적 인지 부하', en: 'Extraneous Cognitive Load' },
          definition: {
            ko: '학습 내용 자체의 어려움이 아니라, 비효율적인 화면 구성이나 산만한 환경으로 생기는 불필요한 부담.',
            en: 'Avoidable mental effort introduced by cluttered layout, noise, or unclear presentation.',
          },
        },
        {
          term: { ko: '청킹 (Chunking)', en: 'Chunking' },
          definition: {
            ko: '여러 개별 정보를 의미 있는 상위 단위로 묶어 기억 효율을 높이는 전략.',
            en: 'Grouping discrete facts into structured, meaningful clusters to fit within memory limits.',
          },
        },
      ],
    },
    audio: {
      intro: {
        ko: '이 오디오 학습은 작업기억의 개념과 청킹 전략을 5개의 짧은 문장으로 나누어 천천히 안내합니다.',
        en: 'This paced narration introduces working memory and chunking across five concise sentences.',
      },
      sentences: [
        {
          ko: '작업기억은 우리가 새로운 개념을 읽고 이해하는 동안 정보를 잠시 올려두는 정신적 작업대입니다.',
          en: 'Working memory is a mental workbench where you briefly hold ideas while reading and reasoning.',
        },
        {
          ko: '한 번에 처리할 수 있는 정보 단위는 보통 세 개에서 다섯 개 정도로 제한되어 있습니다.',
          en: 'Because it typically holds three to five independent units, overcrowding slows comprehension.',
        },
        {
          ko: '복잡한 화면이나 빽빽한 긴 문단은 내용과 무관한 외재적 인지 부하를 높여 피로를 유발합니다.',
          en: 'Dense walls of text and visual distractions add extraneous cognitive load that drains energy.',
        },
        {
          ko: '청킹 전략을 사용하면 개별 사실을 의미 있는 묶음으로 정리해 훨씬 적은 부담으로 기억할 수 있습니다.',
          en: 'Chunking gathers scattered details into meaningful groups so your mind tracks them comfortably.',
        },
        {
          ko: '지금 화면의 시각 모드에서 청킹 토글을 눌러 작업기억 슬롯이 줄어드는 변화를 직접 확인해 보세요.',
          en: 'Try toggling chunking inside the Visual Mode to see how fewer active slots lower mental load.',
        },
      ],
    },
    quiz: [
      {
        id: 'wm-q1',
        prompt: {
          ko: '복잡한 레이아웃과 잦은 알림으로 인해 학습과 무관하게 발생하는 정신적 부담을 무엇이라 하나요?',
          en: 'What term describes avoidable mental effort caused by cluttered layouts or notifications?',
        },
        options: [
          { ko: '외재적 인지 부하', en: 'Extraneous cognitive load' },
          { ko: '장기기억 공고화', en: 'Long-term consolidation' },
          { ko: '간격 반복 효과', en: 'Spacing effect' },
        ],
        correctIndex: 0,
        explanation: {
          ko: '외재적 인지 부하는 내용 자체의 난이도가 아니라 정보 제시 방식과 환경의 산만함에서 비롯됩니다.',
          en: 'Extraneous load comes from how information is presented rather than the intrinsic complexity of the topic.',
        },
      },
      {
        id: 'wm-q2',
        prompt: {
          ko: '청킹(Chunking)이 작업기억에 도움이 되는 가장 주된 이유는 무엇인가요?',
          en: 'Why does chunking help reduce strain on working memory?',
        },
        options: [
          { ko: '감각 정보를 완전히 차단하기 때문', en: 'It blocks all sensory input completely' },
          { ko: '낱개 항목을 의미 단위로 묶어 점유 슬롯을 줄이기 때문', en: 'It groups discrete items into fewer meaningful units' },
          { ko: '학습 시간을 무조건 절반으로 줄여주기 때문', en: 'It automatically cuts study time in half' },
        ],
        correctIndex: 1,
        explanation: {
          ko: '여러 개별 요소를 익숙한 패턴이나 의미 묶음으로 합치면 제한된 슬롯을 효율적으로 사용할 수 있습니다.',
          en: 'Grouping related items into cohesive clusters lets more information fit comfortably inside active slots.',
        },
      },
      {
        id: 'wm-q3',
        prompt: {
          ko: 'NeuroBridge의 적응형 읽기 밀도 조정은 어떤 목표를 지향하나요?',
          en: 'What is the primary goal of adapting reading density in NeuroBridge?',
        },
        options: [
          { ko: '핵심 학술 내용을 삭제하여 시험을 쉽게 만들기', en: 'Removing core concepts to make tests trivial' },
          { ko: '불필요한 처리 마찰을 줄여 개념 이해에 집중하도록 돕기', en: 'Lowering presentation friction so focus stays on understanding' },
          { ko: '사용자의 의학적 인지 능력을 진단하기', en: 'Diagnosing a learner’s medical cognitive profile' },
        ],
        correctIndex: 1,
        explanation: {
          ko: '정보 제시 밀도를 조절하는 목적은 내용의 깊이를 유지하면서 학습자가 자신에게 편한 호흡으로 이해하도록 돕는 것입니다.',
          en: 'Adaptive density preserves academic depth while letting learners process ideas at a comfortable pace.',
        },
      },
    ],
  },
  {
    id: 'neuroplasticity-spacing',
    order: 2,
    category: { ko: '기억과 학습 전략', en: 'Memory & Retention' },
    title: {
      ko: '신경가소성과 간격 반복 학습',
      en: 'Neuroplasticity & Spaced Repetition',
    },
    subtitle: {
      ko: '한 번에 몰아치는 벼락치기 대신, 짧은 간격으로 연결을 강화하는 학습 원리',
      en: 'How brief, spaced reviews build stronger pathways than long cramming sessions.',
    },
    estimatedMinutes: 12,
    difficulty: { ko: '입문', en: 'Introductory' },
    relatedTracks: ['neuroscience', 'academic_writing'],
    learningObjectives: [
      {
        ko: '경험과 반복을 통해 시냅스 연결이 변하는 신경가소성의 개념을 설명할 수 있다.',
        en: 'Describe neuroplasticity as experience-driven strengthening of neural connections.',
      },
      {
        ko: '집중 학습(Cramming)과 간격 반복(Spaced Practice)의 기억 곡선 차이를 비교할 수 있다.',
        en: 'Compare retention patterns between single cramming and spaced review cycles.',
      },
      {
        ko: '자신의 집중 시간에 맞춘 현실적인 복습 주기를 계획할 수 있다.',
        en: 'Design a sustainable spaced review schedule aligned with personal energy.',
      },
    ],
    visualConfig: {
      type: 'spaced_repetition',
      caption: {
        ko: '시뮬레이션: 반복 횟수와 복습 간격에 따른 개념적 기억 유지 곡선 비교',
        en: 'Interactive curve: comparing single-study decay versus spaced review reinforcement.',
      },
      interactionHint: {
        ko: '복습 횟수 슬라이더를 올려 곡선이 어떻게 완만해지는지 살펴보세요.',
        en: 'Increase review count to watch how each reminder slows the forgetting curve.',
      },
    },
    written: {
      fullParagraphs: [
        {
          ko: '우리의 뇌는 성인이 된 이후에도 고정되어 있지 않고, 새로운 경험과 연습에 따라 신경 세포 간의 연결 강도를 꾸준히 조정합니다. 이를 신경가소성(Neuroplasticity)이라고 부릅니다. 학습은 단 한 번의 강렬한 주입이 아니라, 같은 개념을 서로 다른 맥락에서 다시 불러오며 연결 경로를 조금씩 다져 가는 과정에 가깝습니다.',
          en: 'The brain remains adaptable throughout life, adjusting connection strength between neurons in response to practice and experience—a property called neuroplasticity. Durable learning rarely comes from one intense burst; it grows from retrieving and revisiting ideas across distinct contexts over time.',
        },
        {
          ko: '간격 반복(Spaced Repetition)은 정보가 완전히 잊히기 직전에 짧은 복습을 배치하는 전략입니다. 60분을 한 번에 이어서 공부하는 것보다 15분씩 네 번으로 나누어 며칠 간격으로 다시 확인하면, 인출할 때 발생하는 적절한 노력이 장기 기억으로의 전환을 촉진합니다. 동시에 한 번의 학습 시간이 짧아져 주의력 유지가 어려운 학습자에게도 진입 장벽이 낮아집니다.',
          en: 'Spaced repetition schedules brief reviews just as memory begins to fade. Four 15-minute sessions spread over days generally produce steadier retention than one continuous 60-minute block. Shorter sessions also lower the barrier to starting when sustained focus feels demanding.',
        },
      ],
      chunkedSteps: [
        {
          title: { ko: '01. 반복이 연결 경로를 강화합니다', en: '01. Retrieval strengthens pathways' },
          body: {
            ko: '신경가소성 원리에 따라 개념을 다시 떠올리는 경험 자체가 학습 회로를 더 탄탄하게 만듭니다.',
            en: 'Each active recall attempt reinforces the neural connections linked to that concept.',
          },
        },
        {
          title: { ko: '02. 망각이 시작되기 전에 가볍게 복습합니다', en: '02. Review before full fade' },
          body: {
            ko: '1일, 3일, 7일처럼 간격을 점점 넓혀 5~10분만 확인해도 기억 유지 기간이 길어집니다.',
            en: 'Brief 5-minute check-ins at expanding intervals stretch memory stability.',
          },
        },
        {
          title: { ko: '03. 짧은 세션이 꾸준함을 지킵니다', en: '03. Shorter blocks protect momentum' },
          body: {
            ko: '긴 벼락치기보다 10~15분의 예측 가능한 루틴이 피로를 줄이고 지속성을 높입니다.',
            en: 'Predictable 10–15 minute sessions reduce fatigue and make consistency achievable.',
          },
        },
      ],
      summaryBullets: [
        {
          ko: '신경가소성은 연습과 경험을 통해 연결이 재구성되는 뇌의 특성입니다.',
          en: 'Neuroplasticity reflects the brain’s ongoing capacity to remodel connections.',
        },
        {
          ko: '간격을 둔 짧은 반복은 한 번의 장시간 학습보다 지속적인 기억에 유리합니다.',
          en: 'Distributed short reviews support steadier recall than single long cram sessions.',
        },
      ],
      glossary: [
        {
          term: { ko: '신경가소성 (Neuroplasticity)', en: 'Neuroplasticity' },
          definition: {
            ko: '학습, 경험, 반복 훈련에 반응하여 뇌의 신경 연결망이 구조적·기능적으로 변화하는 능력.',
            en: 'The brain’s ability to reorganize synaptic connections through learning and experience.',
          },
        },
        {
          term: { ko: '간격 반복 (Spaced Repetition)', en: 'Spaced Repetition' },
          definition: {
            ko: '복습 간격을 점차 늘려가며 핵심 개념을 다시 인출하는 장기 기억 강화 방법.',
            en: 'Revisiting material across expanding time intervals to counteract forgetting.',
          },
        },
      ],
    },
    audio: {
      intro: {
        ko: '짧은 휴식과 간격 반복이 장기 기억과 집중 유지에 어떤 도움을 주는지 들어보세요.',
        en: 'Listen to how spaced intervals and rest support lasting learning and steady focus.',
      },
      sentences: [
        {
          ko: '신경가소성은 새로운 것을 배우고 연습할 때마다 뇌의 연결이 조금씩 단단해지는 성질입니다.',
          en: 'Neuroplasticity means the connections in your brain gradually adapt as you practice new ideas.',
        },
        {
          ko: '한 번에 많은 양을 외우는 벼락치기는 단기적으로는 빠른 듯하지만 며칠 내로 쉽게 희미해집니다.',
          en: 'Cramming feels productive in the moment, yet newly memorized details fade rapidly within days.',
        },
        {
          ko: '반면 하루, 사흘, 일주일처럼 간격을 두고 짧게 떠올려 보면 기억이 훨씬 안정적으로 이어집니다.',
          en: 'Reviewing briefly after one day, three days, and a week helps stabilize those connections.',
        },
        {
          ko: '수면과 짧은 휴식은 깨어 있는 동안 입력된 정보를 뇌가 차분히 정리하는 소중한 시간입니다.',
          en: 'Rest breaks and sleep provide essential downtime for the brain to organize what you studied.',
        },
      ],
    },
    quiz: [
      {
        id: 'sr-q1',
        prompt: {
          ko: '경험과 학습을 통해 뇌의 신경 연결이 변화하는 특성을 무엇이라 부르나요?',
          en: 'What is the brain’s ability to reorganize connections through experience called?',
        },
        options: [
          { ko: '신경가소성', en: 'Neuroplasticity' },
          { ko: '시각 과부하', en: 'Visual overload' },
          { ko: '주의 분산', en: 'Attention switching' },
        ],
        correctIndex: 0,
        explanation: {
          ko: '신경가소성은 반복적인 경험과 회상을 통해 연결 강도가 조정되는 뇌의 기본 원리입니다.',
          en: 'Neuroplasticity allows networks to strengthen and adapt with repeated practice.',
        },
      },
      {
        id: 'sr-q2',
        prompt: {
          ko: '같은 총 60분 학습이라면 어떤 배치가 장기 기억과 집중 유지에 일반적으로 더 유리한가요?',
          en: 'For 60 total study minutes, which schedule generally supports better long-term recall?',
        },
        options: [
          { ko: '하루에 60분 연속 학습', en: 'One continuous 60-minute block' },
          { ko: '며칠에 걸쳐 15분씩 4회 나누어 학습', en: 'Four 15-minute blocks spread over several days' },
          { ko: '설명 없이 영상만 60분 배경 재생', en: 'Playing a lecture silently in the background' },
        ],
        correctIndex: 1,
        explanation: {
          ko: '시간을 나누어 다시 떠올리는 간격 반복은 망각을 늦추고 회당 부담도 줄여 줍니다.',
          en: 'Distributing practice into shorter spaced sessions lowers fatigue and strengthens recall.',
        },
      },
      {
        id: 'sr-q3',
        prompt: {
          ko: '간격 반복 시뮬레이션 곡선은 어떤 성격의 자료인가요?',
          en: 'What does the spaced repetition curve in this prototype represent?',
        },
        options: [
          { ko: '개인의 의학적 기억력 판정 결과', en: 'A clinical memory test score' },
          { ko: '개념 이해를 돕는 교육용 시뮬레이션 모델', en: 'An illustrative educational simulation model' },
          { ko: '실시간 뇌파 측정 데이터', en: 'Live EEG brainwave telemetry' },
        ],
        correctIndex: 1,
        explanation: {
          ko: '본 그래프는 학습 원리를 직관적으로 보여주는 개념 모델이며, 실제 수치는 학습자와 과제에 따라 다릅니다.',
          en: 'The curve illustrates the principle conceptually and does not measure individual clinical memory.',
        },
      },
    ],
  },
  {
    id: 'executive-chunking',
    order: 3,
    category: { ko: '학습 실행 전략', en: 'Study Execution' },
    title: {
      ko: '실행 기능과 과제 분할 전략',
      en: 'Executive Function & Task Chunking',
    },
    subtitle: {
      ko: '큰 과제를 시작하기 막막할 때, 작은 첫 행동으로 전환하는 단계별 설계',
      en: 'Turning overwhelming assignments into approachable first steps.',
    },
    estimatedMinutes: 14,
    difficulty: { ko: '응용', en: 'Applied' },
    relatedTracks: ['systems_thinking', 'academic_writing'],
    learningObjectives: [
      {
        ko: '계획·착수·전환을 돕는 실행 기능의 역할을 이해할 수 있다.',
        en: 'Understand how executive functions coordinate planning, initiation, and shifting.',
      },
      {
        ko: '모호한 대형 과제를 5~10분 단위의 구체적 행동으로 쪼갤 수 있다.',
        en: 'Break vague, large assignments into concrete 5–10 minute actions.',
      },
      {
        ko: '완벽주의로 인한 착수 지연을 줄이는 체크리스트를 구성할 수 있다.',
        en: 'Use micro-step checklists to lower task initiation friction.',
      },
    ],
    visualConfig: {
      type: 'task_chunking',
      caption: {
        ko: '시뮬레이션: 단일 대형 과제를 작은 단계로 분할했을 때 체감 착수 부담의 변화',
        en: 'Interactive planner: see how breaking down a large paper lowers per-step friction.',
      },
      interactionHint: {
        ko: '분할 단계 수 슬라이더를 조절하여 각 마이크로 단계를 확인해 보세요.',
        en: 'Slide to adjust step granularity and watch each micro-task appear.',
      },
    },
    written: {
      fullParagraphs: [
        {
          ko: '‘보고서 쓰기’처럼 크고 추상적인 목표는 시작 버튼을 누르기 어렵게 만듭니다. 뇌의 실행 기능(Executive Function)은 목표를 세우고, 우선순위를 정하며, 주의를 전환하고, 실제로 행동에 착수하도록 조율합니다. 하지만 에너지가 지치거나 과제 범위가 불명확하면 의지력 문제가 아니라 착수 마찰(Initiation Friction)이 커져서 미루게 됩니다.',
          en: 'Broad goals like "write a research paper" often create hesitation. Executive function coordinates planning, prioritization, shifting attention, and starting action. When task boundaries feel vague or energy runs low, delay usually reflects high initiation friction rather than a lack of effort.',
        },
        {
          ko: '효과적인 해법은 ‘생각’이 아닌 ‘관찰 가능한 작은 행동’으로 과제를 분할하는 것입니다. 예를 들어 “서론 완성하기” 대신 “문서 열고 연구 질문 한 문장 적기”처럼 5분 안에 끝낼 수 있는 단위로 나누면 첫 단계의 부담이 현저히 줄어듭니다. 작은 완료 표시 하나가 다음 단계로 이어지는 자연스러운 추진력이 됩니다.',
          en: 'Breaking a goal down into tiny, observable actions lowers that friction immediately. Replacing "finish introduction" with "open document and draft one research question" makes the first step solvable in five minutes. Completing one concrete step builds steady momentum for the next.',
        },
      ],
      chunkedSteps: [
        {
          title: { ko: '01. 모호한 목표를 동사형 행동으로 바꾸기', en: '01. Convert vague goals to verbs' },
          body: {
            ko: '‘공부하기’ 대신 ‘핵심 용어 3개 읽고 한 줄씩 적기’처럼 눈에 보이는 완료 기준을 정합니다.',
            en: 'Replace "study" with visible actions like "read 3 terms and note 1 line each."',
          },
        },
        {
          title: { ko: '02. 첫 5분 행동만 시야에 두기', en: '02. Keep only the first 5 minutes visible' },
          body: {
            ko: '전체 목차가 부담스러우면 지금 할 한 단계만 열어 두고 나머지는 잠시 접어둡니다.',
            en: 'Hide future steps temporarily so your attention can settle on just one manageable action.',
          },
        },
        {
          title: { ko: '03. 체크와 짧은 보상으로 전환하기', en: '03. Close loops with gentle pauses' },
          body: {
            ko: '한 단계를 마치면 타이머 휴식을 활용해 뇌에 완료 신호를 주고 다음 호흡을 준비합니다.',
            en: 'Acknowledge each completed step and pause briefly before shifting to the next.',
          },
        },
      ],
      summaryBullets: [
        {
          ko: '미루기는 종종 의지가 아니라 높은 착수 마찰 때문에 발생합니다.',
          en: 'Task delay is often driven by unclear, heavy starting friction rather than apathy.',
        },
        {
          ko: '5~10분 단위의 구체적인 첫 행동이 가장 강력한 시작 도구입니다.',
          en: 'A concrete 5–10 minute first step is the most reliable way to begin.',
        },
      ],
      glossary: [
        {
          term: { ko: '실행 기능 (Executive Function)', en: 'Executive Function' },
          definition: {
            ko: '목표 설정, 계획 수립, 작업 기억 유지, 주의 전환, 자기 조절을 담당하는 상위 인지 기능.',
            en: 'Cognitive control processes supporting planning, starting, shifting, and monitoring tasks.',
          },
        },
        {
          term: { ko: '착수 마찰 (Initiation Friction)', en: 'Initiation Friction' },
          definition: {
            ko: '과제가 너무 크거나 막연하게 느껴질 때 첫 행동을 시작하기 어렵게 만드는 심리적 저항.',
            en: 'The mental resistance felt when starting an ambiguous or overly large assignment.',
          },
        },
      ],
    },
    audio: {
      intro: {
        ko: '큰 과제가 막막하게 느껴질 때 작은 단계로 출발하는 실행 전략을 음성으로 들어보세요.',
        en: 'Explore practical ways to break overwhelming projects into calm, doable first actions.',
      },
      sentences: [
        {
          ko: '보고서나 시험 준비처럼 범위가 큰 과제는 시작하기 전부터 큰 부담으로 다가옵니다.',
          en: 'Large assignments like term papers can feel heavy before you even write a single sentence.',
        },
        {
          ko: '이것은 게으름 때문이 아니라, 무엇부터 해야 할지 불명확해 생기는 착수 마찰 때문입니다.',
          en: 'This hesitation reflects unclear initiation friction, not a personal flaw or lack of care.',
        },
        {
          ko: '해결의 첫걸음은 전체 완성 대신 오 분 안에 끝낼 수 있는 구체적인 행동 하나를 적는 것입니다.',
          en: 'Start by naming one concrete action you can genuinely finish in about five minutes.',
        },
        {
          ko: '문서를 열고 연구 질문 한 문장을 쓰는 것만으로도 이미 과제의 가장 어려운 문턱을 넘은 것입니다.',
          en: 'Simply opening your draft and writing one guiding question clears the hardest threshold.',
        },
      ],
    },
    quiz: [
      {
        id: 'ec-q1',
        prompt: {
          ko: '과제 분할 시 가장 착수 부담을 낮추는 목표 표현은 어느 것인가요?',
          en: 'Which goal wording minimizes initiation friction the most?',
        },
        options: [
          { ko: '완벽한 학기말 보고서 작성하기', en: 'Write a flawless final report' },
          { ko: '문서 열고 연구 질문 1문장 적기 (5분)', en: 'Open doc and draft 1 research question (5 min)' },
          { ko: '이번 주 내내 열심히 공부하기', en: 'Study really hard all week' },
        ],
        correctIndex: 1,
        explanation: {
          ko: '시간 범위와 완료 결과가 눈에 보이는 짧은 행동 단위가 착수 장벽을 가장 크게 낮춰 줍니다.',
          en: 'Specific, time-bounded actions with a clear endpoint are much easier for executive control to start.',
        },
      },
      {
        id: 'ec-q2',
        prompt: {
          ko: '계획, 주의 전환, 작업 시작을 조율하는 인지 기능은 무엇인가요?',
          en: 'Which cognitive set coordinates planning, starting, and shifting attention?',
        },
        options: [
          { ko: '실행 기능 (Executive Function)', en: 'Executive function' },
          { ko: '반사 신경', en: 'Spinal reflex' },
          { ko: '감각 순응', en: 'Sensory adaptation' },
        ],
        correctIndex: 0,
        explanation: {
          ko: '실행 기능은 목표를 실제 단계별 행동으로 옮기는 핵심 조율 체계입니다.',
          en: 'Executive function translates abstract intentions into sequenced steps.',
        },
      },
      {
        id: 'ec-q3',
        prompt: {
          ko: '큰 과제를 나눈 뒤 집중할 때 권장되는 화면 구성은 무엇인가요?',
          en: 'When working through a chunked task, what layout choice helps most?',
        },
        options: [
          { ko: '전체 20단계를 동시에 강조해 압박감 주기', en: 'Highlight all 20 remaining tasks at once' },
          { ko: '지금 수행할 1단계만 선명하게 보여주기', en: 'Focus attention on the single active micro-step' },
          { ko: '화면을 깜빡여 속도 높이기', en: 'Add flashing timers to create urgency' },
        ],
        correctIndex: 1,
        explanation: {
          ko: '현재 단계 하나만 시야에 두면 남은 분량에서 오는 압도감을 줄일 수 있습니다.',
          en: 'Keeping one immediate step in view lowers overwhelm from the full scope of the project.',
        },
      },
    ],
  },
];
