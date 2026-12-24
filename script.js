
// 取得 HTML 中的遊戲畫布

const canvas = document.getElementById("world");

// 啟用 2D 繪圖功能

const ctx = canvas.getContext("2d");

// 建立繪製方塊的函式

function rect(x, y, width, height, color) {

    ctx.fillStyle = color;

    ctx.fillRect(x, y, width, height);

}

// 繪製像素星星
function drawPixelStar(x, y, color) {
    rect(x + 2, y, 2, 6, color);
    rect(x, y + 2, 6, 2, color);
}

// 繪製像素花朵
function drawPixelFlower(x, y, color) {
    rect(x, y, 2, 10, "#71956b");
    rect(x - 3, y + 5, 3, 2, "#91b77a");
    rect(x + 2, y + 3, 3, 2, "#91b77a");

    rect(x - 2, y - 4, 6, 6, color);
    rect(x - 4, y - 2, 10, 2, color);
    rect(x, y - 2, 2, 2, "#ffe5a3");
}

// 繪製像素草叢
function drawPixelGrass(x, y, color) {
    rect(x, y, 2, 5, color);
    rect(x - 3, y + 2, 2, 3, color);
    rect(x + 3, y + 1, 2, 4, color);
}

function drawBackground(time) {

    // ===== 多層次天空 =====

    rect(0, 0, 480, 270,
        isNight ? "#15223e" : "#91c9db");

    rect(0, 65, 480, 205,
        isNight ? "#243653" : "#add9df");

    rect(0, 110, 480, 160,
        isNight ? "#35495f" : "#c8e5df");

    rect(0, 150, 480, 120,
        isNight ? "#465b6e" : "#e1ead1");


    // ===== 夜晚模式 =====

    if (isNight) {

        // 小星星
        for (let i = 0; i < 70; i++) {

            let x = (i * 73 + 17) % 480;
            let y = (i * 37 + 8) % 140;

            let light =
                (Math.floor(time / 600) + i) % 3;

            rect(x, y, 2, 2,
                light === 0
                    ? "#fff1c4"
                    : "#8296b1");

        }

        // 大星星
        for (let i = 0; i < 8; i++) {

            let x = 20 + i * 48;
            let y = 15 + (i * 19) % 100;

            if ((Math.floor(time / 800) + i) % 2 === 0) {
                drawPixelStar(x, y, "#fff0bd");
            }

        }

        // 像素月亮
        rect(386, 20, 24, 40, "#f8e2ad");
        rect(380, 26, 36, 28, "#f8e2ad");
        rect(374, 34, 44, 12, "#f8e2ad");

        // 月亮缺口
        rect(398, 14, 26, 34, "#15223e");
        rect(392, 20, 32, 22, "#15223e");

    } else {

        // ===== 白天模式 =====

        // 像素太陽
        rect(390, 20, 30, 40, "#ffdb88");
        rect(384, 26, 42, 28, "#ffdb88");
        rect(396, 15, 18, 50, "#ffdb88");

        // 緩慢移動的白雲
        for (let i = 0; i < 5; i++) {

            let x = Math.floor(
                (i * 110 + time / 180) % 560
            ) - 70;

            let y = 30 + (i * 17) % 70;

            rect(x, y, 60, 12, "#f4f3e2");
            rect(x + 10, y - 8, 38, 20, "#f4f3e2");
            rect(x + 20, y - 14, 20, 18, "#f4f3e2");
            rect(x + 5, y + 10, 50, 4, "#d7e6df");

        }

    }


    // ===== 遠方山丘 =====

    for (let x = 0; x < 480; x += 4) {

        let y = 135 + Math.round(
            Math.sin(x / 55) * 23
        );

        rect(x, y, 4, 270 - y,
            isNight ? "#3b5268" : "#92b6a5");

    }


    // ===== 近處山丘 =====

    for (let x = 0; x < 480; x += 4) {

        let y = 175 + Math.round(
            Math.sin(x / 35 + 2) * 17
        );

        rect(x, y, 4, 270 - y,
            isNight ? "#426c67" : "#79a68a");

    }


    // ===== 草地 =====

    rect(0, 205, 480, 65,
        isNight ? "#63886f" : "#a9c88b");

    rect(0, 245, 480, 25,
        isNight ? "#54785f" : "#90b475");


    // ===== 草叢 =====

    for (let i = 0; i < 60; i++) {

        let x = 4 + (i * 47) % 472;
        let y = 210 + (i * 17) % 50;

        drawPixelGrass(x, y,
            isNight ? "#456b57" : "#789f66");

    }


    // ===== 彩色花朵 =====

    const flowerColors = [
        "#f4bac5",
        "#fff0b5",
        "#c7b5ed"
    ];

    for (let i = 0; i < 30; i++) {

        let x = 5 + (i * 43) % 470;
        let y = 220 + (i * 7) % 40;

        drawPixelFlower(
            x,
            y,
            flowerColors[i % 3]
        );

    }

}

