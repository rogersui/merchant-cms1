# Sequence Diagrams — Merchant CMS 餐飲業小店家後台系統

## 1. 登入流程

```mermaid
sequenceDiagram
    participant V as Visitor
    participant SE as Search Engine
    participant AU as Admin UI
    participant AS as Auth Service
    participant DB as Database
    participant S as Staff
    participant ES as Email Service

    V->>SE: 搜尋 Merchant CMS 後台
    SE-->>V: 顯示搜尋結果
    V->>AU: 點擊連結進入登入頁

    V->>AU: 選擇社群登入（Google）
    AU->>AS: 發起社群登入驗證
    AS->>AS: 驗證社群登入憑證

    alt 登入失敗（帳號不存在或驗證錯誤）
        AS-->>AU: 回傳登入失敗
        AU-->>V: 顯示登入失敗訊息
    else 登入成功
        AS->>DB: 查詢該使用者可管理的店家清單
        DB-->>AS: 回傳店家清單

        alt 無可管理店家
            AS-->>AU: 回傳無可管理店家
            AU-->>V: 顯示「目前無可管理的店家，請聯繫管理員」
        else 有可管理店家
            AS-->>AU: 回傳店家清單
            AU-->>V: 顯示可管理的後台列表

            V->>AU: 選擇要進入的店家後台
            AU->>AS: 建立該店家的登入 session
            AS->>DB: 寫入登入狀態
            DB-->>AS: 寫入成功
            AS-->>AU: 回傳登入完成與 token

            Note over V,S: Visitor 身份轉為 Staff
            AU-->>S: 跳轉至 Dashboard

            AS->>ES: 發送登入成功通知信
            alt Email 發送成功
                ES-->>AS: 發送完成
            else Email 發送失敗
                ES-->>AS: 發送失敗
                Note over AS: 不影響登入狀態，僅記錄 log
            end
        end
    end
```

## 2. 登出流程

```mermaid
sequenceDiagram
    participant S as Staff
    participant AU as Admin UI
    participant AS as Auth Service
    participant V as Visitor

    S->>AU: 點擊「登出」
    AU->>AS: 送出登出請求

    alt 登出成功
        AS->>AS: 清除 session / 作廢 token
        AS-->>AU: 回傳登出成功
        AU->>AU: 清除前端本地狀態
        AU-->>V: 跳轉至登入頁
    else session 已失效
        AS-->>AU: 回傳 session 不存在
        AU->>AU: 清除前端本地狀態
        AU-->>V: 跳轉至登入頁
    else 登出請求失敗（網路錯誤等）
        AS-->>AU: 請求失敗
        AU->>AU: 清除前端本地狀態（前端防護）
        AU-->>V: 跳轉至登入頁
        Note over AU: 前端無論如何都清空本地狀態確保安全
    end
```

## 3. 訂單接單流程

