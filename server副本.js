<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>麻將友 - 快速配對</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    
    <style>
        .toggle-checkbox:checked {
            right: 0;
            border-color: #10B981;
        }
        .toggle-checkbox:checked + .toggle-label {
            background-color: #10B981;
        }
    </style>
</head>
<body class="bg-gray-100 font-sans">

    <div class="max-w-md mx-auto bg-white min-h-screen shadow-lg relative pb-20">
        
        <div class="bg-green-700 p-4 text-white flex justify-between items-center shadow-md">
            <h1 class="text-xl font-bold"><i class="fa-solid fa-dice-d6 mr-2"></i>麻將友</h1>
            <div class="text-sm"><i class="fa-solid fa-user"></i> 我的帳戶</div>
        </div>

        <div class="p-6 bg-green-50 border-b border-green-100 text-center">
            <h2 class="text-gray-700 font-bold mb-3">目前的狀態</h2>
            
            <div class="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="statusToggle" class="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-gray-300 left-0 transition-all duration-300"/>
                <label for="statusToggle" class="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
            </div>
            
            <div id="statusText" class="mt-3 text-lg font-bold text-gray-500">🚫 休戰中 (Busy)</div>
            <p class="text-xs text-gray-400 mt-1">開啟後，附近的牌友才能邀請您</p>
        </div>

        <div class="p-4">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-bold text-gray-800">🔥 急缺牌友 (三缺一)</h3>
                <button class="text-green-600 text-sm font-bold">查看地圖 <i class="fa-solid fa-map-location-dot"></i></button>
            </div>

            <div id="gameList" class="space-y-3">
                </div>
        </div>

        <div class="fixed bottom-6 right-6 md:right-[calc(50%-200px+24px)]">
            <button onclick="createNewGame()" class="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-xl flex items-center justify-center transition transform hover:scale-105">
                <i class="fa-solid fa-plus text-2xl"></i>
            </button>
        </div>

    </div>

    <script>
        // 模擬資料庫中的牌局數據
        const gamesData = [
            { id: 1, host: "張大媽", location: "台北市信義區", rule: "16張 / 300底 100台", distance: "0.5km", time: "現在", players: 3, max: 4 },
            { id: 2, host: "Kevin", location: "新北市板橋區", rule: "廣東牌 / 500花", distance: "2.1km", time: "20:00", players: 2, max: 4 },
            { id: 3, host: "麻將俠", location: "台中市西屯區", rule: "日麻 / 5-10", distance: "5.0km", time: "現在", players: 3, max: 4 },
        ];

        // DOM 元素
        const toggle = document.getElementById('statusToggle');
        const statusText = document.getElementById('statusText');
        const gameList = document.getElementById('gameList');

        // 1. 狀態切換邏輯
        toggle.addEventListener('change', function() {
            if (this.checked) {
                statusText.innerHTML = '<span class="text-green-600">🟢 隨時可打 (Ready)</span>';
                statusText.classList.remove('text-gray-500');
                // 這裡通常會發送 API 請求到後端更新狀態
                alert("已切換為「可打」狀態！附近的牌友現在可以看到您了。");
            } else {
                statusText.innerHTML = '🚫 休戰中 (Busy)';
                statusText.classList.add('text-gray-500');
            }
        });

        // 2. 渲染牌局列表
        function renderGames() {
            let html = '';
            gamesData.forEach(game => {
                const missing = game.max - game.players;
                html += `
                <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                    <div>
                        <div class="flex items-center space-x-2">
                            <span class="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-bold">缺 ${missing}</span>
                            <h4 class="font-bold text-gray-800">${game.location}</h4>
                        </div>
                        <p class="text-gray-500 text-sm mt-1"><i class="fa-solid fa-coins text-yellow-500"></i> ${game.rule}</p>
                        <p class="text-gray-400 text-xs mt-1"><i class="fa-solid fa-user"></i> 房主: ${game.host} • 距離 ${game.distance}</p>
                    </div>
                    <button class="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold text-sm hover:bg-green-200 transition">
                        +1 報名
                    </button>
                </div>
                `;
            });
            gameList.innerHTML = html;
        }

        // 3. 發起揪局 (模擬)
        function createNewGame() {
            const location = prompt("請輸入打牌地點 (例如: 台北車站附近):");
            if (location) {
                // 模擬新增一筆資料到列表
                gamesData.unshift({
                    id: Date.now(),
                    host: "我 (Me)",
                    location: location,
                    rule: "自定義規則",
                    distance: "0km",
                    time: "現在",
                    players: 1,
                    max: 4
                });
                renderGames(); // 重新渲染列表
                alert("開局成功！正在等待牌友加入...");
            }
        }

        // 初始化
        renderGames();
    </script>
</body>
</html>