// 繪製貓咪


// 貓咪角色與動畫



// ===== 精緻像素角色系統 =====


// 貓咪像素圖

const catSprite = [

    "..OO........OO....",
    "..OAO......OAO....",
    "..OPAO....OAPO....",
    "..OAAOOOOOOAAO....",
    ".OAAASAAAASAAAO...",
    "OAAHAAAAAAAAHAAO..",
    "OAAAEEAAAAEEAAAO..",
    "OAAAAWWWWWWAAAAO..",
    "OAAAAWWNNWWAAAAO..",
    ".OAAWWWWWWWWAAO...",
    "..OSAAAAAAAASO....",
    "...OOOOOOOOOO.....",
    "....OAAWWAAO...OO.",
    "....OAAWWAAO..OAO.",
    "...OAAAWWAAAOOAAO.",
    "...OAAAWWAAASSSO..",
    "...OAAAAAAAAOOOO..",
    "....OOO..OOO......",
    "....OSA..ASO......",
    "....OOO..OOO......"

];


// 倉鼠像素圖

const hamsterSprite = [

    "...OO......OO...",
    "..OAPO....OPAO..",
    "..OAASOOOOSAAO..",
    ".OAAAAAHHAAAAAO.",
    "OAAHAAAAAAAAHAAO",
    "OAAAEEAAAAEEAAAO",
    "OAAAAWWWWWWAAAAO",
    "OPAAWWWNNWWWAAPO",
    "OPAAWWWWWWWWAAPO",
    "OAAAWWWWWWWWAAAO",
    ".OAAWWWWWWWWAAO.",
    ".OSAAWWWWWWAASO.",
    "..OSAAAAAAAASO..",
    "...OOOOOOOOOO...",
    "...OOO....OOO..."

];


// 貓咪色彩

const catPalette = {

    O: "#674639",
    A: "#e4a76c",
    S: "#c17b49",
    H: "#f5c68c",
    W: "#fff0db",
    P: "#ecb5ad",
    E: "#35292d",
    N: "#b76f72"

};


// 倉鼠色彩

const hamsterPalette = {

    O: "#705448",
    A: "#dbb080",
    S: "#be9066",
    H: "#f3cfa1",
    W: "#fff1d8",
    P: "#efaaa3",
    E: "#382b30",
    N: "#b57970"

};


// 像素圖繪製函式

function drawPixelSprite(
    sprite,
    palette,
    x,
    y,
    size,
    blink,
    step,
    sleep
) {

    const pixelHeight = sleep
        ? size - 1
        : size;

    const sleepOffset =
        (size - pixelHeight) * sprite.length;


    for (let row = 0; row < sprite.length; row++) {

        for (let col = 0; col < sprite[row].length; col++) {

            const symbol = sprite[row][col];

            // 透明像素不繪製

            if (symbol === ".") {
                continue;
            }


            // 腳步動畫

            let footOffset = 0;

            if (row >= sprite.length - 2 && !sleep) {

                footOffset =
                    col < sprite[row].length / 2
                        ? -step
                        : step;

            }


            // 眼睛高度

            let height = pixelHeight;

            if (symbol === "E" && (blink || sleep)) {

                height = 1;

            }


            // 繪製每個像素

            rect(
                x + col * size,
                y + sleepOffset + row * pixelHeight + footOffset,
                size,
                height,
                palette[symbol]
            );

        }

    }

}


// 貓咪角色

function drawCat(x, y, blink, step, sleep) {

    // 地面陰影

    rect(x + 6, y + 57, 42, 4, "#395e56");

    // 繪製貓咪

    drawPixelSprite(
        catSprite,
        catPalette,
        x,
        y - 3,
        3,
        blink,
        step,
        sleep
    );

    // 睡覺提示

    if (sleep) {

        ctx.fillStyle = "#fff1bd";
        ctx.font = "14px monospace";

        ctx.fillText("Z z", x + 48, y);

    }

}


// 倉鼠角色

function drawHamster(x, y, blink, step, sleep) {

    // 地面陰影

    rect(x + 5, y + 42, 38, 4, "#395e56");

    // 繪製倉鼠

    drawPixelSprite(
        hamsterSprite,
        hamsterPalette,
        x,
        y - 2,
        3,
        blink,
        step,
        sleep
    );

    // 睡覺提示

    if (sleep) {

        ctx.fillStyle = "#fff1bd";
        ctx.font = "12px monospace";

        ctx.fillText("Z z", x + 42, y);

    }

}


// 記錄動畫開始時間

let startTime = null;

// 動畫主程式

