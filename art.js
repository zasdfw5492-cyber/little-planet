/* 原創像素角色：沿用 1.0 的角色矩陣。 */
const PlanetArt = (() => {
let ctx;
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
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


function star(x,y,c,s=1){rect(x+2*s,y,2*s,6*s,c);rect(x,y+2*s,6*s,2*s,c);}
function flower(x,y,c){rect(x,y,2,10,"#78946a");rect(x-3,y+5,3,2,"#a1bd87");rect(x+2,y+3,3,2,"#a1bd87");rect(x-2,y-4,6,6,c);rect(x-4,y-2,10,2,c);rect(x,y-2,2,2,"#ffeeab");}
function heart(x,y,c="#f3a8bc",s=1){rect(x,y+2*s,4*s,4*s,c);rect(x+6*s,y+2*s,4*s,4*s,c);rect(x-1*s,y+4*s,12*s,4*s,c);rect(x+1*s,y+8*s,8*s,2*s,c);rect(x+3*s,y+10*s,4*s,2*s,c);rect(x+4*s,y+12*s,2*s,1*s,c);}
function disk(x,y,r,c){for(let j=-r;j<=r;j+=2){const w=Math.floor(Math.sqrt(Math.max(0,r*r-j*j)));rect(x-w,y+j,2*w+1,2,c);}}
function tree(x,y,h,c,c2){rect(x-2,y-h/3,4,h/3,"#745c4a");for(let j=0;j<h-6;j+=4){const w=3+Math.floor(j*.43);rect(x-w,y-h+j,w*2+1,5,c);if(j%12===0)rect(x-w+2,y-h+j,Math.max(2,w-2),2,c2);}}
function lantern(x,y,night){rect(x+5,y+16,4,28,"#705146");rect(x-1,y-2,16,4,"#725447");rect(x+3,y-5,8,3,"#98725c");rect(x,y+2,14,17,"#725447");rect(x+3,y+5,8,11,night?"#ffe7a5":"#d6bd8a");rect(x+5,y+7,4,7,"#fff1cb");}
function drawBackground(t,night){
  const sky=night?["#142338","#20364e","#354d63","#536b73"]:["#8bc5d7","#afd8dd","#d0e6d9","#e7e8c9"];
  for(let i=0;i<4;i++)rect(0,i*43,480,270-i*43,sky[i]);
  if(night){
    for(let i=0;i<75;i++){const x=(i*73+17)%480,y=(i*37+8)%144;rect(x,y,1+(i%5===0),1+(i%5===0),(Math.floor(t/650)+i)%3?"#91a5b4":"#fff4ce");}
    for(let i=0;i<9;i++)star(12+i*49,12+(i*19)%70,(Math.floor(t/950)+i)%2?"#e5d5a3":"#8fa1b3");
    disk(413,37,22,"#72819a");disk(413,37,18,"#f8e4ae");disk(421,28,16,sky[0]);rect(400,51,11,2,"#ffedbd");
  }else{
    disk(415,35,19,"#f8d88d");disk(415,35,14,"#ffe9a8");
    for(let i=0;i<5;i++){const x=(i*110+t/180)%560-60,y=26+(i*17)%70;rect(x,y,54,11,"#f2f3db");rect(x+10,y-8,34,15,"#f2f3db");rect(x+20,y-12,15,12,"#f2f3db");rect(x+4,y+10,46,3,"#dce8d9");}
  }
  for(let x=0;x<480;x+=4){let y=128+Math.round(Math.sin(x/54)*22+Math.sin(x/27+2)*8);rect(x,y,4,270-y,night?"#354e61":"#94b8a2");}
  for(let x=0;x<480;x+=4){let y=167+Math.round(Math.sin(x/38+2)*16);rect(x,y,4,270-y,night?"#3f6964":"#7ca88a");}
  for(let i=0;i<14;i++){let x=10+i*35;tree(x,199+(i*7)%11,24+(i*13)%23,night?"#365b58":"#668e71",night?"#4d7470":"#82ab78");}
  rect(0,205,480,65,night?"#64886f":"#a1c488");rect(0,245,480,25,night?"#547861":"#8fb47a");
  for(let i=0;i<65;i++){let x=(i*47+6)%476,y=207+(i*17)%60;rect(x,y,2,4,night?"#456b57":"#789c68");rect(x-3,y+2,2,2,night?"#456b57":"#789c68");}
  for(let i=0;i<27;i++)flower(5+(i*43)%470,222+(i*7)%38,["#f1b5c4","#f6e5a9","#c9b9e6"][i%3]);
}
function garden(state,t){
  rect(12,220,122,44,"#6d5b4d");rect(15,223,116,38,"#987b60");rect(15,222,116,4,"#c7ae89");
  rect(24,176,43,39,"#657a77");rect(28,167,35,12,"#9eae9e");rect(28,178,35,33,"#a8b9ae");star(40,185,"#ffe5a5",2);rect(34,202,23,2,"#71857d");rect(20,213,51,6,"#4d6259");
  lantern(81,177,state.night);
  for(let i=0;i<8;i++)flower(23+i*13,244,["#f1b5c4","#f6e5a9","#c9b9e6"][i%3]);
  rect(143,229,308,39,"#604c41");rect(143,229,308,4,"#c6ab85");rect(147,234,300,30,"#876d55");
  for(let i=0;i<35;i++)rect(150+(i*19)%290,235+(i*7)%28,2,2,"#a38668");
  for(let i=0;i<Math.min(state.flowers,28);i++)flower(151+(i%14)*22,240+Math.floor(i/14)*15,["#f2b7c7","#f6df9d","#c3b4e4"][i%3]);
  for(let i=0;i<14;i++)rect(15+i*31+Math.sin(t/1500+i)*8,145+(i*7)%65+Math.sin(t/1000+i)*6,2,2,(Math.floor(t/700)+i)%2?"#ffe6a6":"#9bbca6");
}
function luck(state,t){
  rect(103,69,17,48,"#86645c");rect(100,65,23,5,"#ae8370");
  for(let i=0;i<6;i++){const r=(t/90+i*13)%65;rect(108+Math.sin(r/15)*8,59-r,9,5,state.night?"#74859a":"#e7e8d7");}
  rect(25,115,120,89,"#674f46");rect(30,115,110,86,"#c49a73");
  for(let i=0;i<10;i++){rect(30,120+i*8,110,1,"#a77c5d");rect(35+(i*13)%75,123+i*8,15,2,"#b68a65");}
  for(let i=0;i<13;i++)rect(15+i*5,115-i*4,140-i*10,5,i%2?"#92606d":"#b0787e");
  rect(13,116,144,5,"#654957");rect(40,137,38,35,"#725347");rect(44,141,30,27,"#f6cf89");rect(47,144,24,21,"#ffe7ac");rect(57,141,3,27,"#9b7254");rect(44,153,30,3,"#9b7254");rect(36,170,46,5,"#886248");flower(43,164,"#f4bac5");flower(70,164,"#fff0b5");
  rect(93,147,35,58,"#694f43");rect(97,151,27,50,"#987252");rect(104,153,2,46,"#b58b63");rect(115,153,2,46,"#79563f");rect(116,178,4,4,"#f3d38c");rect(86,205,50,7,"#958a75");rect(65,91,30,20,"#6d5145");rect(68,94,24,14,"#b78c65");star(77,98,"#ffe6a0");
  rect(385,213,66,10,"#ae815a");rect(392,223,5,20,"#815d45");rect(439,223,5,20,"#815d45");rect(397,198,16,15,"#f4e1c4");rect(400,198,10,3,"#bc8b61");rect(413,201,5,8,"#f4e1c4");rect(414,203,2,4,"#63886f");rect(422,209,21,4,"#e8d9bd");rect(426,201,13,8,"#e2b47b");
  for(let i=0;i<3;i++){let r=(t/100+i*7)%20;rect(403+Math.sin(r/4)*2,194-r,2,3,"#e8e9d8");}
}
function picnic(t){
  rect(177,232,156,34,"#466957");for(let r=0;r<4;r++)for(let c=0;c<17;c++)rect(175+c*9,228+r*9,9,9,(r+c)%2?"#f9dcda":"#edb5b6");for(let i=0;i<17;i++)rect(177+i*9,264,3,4,"#f1d6ce");
  rect(194,198,28,4,"#9c744c");rect(194,202,4,13,"#9c744c");rect(218,202,4,13,"#9c744c");rect(184,211,48,25,"#9e724b");rect(188,213,40,21,"#c99b66");rect(182,209,52,5,"#e1bc86");for(let i=0;i<5;i++)rect(189,216+i*4,38,1,"#946943");for(let i=0;i<8;i++)rect(190+i*5,214,2,19,"#b98a56");
  rect(245,247,36,4,"#f8ead5");rect(250,230,26,17,"#d3a06c");rect(250,235,26,5,"#fff1dc");rect(248,226,30,5,"#fff2df");for(let i=0;i<2;i++){rect(254+i*10,221,7,6,"#db7581");rect(255+i*10,219,5,2,"#719a69");}
  for(let i=0;i<3;i++){let x=195+i*13;disk(x+5,251,5,"#d8af79");rect(x+3,249,2,2,"#8f6547");rect(x+7,253,2,2,"#8f6547");}
  rect(295,224,14,23,"#f5e9db");rect(297,230,10,15,"#e49a9c");rect(303,215,2,15,"#f9d3d8");rect(303,215,6,2,"#f9d3d8");
  for(let i=0;i<3;i++){const x=60+i*165+Math.sin(t/1200+i)*25,y=140+i*15+Math.sin(t/700+i)*8,w=Math.floor(t/150)%2?2:5,c=["#f4bac5","#fff0b5","#cbb7ed"][i];rect(x,y,2,6,"#786256");rect(x-w,y-2,w,5,c);rect(x+2,y-2,w,5,c);rect(x-w+1,y+3,Math.max(1,w-2),3,c);rect(x+2,y+3,Math.max(1,w-2),3,c);}
}
function wishing(state,t){
  rect(345,219,117,6,"#456454");rect(365,210,65,10,"#765747");rect(378,116,36,101,"#745646");rect(383,116,25,98,"#a77d5e");rect(387,125,7,88,"#c59a72");rect(402,130,5,76,"#896249");rect(350,120,34,13,"#9c7255");rect(402,127,37,13,"#9c7255");
  const leaf=state.night?["#3e6d65","#548b76","#76a58a"]:["#609568","#82ae72","#a5c984"];
  for(const [x,y,r] of [[365,90,40],[414,85,40],[393,66,37],[440,112,28],[344,113,27]]){disk(x,y,r,leaf[0]);disk(x-2,y-4,r-5,leaf[1]);rect(x-r/2,y-r/2,18,6,leaf[2]);}
  for(let i=0;i<35;i++)rect(345+(i*17)%100,76+(i*13)%40,5,2,leaf[2]);
  for(let i=0;i<7;i++){let x=335+i*19,y=119+(i*13)%27;rect(x+2,110,1,y-110,"#c5b387");star(x,y,(Math.floor(t/600)+i)%2?"#fff4c4":"#e1ba7b");}
  for(let i=0;i<18;i++)rect(346+(i*23)%100,67+(i*11)%50,2,2,(Math.floor(t/900)+i)%2?"#fff0b5":"#b0c899");
  for(let i=0;i<8;i++){let f=(t/55+i*18)%110;rect(325+i*17+Math.sin(f/12)*12,115+f,4,2,"#a9c485");}
  for(let i=0;i<Math.min(state.wishes,20);i++)star(30+(i*23)%290,25+(i*17)%100,"#fff1b5");
}
function home(state,t){for(let i=0;i<3;i++)lantern(30+i*204,171,state.night);for(let i=0;i<8;i++)flower(58+i*49,239+(i%2)*9,["#f1b5c4","#fff0b5","#cbb7ed"][i%3]);}
// 根據願望描述調整人物剪影；是原創像素組合，不是實際人物照片。
function partner(x,y,text=""){
 const male=/男友|男朋友|男生|男人|帥哥|肌肉男|男性/.test(text),female=/女友|女朋友|女生|女人|美女|女性/.test(text);
 const muscular=/肌肉|健壯|健身|壯碩|腹肌/.test(text),highNose=/高鼻樑|高鼻梁|挺鼻/.test(text),longHair=/長髮|長發|長頭髮/.test(text)||female&&!/短髮|短发/.test(text);
 const hair=/金髮|金发|金色頭髮/.test(text)?"#dcb56d":/銀髮|白髮/.test(text)?"#d3d9db":/棕髮|棕色/.test(text)?"#916245":"#49393a";
 const skin="#edbf9a",outline="#6e5150",shirt=male?"#729bb2":female?"#d793aa":"#94b594";
 const shoulder=muscular?24:17;
 if(longHair){rect(x-17,y-30,34,48,hair);rect(x-20,y-12,7,29,hair);rect(x+13,y-12,7,29,hair);}
 rect(x-6,y+1,12,9,outline);rect(x-4,y+1,8,9,skin);
 rect(x-shoulder,y+7,shoulder*2,21,outline);rect(x-shoulder+3,y+9,shoulder*2-6,19,shirt);
 rect(x-shoulder-3,y+12,7,muscular?15:13,skin);rect(x+shoulder-4,y+12,7,muscular?15:13,skin);
 if(muscular){rect(x-shoulder+3,y+10,10,6,"#9cbed0");rect(x+shoulder-13,y+10,10,6,"#9cbed0");rect(x-1,y+19,2,10,"#4c728b");rect(x-8,y+22,6,2,"#638ba4");rect(x+2,y+22,6,2,"#638ba4");}
 rect(x-13,y-29,27,32,outline);rect(x-10,y-24,22,25,skin);rect(x-11,y-30,24,8,hair);rect(x-15,y-25,6,13,hair);rect(x+10,y-25,5,9,hair);
 rect(x-7,y-15,4,3,"#463b40");rect(x+5,y-15,4,3,"#463b40");rect(x-8,y-19,6,1,"#795b50");rect(x+4,y-19,6,1,"#795b50");
 if(highNose){rect(x+1,y-14,3,10,"#be8b6c");rect(x+4,y-6,4,3,"#ba836a");rect(x,y-13,2,8,"#f9d6b3");}else rect(x,y-9,3,3,"#d89e85");
 rect(x-3,y-3,7,2,"#a86b70");rect(x-9,y-8,4,2,"#e5a19c");rect(x+7,y-8,4,2,"#e5a19c");
 if(female&&!/短髮|短发/.test(text))heart(x-17,y-28,"#f1afc7");
 if(/眼鏡|戴眼鏡/.test(text)){rect(x-9,y-17,9,1,"#5c5257");rect(x+3,y-17,9,1,"#5c5257");rect(x,y-15,3,1,"#5c5257");rect(x-9,y-13,9,1,"#5c5257");rect(x+3,y-13,9,1,"#5c5257");}
}
function icon(type,x,y,text=""){
  switch(type){
    case "partner":partner(x,y,text);heart(x+31,y-21,"#f5a8ca");star(x-38,y-19,"#ffe4a5");break;
    case "job":rect(x-35,y+11,70,7,"#d7ad81");rect(x-30,y+18,5,10,"#9b7658");rect(x+25,y+18,5,10,"#9b7658");rect(x-26,y-23,42,29,"#6e8b99");rect(x-23,y-20,36,23,"#c8e0db");rect(x-8,y+6,7,5,"#8298a2");rect(x-15,y+9,21,3,"#62808e");rect(x+21,y-4,10,15,"#f3e3c6");rect(x+23,y-2,7,7,"#b99670");rect(x-10,y-10,5,8,"#62a77b");rect(x-5,y-5,5,5,"#62a77b");rect(x,y-13,5,13,"#62a77b");star(x+24,y-22,"#ffe7ab",2);break;
    case "home":rect(x-24,y-7,48,33,"#d0a87f");for(let r=0;r<10;r++)rect(x-31+r*3,y-9-r*3,62-r*6,4,"#ac7181");rect(x-7,y+8,14,18,"#785748");rect(x+12,y-1,9,11,"#ffe4a2");flower(x-29,y+18,"#f4b5c9");break;
    case "car":rect(x-31,y-5,62,22,"#bd8399");rect(x-17,y-18,34,17,"#bd8399");rect(x-13,y-14,25,12,"#b7dce3");disk(x-20,y+17,8,"#484b54");disk(x+20,y+17,8,"#484b54");rect(x+24,y,8,5,"#f6e8ad");break;
    case "food":rect(x-31,y+21,62,4,"#e7dac8");rect(x-23,y-2,46,23,"#cba06f");rect(x-23,y+5,46,6,"#fff0d6");rect(x-25,y-10,50,10,"#f2d5cb");for(let i=0;i<3;i++){rect(x-16+i*13,y-19,8,10,"#e190a1");rect(x-14+i*13,y-22,4,3,"#89a96b");}break;
    case "money":rect(x-22,y-12,44,28,"#936541");rect(x-25,y-15,50,13,"#d2a45f");rect(x-22,y-13,44,4,"#ffe0a1");rect(x-4,y-1,8,9,"#fce083");disk(x+23,y+12,7,"#f5cc6d");disk(x-25,y+14,6,"#f5cc6d");break;
    case "health":rect(x-4,y-6,8,30,"#976d4c");disk(x,y-11,19,"#4d9967");disk(x-8,y-18,12,"#8ecf89");star(x+5,y-12,"#e6f8a7",2);break;
    case "work":for(const [dx,dy] of [[-9,-9],[9,-9],[-9,9],[9,9]])disk(x+dx,y+dy,11,"#80ca85");rect(x-2,y+12,4,17,"#619b68");break;
    case "love":heart(x-10,y-12,"#f5a8ca",3);heart(x+19,y-22,"#ffccdb");break;
    case "study":rect(x-25,y-12,23,29,"#e7ce96");rect(x+2,y-12,23,29,"#f9e4b2");rect(x-2,y-10,4,27,"#a57d58");for(let i=0;i<4;i++){rect(x-21,y-5+i*5,15,2,"#bb9567");rect(x+6,y-5+i*5,15,2,"#bb9567");}star(x-3,y-28,"#fff2ad",2);break;
    case "travel":rect(x-30,y-4,60,7,"#e9e9d6");rect(x-8,y-18,8,35,"#a7c8dc");rect(x+16,y-11,5,22,"#a7c8dc");rect(x+25,y-2,8,3,"#9bb8ca");break;
    case "pet":star(x-18,y-5,"#f8d78e",6);drawPixelSprite(hamsterSprite,hamsterPalette,x-17,y-25,2,false,0,false);break;
    case "family":rect(x-22,y-5,44,30,"#ce9e79");for(let i=0;i<8;i++)rect(x-28+i*3,y-8-i*3,56-i*6,4,"#ae7380");rect(x-7,y+7,14,18,"#785748");rect(x+10,y+1,8,10,"#ffe49c");break;
    case "joy":for(let i=0;i<5;i++){let r=28-i*4;for(let a=0;a<=Math.PI;a+=.09)rect(x+Math.cos(a)*r,y+15-Math.sin(a)*r,4,4,["#ec9ca9","#f4c185","#f4e8a1","#93cead","#a5c9eb"][i]);}break;
    default:star(x-18,y-18,"#ffe4a5",6);
  }
}
function effects(state,t,e){
  if(!e)return;
  let elapsed=performance.now()-e.start;
  if(e.type==="wish"&&elapsed<8000){
    WishStudio.draw(ctx,80,36,320,150,e.text||"",elapsed);
  } else if(elapsed<1900){const x=e.type==="feed"?324:148;heart(x,135-elapsed/32,"#f3a8bc",2);if(e.type==="feed"&&elapsed<500)rect(324,205,7,4,"#dbb483");}
}
// 好運儀式：米米扶住籤筒，橘子伸出前腳抽出金色籤條。
function drawLuckRitual(elapsed,night){
 const t=Math.max(0,elapsed),shake=t<720?Math.round(Math.sin(t/48)*4):0;
 const reach=Math.min(1,t/450),pull=Math.max(0,Math.min(1,(t-590)/700)),lift=Math.round(pull*32);
 rect(156,229,203,5,night?"#3c6157":"#779365");rect(170,233,175,3,night?"#496b60":"#92ad77");
 drawPixelSprite(catSprite,catPalette,194,145,4,t%1200<100,0,false);
 drawPixelSprite(hamsterSprite,hamsterPalette,290,165,4,t%1400<100,0,false);
 // 倉鼠前腳與籤筒；筒隨搖籤節奏左右移動。
 let cup=269+shake;
 rect(cup+24,194,18,12,"#705448");rect(cup+26,195,14,8,"#dbb080");
 for(let j=0;j<5;j++){let px=cup+3+j*5;rect(px,173+(j%2)*4,4,28,"#e8cd96");rect(px,173+(j%2)*4,4,4,"#ba9060");}
 rect(cup-2,190,33,5,"#724d3f");rect(cup,195,29,28,"#795143");rect(cup+3,196,23,25,"#c18a58");
 rect(cup+6,198,4,21,"#e4b47b");rect(cup+21,198,3,20,"#a06a4a");
 rect(cup+3,213,23,4,"#e1b678");star(cup+11,202,"#fff2c1",1);
 rect(cup-1,221,31,5,"#674639");
 rect(cup+26,199,9,8,"#dbb080");rect(cup+29,199,3,3,"#f3cfa1");
 // 橘子前腳靠近籤筒，隨籤條升起。
 const pawX=247+Math.round(23*reach),pawY=187-Math.round(lift*.78);
 // 用相連的階梯形手臂，而不是浮在空中的水平色塊。
 const shoulderX=242,shoulderY=194;
 for(let j=0;j<=12;j++){const q=j/12;rect(shoulderX+(pawX-shoulderX)*q,shoulderY+(pawY-shoulderY)*q,9,9,"#674639");}
 for(let j=0;j<=12;j++){const q=j/12;rect(shoulderX+1+(pawX-shoulderX)*q,shoulderY+1+(pawY-shoulderY)*q,7,7,"#e4a76c");}
 rect(pawX-1,pawY-2,10,10,"#674639");rect(pawX,pawY,8,7,"#f5c68c");
 if(t>=570){let px=pawX+6,py=177-lift;rect(px-1,py-1,11,39,"#9b6e49");rect(px,py,9,37,"#fff2c3");rect(px+1,py+3,7,3,"#e8b879");rect(px+2,py+12,5,16,"#d6a16d");if(t>=1050){
  for(let j=0;j<7;j++){let xx=px-49+j*17,yy=py-15+(j%3)*13;star(xx,yy,(j%2?"#fff4c8":"#e8b4c9"),j%3===0?2:1);}
  heart(216,108-Math.round(3*Math.sin(t/200)),"#f2a8bd",2);heart(324,122,"#f6d5a5",1);
 }}
}
function renderLuckyCardArt(canvas){
 ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;drawBackground(0,true);luck({night:true},0);drawLuckRitual(1600,true);
}
function renderLuckyItem(canvas,name){
 ctx=canvas.getContext("2d");ctx.clearRect(0,0,48,48);ctx.imageSmoothingEnabled=false;
 const R=rect,D=disk,S=star;
 switch(name){
  case "四葉草":for(const [x,y] of [[17,17],[31,17],[17,30],[31,30]]){D(x,y,8,"#517e5f");D(x-1,y-1,6,"#a5cc91");}R(23,31,3,13,"#6a9f72");break;
  case "小星星":S(6,6,"#ebc77c",6);S(12,12,"#fff0b5",4);break;
  case "一枝花":R(22,21,4,24,"#6e9b6d");R(14,32,9,5,"#a5c18d");R(25,27,10,4,"#a5c18d");D(24,15,13,"#e8a5b7");D(24,15,5,"#fff0b5");break;
  case "小暖燈":R(22,22,4,20,"#765b45");R(12,40,24,4,"#765b45");R(12,6,24,22,"#be9966");R(16,9,16,16,"#f8dc96");R(20,13,8,8,"#fff1c0");break;
  case "小本子":case "幸運書籤":R(8,7,31,37,"#8b6753");R(12,9,25,31,"#ecd5a4");R(15,12,20,24,"#f7ecd2");R(10,9,4,31,"#b48768");R(29,8,5,26,"#df91a8");for(let i=0;i<4;i++)R(18,17+i*5,9,1,"#b49a83");break;
  case "貓咪抱枕":drawPixelSprite(catSprite,catPalette,6,4,2,false,0,false);break;
  case "倉鼠小吊飾":drawPixelSprite(hamsterSprite,hamsterPalette,8,13,2,false,0,false);R(21,3,6,10,"#ad8d70");R(19,3,10,3,"#d9bd86");break;
  case "茶杯":R(9,18,27,23,"#bb9777");R(12,19,21,18,"#ead5b7");R(36,21,8,15,"#ead5b7");R(38,24,3,9,"#a17a61");R(12,18,21,4,"#93664e");for(let i=0;i<3;i++)R(15+i*6,7+(i%2)*5,2,8,"#c9d7d3");break;
  case "小雨傘":for(let i=0;i<5;i++)R(5+i*3,20-i*3,38-i*6,4,"#9fc4da");R(23,20,3,23,"#8c705d");R(17,41,9,4,"#8c705d");break;
  case "蝴蝶結":R(4,10,18,24,"#c37f91");R(26,10,18,24,"#c37f91");R(7,13,15,18,"#eab4c2");R(26,13,15,18,"#eab4c2");R(19,18,10,12,"#da8ca4");break;
  case "小貝殼":D(24,24,19,"#c7a18b");D(24,23,15,"#f1d2bc");for(let i=0;i<5;i++)R(12+i*5,12+i%2*3,2,21,"#d1ab97");R(14,37,20,5,"#bd8f80");break;
  default:S(6,6,"#ebc77c",6);
 }
}
function render(canvas,state,scene,t,effect,reduced=false){
  ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;const tm=reduced?0:t;
  drawBackground(tm,state.night);
  if(scene==="garden")garden(state,tm);else if(scene==="luck")luck(state,tm);else if(scene==="picnic")picnic(tm);else if(scene==="wish")wishing(state,tm);else home(state,tm);
  if(scene==="luck"&&effect?.type==="luckdraw"&&performance.now()-effect.start<6800){
    drawLuckRitual(reduced?1600:performance.now()-effect.start,state.night);return;
  }
  const phase=(tm/1000)%16,walking=phase<8&&!reduced,sleep=phase>=12,step=walking?Math.round(Math.sin(tm/100)*2):0,blink=!reduced&&tm%3500<150;
  const cx=120+(walking?Math.sin(phase*Math.PI/4)*42:0),hx=300+(walking?Math.sin(phase*Math.PI/4)*39:0),b=Math.round(Math.sin(tm/400));
  rect(cx+6,217,45,4,"#3f6357");rect(hx+5,224,38,4,"#3f6357");
  drawPixelSprite(catSprite,catPalette,cx,157+b,3,blink,step,sleep);drawPixelSprite(hamsterSprite,hamsterPalette,hx,178+b,3,blink,step,sleep);
  if(sleep){ctx.fillStyle="#fff1bd";ctx.font="12px monospace";ctx.fillText("Z z",cx+46,152);ctx.fillText("Z z",hx+45,173);}
  effects(state,tm,effect);
}
function renderRoom(canvas,state){
  ctx=canvas.getContext("2d");rect(0,0,240,135,"#d3b490");rect(0,94,240,41,"#a98160");for(let y=96;y<135;y+=12)rect(0,y,240,1,"#83644e");rect(18,15,54,42,"#805e4a");rect(22,19,46,34,"#83b3bf");rect(43,19,3,34,"#e3ccb0");rect(22,34,46,3,"#e3ccb0");disk(88,119,20,"#8f6c59");rect(66,107,44,21,"#e4b6a9");drawPixelSprite(catSprite,catPalette,83,73,2,false,0,false);drawPixelSprite(hamsterSprite,hamsterPalette,144,84,2,false,0,false);
  if(state.owned.includes("plant")){rect(12,89,22,27,"#a46b50");disk(23,79,15,"#6ea16a");}
  if(state.owned.includes("rug")){rect(55,122,126,10,"#e2b1b4");for(let i=0;i<12;i++)rect(57+i*10,125,5,3,"#f6ddc7");}
  if(state.owned.includes("lamp")){rect(211,61,4,51,"#725747");rect(203,109,20,5,"#725747");rect(197,54,30,14,"#f5d48b");}
  if(state.owned.includes("shelf")){rect(164,32,60,5,"#896447");rect(170,15,8,17,"#a5c6bf");rect(181,13,9,19,"#cd8d94");rect(192,19,8,13,"#f2d59c");}
}
function renderWishPreview(canvas,kind,text,t=0){WishStudio.preview(canvas,text,t);}
return {render,renderRoom,renderWishPreview,renderLuckyCardArt,renderLuckyItem};
})();
