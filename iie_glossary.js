// =========================================================================
// 搶救期末考｜資訊工程導論 (IIE) 必考英文專業術語總表與章節設定
// 涵蓋範圍（期末考 module_3 ~ module_5 all）：
//   - Module 3：Ch06 Programming Languages (6.1, 6.2, 6.3, 6.5)
//   - Module 4：Ch07 Software Engineering (7.1 ~ 7.9 全部內容)
//   - Module 5：Ch08 Data Abstractions (8.1, 8.2, 8.3, 8.5, 8.6 全部內容)
// =========================================================================
(function (global) {
  'use strict';

  const CHAPTERS = [
    {
      id: 'pl_hist',
      code: 'Ch6.1–6.2',
      title: 'Programming Languages：演進與傳統概念',
      shortTitle: 'Ch6.1-2 語言與概念',
      storageKey: 'iie_prog_pl_hist_v1',
      desc: '世代演進、Programming Paradigms、Data Types、Row-major 二維陣列位址計算、Structure 與 Control Statements。'
    },
    {
      id: 'pl_oop',
      code: 'Ch6.3 & 6.5',
      title: 'Procedural Units 與 Object-Oriented Programming',
      shortTitle: 'Ch6.3/5 程序與 OOP',
      storageKey: 'iie_prog_pl_oop_v1',
      desc: 'Formal/Actual Parameter、Pass by Value vs Pass by Address、Class/Object、Constructor/Destructor、Encapsulation、Inheritance 與 Polymorphism。'
    },
    {
      id: 'se_sdlc',
      code: 'Ch7.1–7.3',
      title: 'Software Engineering、SDLC 與開發方法論',
      shortTitle: 'Ch7.1-3 SDLC 方法論',
      storageKey: 'iie_prog_se_sdlc_v1',
      desc: 'CASE、SDLC 四大開發階段、四類 Software Maintenance 與 Waterfall / Incremental / Iterative / Prototyping / Agile 方法論。'
    },
    {
      id: 'se_mod',
      code: 'Ch7.4',
      title: 'Modularity：Coupling、Cohesion 與 Information Hiding',
      shortTitle: 'Ch7.4 耦合與內聚',
      storageKey: 'iie_prog_se_mod_v1',
      desc: '五種 Coupling（含 Python 程式碼追蹤）、七種 Cohesion、四象限系統架構與 Information Hiding。'
    },
    {
      id: 'se_uml',
      code: 'Ch7.5',
      title: 'Modeling Tools、UML 與 GoF Design Patterns',
      shortTitle: 'Ch7.5 UML 設計模式',
      storageKey: 'iie_prog_se_uml_v1',
      desc: 'DFD、ERD、Data Dictionary、Use Case / Class / Sequence Diagram（排球程式追蹤）、Adapter / Decorator Pattern 與 CRC Card。'
    },
    {
      id: 'se_qa',
      code: 'Ch7.6–7.9',
      title: 'Quality Assurance、Documentation、HCI 與智財權',
      shortTitle: 'Ch7.6-9 測試與智財',
      storageKey: 'iie_prog_se_qa_v1',
      desc: 'Glass-box（Pareto / Basis Path Testing）、Black-box（BVA / Alpha / Beta）、三類 Documentation、Ergonomics/Cognetics/GOMS 與 Copyright/License/Patents。'
    },
    {
      id: 'da_basic',
      code: 'Ch8.1–8.2',
      title: 'Data Structures 基本結構與資料相關概念',
      shortTitle: 'Ch8.1-2 資料結構',
      storageKey: 'iie_prog_da_basic_v1',
      desc: 'Data Structure vs Algorithm、Array/Aggregate/List/Stack (LIFO)/Queue (FIFO)/Tree 術語（含 P.15 練習題）、Abstraction、Static vs Dynamic 與 Pointer。'
    },
    {
      id: 'da_impl',
      code: 'Ch8.3 & 8.5–8.6',
      title: '資料結構實作、二元樹走訪與 ADT / OOP',
      shortTitle: 'Ch8.3/5/6 實作與ADT',
      storageKey: 'iie_prog_da_impl_v1',
      desc: 'Row/Column-major 位址多項式、Linked List Python 追蹤、Circular Queue、Binary Tree 陣列/鏈結＆四種走訪 O(n)、ADT/struct 與 Java StackOfIntegers。'
    }
  ];

  // 完整必考中英專業術語字典（自由模式背誦＋篩選＋遮蔽英文默寫用）
  const GLOSSARY = [
    // Ch6.1 - 6.2
    { ch: 'pl_hist', page: 'Ch06 P.3', en: 'Machine language', zh: '機器語言', note: '第一代語言，由二進位／十六進位指令碼組成，完全相依於硬體。' },
    { ch: 'pl_hist', page: 'Ch06 P.3', en: 'Assembly language', zh: '組合語言', note: '第二代語言，與機器指令一對一對應，仍具機器相關性。' },
    { ch: 'pl_hist', page: 'Ch06 P.4', en: 'Mnemonics', zh: '通俗表示法（記憶術）', note: '用來描述機器指令碼的助記符號，如 LD、ADDI、ST、HLT。' },
    { ch: 'pl_hist', page: 'Ch06 P.4', en: 'Variables / Identifiers', zh: '變數 / 識別符號', note: '由程式設計師以描述性名稱表示記憶體位址。' },
    { ch: 'pl_hist', page: 'Ch06 P.5', en: 'Assembler', zh: '組譯器', note: '將 assembly language 轉譯成 machine language 的工具。' },
    { ch: 'pl_hist', page: 'Ch06 P.8', en: 'Compiler', zh: '編譯器', note: '將第三代高階程式語言（如 FORTRAN、COBOL）轉換成機器語言。' },
    { ch: 'pl_hist', page: 'Ch06 P.10', en: 'Functional paradigm', zh: '函數式程式法', note: '將程式視為黑盒函數組合，如 LISP、ML、Scheme、Racket。' },
    { ch: 'pl_hist', page: 'Ch06 P.10', en: 'Object-oriented paradigm', zh: '物件導向程式法', note: '將系統視為多個互動的 objects，如 Smalltalk、C++、Java、C#、Swift。' },
    { ch: 'pl_hist', page: 'Ch06 P.10', en: 'Imperative paradigm (Procedural paradigm)', zh: '命令式程式法（程序式程式法）', note: '著重於描述導引解決問題的步驟流程，如 FORTRAN、C、Pascal、Python、Go。' },
    { ch: 'pl_hist', page: 'Ch06 P.10', en: 'Declarative paradigm', zh: '宣告式程式法', note: '強調描述「問題與目標為何」而非步驟，如 Prolog、SQL、GPSS。' },
    { ch: 'pl_hist', page: 'Ch06 P.13', en: 'Cross-Platform Software', zh: '跨平台軟體', note: '可在多種作業系統或硬體架構上執行的軟體。' },
    { ch: 'pl_hist', page: 'Ch06 P.13', en: 'Natural languages vs. Formal languages', zh: '自然語言 vs. 正規語言', note: '自然語言為人類演化形成且可能具歧義；正規語言（如程式語言）具嚴謹精確語法。' },
    { ch: 'pl_hist', page: 'Ch06 P.15', en: 'Declarative statements vs. Imperative statements', zh: '宣告式陳述 vs. 命令式陳述', note: '傳統命令式程式前半部描述資料（宣告式），後半部描述操作（命令式）。' },
    { ch: 'pl_hist', page: 'Ch06 P.16', en: 'Data Types (Integer, Float, Character, Boolean)', zh: '資料型別（整數、浮點數、字元、布林）', note: 'Integer 整數、Float 帶小數實數、Character 符號、Boolean (True/False)。' },
    { ch: 'pl_hist', page: 'Ch06 P.18-19', en: 'Array (Row-major order)', zh: '陣列（列優先儲存）', note: '同質資料集合；列優先公式 loc(a_ij) = a + n*(i-1)*d + (j-1)*d（1-based）。' },
    { ch: 'pl_hist', page: 'Ch06 P.18, 22, 33', en: 'Structure (Aggregate type)', zh: '結構（聚合型別）', note: '與 array 差異在於可組合「不同資料型別」的欄位（如 name、age、skill_rating）。' },
    { ch: 'pl_hist', page: 'Ch06 P.24', en: 'Assignment Statements', zh: '指定陳述', note: 'C/Java 用 =、Ada 用 :=、APL 用 ←。' },
    { ch: 'pl_hist', page: 'Ch06 P.25-30', en: 'Control Statements', zh: '控制陳述', note: '包含 goto、if/else、while、switch (Ada CASE / Python match)、for。' },
    { ch: 'pl_hist', page: 'Ch06 P.31-32', en: 'Comments', zh: '註解', note: '提升可讀性且會被編譯器忽略；C++/Java 用 /* */ 與 //，Python 用 # 與三引號。' },

    // Ch6.3 & 6.5
    { ch: 'pl_oop', page: 'Ch06 P.34', en: 'Procedural Units', zh: '程序單元', note: '又稱 Subprogram、subroutine、procedure、method、function，始於 header。' },
    { ch: 'pl_oop', page: 'Ch06 P.34', en: 'Header', zh: '標頭', note: '程序單元的開頭定義，說明名稱、回傳型別與形式參數列。' },
    { ch: 'pl_oop', page: 'Ch06 P.34', en: 'Local variable vs. Global variable', zh: '區域變數 vs. 全域變數', note: 'Local 僅在該程序單元內有效；Global 可被程式中多個單元存取。' },
    { ch: 'pl_oop', page: 'Ch06 P.34', en: 'Formal parameter vs. Actual parameter', zh: '形式參數 vs. 實際參數', note: '函數定義括號內為 formal parameter；呼叫端傳入的值或變數為 actual parameter。' },
    { ch: 'pl_oop', page: 'Ch06 P.34', en: 'Literals vs. Constant', zh: '定數 vs. 常數', note: 'Literal 是直接寫在程式中的固定值（如 3.14）；Constant 是具名稱且不可修改的變數。' },
    { ch: 'pl_oop', page: 'Ch06 P.34, 38-40', en: 'Pass by value', zh: '傳值參數', note: '呼叫時複製一份資料給函數，函數內修改不影響呼叫端原變數。' },
    { ch: 'pl_oop', page: 'Ch06 P.34, 41-43', en: 'Pass by address (Pass by reference)', zh: '傳址參數', note: '形式參數指向實際參數，函數內的修改會保留並影響呼叫端原變數。' },
    { ch: 'pl_oop', page: 'Ch06 P.47', en: 'Object', zh: '物件', note: '包含資料（Instance Variable）與程序（Method）的程式單元，為 class 的 instance。' },
    { ch: 'pl_oop', page: 'Ch06 P.47', en: 'Class (Template)', zh: '類別（模版）', note: '用來建構物件的藍圖或模版。' },
    { ch: 'pl_oop', page: 'Ch06 P.47', en: 'Instance', zh: '實例', note: '由 class 建立出來的具體 object。' },
    { ch: 'pl_oop', page: 'Ch06 P.49', en: 'Instance Variable', zh: '實例變數', note: '物件內部的變數，用來儲存物件的資訊與狀態。' },
    { ch: 'pl_oop', page: 'Ch06 P.49', en: 'Method', zh: '方法', note: '物件內部的程序，描述物件可執行的動作。' },
    { ch: 'pl_oop', page: 'Ch06 P.49, 51', en: 'Constructor', zh: '建構子', note: '建立物件時自動最先執行的特殊方法，用來初始化物件（Python 為 __init__()）。' },
    { ch: 'pl_oop', page: 'Ch06 P.49, 54', en: 'Destructor', zh: '解構子', note: '物件生命週期結束時自動呼叫，用來釋放資源（Python 為 __del__()）。' },
    { ch: 'pl_oop', page: 'Ch06 P.52', en: 'Encapsulation', zh: '封裝', note: '限制物件內部元件的存取方式（visibility），確保物件完整性（Integrity）。' },
    { ch: 'pl_oop', page: 'Ch06 P.52', en: 'Visibility (private, public, protected, package)', zh: '能見度（私有、公用、保護、套件）', note: '控制類別內部資料與方法是否允許外部程式單元存取；Python 用雙底線 __ 標示私有。' },
    { ch: 'pl_oop', page: 'Ch06 P.55', en: 'Inheritance', zh: '繼承', note: '新類別（derived/child class）基於既有類別（base/parent class）定義，Python 用 super() 呼叫父類別。' },
    { ch: 'pl_oop', page: 'Ch06 P.55', en: 'Polymorphism', zh: '多型', note: '依據接收呼叫的物件類別或引數型態引發對應方法，含 Overloading 與 Overriding。' },
    { ch: 'pl_oop', page: 'Ch06 P.55, 57', en: 'Overloading', zh: '多載', note: '在「相同類別內」定義同名函數，但引數個數或型態不同。' },
    { ch: 'pl_oop', page: 'Ch06 P.55, 58', en: 'Overriding', zh: '改寫（重載）', note: '在「子類別裡」定義名稱、引數個數與型態皆與父類別相同的函數，以改寫其功能。' },

    // Ch7.1 - 7.3
    { ch: 'se_sdlc', page: 'Ch07 P.2', en: 'Software Engineering', zh: '軟體工程', note: '研究並應用指導大型、複雜軟體系統開發的原則（關注成本、時間與品質）。' },
    { ch: 'se_sdlc', page: 'Ch07 P.3', en: 'CASE (Computer-Aided Software Engineering)', zh: '電腦輔助軟體工程', note: '協助軟體開發活動的工具集合，用來降低風險並提高可維護性。' },
    { ch: 'se_sdlc', page: 'Ch07 P.4-5', en: 'SDLC (Software Development Life Cycle)', zh: '軟體生命週期', note: '開發（Requirements → Design → Implementation → Testing）後進入使用與維護的反覆循環。' },
    { ch: 'se_sdlc', page: 'Ch07 P.6', en: 'Corrective maintenance', zh: '更正性維護', note: '修正軟體中已發現的錯誤（修 bug）。' },
    { ch: 'se_sdlc', page: 'Ch07 P.6', en: 'Adaptive maintenance', zh: '適應性維護', note: '配合外部環境變動所做的修改（例如 OS 或 API 更新）。' },
    { ch: 'se_sdlc', page: 'Ch07 P.6', en: 'Perfective maintenance', zh: '完善性維護', note: '改善系統效能或擴充新功能。' },
    { ch: 'se_sdlc', page: 'Ch07 P.6', en: 'Preventive maintenance', zh: '預防性維護', note: '降低未來潛在問題，例如預防性重構（refactoring）。' },
    { ch: 'se_sdlc', page: 'Ch07 P.10', en: 'Waterfall Model', zh: '瀑布模式', note: '按階段依序進行、重視規格與文件；適合需求穩定專案，後期變更返工成本高。' },
    { ch: 'se_sdlc', page: 'Ch07 P.11', en: 'Incremental Model', zh: '漸進模式', note: '分批逐步交付可用功能（如電商：先登入→再瀏覽→再購物車結帳）。' },
    { ch: 'se_sdlc', page: 'Ch07 P.12', en: 'Iterative Model & MVP (Minimum Viable Product)', zh: '反覆模式與最低可行產品', note: '先做 MVP，再透過多輪回饋持續改進既有功能並擴展（如社交媒體平台）。' },
    { ch: 'se_sdlc', page: 'Ch07 P.13', en: 'Evolutionary Prototyping', zh: '演進式原型', note: '原型持續改良，最終直接演變成正式系統。' },
    { ch: 'se_sdlc', page: 'Ch07 P.13', en: 'Throwaway Prototyping', zh: '丟棄式原型', note: '僅用來釐清需求，之後丟棄不直接當作正式產品。' },
    { ch: 'se_sdlc', page: 'Ch07 P.13', en: 'Rapid Prototyping / Open Source', zh: '快速原型 / 開放原始碼開發', note: '快速建立原型驗證想法；Open Source 涉及開放程式碼與社群協作。' },
    { ch: 'se_sdlc', page: 'Ch07 P.14', en: 'Agile (Scrum, XP)', zh: '敏捷開發（Scrum、極限程式設計）', note: '短週期工作、持續回饋與快速調整，適合需求變化快的專案。' },

    // Ch7.4
    { ch: 'se_mod', page: 'Ch07 P.16', en: 'Modularity', zh: '模組化', note: '把大型系統拆成可管理、可維護與可測試的獨立單元；追求高內聚、低耦合。' },
    { ch: 'se_mod', page: 'Ch07 P.19', en: 'Coupling', zh: '耦合', note: '模組間的相依程度；由最差到最佳：Content → Common → Control → Stamp → Data。' },
    { ch: 'se_mod', page: 'Ch07 P.19', en: 'Content Coupling', zh: '內容耦合', note: '最差（最緊密）的耦合：直接依賴或修改其他模組的內部實作。' },
    { ch: 'se_mod', page: 'Ch07 P.19', en: 'Common Coupling', zh: '共通耦合', note: '多個模組共享同一份全域資料（global variables）。' },
    { ch: 'se_mod', page: 'Ch07 P.19-21', en: 'Control Coupling', zh: '控制耦合', note: '呼叫端傳入控制旗標（如 command）來決定被呼叫模組的內部執行流程。' },
    { ch: 'se_mod', page: 'Ch07 P.19', en: 'Stamp Coupling', zh: '戳記耦合', note: '傳遞整個資料結構，但被呼叫模組只使用其中一部分資料。' },
    { ch: 'se_mod', page: 'Ch07 P.19, 23-26', en: 'Data Coupling', zh: '資料耦合', note: '最理想（最鬆散）的耦合：只透過介面參數與回傳值傳遞真正需要的資料。' },
    { ch: 'se_mod', page: 'Ch07 P.28', en: 'Cohesion', zh: '內聚', note: '模組內部元素彼此的關聯程度；較低：Coincidental/Logical/Temporal/Procedural；較高：Communicational/Functional/Information。' },
    { ch: 'se_mod', page: 'Ch07 P.28', en: 'Functional Cohesion vs. Information Cohesion', zh: '功能內聚 vs. 資訊內聚', note: '排序模組屬 Functional Cohesion；操作同一資料結構（如 Stack 的 push/pop/top）屬 Information Cohesion。' },
    { ch: 'se_mod', page: 'Ch07 P.29', en: 'Information Hiding', zh: '資訊隱藏', note: '透過 API 公開必要操作，隱藏容易變動的內部實作細節。' },
    { ch: 'se_mod', page: 'Ch07 P.29', en: 'Flexible / Monolithic / Dependent / Complex system', zh: '彈性 / 單體 / 相依 / 複雜系統', note: '鬆耦合＋高內聚＝Flexible system（最理想）；緊耦合＋低內聚＝Monolithic system。' },

    // Ch7.5
    { ch: 'se_uml', page: 'Ch07 P.31-32', en: 'Data Flow Diagram (DFD)', zh: '資料流程圖', note: '描繪系統中資料的流動，包含外部實體、處理（圓／橢圓）、資料儲存與資料流。' },
    { ch: 'se_uml', page: 'Ch07 P.31, 35', en: 'Entity-Relationship Diagram (ERD)', zh: '實體關聯圖', note: '描述實體與實體間的關係（1:1、1:N、M:N）。' },
    { ch: 'se_uml', page: 'Ch07 P.33', en: 'Data Dictionary', zh: '資料字典', note: '記錄資料項目的名稱、意義、型別與限制，避免同義詞（PartNumber/PartId）或同名異義（Name）矛盾。' },
    { ch: 'se_uml', page: 'Ch07 P.31, 34', en: 'UML — Use Case Diagram', zh: '統一塑模語言 — 使用案例圖', note: '描繪外部行動者（Actors）與系統功能（Use Cases）的互動關係。' },
    { ch: 'se_uml', page: 'Ch07 P.35-36', en: 'Class Diagram (Multiplicity, Generalization, Specialization)', zh: '類別圖（多重性、一般化、特殊化）', note: '描述類別結構、多重性（如 1、*、0 or 1）與繼承階層（Generalization 往上、Specialization 往下）。' },
    { ch: 'se_uml', page: 'Ch07 P.37-41', en: 'Sequence Diagram (Lifeline, Fragment, Guard condition)', zh: '循序圖（生命線、片段、防衛條件）', note: '按時間軸描繪物件間訊息傳遞；含 Lifeline、loop、alt 與 [guard condition]。' },
    { ch: 'se_uml', page: 'Ch07 P.43', en: 'Design Patterns — Gang of Four (GoF)', zh: '設計模式 — 四人幫', note: 'Gamma, Helm, Johnson, Vlissides 提出 23 種可重用解法，分為 Creational、Structural、Behavioral。' },
    { ch: 'se_uml', page: 'Ch07 P.43-47', en: 'Adapter Pattern', zh: '轉接器模式（結構型）', note: '將不相容的介面轉接成 Client 期望的介面（例：CardReader 轉接 MemoryCard 與 PC）。' },
    { ch: 'se_uml', page: 'Ch07 P.43, 48-52', en: 'Decorator Pattern', zh: '修飾器模式（結構型）', note: '動態逐層包裝既有物件、在不改原介面下擴充功能（例：CardReaderDecorator 加上 ATM/SIM/CF/MicroSD）。' },
    { ch: 'se_uml', page: 'Ch07 P.53', en: 'CRC Card (Class, Responsibility, Collaboration)', zh: 'CRC 卡（類別、責任、協同合作）', note: '物件導向設計與結構化演練工具，記錄每個 Class 的職責與協作物件。' },

    // Ch7.6 - 7.9
    { ch: 'se_qa', page: 'Ch07 P.54', en: 'Quality Assurance (QA)', zh: '品質保證', note: '避免軟體故障、成本超支與交付延誤的驗證與測試流程。' },
    { ch: 'se_qa', page: 'Ch07 P.54', en: 'Glass-box testing (White-box testing)', zh: '白箱測試', note: '依據程式內部程式碼與控制流程設計測試，含 Pareto principle 與 Basis path testing。' },
    { ch: 'se_qa', page: 'Ch07 P.54-55', en: 'Pareto principle', zh: '帕雷托法則（80/20 法則）', note: '白箱測試直覺：約 80% 的錯誤可能集中於 20% 的模組，應優先測試高風險模組。' },
    { ch: 'se_qa', page: 'Ch07 P.54-56', en: 'Basis path testing', zh: '基礎路徑測試', note: '白箱測試方法：依控制流程圖（Flow Graph）找出所有獨立路徑來設計測試案例。' },
    { ch: 'se_qa', page: 'Ch07 P.54', en: 'Black-box testing', zh: '黑箱測試', note: '不看內部程式碼，僅依規格與輸入輸出設計測試，含 Boundary value analysis、Alpha/Beta testing。' },
    { ch: 'se_qa', page: 'Ch07 P.54, 58-59', en: 'Boundary value analysis (BVA)', zh: '邊界值分析', note: '黑箱測試方法：專攻有效與無效範圍的門檻兩側（如 49/50、74/75、84/85、0/101）。' },
    { ch: 'se_qa', page: 'Ch07 P.54, 57', en: 'Alpha testing vs. Beta testing', zh: 'Alpha 測試 vs. Beta 測試', note: '皆屬 Acceptance Testing：Alpha 在開發端受控環境進行；Beta 由外部使用者在真實情境試用回饋。' },
    { ch: 'se_qa', page: 'Ch07 P.60', en: 'User / System / Technical Documentation', zh: '使用者 / 系統 / 技術文件', note: 'User＝操作與線上說明；System＝原始碼與設計文件；Technical＝安裝、客製化與更新方式。' },
    { ch: 'se_qa', page: 'Ch07 P.61', en: 'Ergonomics vs. Cognetics', zh: '人體工學 vs. 認知工程', note: 'Ergonomics 符合身體操作特性；Cognetics 考慮使用者的習慣、注意力與心智能力。' },
    { ch: 'se_qa', page: 'Ch07 P.61', en: 'GOMS (Goals, Operators, Methods, Selection rules)', zh: 'GOMS 人機互動分析模型', note: '分析使用者為達成 Goal 選擇 Method 與執行 Operators 步驟的模型。' },
    { ch: 'se_qa', page: 'Ch07 P.62', en: 'Copyright', zh: '著作權', note: '保護規格文件、原始碼與成品等「表達」，公開後仍保留權利（不須公開才取得）。' },
    { ch: 'se_qa', page: 'Ch07 P.63', en: 'Software License', zh: '軟體授權書', note: '授予使用者特定合法使用權限，不必然移轉智慧財產權。' },
    { ch: 'se_qa', page: 'Ch07 P.63', en: 'Patents', zh: '專利', note: '保護發明本身，強調新穎、可用與非顯而易見（novel, useful, non-obvious），申請較耗時且費用高。' },

    // Ch8.1 - 8.2 (Module 5: Data Abstractions)
    { ch: 'da_basic', page: 'Ch08 P.3-4', en: 'Data Structure vs. Algorithm', zh: '資料結構 vs. 演算法', note: 'Data Structure 定義資料如何儲存與管理（Arrays/Stacks/Queues/Trees）；Algorithm 定義處理資料的步驟（Sorting/Searching）。' },
    { ch: 'da_basic', page: 'Ch08 P.6', en: 'Dimension & Index', zh: '維度與索引', note: 'Array 中所有元素型別相同；Dimension 指維度（2D 含列與欄），Index 指明元素位置。' },
    { ch: 'da_basic', page: 'Ch08 P.7', en: 'Aggregate Type & Field', zh: '聚合型別與欄位', note: '可包含不同資料型別的資料塊，每個資料項稱為 field，通常以欄位名稱存取（如 C struct、Python dict）。' },
    { ch: 'da_basic', page: 'Ch08 P.8', en: 'List (Head / Tail)', zh: '串列（頭部 / 尾部）', note: '一群依序排列的資料項，起始位置為 head、終端位置為 tail（如播放清單）。' },
    { ch: 'da_basic', page: 'Ch08 P.9', en: 'Stack & LIFO (Last-In, First-Out)', zh: '堆疊與後進先出', note: '新增（Push）與刪除（Pop）皆在頂端（Top）進行，基底為 Bottom/Base；例：Function Call Stack。' },
    { ch: 'da_basic', page: 'Ch08 P.10', en: 'Queue & FIFO (First-In, First-Out)', zh: '佇列與先進先出', note: '從頭部（head）刪除、從尾部（tail）加入的串列；例：Cinema Window Ticket Selling。' },
    { ch: 'da_basic', page: 'Ch08 P.12', en: 'Tree, Node, Root & Leaf (Terminal Node)', zh: '樹、節點、根節點與葉節點', note: '具有階層結構的一群資料項；Root 無父節點，Leaf / Terminal Node 無子節點。' },
    { ch: 'da_basic', page: 'Ch08 P.13', en: 'Parent, Child, Ancestor, Descendant & Siblings', zh: '父、子、祖先、後代與兄弟節點', note: '直接上層為 Parent、直接下層為 Child；共享同一父節點的不同節點稱為 Siblings。' },
    { ch: 'da_basic', page: 'Ch08 P.14', en: 'Binary Tree', zh: '二元樹', note: '每個節點最多只有兩個子輩（Branch Degree ≤ 2）的樹。' },
    { ch: 'da_basic', page: 'Ch08 P.14', en: 'Subtree & Forest', zh: '子樹與樹林', note: 'Subtree 為某節點及其後代；Forest 為移除根節點及其連線後剩下的子樹集合。' },
    { ch: 'da_basic', page: 'Ch08 P.14', en: 'Degree, Level & Height (Depth)', zh: '分支度、階度與高度（深度）', note: 'Degree＝直接子節點數；根為 Level 1；Height/Depth＝從根到最遠葉節點的最大階度。' },
    { ch: 'da_basic', page: 'Ch08 P.18, 21', en: 'Abstraction', zh: '抽象化', note: '將資料在記憶體中的實際儲存狀況對使用者隱藏，讓使用者專注於使用層。' },
    { ch: 'da_basic', page: 'Ch08 P.18, 21', en: 'Static vs. Dynamic Structure', zh: '靜態 vs. 動態資料結構', note: '核心差異為資料群大小是否隨時間改變：傳統固定長度 Array 屬 Static，Linked List 屬 Dynamic。' },
    { ch: 'da_basic', page: 'Ch08 P.18-19, 21', en: 'Pointer', zh: '指標', note: '儲存資料所在記憶體位址的「地址標籤」（圖 8.4 用指標依作者串連小說）；Python 使用物件參照。' },

    // Ch8.3 & 8.5 - 8.6 (Implementation, Traversal, ADT, OOP)
    { ch: 'da_impl', page: 'Ch08 P.24', en: 'Address Polynomial', zh: '位址多項式', note: '連續固定寬度陣列直接定位元素的位址公式（分為 Row-major 與 Column-major）。' },
    { ch: 'da_impl', page: 'Ch08 P.24-26', en: 'Row-major vs. Column-major (1-based)', zh: '列優先 vs. 欄優先', note: 'Row-major: x + d*[C*(i-1)+(j-1)]；Column-major: x + d*[R*(j-1)+(i-1)]。' },
    { ch: 'da_impl', page: 'Ch08 P.29-33', en: 'Contiguous List vs. Linked List', zh: '連續串列 vs. 鏈結串列', note: 'Contiguous list 以陣列連續儲存；Linked list 以 pointer 串連節點，含 Head pointer 與 null 結尾。' },
    { ch: 'da_impl', page: 'Ch08 P.34, 37', en: 'Circular Queue', zh: '環形佇列', note: '固定容量連續區塊中最後一格接回第一格，可重用已釋放空間，但仍須檢查是否已滿。' },
    { ch: 'da_impl', page: 'Ch08 P.38-42', en: 'Binary Tree Storage (Linked vs. Array)', zh: '二元樹鏈結儲存 vs. 陣列儲存', note: '鏈結節點＝資料＋左/右子指標；1-based 陣列 A[1] 為根、A[2i]/A[2i+1] 為左右子，稀疏不平衡樹會浪費大量空間。' },
    { ch: 'da_impl', page: 'Ch08 P.48-49', en: 'Preorder Traversal (DFS)', zh: '前序走訪', note: '走訪順序 Root → Left → Right，屬深度優先搜尋（DFS），時間複雜度 O(n)。' },
    { ch: 'da_impl', page: 'Ch08 P.48-49', en: 'Inorder Traversal (DFS)', zh: '中序走訪', note: '走訪順序 Left → Root → Right，屬深度優先搜尋（DFS），時間複雜度 O(n)。' },
    { ch: 'da_impl', page: 'Ch08 P.48-49', en: 'Postorder Traversal (DFS)', zh: '後序走訪', note: '走訪順序 Left → Right → Root，屬深度優先搜尋（DFS），時間複雜度 O(n)。' },
    { ch: 'da_impl', page: 'Ch08 P.48-49', en: 'Level-order Traversal (BFS)', zh: '層序走訪', note: '由上而下、逐層由左而右走訪，屬廣度優先搜尋（BFS），時間複雜度 O(n)。' },
    { ch: 'da_impl', page: 'Ch08 P.47-49', en: 'User-defined Data Type (struct)', zh: '使用者自訂資料型別', note: '除了基本型別（integer, float, character, Boolean），程式設計師可用 struct 或 class 自訂型別。' },
    { ch: 'da_impl', page: 'Ch08 P.50-52', en: 'Abstract Data Type (ADT)', zh: '抽象資料型別', note: 'ADT = 抽象值 + 操作 + 行為規則，不限定底層實作；Java 中常用 interface 宣告操作契約。' },
    { ch: 'da_impl', page: 'Ch08 P.53-57', en: 'Class, Object, Constructor, Encapsulation & Inheritance', zh: '類別、物件、建構子、封裝與繼承', note: 'Class 是模板（實作 ADT）、Object 是實例；Constructor 初始化物件；Encapsulation 封裝資料與方法（如 Java StackOfIntegers）。' }
  ];

  global.IieConfig = {
    CHAPTERS,
    GLOSSARY,
    getChapter(id) {
      return CHAPTERS.find(c => c.id === id) || CHAPTERS[0];
    }
  };
})(window);