function animate(timestamp) {

    if (startTime === null) {
        startTime = timestamp;
    }

    const time = timestamp - startTime;

    // 每 16 秒為一個動畫循環
    const phase = (time / 1000) % 16;

    // 清除上一個畫面
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 繪製背景
    drawBackground(time);
    drawSceneDetails(time);
drawWishStars();


    // 角色休息狀態
    const walking = phase < 8;
    const sleeping = phase >= 12;

    // 眨眼
    const blink = time % 3500 < 150;

    // 腳步動畫
    const step = walking
        ? Math.round(Math.sin(time / 100) * 2)
        : 0;

    // 呼吸及待機效果
    const breathing = Math.round(
        Math.sin(time / 400) * 1
    );

    // 貓咪移動位置
    const catX = walking
        ? 120 + Math.sin(phase * Math.PI / 4) * 55
        : 120;

    // 倉鼠移動位置
    const hamsterX = walking
        ? 300 + Math.sin(phase * Math.PI / 4) * 45
        : 300;

    // 繪製貓咪
    drawCat(
        Math.round(catX),
        160 + breathing,
        blink,
        step,
        sleeping
    );

    // 繪製倉鼠
    drawHamster(
        Math.round(hamsterX),
        180 + breathing,
        blink,
        step,
        sleeping
    );

drawInteractionEffects(catX, hamsterX);

    // 持續播放下一個畫面
       requestAnimationFrame(animate);

}

// 啟動動畫

requestAnimationFrame(animate);

// ===== 場景切換系統 =====

// 記錄目前所在的場景

let currentScene = "home";


// 設定場景名稱及對話內容

const scenes = {

    garden: {
        title: "星星花園",
        message: "小小的生命，也能留下大大的愛。那些美好的回憶，永遠值得被珍藏。"
    },

    luck: {
        title: "好運補給屋",
        message: "最近辛苦了。你不必今天就把所有事情變好，慢慢來就好。"
    },

    picnic: {
        title: "朋友野餐區",
        message: "很高興在這麼大的世界裡，剛好認識了你。"
    },

    wish: {
        title: "秘密許願樹",
        message: "願接下來的日子，多一點好運、多一點快樂，也多一點溫柔。"
    }

};


// 建立切換場景函式


function changeScene(scene) {

    currentScene = scene;

    document.getElementById("scene-title")
        .textContent = scenes[scene].title;

    document.getElementById("message")
        .textContent = scenes[scene].message;

    const feedButton =
        document.getElementById("feed");

    const wishInput =
        document.getElementById("wish-input");

    wishInput.hidden = scene !== "wish";


    if (scene === "garden") {

        feedButton.textContent = "種下一朵紀念花";

    } else if (scene === "luck") {

        feedButton.textContent = "抽取今日好運";

    } else if (scene === "wish") {

        feedButton.textContent = "放飛願望";

    } else {

        feedButton.textContent = "餵食";

    }

}



// 星星花園按鈕

document.getElementById("garden")
    .addEventListener("click", function() {
        changeScene("garden");
    });


// 好運補給屋按鈕

document.getElementById("luck")
    .addEventListener("click", function() {
        changeScene("luck");
    });


// 朋友野餐區按鈕

document.getElementById("picnic")
    .addEventListener("click", function() {
        changeScene("picnic");
    });


// 秘密許願樹按鈕

document.getElementById("wish")
    .addEventListener("click", function() {
        changeScene("wish");
    });

// ===== 四大場景繪圖系統 =====

