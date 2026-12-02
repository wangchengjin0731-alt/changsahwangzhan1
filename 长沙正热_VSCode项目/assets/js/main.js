
const modalData={
  tips:{title:"出发前，记住这几件事",text:"长沙适合把行程留一点空白。热门景区和节假日客流变化较大，出行前建议查看景区官方信息。",list:["橘子洲 / 岳麓山：提前关注官方预约与开放信息","城市中心：地铁与步行组合更适合漫游","夏季：注意高温与防晒，晚上再安排户外行程","拍照：早晚光线柔和，街区更有生活感"]},
  orange:{title:"橘子洲",text:"湘江中的狭长洲岛，是长沙最具辨识度的城市空间之一。适合下午到傍晚慢慢走。",list:["关键词：江风 / 草地 / 长焦视角","建议：预留2—3小时","拍摄：日落前后光线更柔和"]},
  yuelu:{title:"岳麓山",text:"从山脚一路向上，城市尺度会逐渐变小。爱晚亭、岳麓书院一带适合把速度放慢。",list:["关键词：山林 / 书院 / 古建","建议：穿舒适的鞋","秋季：红叶季视觉变化明显"]},
  wuyi:{title:"五一广场",text:"城市商业、人流、霓虹集中在这里。它更像一个观察长沙年轻城市生活的窗口。",list:["关键词：霓虹 / 人群 / 商圈","建议：晚上体验更完整","周末及节假日人流可能较大"]},
  dufu:{title:"杜甫江阁",text:"湘江沿岸的城市地标，夜间灯光亮起后与江面形成很有长沙辨识度的画面。",list:["关键词：湘江 / 夜景 / 建筑","建议：与湘江风光带组合游览","摄影：蓝调时刻值得留意"]}
};
function openModal(type){
  const d=modalData[type]||modalData.tips;
  document.getElementById("modalTitle").textContent=d.title;
  document.getElementById("modalText").textContent=d.text;
  document.getElementById("modalList").innerHTML=d.list.map(x=>`<div>✦ ${x}</div>`).join("");
  document.getElementById("modal").classList.add("open");
}
function closeModal(e){if(!e||e.target.id==="modal"||e.target.classList.contains("close"))document.getElementById("modal").classList.remove("open")}

const routeData=[
 ["RIVER / 01","橘子洲 → 湘江风光带 → 杜甫江阁","https://img2.voc.com.cn/9/2026/04/13/04f581fafdafaaff8e3ac0b8e945c1be7f03386c1776046817.jpg"],
 ["MOUNTAIN / 02","岳麓山 → 爱晚亭 → 岳麓书院","https://ecywang.com/pic/%E5%B2%B3%E9%BA%93%E5%B1%B1%E7%88%B1%E6%99%9A%E4%BA%AD/"],
 ["STREET / 03","太平街 → 坡子街 → 黄兴路步行街","https://dimg04.c-ctrip.com/images/1mh0e12000ayut0r6B5DF_W_640_10000.jpg?proc=autoorient"],
 ["NIGHT / 04","五一广场 → 国金中心 → 杜甫江阁","https://newbbs-fd.zol-img.com.cn/t_s1200x5000/g4/M07/01/04/Cg-4zFT763aIEJxLAA9mLIHg5KAAAWTfwL-lZkAD2ZE461.jpg"]
];
function changeRoute(i){
 document.getElementById("routeTag").textContent=routeData[i][0];
 document.getElementById("routeName").textContent=routeData[i][1];
 document.getElementById("routeImg").src=routeData[i][2];
}
let current=0;
function showSlide(i){current=(i+3)%3;document.getElementById("slides").style.transform=`translateX(-${current*100}%)`}
function nextSlide(){showSlide(current+1)}
function prevSlide(){showSlide(current-1)}
setInterval(nextSlide,5000);

function makePlan(){
 const vals=[...document.querySelectorAll('.check input:checked')].map(x=>x.value);
 const r=document.getElementById("result");
 if(!vals.length){r.textContent="先选一个你想体验的内容，再生成路线。";return}
 r.innerHTML="今天的关键词是：<strong>"+vals.join(" · ")+"</strong><br><br>建议从白天的湘江或岳麓山开始，把美食放在傍晚，夜晚留给五一广场或江边。不要把每一分钟排满，留一点时间给偶遇。";
}

const observer=new IntersectionObserver(entries=>{
 entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")})
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