```mermaid
sequenceDiagram
    participant C as Customer
    participant W as Website
    participant OS as Order Service
    participant DB as Database
    participant AU as Admin UI
    participant S as Staff
    participant NS as Notification Service
    participant ES as Email Service

    %% 顧客下單
    C->>W: 送出訂單
    W->>OS: 建立訂單請求
    OS->>OS: 驗證訂單資料

    alt 資料不合法
        OS-->>W: 回傳驗證錯誤
        W-->>C: 顯示錯誤訊息
    else 驗證通過
        OS->>DB: 寫入訂單（狀態：pending）
        DB-->>OS: 寫入成功
        OS-->>W: 回傳建立成功
        W-->>C: 顯示送單成功
    end

    %% 店家處理訂單
    S->>AU: 進入訂單管理頁
    AU->>OS: 查詢待處理訂單
    OS->>DB: 讀取訂單（狀態：pending）
    DB-->>OS: 回傳訂單列表
    OS-->>AU: 顯示待處理訂單
    Note over AU: Dashboard 待辦事項同步顯示待處理訂單數

    alt 顧客取消
        C->>W: 送出取消請求
        W->>OS: 取消訂單
        OS->>DB: 更新狀態為 cancelled
        OS->>NS: 通知店家訂單已取消
        NS-->>AU: 推送取消通知
        Note over AU: Dashboard 待辦事項更新
    else 超時未處理
        OS->>OS: 偵測訂單逾時
        OS->>DB: 更新狀態為 timeout
        OS->>ES: 通知顧客訂單逾時
        ES-->>C: 寄送逾時通知信
    else Staff 接單
        S->>AU: 按下「接單」
        AU->>OS: 接受訂單
        OS->>DB: 更新狀態為 preparing
        DB-->>OS: 更新成功
        OS->>NS: 通知顧客已接單
        NS-->>C: 發送接單通知
        OS-->>AU: 回傳最新訂單狀態
        Note over AU: Dashboard 待辦事項更新

        %% 後續流程
        S->>AU: 標記「備餐完成」
        AU->>OS: 更新狀態
        OS->>DB: 更新狀態為 ready
        OS->>NS: 通知顧客可取餐
        NS-->>C: 發送取餐通知
        OS-->>AU: 回傳最新狀態

        S->>AU: 標記「完成」
        AU->>OS: 更新狀態
        OS->>DB: 更新狀態為 completed
        OS-->>AU: 回傳最新狀態
    else Staff 拒單
        S->>AU: 按下「拒單」並填寫原因
        AU->>OS: 拒絕訂單（含原因）
        OS->>DB: 更新狀態為 rejected
        DB-->>OS: 更新成功
        OS->>ES: 通知顧客訂單被拒
        ES-->>C: 寄送拒單通知信（含原因）
        OS-->>AU: 回傳最新訂單狀態
        Note over AU: Dashboard 待辦事項更新
    end
```

## 4. 訂位確認流程

```mermaid
sequenceDiagram
    participant C as Customer
    participant W as Website
    participant RS as Reservation Service
    participant DB as Database
    participant ES as Email Service
    participant AU as Admin UI
    participant S as Staff
    participant NS as Notification Service

    %% 顧客送出訂位
    C->>W: 填寫訂位資料（日期、時間、人數、姓名、電話）
    W->>RS: 送出訂位請求
    RS->>RS: 驗證資料完整性

    alt 資料不完整
        RS-->>W: 回傳驗證錯誤
        W-->>C: 顯示錯誤訊息
    else 驗證通過
        RS->>DB: 查詢該時段已訂位數量與剩餘座位
        DB-->>RS: 回傳目前訂位數與座位資訊

        alt 時段已滿或座位不足
            RS-->>W: 回傳該時段無法訂位
            W-->>C: 顯示「該時段已無空位」
        else 尚可預約
            RS->>DB: 寫入訂位（狀態：pending）
            DB-->>RS: 寫入成功
            RS-->>W: 回傳訂位送出成功
            W-->>C: 顯示「訂位已送出，等待店家確認」

            RS->>ES: 通知店家有新的待確認訂位
            ES-->>S: 寄送新訂位通知信
        end
    end

    %% 店家處理訂位
    S->>AU: 進入訂位管理頁
    AU->>RS: 查詢待確認訂位
    RS->>DB: 讀取訂位（狀態：pending）
    DB-->>RS: 回傳訂位列表
    RS-->>AU: 顯示待確認訂位
    Note over AU: Dashboard 最上方待辦提醒顯示待確認訂位數

    alt 顧客取消
        C->>W: 送出取消訂位請求
        W->>RS: 取消訂位
        RS->>DB: 更新狀態為 cancelled
        RS->>ES: 通知店家訂位已取消
        ES-->>S: 寄送取消通知信
        Note over AU: Dashboard 待辦提醒更新
    else Staff 接受訂位
        S->>AU: 按下「確認」
        AU->>RS: 確認訂位
        RS->>DB: 更新狀態為 confirmed
        DB-->>RS: 更新成功
        RS-->>AU: 回傳最新訂位狀態，訂位列表更新
        RS->>NS: 通知顧客訂位已確認
        NS-->>C: 發送確認通知
        Note over AU: Dashboard 待辦提醒更新

        %% 後續狀態
        alt 顧客到店
            S->>AU: 標記「已到店」
            AU->>RS: 更新狀態
            RS->>DB: 更新狀態為 arrived
            RS-->>AU: 回傳最新狀態
        else 顧客未到
            RS->>RS: 偵測超過訂位時間未報到
            RS->>DB: 更新狀態為 no-show
            RS-->>AU: 顯示 no-show
        end
    else Staff 拒絕訂位
        S->>AU: 按下「拒絕」並填寫原因
        AU->>RS: 拒絕訂位（含原因）
        RS->>DB: 更新狀態為 rejected
        DB-->>RS: 更新成功
        RS->>ES: 通知顧客訂位被拒
        ES-->>C: 寄送拒絕通知信（含原因）
        RS-->>AU: 回傳最新訂位狀態
        Note over AU: Dashboard 待辦提醒更新
    end
```