function drawSceneDetails(time) {


    // 1. 星星花園

if (currentScene === "garden") {

    // ===== 星星紀念石碑 =====

    rect(20, 210, 48, 5, "#3c514f");
    rect(25, 177, 38, 33, "#647975");
    rect(29, 169, 30, 8, "#8b9d96");
    rect(29, 177, 30, 29, "#a9b7ab");

    // 石碑上的金色星星
    drawPixelStar(41, 182, "#ffe5a3");

    // 紀念石碑裝飾
    rect(34, 196, 20, 2, "#748982");
    rect(38, 201, 12, 2, "#748982");

    // ===== 像素紀念燈 =====

    for (let i = 0; i < 2; i++) {

        let x = 10 + i * 65;

        // 燈柱
        rect(x + 5, 197, 4, 32, "#745849");

        // 燈框
        rect(x, 179, 14, 19, "#614d45");

        // 柔和燈光
        rect(x + 3, 182, 8, 12, "#f8d795");
        rect(x + 5, 184, 4, 8, "#fff0b5");

        // 燈罩
        rect(x - 2, 177, 18, 4, "#94705a");
        rect(x + 3, 174, 8, 3, "#94705a");

    }

    // ===== 裝飾花圃 =====

    rect(16, 233, 116, 31, "#665548");
    rect(16, 231, 116, 4, "#b29a7b");
    rect(20, 235, 108, 25, "#806653");

    const gardenColors = [
        "#f5b9cc",
        "#cdb8ed",
        "#fff0b5"
    ];

    for (let i = 0; i < 8; i++) {

        let x = 27 + i * 13;

        drawPixelFlower(
            x,
            246,
            gardenColors[i % 3]
        );

    }

    // ===== 朋友親手種花的花圃 =====

    rect(143, 230, 308, 39, "#5c5146");
    rect(143, 229, 308, 4, "#b29a7b");
    rect(146, 233, 302, 33, "#806653");

    // 花圃中的泥土細節
    for (let i = 0; i < 35; i++) {

        let x = 150 + (i * 19) % 290;
        let y = 235 + (i * 7) % 28;

        rect(x, y, 2, 2, "#98785f");

    }

    // ===== 飛舞的螢火蟲 =====

    for (let i = 0; i < 14; i++) {

        let x = Math.round(
            15 + (i * 31) +
            Math.sin(time / 1500 + i) * 8
        );

        let y = Math.round(
            150 + (i * 7) % 65 +
            Math.sin(time / 1000 + i) * 6
        );

        let glow =
            (Math.floor(time / 700) + i) % 2;

        rect(x, y, 2, 2,
            glow ? "#ffe9a8" : "#92b8a4");

    }

}

    // 2. 好運補給屋

else if (currentScene === "luck") {

    // ===== 煙囪 =====

    rect(103, 66, 18, 48, "#86645c");
    rect(100, 63, 24, 6, "#ad8170");
    rect(106, 74, 10, 3, "#614c48");

    // 緩緩飄動的炊煙
    for (let i = 0; i < 6; i++) {

        let rise = (time / 90 + i * 13) % 78;

        let x = Math.round(
            108 + Math.sin(rise / 15) * 8
        );

        let y = Math.round(58 - rise);

        rect(x, y, 9, 5,
            isNight ? "#65758a" : "#e2e5da");

    }

    // ===== 木屋主體 =====

    rect(25, 115, 120, 90, "#674f46");
    rect(30, 115, 110, 86, "#c49a73");

    // 木板紋路
    for (let i = 0; i < 10; i++) {

        let y = 120 + i * 8;

        rect(30, y, 110, 1, "#a77c5d");
        rect(35 + (i * 13) % 75, y + 3,
            15, 2, "#b68a65");

    }

    // ===== 像素屋頂 =====

    for (let i = 0; i < 13; i++) {

        rect(
            15 + i * 5,
            115 - i * 4,
            140 - i * 10,
            5,
            i % 2 === 0
                ? "#a16b76"
                : "#8c5b69"
        );

    }

    // 屋頂邊緣
    rect(13, 116, 144, 5, "#654957");

    // ===== 溫暖的窗戶 =====

    rect(40, 137, 38, 35, "#725347");
    rect(44, 141, 30, 27, "#f6cf89");
    rect(47, 144, 24, 21, "#ffe7ac");

    // 十字窗框
    rect(57, 141, 3, 27, "#9b7254");
    rect(44, 153, 30, 3, "#9b7254");

    // 窗台
    rect(36, 170, 46, 5, "#886248");

    // 窗台小花
    drawPixelFlower(43, 164, "#f4bac5");
    drawPixelFlower(70, 164, "#fff0b5");

    // ===== 木門 =====

    rect(93, 147, 35, 58, "#694f43");
    rect(97, 151, 27, 50, "#987252");

    // 門板細節
    rect(104, 153, 2, 46, "#b58b63");
    rect(115, 153, 2, 46, "#79563f");

    // 金色門把
    rect(116, 178, 4, 4, "#f3d38c");

    // 門前階梯
    rect(90, 205, 42, 5, "#958a75");
    rect(86, 210, 50, 4, "#7f7868");

    // ===== 好運星星招牌 =====

    rect(65, 91, 30, 20, "#6d5145");
    rect(68, 94, 24, 14, "#b78c65");

    drawPixelStar(77, 98, "#ffe6a0");

    // ===== 熱茶點心桌 =====

    rect(385, 213, 66, 6, "#d0a77e");
    rect(385, 219, 66, 4, "#95704e");

    // 桌腳
    rect(392, 223, 5, 20, "#815d45");
    rect(439, 223, 5, 20, "#815d45");

    // 茶杯
    rect(397, 198, 16, 15, "#f4e1c4");
    rect(400, 198, 10, 3, "#bc8b61");
    rect(413, 201, 5, 8, "#f4e1c4");
    rect(414, 203, 2, 4, "#63886f");

    // 茶杯熱氣
    for (let i = 0; i < 3; i++) {

        let rise = (time / 100 + i * 7) % 20;

        rect(
            403 + Math.round(Math.sin(rise / 4) * 2),
            Math.round(194 - rise),
            2,
            3,
            "#e8e9d8"
        );

    }

    // 點心盤
    rect(422, 209, 21, 4, "#e8d9bd");
    rect(426, 201, 13, 8, "#e2b47b");
    rect(430, 202, 3, 3, "#966b4d");
    rect(435, 205, 2, 2, "#966b4d");

}


    // 3. 朋友野餐區

else if (currentScene === "picnic") {

    // ===== 野餐毯陰影 =====

    rect(177, 232, 156, 34, "#466957");

    // ===== 粉紅色野餐毯 =====

    rect(175, 228, 154, 36, "#f5d4d6");

    // 繪製雙色格紋
    for (let row = 0; row < 4; row++) {

        for (let col = 0; col < 17; col++) {

            let color = (row + col) % 2 === 0
                ? "#edb5b6"
                : "#f9dcda";

            rect(
                175 + col * 9,
                228 + row * 9,
                9,
                9,
                color
            );

        }

    }

    // 野餐毯的布邊
    rect(175, 228, 154, 2, "#fff0de");
    rect(175, 262, 154, 2, "#fff0de");

    for (let i = 0; i < 17; i++) {

        rect(177 + i * 9, 264,
            3, 4, "#f1d6ce");

    }

    // ===== 編織野餐籃 =====

    rect(194, 198, 28, 4, "#9c744c");
    rect(194, 202, 4, 13, "#9c744c");
    rect(218, 202, 4, 13, "#9c744c");

    rect(184, 211, 48, 25, "#9e724b");
    rect(188, 213, 40, 21, "#c99b66");
    rect(182, 209, 52, 5, "#e1bc86");

    // 籃子的編織紋路
    for (let i = 0; i < 5; i++) {

        rect(189, 216 + i * 4,
            38, 1, "#946943");

    }

    for (let i = 0; i < 8; i++) {

        rect(190 + i * 5, 214,
            2, 19, "#b98a56");

    }

    // ===== 草莓奶油蛋糕 =====

    // 蛋糕盤
    rect(245, 247, 36, 4, "#f8ead5");

    // 蛋糕本體
    rect(250, 230, 26, 17, "#d3a06c");
    rect(250, 235, 26, 5, "#fff1dc");
    rect(248, 226, 30, 5, "#fff2df");

    // 草莓
    rect(254, 221, 7, 6, "#db7581");
    rect(264, 221, 7, 6, "#db7581");

    // 草莓葉子
    rect(255, 219, 5, 2, "#719a69");
    rect(265, 219, 5, 2, "#719a69");

    // ===== 手工餅乾 =====

    for (let i = 0; i < 3; i++) {

        let x = 195 + i * 13;

        rect(x + 2, 246, 7, 11, "#d8af79");
        rect(x, 248, 11, 7, "#d8af79");

        // 巧克力碎片
        rect(x + 3, 249, 2, 2, "#8f6547");
        rect(x + 7, 253, 2, 2, "#8f6547");

    }

    // ===== 草莓果汁 =====

    rect(295, 224, 14, 23, "#f5e9db");
    rect(297, 230, 10, 15, "#e49a9c");

    // 吸管
    rect(303, 215, 2, 15, "#f9d3d8");
    rect(303, 215, 6, 2, "#f9d3d8");

    // ===== 飛舞的蝴蝶 =====

    for (let i = 0; i < 3; i++) {

        let x = Math.round(
            60 + i * 165 +
            Math.sin(time / 1200 + i) * 25
        );

        let y = Math.round(
            140 + i * 15 +
            Math.sin(time / 700 + i) * 8
        );

        let wing = Math.floor(time / 150) % 2;

        let color = [
            "#f4bac5",
            "#fff0b5",
            "#cbb7ed"
        ][i];

        // 蝴蝶身體
        rect(x, y, 2, 6, "#786256");

        // 拍動翅膀
        if (wing === 0) {

            rect(x - 5, y - 2, 5, 5, color);
            rect(x + 2, y - 2, 5, 5, color);

            rect(x - 3, y + 3, 3, 3, color);
            rect(x + 2, y + 3, 3, 3, color);

        } else {

            rect(x - 2, y - 3, 2, 7, color);
            rect(x + 2, y - 3, 2, 7, color);

        }

    }

}


    // 4. 秘密許願樹

else if (currentScene === "wish") {

    // ===== 樹下陰影 =====

    rect(341, 219, 119, 6, "#456454");

    // ===== 樹根 =====

    rect(365, 210, 64, 10, "#765747");
    rect(354, 216, 24, 5, "#765747");
    rect(422, 215, 21, 5, "#765747");

    // ===== 樹幹 =====

    rect(378, 116, 36, 101, "#745646");
    rect(383, 116, 25, 98, "#a77d5e");
    rect(387, 125, 7, 88, "#c59a72");
    rect(402, 130, 5, 76, "#896249");

    // ===== 左側樹枝 =====

    rect(369, 139, 22, 12, "#9c7255");
    rect(356, 127, 20, 15, "#9c7255");
    rect(347, 115, 16, 17, "#9c7255");

    // ===== 右側樹枝 =====

    rect(404, 135, 27, 12, "#9c7255");
    rect(424, 121, 17, 18, "#9c7255");
    rect(433, 108, 12, 20, "#9c7255");

    // ===== 多層次樹冠 =====

    const darkLeaf = isNight
        ? "#3e6d65"
        : "#609568";

    const middleLeaf = isNight
        ? "#548b76"
        : "#82ae72";

    const lightLeaf = isNight
        ? "#76a58a"
        : "#a5c984";

    // 深色樹冠外框
    rect(355, 55, 80, 92, darkLeaf);
    rect(335, 72, 120, 64, darkLeaf);
    rect(321, 94, 148, 28, darkLeaf);

    // 中間樹葉
    rect(360, 59, 70, 38, middleLeaf);
    rect(340, 76, 110, 45, middleLeaf);
    rect(330, 90, 130, 25, middleLeaf);

    // 亮色樹葉
    rect(367, 62, 35, 17, lightLeaf);
    rect(347, 80, 34, 12, lightLeaf);
    rect(410, 72, 28, 17, lightLeaf);
    rect(392, 95, 35, 11, lightLeaf);
    rect(340, 107, 30, 8, lightLeaf);

    // 細小樹葉紋路
    for (let i = 0; i < 35; i++) {

        let x = 345 + (i * 17) % 100;
        let y = 76 + (i * 13) % 40;

        rect(x, y, 5, 2, lightLeaf);

    }

    // ===== 金色許願星星 =====

    for (let i = 0; i < 7; i++) {

        let x = 335 + i * 19;
        let y = 119 + (i * 13) % 27;

        // 星星的吊繩
        rect(x + 2, 110, 1,
            y - 110, "#c5b387");

        // 閃爍效果
        let glow =
            (Math.floor(time / 600) + i) % 2;

        drawPixelStar(
            x,
            y,
            glow ? "#fff4c4" : "#e1ba7b"
        );

    }

    // ===== 樹上的小燈 =====

    for (let i = 0; i < 18; i++) {

        let x = 346 + (i * 23) % 100;
        let y = 67 + (i * 11) % 50;

        let light =
            (Math.floor(time / 900) + i) % 2;

        rect(x, y, 2, 2,
            light ? "#fff0b5" : "#b0c899");

    }

    // ===== 隨風飄落的葉片 =====

    for (let i = 0; i < 8; i++) {

        let fall = (time / 55 + i * 18) % 110;

        let x = Math.round(
            325 + i * 17 +
            Math.sin(fall / 12) * 12
        );

        let y = Math.round(115 + fall);

        rect(x, y, 4, 2, "#a9c485");
        rect(x + 2, y - 2, 2, 2, "#d7dfa3");

    }

    // ===== 樹下的小花 =====

    for (let i = 0; i < 8; i++) {

        let x = 333 + i * 17;

        drawPixelFlower(
            x,
            237 + (i % 2) * 8,
            i % 2 === 0 ? "#fff0b5" : "#cdb8ed"
        );

    }

}

}

