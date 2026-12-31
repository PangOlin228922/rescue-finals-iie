// =========================================================================
// 搶救期末考｜資訊工程導論 Ch07 Software Engineering 題庫
// 涵蓋：7.1-7.3 SDLC與方法論、7.4 模組化耦合內聚、7.5 UML與設計模式、7.6-7.9 QA/文件/HCI/智財
// （嚴格遵守教授出題風格：除中翻英術語填空外，其餘題目專業術語一律英文原文！）
// =========================================================================
(function (global) {
  'use strict';

  const CH7_QUESTIONS = {
    // ==================== 主題 3：Ch7.1–7.3 SDLC 與方法論 (13 題) ====================
    se_sdlc: [
      {
        id: 'se1',
        type: 'single',
        typeLabel: '單選題（課堂小測驗 7.1）',
        pageRef: 'Ch07 P.2–3, P.8',
        prompt: 'Software Engineering 的主要目的「不包含」下列何者？',
        options: [
          '降低開發風險（成本超支、交付延期）',
          '提升軟體品質與可維護性',
          '無限制地持續加入新功能',
          '改善長期 maintenance 成本'
        ],
        answer: 2,
        hint: '回想 Ch07 P.8 課堂小測驗 Q1！',
        explain: 'Software Engineering 追求在成本、時間與品質間取得平衡並降低風險，絕不是無限制地加入功能（過度膨脹反而增加複雜度與風險）。'
      },
      {
        id: 'se2',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.3',
        prompt: '用來協助軟體開發活動、降低風險並提高可維護性的工程工具縮寫為 `CASE`，請問其英文全名為何？（請以英文作答）',
        answerDisplay: 'Computer-Aided Software Engineering',
        accepts: ['Computer-Aided Software Engineering', 'Computer Aided Software Engineering'],
        hint: '四個英文單字：C-A-S-E。',
        explain: 'CASE = Computer-Aided Software Engineering（電腦輔助軟體工程）。'
      },
      {
        id: 'se3',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.4–5, P.7',
        prompt: '在傳統 SDLC（Software Development Life Cycle）中，開發階段的正確先後順序以及整體生命週期中常佔 60–80% 總成本的階段分別為何？',
        options: [
          'Design → Requirements → Implementation → Testing；Testing 佔 60–80%',
          'Requirements → Design → Implementation → Testing；Maintenance 佔 60–80%',
          'Implementation → Design → Testing → Requirements；Implementation 佔 60–80%',
          'Requirements → Implementation → Design → Testing；Requirements 佔 60–80%'
        ],
        answer: 1,
        hint: '對照 Ch07 P.5 圖 7.2 與 P.7 維護成本。',
        explain: '傳統開發階段依序為 Requirements → Design → Implementation → Testing；系統交付後進入 Use 與 Maintenance 的反覆循環，且 Maintenance 常佔整體成本的 60–80%！'
      },
      {
        id: 'se4',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.6, P.8',
        prompt: '四種軟體維護類型中，專門用來「修正已發現的錯誤（修 bug）」的是「更正性維護」，請問其英文單字為何？（請以英文作答）',
        answerDisplay: 'Corrective',
        accepts: ['Corrective', 'Corrective maintenance'],
        hint: 'C 開頭，來自動詞 correct（修正）。',
        explain: '修 bug 屬於 Corrective maintenance（更正性維護），見課堂小測驗 P.8 Q3。'
      },
      {
        id: 'se5',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.6',
        prompt: '四種軟體維護類型中，為了「配合外部環境變動（例如作業系統升級或 API 更新）」所進行的維護稱為「適應性維護」，其英文單字為何？（請以英文作答）',
        answerDisplay: 'Adaptive',
        accepts: ['Adaptive', 'Adaptive maintenance'],
        hint: 'A 開頭，來自 adapt（適應）。',
        explain: 'Adaptive maintenance 負責配合外部環境改變（如 API、硬體或 OS 更新）。'
      },
      {
        id: 'se6',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.6',
        prompt: '工程師團隊在沒有任何既有 bug 或外部 API 變動的情況下，主動整理雜亂的舊程式碼（refactoring）以降低未來發生問題的風險；同時也替另一模組加速查詢效能。這兩項工作分別屬於哪種 maintenance？',
        options: [
          '前者為 Preventive；後者為 Perfective',
          '前者為 Perfective；後者為 Preventive',
          '前者為 Adaptive；後者為 Corrective',
          '兩者皆屬於 Corrective'
        ],
        answer: 0,
        hint: '區分「預防未來問題（重構）」與「改善效能／功能」。',
        explain: '降低未來問題（如預防性重構）＝ Preventive；改善效能或增強功能 ＝ Perfective。'
      },
      {
        id: 'se7',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch07 P.10, P.14',
        prompt: '判斷下列敘述是否正確：\n「Waterfall Model 按階段依序進行並重視規格、審查與文件，最適合需求高度變動的新創產品，且後期需求變更的返工成本最低。」',
        answer: false,
        hint: '思考 Waterfall Model 的適用情境與限制（Ch07 P.10）。',
        explain: '錯誤！Waterfall Model 適合「需求較穩定、階段交付明確」的傳統系統（如軍事、政府系統），若需求在後期變更會造成極高的返工成本！'
      },
      {
        id: 'se8',
        type: 'single',
        typeLabel: '單選題（課堂小測驗 7.3）',
        pageRef: 'Ch07 P.11–12, P.15',
        prompt: '教材舉例：電商網站分批交付「Increment 1 註冊登入 → Increment 2 商品瀏覽 → Increment 3 購物車結帳」；社交平台先推出 MVP 再依使用者回饋反覆改進訊息與介面。兩者分別對應哪兩種模型？',
        options: [
          '電商＝Waterfall Model；社交平台＝Throwaway Prototyping',
          '電商＝Incremental Model；社交平台＝Iterative Model',
          '電商＝Iterative Model；社交平台＝Incremental Model',
          '兩者皆為 Waterfall Model'
        ],
        answer: 1,
        hint: '注意 Incremental（逐步增加新功能模組）vs. Iterative（透過 MVP 與回饋反覆精煉改進）。',
        explain: '電商逐步交付不同功能模組強調 Incremental Model；社交平台先做 MVP（Minimum Viable Product）再依回饋反覆改進強調 Iterative Model。'
      },
      {
        id: 'se9',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.13',
        prompt: '先快速建立原型來釐清使用者需求，但釐清後**不直接採用該原型**作為正式產品，此種開發方式稱為「丟棄式原型」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Throwaway Prototyping',
        accepts: ['Throwaway Prototyping', 'Throwaway', 'Throwaway prototype'],
        hint: 'T 開頭兩個字，對應「丟棄（throw away）」＋ Prototyping。',
        explain: 'Throwaway Prototyping 僅用於釐清需求後捨棄；若原型會持續改良並直接演變成正式系統，則稱為 Evolutionary Prototyping。'
      },
      {
        id: 'se10',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.13',
        prompt: '在 `Evolutionary Prototyping` 與 `Throwaway Prototyping` 的比較中，下列敘述何者正確？',
        options: [
          'Evolutionary Prototyping 會在原型階段結束後把原型完全刪除重寫。',
          'Throwaway Prototyping 會把初始原型不斷擴充，最終直接當成正式產品上線。',
          'Evolutionary Prototyping 會持續改良原型並逐步演變為實際系統；Throwaway Prototyping 僅用來釐清需求而不直接作為正式產品。',
          '兩者皆不允許使用者在早期看到原型。'
        ],
        answer: 2,
        hint: '從字面 Evolutionary（演進）與 Throwaway（丟棄）判斷。',
        explain: 'Evolutionary Prototyping 逐步演變為最終系統；Throwaway Prototyping 僅供需求探索驗證，正式系統需另行嚴謹建構。'
      },
      {
        id: 'se11',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch07 P.14–15',
        prompt: '關於 `Agile` 開發方法論，下列敘述哪些正確？',
        options: [
          '強調短週期工作、持續回饋與彈性調整。',
          'Scrum 與 XP（Extreme Programming）是教材中提到的 Agile 例子。',
          '適合需求不確定或變化快速的專案。',
          'Agile 是萬能模型，在任何軍事或固定規格專案中皆絕對優於其他所有模型。'
        ],
        answer: [0, 1, 2],
        hint: '留意 Ch07 P.14 右側核心觀念：「沒有一個模型適合所有專案」。',
        explain: 'A、B、C 正確；D 錯誤，教材強調「沒有一個模型適合所有專案」，必須依需求穩定度、回饋頻率與品質要求來挑選。'
      },
      {
        id: 'se12',
        type: 'code-fill',
        typeLabel: '英文縮寫填空',
        pageRef: 'Ch07 P.12',
        prompt: '在 Iterative Model 的 Iteration 1 中，團隊會先推出包含核心功能（註冊、登入、簡單文字訊息）的「最低可行產品」，其三個字母英文縮寫為何？（請填入英文縮寫）',
        answerDisplay: 'MVP',
        accepts: ['MVP', 'Minimum Viable Product'],
        hint: '三個大寫英文字母：M_P。',
        explain: 'MVP = Minimum Viable Product（最低可行產品），讓團隊以最小成本儘早獲得真實使用者回饋。'
      },
      {
        id: 'se13',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch07 P.13–14',
        prompt: '判斷下列敘述是否正確：\n「在 SDLC 模型選擇上，若專案需求十分穩定且要求嚴格階段文件，適合 Waterfall Model；若需逐步交付可用功能，適合 Incremental Model；若需求變化快速，適合 Iterative Model 或 Agile。」',
        answer: true,
        hint: '對照 Ch07 P.14 中間卡片「模型選擇」。',
        explain: '完全正確！這正是 Ch07 P.14 的核心選擇指南。'
      }
    ],

    // ==================== 主題 4：Ch7.4 模組化：Coupling 與 Cohesion (13 題) ====================
    se_mod: [
      {
        id: 'mod1',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.16',
        prompt: '衡量「不同模組之間彼此相依程度」的英文專業術語為「耦合」，請填入其英文單字？（請以英文作答）',
        answerDisplay: 'Coupling',
        accepts: ['Coupling'],
        hint: 'C 開頭，8 個字母（良好設計追求 Low _____）。',
        explain: 'Coupling（耦合）衡量模組間相依度（越低越好）；Cohesion（內聚）衡量模組內部關聯度（越高越好）。'
      },
      {
        id: 'mod2',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.16, P.28',
        prompt: '衡量「單一模組內部各元素之間職責關聯緊密程度」的英文專業術語為「內聚」，請填入其英文單字？（請以英文作答）',
        answerDisplay: 'Cohesion',
        accepts: ['Cohesion'],
        hint: 'C 開頭，8 個字母（良好設計追求 High _____）。',
        explain: 'Cohesion 代表模組內部的關聯緊密程度，良好模組化應達成 High Cohesion 與 Low Coupling。'
      },
      {
        id: 'mod3',
        type: 'single',
        typeLabel: '單選題（課堂小測驗 7.4）',
        pageRef: 'Ch07 P.19, P.30',
        prompt: '依據原教材分類，下列哪一種 Coupling 耦合程度最緊密、最不理想？',
        options: [
          'Data Coupling',
          'Control Coupling',
          'Common Coupling',
          'Content Coupling'
        ],
        answer: 3,
        hint: '從最差到最佳排序：Content → Common → Control → Stamp → Data。',
        explain: 'Content Coupling（直接依賴或修改另一模組內部實作）是最不理想的耦合；Data Coupling 則是最理想的耦合。'
      },
      {
        id: 'mod4',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.19',
        prompt: '將五種 Coupling 依「由最緊密（最差）到最鬆散（最佳）」排序，下列何者正確？',
        options: [
          'Content → Common → Control → Stamp → Data',
          'Data → Stamp → Control → Common → Content',
          'Common → Content → Stamp → Control → Data',
          'Content → Control → Common → Data → Stamp'
        ],
        answer: 0,
        hint: '口訣：Content（內部）> Common（全域）> Control（旗標）> Stamp（整包結構）> Data（單純資料）。',
        explain: '教材 P.19 由上而下正好是由最緊到最鬆：Content → Common → Control → Stamp → Data。'
      },
      {
        id: 'mod5',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.19',
        prompt: '模組 A 呼叫模組 B 時，將一整個 `Employee` 資料結構傳入，但模組 B 內部其實只讀取了 `Employee.age` 這一個欄位。這種情況屬於何種 Coupling？',
        options: [
          'Content Coupling',
          'Common Coupling',
          'Stamp Coupling',
          'Data Coupling'
        ],
        answer: 2,
        hint: '「傳整個資料結構，但只使用部分資料」。',
        explain: '傳遞整個資料結構但僅用到其中部分欄位，稱為 Stamp Coupling；若只傳遞需要的 `age` 欄位本身，才是 Data Coupling。'
      },
      {
        id: 'mod6',
        type: 'single',
        typeLabel: '單選題（程式判讀）',
        pageRef: 'Ch07 P.20–21',
        prompt: '閱讀以下教材 P.21 的 Python 程式碼，`routine_x(command)` 透過傳入字串參數決定內部呼叫 `draw_circle()` 或 `draw_rectangle()`。這段程式展現的是哪一種 Coupling？',
        code: 'def draw_circle():\n    print("Drawing a circle")\ndef draw_rectangle():\n    print("Drawing a rectangle")\ndef routine_x(command):\n    if command == "drawCircle":\n        draw_circle()\n    elif command == "drawRectangle":\n        draw_rectangle()\n    else:\n        raise ValueError("Unknown command")',
        options: [
          'Data Coupling',
          'Stamp Coupling',
          'Control Coupling',
          'Common Coupling'
        ],
        answer: 2,
        hint: '呼叫端傳入控制旗標（command）決定被呼叫模組的內部執行流程。',
        explain: '這正是教材 P.20–21 的 Control Coupling 經典範例！'
      },
      {
        id: 'mod7',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch07 P.25–27',
        prompt: '閱讀教材 P.25–26 排球遊戲 Data Coupling 程式碼，執行主程式後，第 2 行輸出的完整字串為何？（請維持英文原文大小寫與空白）',
        code: 'def compute_path(player_id):\n    return f"Path_{player_id}_Calculated"\n\ndef serve(player_id):\n    print(f"Player {player_id} is serving...")\n    return compute_path(player_id)\n\ntrajectory = serve(1)\nprint(f"Trajectory: {trajectory}")',
        answerDisplay: 'Trajectory: Path_1_Calculated',
        accepts: ['Trajectory: Path_1_Calculated'],
        hint: '`serve(1)` 先印出第 1 行，再回傳 `compute_path(1)` 的結果給 `trajectory`。',
        explain: '第 1 行為 `Player 1 is serving...`，`serve(1)` 回傳 `"Path_1_Calculated"`，故第 2 行印出 `Trajectory: Path_1_Calculated`。各函數僅透過參數與回傳值交換資料，屬 Data Coupling。'
      },
      {
        id: 'mod8',
        type: 'single',
        typeLabel: '單選題（課堂小測驗 7.4）',
        pageRef: 'Ch07 P.19, P.30',
        prompt: '若排球遊戲程式中大量使用 `global` 變數讓各模組共享分數與狀態，會造成何種 Coupling？又應如何改善？',
        options: [
          '造成 Data Coupling；應增加更多 `global` 變數。',
          '造成 Common Coupling；應改為透過 function parameters 與 return values 傳遞必要資料（朝向 Data Coupling）並搭配 encapsulation。',
          '造成 Stamp Coupling；應直接改用 goto 陳述。',
          '造成 Content Coupling；不須任何修改。'
        ],
        answer: 1,
        hint: '對照 Ch07 P.19 Common Coupling 定義與 P.30 Q3。',
        explain: '多個模組共享全域資料屬於 Common Coupling；改善方式是移除 `global`，改以明確參數與回傳值傳遞必要資料（Data Coupling）或封裝於物件內。'
      },
      {
        id: 'mod9',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch07 P.28',
        prompt: '依據 Ch07 P.28 七種 Cohesion 分類，下列哪些屬於教材歸類的「較高內聚（Higher Cohesion）」？',
        options: [
          'Communicational Cohesion',
          'Functional Cohesion',
          'Information Cohesion',
          'Coincidental Cohesion',
          'Temporal Cohesion'
        ],
        answer: [0, 1, 2],
        hint: '較低內聚為 Coincidental, Logical, Temporal, Procedural；較高內聚有三個。',
        explain: 'P.28 明確區分：較高內聚為 Communicational、Functional、Information；較低內聚為 Coincidental、Logical、Temporal、Procedural。'
      },
      {
        id: 'mod10',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.28',
        prompt: '依據教材 P.28 原教材案例，專門執行單一排序任務的「排序模組」與封裝同一個 Stack 資料結構並提供 `push`、`pop`、`top` 操作的模組，分別屬於何種 Cohesion？',
        options: [
          '排序模組＝Information Cohesion；Stack 模組＝Functional Cohesion',
          '排序模組＝Functional Cohesion；Stack 模組＝Information Cohesion',
          '排序模組＝Logical Cohesion；Stack 模組＝Temporal Cohesion',
          '兩者皆為 Coincidental Cohesion'
        ],
        answer: 1,
        hint: '單一明確功能 vs. 圍繞同一份資料結構的一組操作。',
        explain: '教材 P.28 原文：排序模組＝Functional Cohesion；Stack 的 `push`、`pop`、`top`＝Information Cohesion。'
      },
      {
        id: 'mod11',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.29',
        prompt: '在 Ch07 P.29 的 Coupling × Cohesion 四象限圖中，「Loose coupling & High cohesion」與「Tight coupling & Low cohesion」分別對應哪種系統類型？',
        options: [
          'Flexible system 與 Monolithic system',
          'Dependent system 與 Complex system',
          'Complex system 與 Flexible system',
          'Monolithic system 與 Dependent system'
        ],
        answer: 0,
        hint: '四象限：左上 Monolithic、右上 Dependent、左下 Complex、右下 Flexible。',
        explain: 'Loose coupling + High cohesion ＝ Flexible system（最理想，模組任務清楚且彼此獨立）；Tight coupling + Low cohesion ＝ Monolithic system（最糟）。'
      },
      {
        id: 'mod12',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.16, P.29',
        prompt: '透過 API 僅公開必要操作，並將容易變動的模組內部實作細節隱藏起來的軟體設計原則稱為「資訊隱藏」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Information Hiding',
        accepts: ['Information Hiding'],
        hint: '兩個單字：I_____ H_____。',
        explain: 'Information Hiding 讓外部只依賴穩定的介面（API），內部實作修改時不會波及整個系統。'
      },
      {
        id: 'mod13',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch07 P.28–29',
        prompt: '判斷下列敘述是否正確：\n「在四象限圖中，若系統屬於 Tight coupling & High cohesion，教材將其歸類為 Dependent system（模組彼此高度相依）。」',
        answer: true,
        hint: '確認 P.29 四象限右上角綠色方塊的名稱。',
        explain: '正確！Tight coupling & High cohesion ＝ Dependent system；Loose coupling & Low cohesion ＝ Complex system。'
      }
    ],

    // ==================== 主題 5：Ch7.5 建模工具、UML 與設計模式 (14 題) ====================
    se_uml: [
      {
        id: 'uml1',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.31–32',
        prompt: '描繪系統中外部實體、處理程序、資料儲存與資料流向的建模圖表稱為「資料流程圖」（縮寫 DFD），其英文全名為何？（請以英文作答）',
        answerDisplay: 'Data Flow Diagram',
        accepts: ['Data Flow Diagram', 'DFD'],
        hint: '三個單字：D___ F___ D______。',
        explain: 'DFD = Data Flow Diagram（例如教材 P.32 醫院系統的病人、付費處理、帳單處理與醫院檔案）。'
      },
      {
        id: 'uml2',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.32',
        prompt: '在 Ch07 P.32 醫院系統的 `Data Flow Diagram (DFD)` 中，「病人」、「付費處理／帳單處理」、「醫院檔案」與「付費／帳單」分別對應哪四類元素？',
        options: [
          'External Entity、Process、Data Store、Data Flow',
          'Class、Method、Object、Attribute',
          'Actor、Use Case、Lifeline、Message',
          'Client、Adapter、Decorator、Interface'
        ],
        answer: 0,
        hint: '確認 P.32 右側兩個卡片的分類名稱。',
        explain: '病人＝外部實體（External Entity）；付費／帳單處理＝處理（Process）；醫院檔案＝資料儲存（Data Store）；箭頭上的付費、病人資料、資料更新、帳單＝資料流（Data Flow）。'
      },
      {
        id: 'uml3',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.33',
        prompt: '用來記錄系統中所有資料項目的名稱、意義、型別與限制，以避免 `PartNumber`／`PartId` 同義或 `Name` 同名異義矛盾的工具稱為「資料字典」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Data Dictionary',
        accepts: ['Data Dictionary'],
        hint: '兩個單字：D___ D_________。',
        explain: 'Data Dictionary 協助利害關係人溝通、將需求轉為規格並建立命名一致性。'
      },
      {
        id: 'uml4',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.34',
        prompt: '在 UML 的 `Use Case Diagram`（如 P.34 醫院病例系統）中，系統邊界外的人形符號（如醫生、護士、檢驗室人員、行政人員）與系統內的橢圓形功能分別稱為什麼？',
        options: [
          'Lifelines 與 Fragments',
          'Actors 與 Use Cases',
          'Superclasses 與 Subclasses',
          'Entities 與 Relationships'
        ],
        answer: 1,
        hint: '對照 Ch07 P.34 右側卡片。',
        explain: 'Use Case Diagram 由系統外的 Actors（行動者）與系統內的 Use Cases（使用案例）連線構成。'
      },
      {
        id: 'uml5',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.35',
        prompt: '在 P.35 的 `Class Diagram`（原圖 7.10）中，`Physician (1) — (*) Patient` 與 `Patient (0 or 1) — (1) Room` 兩端的數字 `1`、`*`、`0 or 1` 稱為什麼概念？',
        options: [
          'Guard condition',
          'Multiplicity',
          'Visibility',
          'Cohesion'
        ],
        answer: 1,
        hint: '描述關聯兩端可對應物件數量的英文名詞（M 開頭）。',
        explain: 'Multiplicity（多重性）標示關聯兩端的數量關係，如 1:1、1:N、M:N 或 0 or 1。'
      },
      {
        id: 'uml6',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.36',
        prompt: '在 P.36 的病歷 `Class Diagram` 中，`MedicalRecord` 位於上方，`SurgicalRecord` 與 `OfficeVisitRecord` 以空心三角箭頭指向 `MedicalRecord`。關於 `Generalization` 與 `Specialization` 下列何者正確？',
        options: [
          '從子類別往上抽象為共同父類別 `MedicalRecord` 稱為 Generalization；從父類別往下細分為具體子類別稱為 Specialization。',
          '從父類別往下細分稱為 Generalization；往上合併稱為 Specialization。',
          '空心三角箭頭代表 Data Coupling。',
          '兩者與 Inheritance 完全無關。'
        ],
        answer: 0,
        hint: '觀察 P.36 左側向上箭頭（Generalization）與向下箭頭（Specialization）。',
        explain: '往上抽取共通特徵＝Generalization（一般化）；往下定義更特殊的衍生類別＝Specialization（特殊化），在 OOP 中以 Inheritance 實作。'
      },
      {
        id: 'uml7',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch07 P.37',
        prompt: '在 UML 的 `Sequence Diagram`（如 P.37 排球局原圖 7.13）中，下列哪些是圖中用來表示物件時間軸、互動片段與條件的標準元素？',
        options: [
          'Lifeline（垂直虛線）',
          'Message（水平實線／虛線箭頭，如 `evaluateServe()`）',
          'Fragment（如 `loop`、`alt` 方框）',
          'Guard condition（如 `[validPlay==true]`、`[fromServer==true]`）',
          'Data Store（雙平行線）'
        ],
        answer: [0, 1, 2, 3],
        hint: 'Data Store 是 DFD 的元素，其餘四個都在 P.37 右側出現。',
        explain: 'Sequence Diagram 核心組成包含 Lifeline、Message、Fragment（loop/alt）與 Guard condition。'
      },
      {
        id: 'uml8',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch07 P.39–41',
        prompt: '閱讀教材 P.39–40 排球遊戲 Python 程式碼，請問執行主程式後，總共會印出幾次 `"Valid return"`？（請填入整數）',
        code: 'class PlayerClass:\n    def __init__(self, name): self.name = name\n    def evaluate_serve(self): return True\n    def return_volley(self, turn):\n        return turn < 3\n\nclass Judge:\n    def evaluate_return(self, valid):\n        print("Valid return" if valid else "Invalid return")\n        return valid\n\nvalid_play = server.evaluate_serve()\nturn = 1\nwhile valid_play:\n    valid_play = player.return_volley(turn)\n    valid_play = judge.evaluate_return(valid_play)\n    turn += 1',
        answerDisplay: '2',
        accepts: ['2'],
        hint: '逐輪追蹤 `turn = 1, 2, 3` 時 `turn < 3` 的布林值！',
        explain: '`turn = 1` 時 `1 < 3` 為 True（印第 1 次 Valid return）；`turn = 2` 時 `2 < 3` 為 True（印第 2 次 Valid return）；`turn = 3` 時 `3 < 3` 為 False（印 Invalid return 並結束 while 迴圈）。共 2 次！'
      },
      {
        id: 'uml9',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch07 P.43',
        prompt: '關於 `Gang of Four (GoF)` 提出的 23 種 `Design Patterns`，教材列出的三大分類為下列哪三項？',
        options: [
          'Creational',
          'Structural',
          'Behavioral',
          'Procedural',
          'Declarative'
        ],
        answer: [0, 1, 2],
        hint: 'GoF（Gamma, Helm, Johnson, Vlissides）把 23 種設計模式分成三大類。',
        explain: 'GoF 23 種 Design Patterns 分為 Creational（建立型）、Structural（結構型）、Behavioral（行為型）；教材的 Adapter 與 Decorator 皆屬 Structural。'
      },
      {
        id: 'uml10',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.43–48',
        prompt: '教材介紹的 `Adapter Pattern` 與 `Decorator Pattern` 皆屬於 GoF 設計模式的哪一個分類？且兩者的主要用途差異為何？',
        options: [
          '皆屬 Creational；兩者皆用來建立單一全域物件。',
          '皆屬 Structural；Adapter 用來轉接不相容介面，Decorator 用來在不改變原介面下動態逐層包裝擴充功能。',
          '皆屬 Behavioral；Adapter 處理排序，Decorator 處理例外。',
          'Adapter 屬 Structural，Decorator 屬 Creational。'
        ],
        answer: 1,
        hint: '回想讀卡機兩個範例：轉接 MemoryCard 給 PC vs. 逐層加上 ATM/SIM/CF/MicroSD。',
        explain: 'Adapter 與 Decorator 皆為 Structural Pattern：Adapter 解決介面不相容問題；Decorator 透過包裝（wrapping）動態疊加功能。'
      },
      {
        id: 'uml11',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch07 P.45–47',
        prompt: '閱讀教材 P.45–46 的 `Adapter Pattern` Python 程式碼，請問 `print(pc.access_data())` 會輸出什麼完整字串？（請維持英文原文大小寫與符號）',
        code: 'class MemoryCard:\n    def read_data(self):\n        return "Reading data from the memory card"\n\nclass CardReader:\n    def __init__(self, memory_card):\n        self.memory_card = memory_card\n    def connect_to_pc(self):\n        return f"CardReader: {self.memory_card.read_data()}"\n\nclass PC:\n    def __init__(self, card_reader):\n        self.card_reader = card_reader\n    def access_data(self):\n        return self.card_reader.connect_to_pc()\n\npc = PC(CardReader(MemoryCard()))\nprint(pc.access_data())',
        answerDisplay: 'CardReader: Reading data from the memory card',
        accepts: ['CardReader: Reading data from the memory card'],
        hint: '追蹤 `PC.access_data()` → `CardReader.connect_to_pc()` → `MemoryCard.read_data()`。',
        explain: 'PC（Client）透過 CardReader（Adapter）的 `connect_to_pc()` 呼叫 `MemoryCard.read_data()`，輸出 `CardReader: Reading data from the memory card`。'
      },
      {
        id: 'uml12',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch07 P.49–52',
        prompt: '閱讀教材 P.49–51 的 `Decorator Pattern` Python 程式碼，執行以下包裝後的 `print(reader.read())` 輸出為何？（請維持英文原文大小寫與符號）',
        code: 'class CardReader:\n    def read(self): return "Reading Memory Card"\nclass CardReaderDecorator(CardReader):\n    def __init__(self, card_reader): self._card_reader = card_reader\n    def read(self): return self._card_reader.read()\nclass ATMCard(CardReaderDecorator):\n    def read(self): return super().read() + " + Reading ATM Card"\nclass SIMCard(CardReaderDecorator):\n    def read(self): return super().read() + " + Reading SIM Card"\n\nreader = SIMCard(ATMCard(CardReader()))\nprint(reader.read())',
        answerDisplay: 'Reading Memory Card + Reading ATM Card + Reading SIM Card',
        accepts: ['Reading Memory Card + Reading ATM Card + Reading SIM Card'],
        hint: '從最內層的 `CardReader` 依序往外層 `ATMCard` → `SIMCard` 串接字串。',
        explain: 'Decorator Pattern 透過 `super().read()` 層層委派回內層物件並串接新功能，故輸出 `Reading Memory Card + Reading ATM Card + Reading SIM Card`。'
      },
      {
        id: 'uml13',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.53',
        prompt: '用於物件導向設計與結構化演練的 `CRC Card`，三個字母 `C`、`R`、`C` 分別代表「類別、責任、協同合作」，請寫出這三個英文單字（以逗號分隔）？',
        answerDisplay: 'Class, Responsibility, Collaboration',
        accepts: [
          'Class, Responsibility, Collaboration',
          'Class Responsibility Collaboration',
          'Class, Responsibilities, Collaborators',
          'Class, Responsibility, Collaborator'
        ],
        hint: '三個單字開頭分別為 C、R、C（見 Ch07 P.53）。',
        explain: 'CRC = Class、Responsibility、Collaboration（卡片上方另記 Superclasses / Subclasses）。'
      },
      {
        id: 'uml14',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch07 P.33, P.43',
        prompt: '判斷下列敘述是否正確：\n「Design Patterns 的概念最早受到建築學家 Christopher Alexander 啟發，針對軟體設計中重複出現的問題提供可重用的解法。」',
        answer: true,
        hint: '回想 Ch07 P.43 左側「核心概念」卡片。',
        explain: '正確！GoF 的設計模式正是受到建築學家 Christopher Alexander 的模式語言啟發。'
      }
    ],

    // ==================== 主題 6：Ch7.6–7.9 品質保證、文件、HCI 與智財權 (12 題) ====================
    se_qa: [
      {
        id: 'qa1',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch07 P.54',
        prompt: '依據 Ch07 P.54 的分類，下列哪些測試概念或方法屬於 `Glass-box testing`（白箱測試）？',
        options: [
          'Pareto principle',
          'Basis path testing',
          'Boundary value analysis',
          'Alpha testing',
          'Beta testing'
        ],
        answer: [0, 1],
        hint: 'P.54 右側將測試方法分為 Glass-box（2 項）與 Black-box（3 項）。',
        explain: 'Glass-box testing 包含 Pareto principle 與 Basis path testing；Black-box testing 包含 Boundary value analysis、Alpha testing、Beta testing。'
      },
      {
        id: 'qa2',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.54–55',
        prompt: '認為「80% 的軟體錯誤可能集中於 20% 的模組中」，作為白箱優先測試直覺的法則稱為「帕雷托法則」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Pareto principle',
        accepts: ['Pareto principle', 'Pareto'],
        hint: '兩個單字：P_____ p________。',
        explain: 'Pareto principle（80/20 法則）指引測試資源優先投入最複雜、最容易出錯的 20% 關鍵模組。'
      },
      {
        id: 'qa3',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.54–55',
        prompt: '依據控制流程圖（Flow Graph）找出所有獨立路徑並設計對應測試案例的白箱測試方法稱為「基礎路徑測試」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Basis path testing',
        accepts: ['Basis path testing', 'Basis path'],
        hint: '三個英文單字：B____ p___ t______。',
        explain: 'Basis path testing 確保程式中每條獨立控制路徑至少被測試執行一次（如 P.55–56 的 4 條獨立路徑與 4 個 `assert` 測試案例）。'
      },
      {
        id: 'qa4',
        type: 'code-fill',
        typeLabel: '程式與測試判讀填空',
        pageRef: 'Ch07 P.55–56',
        prompt: '閱讀教材 P.56 的 `delete_element(values, target)`（對應 P.55 的 4 條獨立路徑），請問 `delete_element([1, 2, 1], 1)` 的回傳 list 為何？（請填入 Python list 格式，例如 `[1, 2]`）',
        code: 'def delete_element(values, target):\n    result = values.copy()\n    location = -1\n    for i in range(len(result)):\n        if result[i] == target:\n            location = i\n    if location == -1:\n        return result\n    for i in range(location, len(result) - 1):\n        result[i] = result[i + 1]\n    result.pop()\n    return result',
        answerDisplay: '[1, 2]',
        accepts: ['[1, 2]', '[1,2]'],
        hint: '注意第一個 `for` 迴圈沒有 `break`，所以 `location` 會記住「最後一個」出現 `target` 的索引！',
        explain: '迴圈掃描 `[1, 2, 1]` 時，`location` 先設為 0 再被覆蓋為 2（最後一個 1），接著 `result.pop()` 刪除索引 2 的元素，故回傳 `[1, 2]`！'
      },
      {
        id: 'qa5',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.57',
        prompt: '依據 P.57 的測試流程圖，完整的軟體測試階段順序以及 `Alpha Testing` 與 `Beta Testing` 的差異，何者正確？',
        options: [
          'Unit → Integration → System → Acceptance Testing；Alpha 於受控環境早期驗收，Beta 由外部使用者於真實情境試用回饋。',
          'Acceptance → System → Integration → Unit Testing；Alpha 由外部使用者執行，Beta 由開發者執行。',
          'System → Unit → Acceptance → Integration Testing；兩者皆屬於 Glass-box testing。',
          'Unit → Acceptance → Integration → System Testing；Beta Testing 早於 Alpha Testing。'
        ],
        answer: 0,
        hint: '由小到大（單元→整合→系統→驗收），且希臘字母 Alpha 在 Beta 之前。',
        explain: '流程為 Unit → Integration → System → Acceptance Testing；Alpha Testing 在受控環境進行，之後才由外部代表性使用者在真實環境進行 Beta Testing。'
      },
      {
        id: 'qa6',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch07 P.58–59',
        prompt: '某成績系統合法整數範圍為 `1–100`，門檻為 `50`（及格）、`75`（Merit）、`85`（Distinction）。若採用 `Boundary Value Analysis (BVA)`，下列哪些屬於關鍵的有效或無效邊界測試值？',
        options: [
          '0 與 101（無效邊界）',
          '49 與 50（及格門檻兩側）',
          '74 與 75（Merit 門檻兩側）',
          '84 與 85（Distinction 門檻兩側）',
          '1 與 100（合法範圍兩端）'
        ],
        answer: [0, 1, 2, 3, 4],
        hint: '檢查 Ch07 P.58–59 的成績門檻與有效／無效邊界說明。',
        explain: 'Boundary Value Analysis 會鎖定所有門檻兩側（49/50、74/75、84/85）、合法範圍兩端（1/100）以及無效邊界（0/101）進行集中測試。'
      },
      {
        id: 'qa7',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.60',
        prompt: '關於 Ch07 P.60 的三種 `Documentation`，下列配對何者正確？',
        options: [
          'User Documentation＝原始碼與設計文件；System Documentation＝操作說明；Technical Documentation＝線上說明。',
          'User Documentation＝操作說明與線上說明；System Documentation＝原始程式碼與設計文件；Technical Documentation＝安裝、客製化與更新方式。',
          'User Documentation＝安裝與客製化；System Documentation＝操作說明；Technical Documentation＝原始碼。',
          '三者皆僅提供給終端客戶閱讀，不給工程師使用。'
        ],
        answer: 1,
        hint: '留意 System Documentation（開發維護用：原始碼與設計）與 Technical Documentation（維運部署用：安裝、客製化、更新）的區別！',
        explain: '這是期末考超愛考的細微區別：User（操作與線上說明）、System（原始碼與設計文件）、Technical（安裝、客製化與更新方式）。'
      },
      {
        id: 'qa8',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.61',
        prompt: '在 Human–Machine Interface (HMI) 設計中，考量人類「習慣、注意力與心智能力」的學門稱為「認知工程」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Cognetics',
        accepts: ['Cognetics'],
        hint: 'C 開頭，9 個字母，與 Ergonomics（人體工學）相對。',
        explain: 'Ergonomics（人體工學）考量身體操作特性；Cognetics（認知工程）考量習慣、注意力與心智能力。'
      },
      {
        id: 'qa9',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.61',
        prompt: '在 Human–Machine Interface 中用來分析使用者達成目標的操作模型稱為 `GOMS`，請問四個字母分別代表哪四個英文項目？（請以逗號分隔）',
        answerDisplay: 'Goals, Operators, Methods, Selection rules',
        accepts: [
          'Goals, Operators, Methods, Selection rules',
          'Goals, Operators, Methods, Selection',
          'Goal, Operator, Method, Selection rules',
          'Goal, Operator, Method, Selection'
        ],
        hint: 'G___, O_______, M______, S________ r____（見 Ch07 P.61）。',
        explain: 'GOMS = Goals（目標）、Operators（基本操作）、Methods（方法）、Selection rules（選擇規則）。'
      },
      {
        id: 'qa10',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch07 P.62',
        prompt: '判斷下列敘述是否正確：\n「軟體必須先正式對外公開發表，創作者才能取得 Copyright 保護。」',
        answer: false,
        hint: '仔細看 Ch07 P.62 右側的「教學澄清」！',
        explain: '錯誤！P.62 特別澄清：「不應理解為必須公開才取得著作權」；軟體創作完成即享有 Copyright，且公開後仍可保留智慧財產權（保護規格文件、原始碼與成品等表達）。'
      },
      {
        id: 'qa11',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch07 P.63',
        prompt: '關於 `Software License` 與 `Patents`，下列敘述何者「正確」？',
        options: [
          'Software License 一旦授與，就必然把智慧財產權完全移轉給使用者。',
          'Patents 申請免費且瞬間生效，不需要任何審查條件。',
          'Software License 授予使用者特定合法使用權限但不必然移轉智慧財產權；Patents 則強調新穎（novel）、可用（useful）與非顯而易見（non-obvious）等條件，申請較耗時且費用較高。',
          'Copyright、Software License 與 Patents 三者在法律上完全等價。'
        ],
        answer: 2,
        hint: '對照 Ch07 P.63 左右兩張卡片。',
        explain: 'Software License 只授權使用權限而非賣斷智財權；Patents 須符合新穎、可用、非顯而易見三大要件，且審查耗時、成本高。'
      },
      {
        id: 'qa12',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch07 P.61',
        prompt: '在 Human–Machine Interface 設計中，強調介面設計必須符合人類「身體操作特性」（如鍵盤角度、按鍵距離）的「人體工學」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Ergonomics',
        accepts: ['Ergonomics'],
        hint: 'E 開頭，10 個字母。',
        explain: 'Ergonomics（人體工學）關注身體與物理操作特性；Cognetics（認知工程）關注心智、習慣與注意力。'
      }
    ]
  };

  global.IieCh7Data = CH7_QUESTIONS;
})(window);
