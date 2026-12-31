// =========================================================================
// 搶救期末考｜資訊工程導論 Ch06 Programming Languages 題庫
// 涵蓋：6.1 歷史觀、6.2 傳統程式設計概念、6.3 程序單元、6.5 物件導向
// （嚴格遵守教授出題風格：除中翻英術語填空外，其餘題目專業術語一律英文原文！）
// =========================================================================
(function (global) {
  'use strict';

  const CH6_QUESTIONS = {
    // ==================== 主題 1：Ch6.1–6.2 語言演進與傳統概念 (14 題) ====================
    pl_hist: [
      {
        id: 'pl1',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch06 P.4',
        prompt: '在第二代組合語言中，用來描述機器指令碼（如 LD、ADDI、ST、HLT）的「通俗表示法（記憶術）」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'mnemonics',
        accepts: ['mnemonics', 'mnemonic'],
        hint: 'm 開頭的 9 個字母名詞（複數形，講義 P.4）。',
        explain: 'Assembly language 使用 mnemonics（通俗表示法／記憶術）取代二進位 opcode，並使用 variables 或 identifiers 代表記憶體位址。'
      },
      {
        id: 'pl2',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch06 P.5',
        prompt: '將第二代組合語言程式碼一對一轉譯成機器語言的系統程式稱為「組譯器」，其英文術語為何？（請以英文作答）',
        answerDisplay: 'assembler',
        accepts: ['assembler'],
        hint: '由 assemble 加上字尾 -er 構成。',
        explain: 'Assembler 負責將 assembly language 轉換為 machine language；而 compiler 則是將第三代高階語言轉換為 machine language。'
      },
      {
        id: 'pl3',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch06 P.5, P.8',
        prompt: '判斷下列敘述是否正確：\n「Assembly language 的每個指令與 machine language 指令大致為一對一對應且具有 machine-dependent 特性；而 third-generation languages（如 FORTRAN、COBOL）的每個 high-level primitive 通常對應到一組 machine language 指令，並透過 compiler 轉換。」',
        answer: true,
        hint: '對照 Ch06 P.5 組合語言特性與 P.8 第三代程式語言。',
        explain: '正確！Assembly language 具機器相關性（1-to-1）；3rd generation languages 多數為 machine-independent，且每個 high-level primitive 對應一組機器指令。'
      },
      {
        id: 'pl4',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.10–11, P.13',
        prompt: '某種 programming paradigm 不強調描述逐步求解的演算法步驟，而是專注於描述「問題本身與目標關係（what to solve）」，代表語言包含 Prolog 與 SQL。此為何種 paradigm？',
        options: [
          'Imperative paradigm (Procedural paradigm)',
          'Declarative paradigm',
          'Functional paradigm',
          'Object-oriented paradigm'
        ],
        answer: 1,
        hint: '回憶 Ch06 P.10–11 圖 6.2 中包含 Prolog 與 SQL 的那條演進線。',
        explain: 'Declarative paradigm 強調描述問題的邏輯事實與目標而非執行步驟，Prolog、SQL、GPSS 皆屬於此類；Imperative (Procedural) paradigm 才著重描述解決問題的逐步過程。'
      },
      {
        id: 'pl5',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch06 P.10–11',
        prompt: '依據 Ch06 圖 6.2 程式設計方法的演進，下列哪些語言屬於 Functional paradigm？',
        options: [
          'LISP',
          'ML',
          'Scheme',
          'Prolog',
          'Racket'
        ],
        answer: [0, 1, 2, 4],
        hint: 'Functional paradigm 共有四個代表語言出現在圖 6.2 最上方藍色線。',
        explain: '圖 6.2 中 Functional paradigm 包含 LISP、ML、Scheme、Racket；Prolog 屬於 Declarative paradigm。'
      },
      {
        id: 'pl6',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.13',
        prompt: '關於 natural languages 與 formal languages 的比較，下列敘述何者正確？',
        options: [
          'Natural languages 具有完全無歧義的語法規則，因此可直接當作 compiler 的輸入。',
          'Formal languages 是人類社會自然演化而成的溝通工具，文法常隨習慣改變。',
          'Programming languages 屬於 formal languages，具備嚴格明確的 syntax 與 semantics 以避免歧義。',
          'Cross-Platform Software 指的是只能在單一作業系統上執行的 formal language 程式。'
        ],
        answer: 2,
        hint: '思考為什麼電腦無法直接無誤地執行日常口語（natural language）。',
        explain: 'Formal languages（如數學符號與 programming languages）是人為設計、語法與語意嚴謹精確的語言；Cross-Platform Software 則是可跨多種 OS/平台執行的軟體。'
      },
      {
        id: 'pl7',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.15',
        prompt: '依據 Ch06 圖 6.4「一般的 imperative 程式或程式單元的組成」，一個傳統程式通常由上下兩大部分構成，其正確順序與職責為何？',
        options: [
          '第一部分為 imperative statements（描述資料）；第二部分為 declarative statements（描述操作）。',
          '第一部分為 declarative statements（描述所要操作的資料）；第二部分為 imperative statements（描述所要執行的操作）。',
          '第一部分為 comments；第二部分為 mnemonics。',
          '第一部分為 control statements；第二部分為 data types。'
        ],
        answer: 1,
        hint: '先宣告要使用的變數與資料，再執行操作步驟。',
        explain: '圖 6.4 明確指出：第一部分由 declarative statements 組成（描述程式所要操作的資料），第二部分由 imperative statements 組成（描述所要執行的操作）。'
      },
      {
        id: 'pl8',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch06 P.16',
        prompt: '講義 Ch06 P.16 列出四種基本 Data Types，下列哪些屬於這四種基本 Data Types？',
        options: [
          'Integer',
          'Float',
          'Character',
          'Boolean',
          'Structure'
        ],
        answer: [0, 1, 2, 3],
        hint: '區分基本 Data Types（P.16）與 Data Structure（P.18）。',
        explain: 'P.16 的四種基本 Data Types 為 Integer、Float、Character、Boolean；Structure 與 Array 則屬於 P.18 的 Data Structure。'
      },
      {
        id: 'pl9',
        type: 'code-fill',
        typeLabel: '邏輯計算填空',
        pageRef: 'Ch06 P.19',
        prompt: '已知一 2D array `Scores` 具有 2 rows 與 9 columns（每列 n = 9 個元素），採用 Row-major 儲存，起始位址 a = 1000，每個元素佔 d = 4 bytes。依講義 1-based 公式 `loc(a_ij) = a + n*(i-1)*d + (j-1)*d`，求 `Scores(2, 4)` 的記憶體位址？（請填入整數）',
        code: 'Row-major (1-based): loc(a_ij) = a + n * (i - 1) * d + (j - 1) * d\n已知: a = 1000, n = 9, d = 4, i = 2, j = 4',
        answerDisplay: '1048',
        accepts: ['1048'],
        hint: '代入公式：1000 + 9*(2-1)*4 + (4-1)*4 = 1000 + 36 + 12。',
        explain: 'loc(a_2,4) = 1000 + 9*(2-1)*4 + (4-1)*4 = 1000 + 36 + 12 = 1048。注意在 C 語言 0-based 索引中，同一個格子對應的是 Scores[1][3]！'
      },
      {
        id: 'pl10',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch06 P.20–21',
        prompt: '仔細觀察講義 P.20–21 的 Python 程式碼（注意 `out.append(row)` 的縮排位置！），執行完畢後 `len(out)`（最外層 list 內總共有幾個 row）的值為何？（請填入整數）',
        code: 'out = []\nfor m in range(1, 2+1):\n    row = []\n    for n in range(1, 9+1):\n        row.append(0)\n        out.append(row)\nprint(out)',
        answerDisplay: '18',
        accepts: ['18'],
        hint: '外層跑 2 次、內層跑 9 次，仔細看 `out.append(row)` 縮排在哪一層迴圈裡！',
        explain: '這是講義 P.20 截圖裡的經典縮排陷阱！因為 `out.append(row)` 被縮排在內層 `for n` 裡面，所以總共執行了 2 × 9 = 18 次 append，印出 18 個長度為 9 的 list（而不是預期的 2 個）！'
      },
      {
        id: 'pl11',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.18, P.22, P.33',
        prompt: '依據 In-Class Exercise 3.2，array 與 structure（aggregate type）最核心的差異為何？',
        options: [
          'Array 只能儲存一維資料，structure 才能儲存二維資料。',
          'Array 中的所有元素必須是相同的 data type（homogeneous）；而 structure 可將多個不同 data types 的欄位組合成一個聚合單元（heterogeneous）。',
          'Structure 只能用整數索引存取，array 則用點號（.）存取欄位。',
          'Array 不佔記憶體空間，structure 才佔記憶體空間。'
        ],
        answer: 1,
        hint: '比較 P.18 的 `int Scores[2][9]` 與 P.22 的 `struct Employee { string name; int age; int skill_rating; }`。',
        explain: 'Array 儲存「同型別」元素的集合，以索引存取；Structure（聚合型別）可把不同型別的欄位（如 string、int、float）綁成一筆結構資料，以成員名稱（如 `emp.name`）存取。'
      },
      {
        id: 'pl12',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.24, P.28',
        prompt: '下列關於不同 programming languages 語法的配對，何者「錯誤」？',
        options: [
          'Ada 的 assignment statement 使用 `:=`，例如 `Z := X + Y;`',
          'APL 的 assignment statement 使用左箭頭 `←`，例如 `Z ← X + Y`',
          'Ada 的多分支控制語法使用 `CASE variable IS ... WHEN OTHERS => ... END CASE;`',
          'Python 沒有任何類似 C 語言 `switch` 的語法結構'
        ],
        answer: 3,
        hint: '檢查看看 Ch06 P.29 的 Python 範例用了什麼關鍵字！',
        explain: 'D 錯誤！講義 P.29 展示 Python 可使用 `match var: case "A": ... case _: ...` 來實作類似 `switch` 的多分支比對（`case _:` 對應 `default`）。'
      },
      {
        id: 'pl13',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch06 P.29–30',
        prompt: '閱讀以下 Python 程式片段，請問執行後依序會印出哪些數字？（請以逗號分隔，例如 `1,2,3`）',
        code: 'for count in range(1, 4):\n    print(count)',
        answerDisplay: '1,2,3',
        accepts: ['1,2,3', '1, 2, 3', '1 2 3'],
        hint: '對照圖 6.7 的 C++ `for (int Count = 1; Count < 4; Count++)`，Python 的 `range(1, 4)` 不包含終止值 4。',
        explain: 'Python 的 `range(1, 4)` 產生 1, 2, 3（對應 C++ 的 `Count = 1; Count < 4; Count++`），不包含 4。'
      },
      {
        id: 'pl14',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch06 P.31–32',
        prompt: '判斷下列敘述是否正確：\n「Comments 在程式中用於說明以提升可讀性，compiler 會忽略 comments 不予編譯；在 C++/Java 中可用 `/* ... */` 與 `//`，而在 Python 中可使用 `#` 或三引號 `\' \' \'` 撰寫。」',
        answer: true,
        hint: '對照 Ch06 P.31–32 註解說明。',
        explain: '正確！Comments 不影響程式邏輯，會被編譯器／直譯器忽略，但對團隊閱讀與長期維護至關重要。'
      }
    ],

    // ==================== 主題 2：Ch6.3 & 6.5 程序單元與 OOP (14 題) ====================
    pl_oop: [
      {
        id: 'oop1',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch06 P.34',
        prompt: '在講義 Ch06 6.3 中，Procedural Units 這個概念在不同語言裡有多種不同名詞，下列哪些出現在講義列舉清單中？',
        options: [
          'Subprogram',
          'Subroutine',
          'Procedure',
          'Method',
          'Function'
        ],
        answer: [0, 1, 2, 3, 4],
        hint: 'Ch06 P.34 第一點列出了全部五個英文同義／相關名詞。',
        explain: '講義 P.34 完整列舉：Subprogram、subroutine、procedure、method 與 function 皆指向 Procedural Units 的概念。'
      },
      {
        id: 'oop2',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch06 P.34',
        prompt: '在函數定義括號內用來接收資料的「形式參數」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'formal parameter',
        accepts: ['formal parameter', 'formal parameters'],
        hint: '兩個單字，f 開頭的形容詞加上 parameter。',
        explain: '函數標頭定義的參數為 formal parameter；呼叫端傳入的數值或變數則稱為 actual parameter。'
      },
      {
        id: 'oop3',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.34, P.38–43, P.46',
        prompt: '若呼叫端變數 `x = 5` 傳入函數 `Demo(p)`，函數內將 `p` 改為 `6` 後結束。分別在 Pass by value 與 Pass by address 之下，函數結束後呼叫端的 `x` 值各為何？',
        options: [
          'Pass by value：5；Pass by address：6',
          'Pass by value：6；Pass by address：5',
          '兩者結束後皆為 6',
          '兩者結束後皆為 5'
        ],
        answer: 0,
        hint: '回想圖 6.10（複製一份資料）與圖 6.11（formal parameter 指向 actual parameter）。',
        explain: 'Pass by value 會複製一份資料給函數，原變數維持 5；Pass by address 讓 formal parameter 直接指向 actual parameter 的位址，修改會保存下來變成 6！'
      },
      {
        id: 'oop4',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.34, P.36, P.44',
        prompt: '觀察以下 C 語言函數標頭 `void ProjectPopulation(float GrowthRate)` 與 `float CylinderVolume(float Radius, float Height)`，下列敘述何者「正確」？',
        options: [
          '`void` 代表該函數會回傳一個整數 0。',
          '`GrowthRate`、`Radius`、`Height` 皆為 actual parameters。',
          '函數內宣告的 `int Year;` 與 `float Volume;` 為 local variables，而 `3.14` 屬於 literal（定數）。',
          '在 `CylinderVolume` 中，不能使用 `return Volume;` 結束函數。'
        ],
        answer: 2,
        hint: '對照圖 6.9（P.36）與圖 6.12（P.44）的標註。',
        explain: '`void` 表示無回傳值；標頭括號內的是 formal parameters；函數內宣告的是 local variables；直接寫在算式裡的 `3.14` 稱為 literal。'
      },
      {
        id: 'oop5',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch06 P.47',
        prompt: '在 Object-Oriented Programming 中，用來建構物件的「模版（類別）」英文為 `class`，而由類別具體建立出來的物件可說是類別的「實例」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'instance',
        accepts: ['instance'],
        hint: 'i 開頭的 8 個字母單字（例如 Instance Variable 的第一個字）。',
        explain: 'Class 是建構物件的 template，而建立出來的每一個 object 稱為該 class 的 instance。'
      },
      {
        id: 'oop6',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch06 P.49',
        prompt: '當物件建立時會最先自動執行的特殊方法（用來初始化新物件，Python 中為 `__init__()`），稱為「建構子」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'constructor',
        accepts: ['constructor'],
        hint: 'c 開頭，字尾為 -or。',
        explain: 'Constructor（如 Python `__init__()`）負責初始化新建物件；物件生命週期結束時自動呼叫釋放資源的則是 Destructor（如 Python `__del__()`）。'
      },
      {
        id: 'oop7',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch06 P.49',
        prompt: '當物件的生命週期結束時自動被呼叫執行，用來清空並釋放先前佔用記憶體資源的「解構子」（Python 中為 `__del__()`），其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'destructor',
        accepts: ['destructor'],
        hint: 'd 開頭，與 constructor 成對。',
        explain: 'Destructor 在物件消滅時自動執行（見講義 P.49 與 P.54 `LaserClass.__del__` 範例）。'
      },
      {
        id: 'oop8',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch06 P.52',
        prompt: '為了維護物件完整性（Integrity），用來限制物件內部元件存取方式（visibility：private / public / protected / package）的核心機制稱為「封裝」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'encapsulation',
        accepts: ['encapsulation'],
        hint: 'e 開頭，字根來自 capsule（膠囊）。',
        explain: 'Encapsulation 透過設定 visibility（如 private、public）保護內部資料不被外部隨意竄改，維持物件完整性（對應 In-Class Exercise 3.5）。'
      },
      {
        id: 'oop9',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch06 P.54',
        prompt: '閱讀講義 P.54 的 Python `LaserClass` 程式碼，執行完畢後**最後一行**（物件被回收觸發 destructor 時）印出的完整文字為何？（請維持英文原文大小寫）',
        code: 'class LaserClass:\n    def __init__(self, Name, RemainingPower):\n        self.__RemainingPower = RemainingPower\n        self.Name = Name\n    def fire(self):\n        print("Firing")\n    def readEngery(self):\n        print(f"The remainingPower is {self.__RemainingPower}")\n    def __del__(self):\n        print(f"Laser Gun {self.Name} is deleted")\n\nLaserGun = LaserClass("Tsai", 100)\nLaserGun.fire()\nLaserGun.readEngery()',
        answerDisplay: 'Laser Gun Tsai is deleted',
        accepts: ['Laser Gun Tsai is deleted'],
        hint: '觀察 `def __del__(self):` 內的 f-string 與傳入的 `Name` 參數 `"Tsai"`。',
        explain: '程式結束時物件生命週期終止，自動觸發 `__del__()`，輸出 `Laser Gun Tsai is deleted`。另外 `self.__RemainingPower` 使用雙底線表示 private 屬性。'
      },
      {
        id: 'oop10',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.52, P.59',
        prompt: '依據 In-Class Exercise 3.5，為何 class 中的部分 instance variables（例如 `LaserClass` 中的 `RemainingPower`）會被指定為 `private`？',
        options: [
          '因為 `private` 變數可以讓所有外部程式直接修改以加快執行速度。',
          '為了實踐 encapsulation 與維護 object integrity，防止外部程式單元任意存取或破壞內部狀態，並隱藏實作細節。',
          '因為 `private` 是 Python 與 Java 唯一的 visibility 修飾詞。',
          '為了讓 constructor 無法存取該變數。'
        ],
        answer: 1,
        hint: '結合 P.52 Integrity / encapsulation 的概念思考。',
        explain: '將內部資料設為 `private` 可防止外部程式直接做出不合法修改，確保物件資料完整性（Integrity），並讓類別內部改寫時不影響外部呼叫端。'
      },
      {
        id: 'oop11',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch06 P.55',
        prompt: '讓新的衍生類別（derived class / child class）可基於既有的基礎類別（base class / parent class）來定義的物件導向機制稱為「繼承」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'inheritance',
        accepts: ['inheritance'],
        hint: 'i 開頭，字根為 inherit。',
        explain: 'Inheritance 讓子類別繼承父類別的屬性與方法，在 Python 中可用 `super()` 呼叫 parent class 的方法。'
      },
      {
        id: 'oop12',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch06 P.56',
        prompt: '閱讀講義 P.56 的 Python `Inheritance` 程式碼，請問 `print(sparrow.name)` 的輸出結果為何？（請維持英文原文大小寫與空白）',
        code: 'class Bird():\n    def __init__(self, name):\n        self.name = name\n\nclass Sparrow(Bird):\n    def __init__(self, name):\n        super().__init__(\'little birdie\' + " " + name)\n\nbird = Bird(\'Bird\')\nsparrow = Sparrow(\'Mikey\')\nprint(bird.name)\nprint(sparrow.name)',
        answerDisplay: 'little birdie Mikey',
        accepts: ['little birdie Mikey'],
        hint: '追蹤 `Sparrow(\'Mikey\')` 透過 `super().__init__(...)` 拼接了什麼字串。',
        explain: '`Sparrow.__init__` 呼叫父類別 `Bird.__init__` 並傳入 `\'little birdie\' + " " + \'Mikey\'`，因此 `sparrow.name` 為 `little birdie Mikey`。'
      },
      {
        id: 'oop13',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch06 P.55, P.57–58',
        prompt: '關於 Polymorphism 中的 `Overloading` 與 `Overriding`，下列敘述何者完全正確？',
        options: [
          'Overloading 發生在子類別與父類別之間，名稱與引數列必須完全相同。',
          'Overriding 發生在相同類別內，名稱相同但引數個數或型態不同。',
          'Overloading 是在相同類別內定義同名但引數個數或型態不同的函數；Overriding 是在子類別內定義名稱、引數個數與型態皆與父類別相同的函數，以改寫父類別功能。',
          'Overloading 與 Overriding 皆不屬於 Polymorphism 的範疇。'
        ],
        answer: 2,
        hint: '注意「同類別、異參數」vs「子類別、同參數」的對比。',
        explain: 'Overloading（多載）＝同類別內同名異參數；Overriding（改寫）＝子類別定義與父類別完全相同簽章的方法來取代其行為（如 P.58 `Sparrow.move()` 改寫 `Bird.move()`）。'
      },
      {
        id: 'oop14',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch06 P.58',
        prompt: '閱讀講義 P.58 的 `Overriding` 範例，請問 `print(sparrow.move())` 會輸出什麼字串？',
        code: 'class Bird():\n    def __init__(self, name):\n        self.name = name\n    def move(self):\n        pass\n\nclass Sparrow(Bird):\n    def __init__(self, name):\n        super().__init__(\'little birdie\' + " " + name)\n    def move(self):\n        return "Hovering"\n\nsparrow = Sparrow(\'Mikey\')\nprint(sparrow.move())',
        answerDisplay: 'Hovering',
        accepts: ['Hovering'],
        hint: '子類別 `Sparrow` 已 override 父類別的 `move(self)` 方法。',
        explain: '由於 `Sparrow` override 了 `Bird` 的 `move()`，呼叫 `sparrow.move()` 會執行子類別版本並回傳 `"Hovering"`。'
      }
    ]
  };

  global.IieCh6Data = CH6_QUESTIONS;
})(window);
