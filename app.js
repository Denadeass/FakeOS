const apps=[
["Сообщения","💬","#32c85a"],["Safari","🧭","#1687ff"],["Фото","🌈","#fff"],["Камера","📷","#777"],
["Настройки","⚙️","#8b929c"],["Телефон","📞","#36c96a"],["Музыка","🎵","#f24b72"],["Календарь","📅","#fff"],
["Заметки","📝","#fff"],["Погода","🌤️","#4aa7f5"],["Часы","🕒","#222"],["Калькулятор","＋","#777"]];
const $=id=>document.getElementById(id);
function tick(){let d=new Date();$("clock").textContent=d.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});$("date").textContent=d.toLocaleDateString("ru-RU",{weekday:"long",day:"numeric",month:"long"});$("calendar").querySelector("b").textContent=d.getDate()}
tick();setInterval(tick,10000);
function icon(a){return `<button class="appicon" data-name="${a[0]}"><span class="glyph" style="background:${a[2]}">${a[1]}</span>${a[0]}</button>`}
$("apps").innerHTML=apps.map(icon).join("");$("dock").innerHTML=apps.slice(0,4).map(icon).join("");
function openApp(name){$("home").classList.add("hidden");$("app").classList.remove("hidden");$("title").textContent=name;
const data={
"Сообщения":'<div class="panel"><h3>Сообщения</h3>Нет новых сообщений</div><div class="panel">✏️　Новое сообщение</div>',
"Safari":'<div class="panel"><input placeholder="Поиск или адрес сайта"></div><div class="panel"><h3>Избранное</h3>🌐　Apple<br><br>🌐　Wikipedia</div>',
"Фото":'<div class="panel"><h3>Медиатека</h3>Здесь пока нет фотографий</div>',
"Камера":'<div style="height:65%;background:#171717;border-radius:18px;display:grid;place-items:center;color:white;font-size:50px">📷</div><p style="text-align:center">●</p>',
"Настройки":'<div class="panel">👤　Apple ID</div>'+["Авиарежим","Wi-Fi","Bluetooth","Уведомления","Основные","Экран и яркость","Обои","Батарея"].map(x=>`<div class="panel">${x}　›</div>`).join(""),
"Телефон":'<div class="panel"><h3>Избранное</h3>Нет избранных</div><div class="panel"><input placeholder="Номер телефона" inputmode="tel"></div><div class="panel" style="text-align:center;font-size:26px;line-height:2">1　　2　　3<br>4　　5　　6<br>7　　8　　9<br>*　　0　　#</div>',
"Музыка":'<div class="panel" style="text-align:center;padding:50px 10px">🎵<h2>Слушайте музыку</h2>Ваша медиатека пуста</div>',
"Календарь":'<div class="panel"><h2>'+new Date().toLocaleDateString("ru-RU",{month:"long",year:"numeric"})+'</h2>'+new Date().getDate()+'</div><div class="panel">Нет запланированных событий</div>',
"Заметки":'<textarea rows="12" placeholder="Новая заметка..."></textarea>',
"Погода":'<div class="panel" style="text-align:center"><h1>☀️ 18°</h1>Ясно<br>Ощущается как 18°</div>',
"Часы":'<div class="panel" style="text-align:center"><h1>'+new Date().toLocaleTimeString("ru-RU")+'</h1>Мировые часы</div>',
"Калькулятор":'<div class="panel"><input id="calc" placeholder="Введите пример"><button onclick="try{document.getElementById(\\'calc\\').value=Function(\\'return (\\'+document.getElementById(\\'calc\\').value+\\')\\')()}catch(e){}">= Посчитать</button></div>'
};$("content").innerHTML=data[name]||'<div class="panel">Приложение FakeOS</div>'}
document.addEventListener("click",e=>{let b=e.target.closest(".appicon");if(b)openApp(b.dataset.name)});
$("unlock").onclick=()=>{$("lock").classList.add("hidden");$("home").classList.remove("hidden")};
$("back").onclick=()=>{$("app").classList.add("hidden");$("home").classList.remove("hidden")};
$("homebar").onclick=()=>{if(!$("app").classList.contains("hidden")){$("app").classList.add("hidden");$("home").classList.remove("hidden")}else if(!$("control").classList.contains("hidden"))$("control").classList.add("hidden")};
$("homebar").addEventListener("contextmenu",e=>{e.preventDefault();$("control").classList.remove("hidden")});
$("close").onclick=()=>$("control").classList.add("hidden");
let startY=0;document.addEventListener("touchstart",e=>startY=e.touches[0].clientY,{passive:true});document.addEventListener("touchend",e=>{if(startY<55&&e.changedTouches[0].clientY-startY>80)$("control").classList.remove("hidden")},{passive:true});