## 5. 庫存管理與低庫存提醒流程

```mermaid
sequenceDiagram
    participant S as Staff
    participant AU as Admin UI
    participant IS as Inventory Service
    participant AS as Analytics Service
    participant DB as Database

    %% 查看庫存
    S->>AU: 進入庫存管理頁
    AU->>IS: 查詢庫存資料
    IS->>DB: 讀取食材剩餘數量、最低庫存設定
    DB-->>IS: 回傳庫存資料

    IS->>DB: 讀取歷史用量紀錄
    DB-->>IS: 回傳用量資料

    alt 庫存資料不存在（尚未建立）
        IS-->>AU: 回傳無庫存資料
        AU-->>S: 顯示「尚未建立庫存資料，請先新增」
    else 有庫存資料
        IS-->>AU: 回傳即時庫存與用量資料
        AU-->>S: 顯示庫存列表、每日用量、每月用量
    end

    %% 每日 / 每月用量彙整
    AU->>AS: 查詢用量分析
    AS->>DB: 彙整每日與每月用量統計
    DB-->>AS: 回傳彙整結果
    AS-->>AU: 回傳用量分析資料
    AU-->>S: 顯示用量圖表

    %% 編輯庫存
    S->>AU: 編輯庫存數量或最低庫存門檻
    AU->>IS: 更新庫存資料
    IS->>IS: 驗證資料

    alt 更新失敗（資料異常）
        IS-->>AU: 回傳更新失敗
        AU-->>S: 顯示錯誤訊息
    else 更新成功
        IS->>DB: 寫入更新後的庫存資料
        DB-->>IS: 寫入成功
        IS-->>AU: 回傳更新成功

        %% 低庫存檢查
        IS->>IS: 檢查是否有食材低於最低庫存
        alt 有低庫存食材
            IS-->>AU: 回傳低庫存警示清單
            Note over AU: Dashboard 頂端顯示低庫存警示 banner
        else 庫存正常
            Note over AU: 無額外警示
        end

        AU-->>S: 顯示更新結果
    end
```

## 6. 營業時間與座位設定 / 前台訂位流程