// ===== 動物互動系統 =====

// 記錄愛心及花朵數量

let heartCount = 0;
let flowerCount = 0;


// 記錄互動動畫

let activeEffect = "";
let effectStart = 0;


// 增加愛心的函式

function addHeart(amount) {

    heartCount += amount;

    document.getElementById("hearts")
        .textContent = heartCount;

}


// 餵食按鈕

document.getElementById("feed")
    .addEventListener("click", function() {
        if (currentScene === "luck") {

    showBlessing();
    return;

}

if (currentScene === "wish") {

    sendWish();
    return;

}

        if (currentScene === "garden") {

            if (flowerCount >= 28) {

                document.getElementById("message")
                    .textContent = "花園已經盛開了許多美麗的花。";

                return;

            }

            flowerCount += 1;

            document.getElementById("message")
                .textContent =
                "花園多了一朵紀念花。目前有 " +
                flowerCount + " 朵你親手種下的花。";

        } else {

            addHeart(2);

            activeEffect = "feed";

            effectStart = performance.now();

            document.getElementById("message")
                .textContent =
                "米米開心地收下葵花籽！謝謝你的照顧。";

        }

    });


// 摸摸動物按鈕

document.getElementById("pet")
    .addEventListener("click", function() {

        addHeart(1);

        activeEffect = "pet";

        effectStart = performance.now();

        document.getElementById("message")
            .textContent =
            "橘子開心地蹭了蹭你，送你一個溫暖的抱抱。";

    });

