// =========================================================================
// 搶救期末考｜資訊工程導論 Ch08 Data Abstractions（Module 5）完整題庫
// 涵蓋：8.1 基本資料結構、8.2 資料相關概念、8.3 資料結構實作（含 Binary Tree Traversal）、
//       8.5 自訂的資料型別 (ADT/struct)、8.6 類別和物件 (Java StackOfIntegers)
// （嚴格比照教授出題規範：除中翻英術語填空外，其餘題目專業術語一律維持英文原文！）
// =========================================================================
(function (global) {
  'use strict';

  const CH8_QUESTIONS = {
    // ==================== 主題 7：Ch8.1–8.2 基本資料結構與資料相關概念 (16 題) ====================
    da_basic: [
      {
        id: 'da1',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch08 P.3–4',
        prompt: '關於 Data Structure 與 Algorithm 的差異，下列敘述何者正確？',
        options: [
          'Data Structure 定義解決問題的有限步驟（how data is processed）；Algorithm 定義資料如何被儲存。',
          'Data Structure 專注於資料的組織、儲存與管理（how data is stored），並為 Algorithm 提供基礎；Algorithm 則是操作這些資料以解決問題的明確指令序列（how data is processed）。',
          'Sorting 與 Searching 屬於 Data Structure；Arrays、Stacks 與 Trees 屬於 Algorithm。',
          'Programming 的概念式為 Programming = hardware + compiler，與 data 及 functions 無關。'
        ],
        answer: 1,
        hint: '對照 Ch08 P.3–4 的 Key Differences 表格與概念式 Programming = data + functions。',
        explain: 'Data Structure 定義資料如何被儲存與有效率存取（如 Arrays, Stacks, Queues, Trees, Graphs）；Algorithm 定義處理資料的明確步驟（如 Sorting, Searching, Graph traversal）。'
      },
      {
        id: 'da2',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.7',
        prompt: '一種可包含「不同資料型別」資料項的資料塊稱為「聚合型別」（其中每個資料項稱為一個 field，通常以名稱存取），其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Aggregate Type',
        accepts: ['aggregate type', 'aggregate', 'aggregate data type'],
        hint: 'A 開頭，兩字組（Ch08 P.5, P.7）。',
        explain: 'Aggregate Type（聚合型別）允許不同型別的資料項（稱為 field）組合在一起，並通常以欄位名稱存取（對應 C 的 struct 或 Python 的 dict）。'
      },
      {
        id: 'da3',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch08 P.7',
        prompt: '閱讀講義 Ch08 P.7 的 Python `dict`（類比 Aggregate Type）範例，執行後的輸出結果為何？',
        code: "employee = {'name': 'Amy', 'age': 25, 'skill_rating': 4.5}\nprint(employee['age'])",
        answerDisplay: '25',
        accepts: ['25'],
        hint: "以欄位名稱 'age' 存取對應的值。",
        explain: "Aggregate Type 通常以欄位名稱存取資料，employee['age'] 取出 25。"
      },
      {
        id: 'da4',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.9',
        prompt: 'Stack（堆疊）的新增（Push）與刪除（Pop）都在同一端（Top）進行，這種「後進先出」特性的四字英文縮寫為何？（請以英文作答）',
        answerDisplay: 'LIFO',
        accepts: ['lifo', 'last in first out', 'last-in first-out', 'last-in, first-out'],
        hint: 'Last-In, First-Out 的四個字首大寫縮寫。',
        explain: 'Stack 具備 LIFO（Last-In, First-Out，後進先出）特性，推入頂端為 Push、從頂端移除為 Pop，常見應用如 Function Call Stack。'
      },
      {
        id: 'da5',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch08 P.9',
        prompt: '閱讀講義 Ch08 P.9 模擬 Function Call Stack 的 Python 程式碼，執行完畢後 `Popped:` 後方印出的字串為何？（維持英文原文）',
        code: "function_call_stack = []\nfunction_call_stack.append('func_1_address')\nfunction_call_stack.append('func_2_address')\nfunction_call_stack.append('func_3_address')\nprint('Popped:', function_call_stack.pop())",
        answerDisplay: 'func_3_address',
        accepts: ['func_3_address', 'Popped: func_3_address'],
        hint: 'Stack 採 LIFO（後進先出），最後 push 進去的最先 pop 出來。',
        explain: '最後被 append 進堆疊頂端的是 func_3_address，呼叫 .pop() 會先移除並回傳 func_3_address。'
      },
      {
        id: 'da6',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.10',
        prompt: 'Queue（佇列）從 tail 加入資料、從 head 刪除資料，這種「先進先出」特性的四字英文縮寫為何？（請以英文作答）',
        answerDisplay: 'FIFO',
        accepts: ['fifo', 'first in first out', 'first-in first-out', 'first-in-first-out'],
        hint: 'First-In, First-Out 的四個字首大寫縮寫。',
        explain: 'Queue 具備 FIFO（First-In, First-Out，先進先出）特性，資料由尾部（tail）加入、由頭部（head）刪除，經典實例為 Cinema Window Ticket Selling。'
      },
      {
        id: 'da7',
        type: 'code-fill',
        typeLabel: '程式判讀填空',
        pageRef: 'Ch08 P.10',
        prompt: '閱讀講義 Ch08 P.10 的 Queue 排隊買票範例，執行後 `{customer_queue.pop(0)}` 會印出哪一位顧客？（維持英文原文）',
        code: "customer_queue = []\ncustomer_queue.append('Customer 1')\ncustomer_queue.append('Customer 2')\ncustomer_queue.append('Customer 3')\nprint(f'Serving the customer {customer_queue.pop(0)}')",
        answerDisplay: 'Customer 1',
        accepts: ['Customer 1', 'Serving the customer Customer 1'],
        hint: 'pop(0) 從串列頭部（索引 0）移除元素，符合 FIFO。',
        explain: 'Queue 為先進先出（FIFO），pop(0) 會移除並回傳最先排隊的 Customer 1。'
      },
      {
        id: 'da8',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.12',
        prompt: '在 Tree（樹）結構中，沒有任何子節點的「葉節點／終端節點」，其英文術語為何？（寫出 Leaf 或 Terminal Node 皆可，請以英文作答）',
        answerDisplay: 'Leaf / Terminal Node',
        accepts: ['leaf', 'leaf node', 'terminal node', 'terminal', 'leaf / terminal node'],
        hint: 'L 開頭（樹葉）或 T 開頭（終端節點）。',
        explain: '樹中沒有父節點的是 Root node；沒有子節點的稱為 Leaf（或 Terminal Node）。'
      },
      {
        id: 'da9',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.13',
        prompt: '在 Tree 中，共享同一個父節點（Parent）的不同節點稱為「兄弟節點」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Siblings',
        accepts: ['siblings', 'sibling', 'sibling nodes'],
        hint: 'S 開頭的英文單字（Ch08 P.13）。',
        explain: 'Siblings（兄弟節點）指擁有相同 Parent 的不同節點；父節點、父節點的父節點稱為 Ancestors；子節點及其以下稱為 Descendants。'
      },
      {
        id: 'da10',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.14',
        prompt: '將一棵 Tree 的根節點（Root）及其連線移除後，所剩下的多棵獨立子樹集合稱為「樹林」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Forest',
        accepts: ['forest'],
        hint: 'F 開頭的 6 個字母單字（Ch08 P.14）。',
        explain: '移除 Root 與其邊之後所形成的互斥子樹集合稱為 Forest（樹林）。'
      },
      {
        id: 'da11',
        type: 'single',
        typeLabel: '單選題（講義練習 Q1 原題）',
        pageRef: 'Ch08 P.15',
        prompt: '【Ch08 P.15 練習 Q1】一棵樹有四個節點 A、B、C、D。已知 A 與 C 是 Siblings，且 D 的 Parent 為 A。請問哪一個是 Root node？哪些是 Leaf nodes？',
        options: [
          'Root 為 A；Leaf nodes 為 B、C、D',
          'Root 為 B；Leaf nodes 為 C、D',
          'Root 為 C；Leaf nodes 為 B、D',
          'Root 為 B；Leaf nodes 為 A、C、D'
        ],
        answer: 1,
        hint: 'A 與 C 是兄弟代表它們共享同一個父節點（不可能是 A、C 或 A 的小孩 D，所以必為 B！）。',
        explain: 'A 與 C 共享父節點且該父節點不能是 A、C 或 D（D 是 A 的子節點），因此父節點必為 Root = B！樹形為 B → {A, C} 且 A → {D}，故沒有子節點的 Leaf nodes 為 C 與 D。'
      },
      {
        id: 'da12',
        type: 'code-fill',
        typeLabel: '樹結構判讀填空（講義練習 Q2）',
        pageRef: 'Ch08 P.15',
        prompt: '【Ch08 P.15 練習 Q2】一棵樹的邊為 A→B、A→C、A→D、B→E、B→F、C→G、C→H（根節點 A 為 Level 1）。請依序填寫「Degree of A」、「Height of the tree」與「Leaf nodes 個數」，以逗號分隔（例：`3, 3, 5`）：',
        code: '        A          (Level 1)\n     /  |  \\\n    B   C   D      (Level 2)\n   / \\ / \\\n  E  F G  H        (Level 3)',
        answerDisplay: '3, 3, 5',
        accepts: ['3, 3, 5', '3,3,5', '3 3 5'],
        hint: 'A 有 B,C,D 三個直接子節點；整棵樹共 3 層；葉節點有 E, F, G, H, D（別漏掉 Level 2 的 D！）。',
        explain: 'Degree of A = 3（B, C, D）；Height = 3（根為第 1 層，最深到第 3 層）；Leaf nodes 為 E, F, G, H, D 共 5 個！此外 E 的 ancestors 為 B, A；B 的 descendants 為 E, F；A 沒有 siblings。'
      },
      {
        id: 'da13',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch08 P.14',
        prompt: '判斷下列敘述是否正確：\n「Binary Tree 的定義為每個節點最多只有兩個子輩（亦即每個節點的 Branch Degree ≤ 2）；且依講義定義，Root 的 Level 為 1，Tree 的 Height（Depth）為樹的最大階度。」',
        answer: true,
        hint: '對照 Ch08 P.14 Binary Tree、Level 與 Height/Depth 定義。',
        explain: '正確！Binary Tree 每個節點分支度 ≤ 2；依本講義定義，根節點為 Level 1，高度（深度）即從根到最遠葉節點的最大階度（如 P.14 圖中 4 層樹 height = 4）。'
      },
      {
        id: 'da14',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.18, P.21',
        prompt: '將資料在記憶體中的實際儲存細節對使用者（或應用軟體）隱藏起來，讓使用者專注於概念層操作的設計原則稱為「抽象化」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Abstraction',
        accepts: ['abstraction', 'data abstraction'],
        hint: 'A 開頭的 11 個字母名詞（亦為本章標題 Data Abstractions 的核心字）。',
        explain: 'Abstraction（抽象化）隱藏底層實際儲存細節，讓使用者以 Array、List、Stack、Queue、Tree 等概念介面操作資料。'
      },
      {
        id: 'da15',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch08 P.6, P.18, P.21',
        prompt: '關於 Static 與 Dynamic data structures 的區別，下列敘述何者正確？',
        options: [
          'Static structure 在執行期間大小可隨時動態增減；Dynamic structure 配置後大小永遠不變。',
          '區分 Static 與 Dynamic 的核心問題是「資料群的大小是否會隨著時間而改變」：傳統固定長度 Array 屬 Static，Linked List 屬 Dynamic。',
          'Static structure 一定要使用 Pointer；Dynamic structure 禁止使用 Pointer。',
          'Python 的 list 屬於傳統固定長度的 Static array，建立後無法使用 append()。'
        ],
        answer: 1,
        hint: '回顧 Ch08 P.18 與 P.21 Takeaway 對 Static vs. Dynamic 的定義。',
        explain: 'Static structure 配置後長度固定（如傳統固定長度陣列）；Dynamic structure 大小會隨時間動態改變（如 Linked List）。另 Python 的 list 與 array.array 皆可動態改變長度。'
      },
      {
        id: 'da16',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch08 P.18–19, P.21',
        prompt: '在 Ch08 圖 8.4 中，三本海明威小說在實體記憶體中是依照「書名」順序排列，但系統想同時支援依「作者」快速串連瀏覽，此時最適合在每筆資料中加入哪一種欄位？',
        options: [
          'Index（整數索引）',
          'Pointer（儲存下一筆同作者資料所在記憶體位址的「地址標籤」）',
          'Boolean flag',
          'Comment（註解）'
        ],
        answer: 1,
        hint: '對照 Ch08 P.19 圖 8.4 畫在每本小說底部的藍色方框與彎曲箭頭。',
        explain: 'Pointer 儲存資料所在的記憶體位址，能讓實體上按名稱排列的資料，同時以邏輯指標依作者串連起來（Python 則使用物件參照）。'
      }
    ],

    // ==================== 主題 8：Ch8.3 & 8.5–8.6 資料結構實作、走訪與 ADT/OOP (20 題) ====================
    da_impl: [
      {
        id: 'di1',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.24, P.46',
        prompt: '連續固定寬度陣列用來直接計算任一元素記憶體位址的公式（如 Row-major / Column-major 公式），稱為「位址多項式」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Address Polynomial',
        accepts: ['address polynomial', 'address polynomial formula'],
        hint: 'Address + P 開頭的多項式英文單字（Ch08 P.24）。',
        explain: '連續陣列利用 Address Polynomial（位址多項式）可在 O(1) 時間直接定位任一元素。'
      },
      {
        id: 'di2',
        type: 'code-fill',
        typeLabel: '位址多項式計算（講義練習原題）',
        pageRef: 'Ch08 P.24, P.45',
        prompt: '【Ch08 P.45 練習 1 原題數值版】若 2D array `A` 為 8 列 × 5 欄（R = 8, C = 5），採 1-based Row-major 儲存，起始位址 x = 1000，每元素 d = 4 bytes。依公式 `LOC(A[i,j]) = x + d * [C*(i-1) + (j-1)]`，求 `A[3,4]` 的位址？（請填入整數）',
        code: 'Row-major (1-based): LOC(A[i,j]) = x + d * [C * (i - 1) + (j - 1)]\n已知: R = 8, C = 5, x = 1000, d = 4, i = 3, j = 4',
        answerDisplay: '1052',
        accepts: ['1052'],
        hint: '代入 C=5, i=3, j=4：1000 + 4 * [5*(3-1) + (4-1)] = 1000 + 4 * 13。',
        explain: '1-based Row-major 位址為 x + 13d = 1000 + 4 × [5×(3−1) + (4−1)] = 1000 + 4 × 13 = 1052。'
      },
      {
        id: 'di3',
        type: 'code-fill',
        typeLabel: '位址多項式計算（Column-major）',
        pageRef: 'Ch08 P.24',
        prompt: '承上題，若同樣的 8 列 × 5 欄（R = 8, C = 5）二維陣列 `A`，改採 1-based **Column-major**（欄優先）儲存，起始位址 x = 1000，每元素 d = 4 bytes。依公式 `LOC(A[i,j]) = x + d * [R*(j-1) + (i-1)]`，求 `A[3,4]` 的位址？（請填入整數）',
        code: 'Column-major (1-based): LOC(A[i,j]) = x + d * [R * (j - 1) + (i - 1)]\n已知: R = 8, C = 5, x = 1000, d = 4, i = 3, j = 4',
        answerDisplay: '1104',
        accepts: ['1104'],
        hint: 'Column-major 要乘的是列數 R = 8 與 (j - 1) = 3：1000 + 4 * [8*3 + 2]。',
        explain: 'Column-major 依欄位順序擺放，每欄有 R = 8 個元素，故 LOC(A[3,4]) = 1000 + 4 × [8×(4−1) + (3−1)] = 1000 + 4 × 26 = 1104。'
      },
      {
        id: 'di4',
        type: 'tf',
        typeLabel: '是非題 (True / False)',
        pageRef: 'Ch08 P.27–28',
        prompt: '判斷下列敘述是否正確：\n「儲存 Aggregate Type（如 Employee）時，其各個 fields 既可以依序儲存在一段連續的記憶體區塊（contiguous block）並計算偏移位址，也可以分散儲存在個別記憶體位置並透過 pointers 進行存取。」',
        answer: true,
        hint: '回顧 Ch08 P.27–28 圖 8.7(a) 與 8.7(b) 兩種儲存方式。',
        explain: '正確！圖 8.7 展示了 Aggregate 兩種實作：a. 連續區塊儲存（x, x+25, x+26）；b. 透過一組指標指向各分散位置的欄位。'
      },
      {
        id: 'di5',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.29',
        prompt: '以指標將各資料項動態串連的串列稱為「鏈結串列」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Linked List',
        accepts: ['linked list', 'linked-list'],
        hint: '對應 contiguous list（連續串列），L 開頭兩字組。',
        explain: 'Contiguous list 以陣列連續儲存；Linked list 則透過 pointer 串連各節點，並以 head pointer 指向首項、null 指標標記結尾。'
      },
      {
        id: 'di6',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch08 P.29–33, P.45',
        prompt: '比較 Contiguous list 與 Linked list 的實作特性，下列敘述何者**正確**？',
        options: [
          'Linked list 的所有節點必須佔用一整段完全連續的主記憶體空間。',
          'Linked list 在中間插入或刪除節點時，只需調整少數 pointers 而不必搬移大量後續元素；且以 head pointer 指向首項、null 標示結尾。',
          'Contiguous list 每個元素都必須額外儲存一個 next pointer。',
          'Contiguous list 在開頭插入新元素完全不需要搬移任何既有資料。'
        ],
        answer: 1,
        hint: '對照圖 8.8（連續串列）與圖 8.9–8.11（鏈結串列新增／刪除）。',
        explain: 'Linked list 不需連續空間，新增／刪除只需改指標；缺點是無法用位址公式隨機跳躍存取，且需額外空間存指標。'
      },
      {
        id: 'di7',
        type: 'code-fill',
        typeLabel: '程式判讀填空（圖 8.9 原題）',
        pageRef: 'Ch08 P.31',
        prompt: '閱讀講義 Ch08 P.31 圖 8.9 的 Python `Node` 鏈結串列程式碼，執行第 6 行後印出的結果為何？',
        code: "class Node:\n    def __init__(self, value, next_node = None):\n        self.value = value\n        self.next = next_node\nhead = Node('A', Node('B', Node('C')))\nprint(head.next.value)",
        answerDisplay: 'B',
        accepts: ['B', "'B'"],
        hint: 'head 是 A，head.next 指向第二個節點。',
        explain: '串列結構為 A → B → C → None，因此 head.next 指向節點 B，印出 B。'
      },
      {
        id: 'di8',
        type: 'code-fill',
        typeLabel: '程式判讀填空（圖 8.11 原題）',
        pageRef: 'Ch08 P.33',
        prompt: '閱讀講義 Ch08 P.33 圖 8.11 在鏈結串列中插入新節點的 Python 程式碼，執行第 9 行印出的兩個字母為何？（以空白隔開）',
        code: "class Node:\n    def __init__(self, value, next_node = None):\n        self.value = value\n        self.next = next_node\nhead = Node('A', Node('C', Node('D')))\nnew = Node('B')\nnew.next = head.next\nhead.next = new\nprint(head.next.value, head.next.next.value)",
        answerDisplay: 'B C',
        accepts: ['B C', 'B, C', 'BC'],
        hint: '原本為 A → C → D，將 B 插入在 A 與 C 之間後變成 A → B → C → D。',
        explain: '先讓 new.next 指向原本的 head.next（C），再讓 head.next 指向 new（B），串列變為 A → B → C → D，故印出 B C。注意兩行順序不可顛倒，否則會遺失 C！'
      },
      {
        id: 'di9',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.34, P.37',
        prompt: '為了避免連續陣列實作 Queue 時尾端空間用盡而前端已釋放空間浪費，將最後一格的下一個位置接回第一格的結構稱為「環形佇列」，其英文專業術語為何？（請以英文作答）',
        answerDisplay: 'Circular Queue',
        accepts: ['circular queue', 'ring queue'],
        hint: 'C 開頭的「環形」+ Queue（Ch08 P.34, P.37）。',
        explain: 'Circular Queue（環形佇列）在概念上將固定容量陣列的尾端與開頭相接，以重用已釋放空間；使用時仍須檢查佇列是否已滿。'
      },
      {
        id: 'di10',
        type: 'code-fill',
        typeLabel: '程式判讀填空（圖 8.15 原題）',
        pageRef: 'Ch08 P.39',
        prompt: '閱讀講義 Ch08 P.39 圖 8.15 的 Python `TreeNode` 程式碼，執行第 10 行印出的字母為何？',
        code: "class TreeNode:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\n\nroot = TreeNode('A')\nroot.left = TreeNode('B')\nroot.right = TreeNode('C')\nprint(root.right.value)",
        answerDisplay: 'C',
        accepts: ['C', "'C'"],
        hint: '二元樹鏈結節點包含資料與 left、right 兩個子輩指標。',
        explain: 'root.right 指向 TreeNode(\'C\')，因此 print(root.right.value) 輸出 C。'
      },
      {
        id: 'di11',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch08 P.38, P.41–42',
        prompt: '關於以「1-based 連續陣列（不用指標）」儲存 Binary Tree（如圖 8.17 與圖 8.18），下列敘述何者**正確**？',
        options: [
          'A[1] 為根節點；任意節點 A[i] 的左右子節點位於 A[2i] 與 A[2i+1]；但對於稀疏且不平衡的二元樹（圖 8.18），此法會造成大量陣列空間浪費。',
          'A[1] 為根節點；A[2] 為其左子節點，A[4] 為其右子節點。',
          '稀疏且不平衡的二元樹用連續陣列儲存比鏈結儲存更省記憶體。',
          '圖 8.18 中只有 5 個節點（A, B, C, D, E），因此 1-based 陣列只需要長度 5 即可儲存完畢。'
        ],
        answer: 0,
        hint: '觀察圖 8.18：右傾至第 4 層的節點 E 被放在 A[15]，中間 A[4..6]、A[8..14] 全是空的！',
        explain: '1-based 連續陣列法：根在 A[1]，節點 i 的左右子輩在 2i 與 2i+1。對滿／完全二元樹很緊湊，但對圖 8.18 這種稀疏不平衡樹（5 節點卻佔 15 格）會浪費大量空間！'
      },
      {
        id: 'di12',
        type: 'multi',
        typeLabel: '多選題（請選出所有正確選項）',
        pageRef: 'Ch08 P.48',
        prompt: '依據 Ch08 P.48「二元樹走訪方式」分類圖，下列哪些走訪方式屬於 **Depth-First Search (DFS)**？',
        options: [
          'Preorder Traversal（Root → Left → Right）',
          'Inorder Traversal（Left → Root → Right）',
          'Postorder Traversal（Left → Right → Root）',
          'Level-order Traversal（由上而下、逐層由左而右）'
        ],
        answer: [0, 1, 2],
        hint: 'DFS 有三種（前、中、後序）；Level-order 屬於 BFS！',
        explain: 'Preorder、Inorder、Postorder 皆屬深度優先搜尋（DFS）；Level-order Traversal 則屬於廣度優先搜尋（BFS）。'
      },
      {
        id: 'di13',
        type: 'code-fill',
        typeLabel: '二元樹走訪追蹤（Preorder）',
        pageRef: 'Ch08 P.48–49',
        prompt: '對講義 Ch08 P.49 的完美二元樹進行 **Preorder Traversal**（Root → Left → Right），請依序寫出 7 個節點字母（以空白隔開，例：`A B C ...`）：',
        code: '        A\n      /   \\\n     B     C\n    / \\   / \\\n   D   E F   G',
        answerDisplay: 'A B D E C F G',
        accepts: ['A B D E C F G', 'ABDECFG', 'A, B, D, E, C, F, G'],
        hint: '前序口訣：先印 Root → 再走完整棵左子樹 → 最後走完整棵右子樹。',
        explain: 'Preorder (Root→Left→Right)：先 A → 左子樹 (B→D→E) → 右子樹 (C→F→G)，結果為 A B D E C F G。'
      },
      {
        id: 'di14',
        type: 'code-fill',
        typeLabel: '二元樹走訪追蹤（Inorder）',
        pageRef: 'Ch08 P.48–49',
        prompt: '對同一棵二元樹進行 **Inorder Traversal**（Left → Root → Right），請依序寫出 7 個節點字母（以空白隔開）：',
        code: '        A\n      /   \\\n     B     C\n    / \\   / \\\n   D   E F   G',
        answerDisplay: 'D B E A F C G',
        accepts: ['D B E A F C G', 'DBEAF CG', 'DBEAFCG', 'D, B, E, A, F, C, G'],
        hint: '中序口訣：先把左子樹走完 → 印 Root → 再走右子樹。',
        explain: 'Inorder (Left→Root→Right)：左子樹 (D→B→E) → 根 A → 右子樹 (F→C→G)，結果為 D B E A F C G。'
      },
      {
        id: 'di15',
        type: 'code-fill',
        typeLabel: '二元樹走訪追蹤（Postorder）',
        pageRef: 'Ch08 P.48–49',
        prompt: '對同一棵二元樹進行 **Postorder Traversal**（Left → Right → Root），請依序寫出 7 個節點字母（以空白隔開）：',
        code: '        A\n      /   \\\n     B     C\n    / \\   / \\\n   D   E F   G',
        answerDisplay: 'D E B F G C A',
        accepts: ['D E B F G C A', 'DEBFGCA', 'D, E, B, F, G, C, A'],
        hint: '後序口訣：左右子樹都走完最後才印 Root，所以整棵樹的根 A 一定在最後一個！',
        explain: 'Postorder (Left→Right→Root)：左子樹 (D→E→B) → 右子樹 (F→G→C) → 根 A，結果為 D E B F G C A。'
      },
      {
        id: 'di16',
        type: 'single',
        typeLabel: '單選題（講義 P.49 Question）',
        pageRef: 'Ch08 P.49',
        prompt: '【Ch08 P.49 Question】Preorder、Inorder、Postorder 與 Level-order 四種二元樹走訪方法，若完整拜訪一棵含有 $n$ 個節點的二元樹，其 Time Complexity 皆為何？',
        options: [
          'O(1)',
          'O(log n)',
          'O(n)',
          'O(n^2)'
        ],
        answer: 2,
        hint: '每個節點都恰好被拜訪（處理）常數次！',
        explain: '無論哪一種樹走訪方式，完整拜訪 n 個節點時每個節點都會被造訪一次，因此 Time Complexity 皆為 O(n)！'
      },
      {
        id: 'di17',
        type: 'term-en',
        typeLabel: '專業術語（中翻英）',
        pageRef: 'Ch08 P.47, P.50, P.52',
        prompt: '定義了「抽象值、操作及行為規則」，但不限定底層資料結構實作方式的「抽象資料型別」，其英文三字縮寫（或全名）為何？（請以英文作答）',
        answerDisplay: 'ADT',
        accepts: ['adt', 'abstract data type', 'abstract data types'],
        hint: 'Abstract Data Type 的三字英文縮寫。',
        explain: 'ADT（Abstract Data Type）= 抽象值 + 操作 + 行為規則；在 Java 中常以 interface 宣告操作契約（如 interface StackType），再以 class 提供具體實作。'
      },
      {
        id: 'di18',
        type: 'single',
        typeLabel: '單選題',
        pageRef: 'Ch08 P.49–53, P.57',
        prompt: '關於 User-defined Data Types、ADT、Interface、Class 與 Object 的關係，下列敘述何者**錯誤**？',
        options: [
          'C 語言的 `struct` 可將不同型別的相關欄位整合成一個聚合型別。',
          'Java 的 `interface` 可用來宣告 ADT 的操作契約（如 push、pop、isEmpty、isFull），不綁定底層實作。',
          'Class 是「模板」，Object 是由 Class 建立出來的「實例」，且可透過 Constructor 初始化新物件。',
          'ADT 強制規定 Stack 底層只能使用 Linked List 實作，絕不可用陣列實作。'
        ],
        answer: 3,
        hint: 'ADT 最核心的精神就是「只定操作與行為規則，不限定底層實作」！',
        explain: '錯誤選項為 (D)！ADT 不限定底層實作（例如講義圖 8.27 的 StackOfIntegers 就是用固定陣列 int[20] 來實作 StackType 介面）。'
      },
      {
        id: 'di19',
        type: 'code-fill',
        typeLabel: '程式判讀填空（圖 8.27 Java Stack 原題）',
        pageRef: 'Ch08 P.55',
        prompt: '閱讀講義 Ch08 P.55 圖 8.27 的 Java `StackOfIntegers` 實作，依序執行 `s.push(10); s.push(20); s.push(30);` 後，呼叫 `s.pop()` 會回傳哪一個整數？且此時 `size` 的值變為多少？（以逗號分隔，例：`30, 2`）',
        code: 'class StackOfIntegers implements StackType {\n    private final int[] entries = new int[20];\n    private int size = 0;\n    public void push(int item) {\n        if (isFull()) throw new IllegalStateException("Stack full");\n        entries[size++] = item;\n    }\n    public int pop() {\n        if (isEmpty()) throw new IllegalStateException("Stack empty");\n        return entries[--size];\n    }\n}',
        answerDisplay: '30, 2',
        accepts: ['30, 2', '30,2', '30 2'],
        hint: 'entries[size++] 先存再加；entries[--size] 先減再取！三次 push 後 size = 3。',
        explain: '三次 push 後 entries = [10, 20, 30] 且 size = 3。呼叫 pop() 時 --size 先讓 size 變 2，再回傳 entries[2] = 30，故回傳 30、size 為 2！'
      },
      {
        id: 'di20',
        type: 'code-fill',
        typeLabel: '程式判讀填空（圖 8.19 鏈結走訪）',
        pageRef: 'Ch08 P.44, P.46',
        prompt: '閱讀講義 Ch08 P.44–46 圖 8.19 的 `PrintList` Python 程式，執行 `PrintList(LinkedList(Node(\'A\', Node("B", Node(\'C\')))))` 會依序印出哪三個字元？（以空白隔開）',
        code: "def PrintList(List):\n    CurrentPointer = List.head\n    while CurrentPointer is not None:\n        print(CurrentPointer.value)\n        CurrentPointer = CurrentPointer.next\n\nPrintList(LinkedList(Node('A', Node(\"B\", Node('C')))))",
        answerDisplay: 'A B C',
        accepts: ['A B C', 'ABC', 'A, B, C'],
        hint: '從 List.head 開始，沿著 .next 指標一路印到 None 為止。',
        explain: '迴圈從 head（A）出發，依序印出 A、B、C，直到 CurrentPointer 變為 None 時結束。'
      }
    ]
  };

  global.IieCh8Data = CH8_QUESTIONS;
})(window);