```mermaid
sequenceDiagram
    participant S as Staff
    participant AU as Admin UI
    participant RS as Reservation Service
    participant DB as Database
    participant W as Website
    participant C as Customer
    participant ES as Email Service

    %% 店家設定營業時間與座位
    S->>AU: 進入營業時間設定頁
    S->>AU: 設定營業時間與可用座位數
    AU->>RS: 儲存營業時間與座位設定
    RS->>RS: 驗證設定（時間格式、座位數合理性）

    alt 驗證失敗
        RS-->>AU: 回傳驗證錯誤
        AU-->>S: 顯示設定錯誤
    else 驗證通過
        RS->>DB: 寫入營業時間與座位設定
        DB-->>RS: 寫入成功
        RS-->>AU: 回傳儲存成功
        AU-->>S: 顯示設定已儲存
    end

    %% 前台讀取最新設定
    C->>W: 開啟店家訂位頁
    W->>RS: 查詢營業時間與剩餘座位
    RS->>DB: 讀取營業時間與座位設定
    DB-->>RS: 回傳設定資料
    RS->>DB: 讀取已預約筆數
    DB-->>RS: 回傳已預約資料
    RS->>RS: 計算各時段剩餘座位
    RS-->>W: 回傳可預約時段與剩餘座位
    W-->>C: 顯示可預約時段

    %% 顧客發起訂位
    C->>W: 填寫訂位資料（日期、時間、人數、姓名、電話）
    W->>RS: 送出訂位請求
    RS->>RS: 驗證資料與時段

    alt 非營業時間
        RS-->>W: 回傳「非營業時間」
        W-->>C: 顯示該時段不開放訂位
    else 座位不足
        RS-->>W: 回傳「座位不足」
        W-->>C: 顯示該時段已無空位
    else 資料不完整
        RS-->>W: 回傳驗證錯誤
        W-->>C: 顯示欄位錯誤提示
    else 可預約
        RS->>DB: 寫入訂位（狀態：pending）
        DB-->>RS: 寫入成功
        RS-->>W: 回傳訂位送出成功
        W-->>C: 顯示「訂位已送出，等待店家確認」

        RS->>ES: 通知店家有新訂位
        ES-->>S: 寄送新訂位通知信
        Note over AU: Dashboard 顯示待確認訂位

        %% 店家處理
        S->>AU: 查看待確認訂位
        AU->>RS: 查詢 pending 訂位
        RS->>DB: 讀取待確認訂位
        DB-->>RS: 回傳
        RS-->>AU: 顯示待確認清單

        S->>AU: 接受或拒絕訂位
        AU->>RS: 更新訂位狀態
        RS->>DB: 更新狀態（confirmed / rejected）
        DB-->>RS: 更新成功
        RS-->>AU: 回傳最新狀態
        RS->>ES: 通知顧客訂位結果
        ES-->>C: 寄送確認或拒絕通知信
    end
```

## 7. 餐廳模板套用流程

```mermaid
sequenceDiagram
    participant S as Staff
    participant AU as Admin UI
    participant TS as Template Service
    participant DB as Database
    participant W as Website

    %% 進入模板頁
    S->>AU: 進入 網站設定 > 頁面模板
    AU->>TS: 取得可用模板列表
    TS->>DB: 查詢系統預設模板（5~8 種）
    DB-->>TS: 回傳模板清單
    TS-->>AU: 回傳模板列表（含預覽縮圖與描述）
    AU-->>S: 顯示可選模板

    %% 選擇與套用
    S->>AU: 選擇模板並按下「套用」
    AU->>TS: 送出套用模板請求
    TS->>DB: 查詢該模板是否存在

    alt 模板不存在
        TS-->>AU: 回傳模板不存在錯誤
        AU-->>S: 顯示「所選模板不可用」
    else 模板存在
        TS->>DB: 寫入該店家的模板設定
        DB-->>TS: 寫入成功

        TS->>W: 觸發前台模板更新
        alt 前台同步成功
            W-->>TS: 同步完成
            TS-->>AU: 回傳套用成功
            AU-->>S: 顯示「模板已套用至前台」
        else 前台同步失敗
            W-->>TS: 同步失敗
            TS-->>AU: 回傳套用成功但前台同步延遲
            AU-->>S: 顯示「模板已儲存，前台將稍後更新」
        end
    end

    %% 前台呈現
    Note over W: 模板影響：行銷訊息呈現、菜單品項呈現、整體基礎視覺
    C->>W: 訪客瀏覽前台
    W->>TS: 讀取該店家目前套用模板
    TS->>DB: 查詢模板設定
    DB-->>TS: 回傳模板資料
    TS-->>W: 回傳模板設定
    W-->>C: 以套用模板渲染頁面
```

## 8. 訊息管理流程