// ===== 繪製像素愛心 =====

function drawHeart(x, y) {

    rect(x, y, 6, 6, "#f5a7bb");

    rect(x + 9, y, 6, 6, "#f5a7bb");

    rect(x - 3, y + 3, 21, 6, "#f5a7bb");

    rect(x, y + 9, 15, 3, "#f5a7bb");

    rect(x + 3, y + 12, 9, 3, "#f5a7bb");

    rect(x + 6, y + 15, 3, 3, "#f5a7bb");

}


// ===== 互動動畫及紀念花 =====

function drawInteractionEffects(catX, hamsterX) {

    const elapsed = performance.now() - effectStart;


    // 餵食或摸摸動物的動畫

    if (activeEffect !== "" && elapsed < 1800) {

        let x = activeEffect === "pet"
            ? catX + 20
            : hamsterX + 15;

        // 餵食時先出現葵花籽
        if (activeEffect === "feed" && elapsed < 450) {

            rect(hamsterX + 18, 204, 7, 4, "#bb986b");
            rect(hamsterX + 20, 204, 2, 4, "#70533f");

        } else {

            // 愛心慢慢向上飄
            let y = 145 - elapsed / 30;

            drawHeart(x, Math.round(y));

        }

    }


    // 繪製玩家親手種下的紀念花

    if (currentScene === "garden") {

        for (let i = 0; i < flowerCount; i++) {

            let x = 150 + (i % 14) * 22;
            let y = 240 + Math.floor(i / 14) * 15;

            rect(x, y, 2, 10, "#a9cf94");

            rect(x - 3, y - 5, 8, 6, "#f5c3d0");

            rect(x, y - 3, 2, 2, "#fff1b5");

        }

    }

}