```mermaid
sequenceDiagram
    participant C as Customer
    participant W as Website
    participant MS as Message Service
    participant DB as Database
    participant ES as Email Service
    participant AU as Admin UI
    participant S as Staff

    %% 顧客發送訊息
    C->>W: 透過表單或 Email 發送訊息
    W->>MS: 傳送訊息內容
    MS->>MS: 驗證表單資料

    alt 資料不完整（缺少姓名或內容）
        MS-->>W: 回傳驗證錯誤
        W-->>C: 顯示「請填寫完整資訊」
    else 驗證通過
        MS->>DB: 寫入訊息（狀態：unread）

        alt 寫入失敗
            DB-->>MS: 寫入錯誤
            MS-->>W: 回傳系統錯誤
            W-->>C: 顯示「訊息送出失敗，請稍後再試」
        else 寫入成功
            DB-->>MS: 寫入成功
            MS-->>W: 回傳送出成功
            W-->>C: 顯示「訊息已送出」

            MS->>ES: 通知店家有新訊息
            ES-->>S: 寄送新訊息通知信
        end
    end

    %% 店家查看與處理訊息
    S->>AU: 進入 網站設定 > 訊息管理
    AU->>MS: 查詢訊息列表
    MS->>DB: 讀取訊息（含狀態）
    DB-->>MS: 回傳訊息列表

    alt 無訊息資料
        MS-->>AU: 回傳空列表
        AU-->>S: 顯示「目前沒有訊息」
    else 有訊息
        MS-->>AU: 回傳訊息列表與詳情
        AU-->>S: 顯示訊息列表

        S->>AU: 點擊訊息查看詳情
        S->>AU: 標記為「已讀」或「已處理」
        AU->>MS: 更新訊息狀態
        MS->>DB: 更新狀態
        DB-->>MS: 更新成功
        MS-->>AU: 回傳更新結果
        AU-->>S: 顯示最新狀態
    end
```

## 9. 行銷訊息發布流程

```mermaid
sequenceDiagram
    participant S as Staff
    participant AU as Admin UI
    participant MK as Marketing Service
    participant DB as Database
    participant W as Website
    participant C as Customer

    %% 建立行銷訊息
    S->>AU: 進入 網站設定 > 行銷訊息
    AU->>MK: 取得目前行銷訊息列表
    MK->>DB: 讀取行銷訊息
    DB-->>MK: 回傳訊息列表
    MK-->>AU: 顯示行銷訊息列表
    AU-->>S: 顯示行銷訊息管理頁

    S->>AU: 建立或編輯行銷訊息內容
    AU->>MK: 儲存行銷訊息
    MK->>MK: 驗證內容（標題、內容、排程等）

    alt 內容驗證失敗（缺少必填欄位等）
        MK-->>AU: 回傳驗證錯誤
        AU-->>S: 顯示錯誤提示
    else 驗證通過
        MK->>DB: 寫入行銷訊息（狀態：draft）
        DB-->>MK: 寫入成功
        MK-->>AU: 顯示儲存成功
    end

    %% 發布行銷訊息
    S->>AU: 按下「發布」
    AU->>MK: 發布行銷訊息請求
    MK->>DB: 更新狀態為 published
    DB-->>MK: 更新成功

    MK->>W: 觸發前台行銷訊息更新
    alt 前台同步成功
        W-->>MK: 同步完成
        MK-->>AU: 回傳發布成功
        AU-->>S: 顯示「行銷訊息已發布至前台」
    else 前台同步失敗
        W-->>MK: 同步失敗
        MK-->>AU: 回傳發布成功但前台同步延遲
        AU-->>S: 顯示「訊息已儲存，前台將稍後更新」
    end

    %% 前台顯示
    Note over W: 行銷訊息依據已套用模板呈現在前台
    C->>W: 瀏覽前台網站
    W->>MK: 讀取已發布行銷訊息
    MK->>DB: 查詢 published 行銷訊息
    DB-->>MK: 回傳
    MK-->>W: 回傳行銷訊息資料
    W-->>C: 以模板樣式顯示行銷訊息
```