// ===== 隨機祝福系統 =====

const blessings = [

    "最近辛苦了，你不需要今天就把所有事情做好。",

    "願你的生活慢慢迎來好消息。",

    "即使今天不順利，你依然值得被溫柔對待。",

    "不用急著證明自己，按照自己的速度前進就好。",

    "希望今天有一件小事，能讓你露出真心的笑容。",

    "偶爾停下來休息，也是前進的一部分。",

    "願你接下來的日子，比昨天多一點快樂。",

    "如果今天很累，就讓小動物陪你休息一下吧。"

];


// 隨機抽取祝福

function showBlessing() {

    const index = Math.floor(
        Math.random() * blessings.length
    );

    document.getElementById("message")
        .textContent = blessings[index];

}

// ===== 秘密許願樹 =====

let wishCount = 0;
let wishStart = 0;


function sendWish() {

    const input =
        document.getElementById("wish-input");

    const wish = input.value.trim();

    // 確認是否有輸入願望

    if (wish === "") {

        document.getElementById("message")
            .textContent = "先寫下你的願望吧！";

        return;

    }

    // 增加願望星星

    wishCount += 1;

    wishStart = performance.now();

    document.getElementById("message")
        .textContent =
        "你的願望化成了一顆星星。願美好的事情慢慢靠近你。";

    // 清除輸入框

    input.value = "";

}

function drawWishStars() {

    if (currentScene !== "wish") {
        return;
    }

    // 顯示已收集的願望星星

    for (let i = 0; i < Math.min(wishCount, 20); i++) {

        let x = 30 + (i * 23) % 320;
        let y = 25 + (i * 17) % 100;

        rect(x, y, 3, 9, "#fff1b5");
        rect(x - 3, y + 3, 9, 3, "#fff1b5");

    }


    // 星星向天空飛行

    const elapsed = performance.now() - wishStart;

    if (wishCount > 0 && elapsed < 3000) {

        let y = 200 - elapsed / 18;

        rect(240, y, 4, 12, "#ffe39a");
        rect(236, y + 4, 12, 4, "#ffe39a");

    }

}

// ===== 日夜交替系統 =====

let isNight = true;
let dayTimer;


// 更新日夜按鈕

function updateDayNightButton() {

    document.getElementById("day-night")
        .textContent = isNight
            ? "切換白天"
            : "切換夜晚";

    document.body.classList.toggle(
        "day-mode",
        !isNight
    );

}


// 切換日夜

function toggleDayNight() {

    isNight = !isNight;

    updateDayNightButton();

    startDayTimer();

}


// 自動日夜交替

function startDayTimer() {

    clearTimeout(dayTimer);

    dayTimer = setTimeout(function() {

        toggleDayNight();

    }, 60000);

}


// 按鈕事件

document.getElementById("day-night")
    .addEventListener("click", toggleDayNight);


updateDayNightButton();

startDayTimer();

// ===== 自動儲存系統 =====

function saveProgress() {

    const progress = {

        hearts: heartCount,
        flowers: flowerCount,
        wishes: wishCount,
        night: isNight

    };

    try {

        localStorage.setItem(
            "littlePlanetSave",
            JSON.stringify(progress)
        );

    } catch (error) {

        console.log("無法儲存遊戲進度");

    }

}


// 讀取遊戲進度

function loadProgress() {

    try {

        const saved =
            localStorage.getItem("littlePlanetSave");

        if (saved) {

            const progress = JSON.parse(saved);

            heartCount = progress.hearts || 0;

            flowerCount = progress.flowers || 0;

            wishCount = progress.wishes || 0;

            isNight = progress.night !== false;

            document.getElementById("hearts")
                .textContent = heartCount;

            updateDayNightButton();

        }

    } catch (error) {

        console.log("無法讀取遊戲進度");

    }

}


// 互動後自動儲存

document.getElementById("feed")
    .addEventListener("click", saveProgress);

document.getElementById("pet")
    .addEventListener("click", saveProgress);

document.getElementById("day-night")
    .addEventListener("click", saveProgress);


// 開啟網頁時讀取進度

loadProgress();

// ===== 背景音樂系統 =====

const bgm = document.getElementById("bgm");

const musicButton =
    document.getElementById("music");


// 設定音量

bgm.volume = 0.35;


// 播放及暫停音樂

musicButton.addEventListener("click", async function() {

    if (bgm.paused) {

        try {

            await bgm.play();

            musicButton.textContent = "暫停音樂";

        } catch (error) {

            document.getElementById("message")
                .textContent = "音樂載入失敗，請確認音樂檔案。";

        }

    } else {

        bgm.pause();

        musicButton.textContent = "播放音樂";

    }

});

// ===== 隱藏彩蛋與秘密信件 =====

const secretGift =
    document.getElementById("secret-gift");

const secretLetter =
    document.getElementById("secret-letter");

let titleClickCount = 0;


// ===== 不同朋友的專屬信件 =====

const secretMessages = {

    garden: {
        title: "給正在想念牠的你",

        message: `想念牠的時候，不需要勉強自己不難過。

那些一起度過的日子、吃東西的模樣、
小小的腳步聲，都是值得珍藏的回憶。

雖然我無法替你承受失去牠的難過，
但我希望能為你留下一個溫柔的地方。

想念牠的時候，就回來這座花園看看吧。

這裡的每一朵花，都代表著一份愛。
那些美好的回憶，永遠值得被記得。`
    },

    luck: {
        title: "給最近辛苦的你",

        message: `最近的日子，一定不太容易吧。

有時候即使很努力，
事情還是沒有按照期待的方向發展。

但這不代表你不夠好，
也不代表未來會一直這樣。

累了就休息一下，不用勉強自己。

希望這間小屋能陪你度過疲憊的時刻。

願接下來的日子，
好運、快樂與溫柔慢慢來到你身邊。`
    },

    picnic: {
        title: "給我親愛的朋友",

        message: `很高興在這麼大的世界裡，
剛好認識了你。

謝謝你出現在我的生活中，
也謝謝那些一起聊天、分享快樂的時光。

這顆小小星球，是我親手製作的禮物。

希望你無論什麼時候來到這裡，
都能感受到一點點快樂。

願我們的友誼長長久久。`
    },

    wish: {
        title: "給懷抱願望的你",

        message: `不論你的願望是大還是小，
都值得被好好珍惜。

希望未來的你，
能慢慢走向自己喜歡的生活。

即使有時候走得比較慢，也沒有關係。

願你的努力有所收穫，
願你的生活充滿值得期待的事情。`
    },

    home: {
        title: "歡迎來到小小星球",

        message: `這個小小的世界，是我送給朋友們的禮物。

雖然我還是一個程式設計新手，
但我想親手做一些有意義的事情。

希望這裡能帶給你一點快樂、
一點好運，以及一點溫柔。

謝謝你來到我的小小星球。`
    }

};


// ===== 信件解鎖條件 =====

function updateSecretGift() {

    const unlocked =
        heartCount >= 10 ||
        titleClickCount >= 5 ||
        currentScene === "garden" ||
        currentScene === "luck";

    secretGift.hidden = !unlocked;

    if (currentScene === "garden") {

        secretGift.textContent = "給想念牠的你";

    } else if (currentScene === "luck") {

        secretGift.textContent = "收下一封好運信";

    } else {

        secretGift.textContent = "收下一封秘密信件";

    }

}


// ===== 愛心解鎖 =====

document.getElementById("feed")
    .addEventListener("click", updateSecretGift);

document.getElementById("pet")
    .addEventListener("click", updateSecretGift);


// ===== 切換場景時更新信件 =====

const sceneButtons = [
    "garden",
    "luck",
    "picnic",
    "wish"
];

for (let id of sceneButtons) {

    document.getElementById(id)
        .addEventListener("click", function() {

            secretLetter.hidden = true;
            updateSecretGift();

        });

}


// ===== 開啟信件 =====

secretGift.addEventListener("click", function() {

    const letter =
        secretMessages[currentScene] ||
        secretMessages.home;

    secretLetter.querySelector("h2")
        .textContent = letter.title;

    const message =
        document.getElementById("secret-message");

    message.textContent = letter.message;

    message.style.whiteSpace = "pre-line";

    secretLetter.hidden = false;

    secretLetter.scrollIntoView({
        behavior: "smooth"
    });

});


// ===== 關閉信件 =====

document.getElementById("close-letter")
    .addEventListener("click", function() {

        secretLetter.hidden = true;

    });


// ===== 隱藏彩蛋 =====

// 點擊主標題五次

document.querySelector("header h1")
    .addEventListener("click", function() {

        titleClickCount += 1;

        updateSecretGift();

    });


// ===== 初始化 =====

updateSecretGift();
