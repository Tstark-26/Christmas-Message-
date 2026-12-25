"use strict";
const $=id=>document.getElementById(id);
const relations={
 friend:[
 "Of all the things this year has given me, I am grateful for the people who made it a little brighter. If our paths have crossed, if we have laughed, talked, or even just checked in on each other, know that it has mattered. Thank you for being part of my story.",
 "Some people are a reminder that life is better when it's shared. Thank you for the smiles, the conversations and the little moments that make the ordinary feel special. I hope you know how much you are appreciated.",
 "Christmas isn't about having everything perfectly figured out. It is about the people who make life feel warmer. I'm grateful our paths have crossed and I hope this little gift reminds you that someone is thinking of you today."
 ],
 family:[
 "No matter where life takes us, family is a reminder that love has a place to call home. Thank you for being part of the memories that make my heart full. I hope today gives you time to enjoy the people who matter most.",
 "The greatest gifts aren't always wrapped. Sometimes they are a familiar laugh, a shared meal, an unexpected call, or the feeling of belonging. I am thankful for the beautiful gift of family and the love that keeps us connected.",
 "This Christmas, I hope you feel a little extra warmth knowing that you are loved, valued and deeply appreciated. Thank you for being part of the story that has shaped who I am."
 ],
 colleague:[
 "Beyond deadlines, meetings and the busy days, what I treasure most about this year is the people I have met along the way. Thank you for the chance to work, learn and grow together. I hope you remember that your contribution matters.",
 "It is easy to get caught up in what we still need to do and forget how far we have come. This Christmas, I hope you take a moment to celebrate the effort you have put into the year. Thank you for the moments of collaboration and kindness.",
 "Our work brings us together, but it is thoughtfulness, laughter and shared purpose that make our journey meaningful. I'm grateful for our connection and wish you a holiday where you can rest, smile and enjoy life beyond the everyday demands."
 ],
 teacher:[
 "I am genuinely grateful for the people whose knowledge, kindness and encouragement make the journey of growth more meaningful. Thank you for being part of the community that inspires me to keep learning and to give others the same chance.",
 "This Christmas, I want to honour the quiet impact of guidance and generosity. A kind word, a conversation or an example of excellence can stay with someone for years. Thank you for being among the people I can learn from.",
 "The most valuable gifts in life are often the lessons we carry, the doors someone opens, and the belief someone helps us find. I appreciate the privilege of knowing people who inspire growth and possibility."
 ],
 student:[
 "I hope you know how proud I am of every step you are taking toward your future. You are more than an exam result, a grade or a difficult semester. You are a person with tremendous potential, and I cannot wait to see what you become.",
 "Teaching is a privilege because I get to witness people discover what they are capable of. I hope you never lose your curiosity, your courage to ask questions, or your belief in the possibilities ahead of you. Your story is still being written.",
 "Take a moment today to celebrate yourself: the things you learned, the challenges you faced and the times you kept going. Your future is not limited by a difficult day or a single result. I believe in your potential and I'm cheering you on."
 ],
 guest:[
 "Whether we know each other well, have met briefly, or have never met at all, I hope this little corner of Christmas reminds you that kindness is meant to be shared. Thank you for being here. You deserve a moment of joy today.",
 "Maybe this greeting arrived exactly when you needed a little smile. Whatever kind of year you have had, I hope today brings something gentle, beautiful and unexpected. I am glad you stopped by.",
 "We don't have to know each other well to wish each other beautiful things. So today, a little Christmas warmth from my heart to yours. May you feel seen, appreciated and hopeful about what comes next."
 ]
};
const moods={
 joy:{title:"May your laughter be louder than your worries.",wishes:[
 "May Christmas fill your home with laughter, good company and full hearts. In 2027, may the little joys become big memories, and may happiness find you in the most unexpected places.",
 "Here is to silly jokes, full hearts, beautiful surprises and mornings that make you smile for no particular reason. May 2027 bring countless reasons to celebrate."
 ]},
 peace:{title:"May the new year be gentle with you.",wishes:[
 "May this Christmas give you permission to slow down and breathe. May 2027 bring quiet strength, restful nights, peace of mind and the comfort of knowing you don't have to carry everything at once.",
 "May your home be warm, your heart be light and your mind find moments of stillness. In 2027, I wish you a life with more room for rest, connection and the things that bring you peace."
 ]},
 hope:{title:"Beautiful things are still ahead.",wishes:[
 "May Christmas renew your hope. If the year has been difficult, may the next one bring new doors, fresh starts and gentle reminders that your story is far from over. Here's to brighter days in 2027.",
 "May you enter 2027 with a little more faith in the journey and a heart open to beautiful surprises. The future doesn't need to be perfect to be full of wonderful possibilities."
 ]},
 courage:{title:"May you dare to dream even bigger.",wishes:[
 "May 2027 bring the courage to try, the confidence to begin again and the joy of watching hard work bear fruit. I wish you the strength to take the next step, even if the whole path isn't clear yet.",
 "May this Christmas leave you refreshed and ready to take bold steps toward what matters to you. In the new year, may opportunity meet preparation, and may you be proud of how far you go."
 ]},
 love:{title:"May your heart always find a home.",wishes:[
 "May Christmas surround you with people who make you feel safe, cherished and loved. In 2027, may your life be filled with warm conversations, genuine connections and little acts of kindness that mean everything.",
 "May the love you give come back to you in beautiful and unexpected ways. I wish you a 2027 filled with warm hugs, deep friendships, precious time with loved ones and a heart that feels full."
 ]}
};
const stars=[
 "May the door you have been hoping to open finally welcome you.",
 "May you find the courage to begin before you feel completely ready.",
 "May you experience the kind of happiness that doesn't need a special occasion.",
 "May a small act of kindness find its way back to you.",
 "May the new year bring you good company and beautiful new memories.",
 "May your next chapter be softer, brighter and more meaningful than the last.",
 "May an unexpected opportunity make you believe in your dreams again.",
 "May you make time for the people, places and things that bring you peace.",
 "May you celebrate your progress without comparing it to anyone else's.",
 "May 2027 give you many moments that make you stop and say, 'What a blessing!'"
];
let current=null,musicReady=false,playing=false;
function hash(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function greeting(name,rel,mood){const n=(name||"Beautiful soul").trim()||"Beautiful soul";let seed=hash(n.toLowerCase()+"|"+rel+"|"+mood);const r=relations[rel]||relations.guest,m=moods[mood]||moods.joy;return {name:n,title:m.title,message:r[seed%r.length],wish:m.wishes[(seed>>>5)%m.wishes.length],star:seed%stars.length};}
function confetti(){const cont=$("confetti");cont.replaceChildren();if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;for(let i=0;i<65;i++){const dot=document.createElement("b");dot.style.left=Math.random()*100+"%";dot.style.background=["#eac16e","#fff7d0","#d15a77","#8dc89f"][i%4];dot.style.setProperty("--duration",Math.random()*1.7+"s");dot.style.setProperty("--x",(Math.random()-.5)*340+"px");dot.style.setProperty("--rotation",Math.random()*1300+"deg");dot.style.animationDelay=Math.random()*.5+"s";cont.append(dot)}setTimeout(()=>cont.replaceChildren(),4500)}
function showGreeting(e){e.preventDefault();const fd=new FormData(e.currentTarget);current=greeting(String(fd.get("name")||"").trim().slice(0,40),fd.get("relation"),fd.get("mood"));$("cardIntro").textContent="Merry Christmas,";$("cardName").textContent=current.name+"!";$("cardTitle").textContent=current.title;$("cardMessage").textContent=current.message;$("cardWish").textContent=current.wish;$("landing").hidden=true;$("reveal").hidden=false;$("starMessage").hidden=true;document.querySelectorAll(".wish-star").forEach(x=>{x.classList.remove("active");x.setAttribute("aria-pressed","false")});$("downloadStatus").textContent="";window.scrollTo(0,0);$("card").focus({preventScroll:true});confetti()}
$("greetingForm").addEventListener("submit",showGreeting);
document.querySelectorAll(".wish-star").forEach((b,i)=>{b.setAttribute("aria-pressed","false");b.addEventListener("click",()=>{if(!current)return;document.querySelectorAll(".wish-star").forEach(x=>{x.classList.remove("active");x.setAttribute("aria-pressed","false")});b.classList.add("active");b.setAttribute("aria-pressed","true");$("starMessage").textContent=stars[(current.star+i*3)%stars.length];$("starMessage").hidden=false;confetti()})});
$("restartBtn").addEventListener("click",()=>{$("reveal").hidden=true;$("landing").hidden=false;window.scrollTo(0,0);$("name").focus({preventScroll:true})});
const publicURL=location.origin+"/";
$("shareBtn").addEventListener("click",async()=>{const share={title:"A little Christmas magic from Alexander",text:"🎁 A little Christmas surprise for you. Unwrap a greeting made just for you!",url:publicURL};if(navigator.share){try{await navigator.share(share);return}catch(e){if(e.name==="AbortError")return}}location.href="https://wa.me/?text="+encodeURIComponent(share.text+"\n"+share.url)});
function wrapText(ctx,t,max){const lines=[];let line="";for(const w of t.split(/\s+/)){if(ctx.measureText(w).width>max){if(line)lines.push(line);let part="";for(const char of w){if(ctx.measureText(part+char).width>max){lines.push(part);part=char}else part+=char}line=part}else if(ctx.measureText(line+(line?" ":"")+w).width>max&&line){lines.push(line);line=w}else line+=(line?" ":"")+w}if(line)lines.push(line);return lines}
function round(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
async function makeCard(){if(!current)return;await document.fonts.ready;const c=document.createElement("canvas");c.width=1080;c.height=1440;const ctx=c.getContext("2d");const gradient=ctx.createRadialGradient(540,180,40,540,720,1000);gradient.addColorStop(0,"#315b43");gradient.addColorStop(.6,"#123b2b");gradient.addColorStop(1,"#081e18");ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1440);ctx.strokeStyle="#d3ad6b";ctx.lineWidth=3;ctx.strokeRect(30,30,1020,1380);for(let i=0;i<100;i++){let r=hash(current.name+i);let x=40+(r%1000),y=40+((r>>>7)%1370);ctx.fillStyle="rgba(255,222,155,.42)";ctx.beginPath();ctx.arc(x,y,1+(r%3),0,2*Math.PI);ctx.fill()}ctx.textAlign="center";ctx.fillStyle="#f7d798";ctx.font="700 27px Raleway, sans-serif";ctx.fillText("CHRISTMAS DAY • 2026",540,106);ctx.font="700 69px Playfair, Georgia";ctx.fillText("Merry Christmas!",540,201);ctx.fillStyle="#fff0c9";ctx.font="35px Lora, Georgia";ctx.fillText("& a Joyous New Year",540,254);ctx.fillStyle="#fff8ea";round(ctx,67,300,946,1030,30);ctx.strokeStyle="#d2ae76";ctx.lineWidth=2;ctx.strokeRect(84,317,912,996);ctx.fillStyle="#ac7640";ctx.font="36px Georgia";ctx.fillText("✦",540,377);let ns=62;while(ns>25){ctx.font="700 "+ns+"px Playfair, Georgia";if(ctx.measureText(current.name+"!").width<=824)break;ns--}ctx.fillStyle="#284332";ctx.fillText(current.name+"!",540,455);ctx.fillStyle="#982f44";ctx.font="700 31px Playfair, Georgia";const tl=wrapText(ctx,current.title,800);tl.forEach((l,i)=>ctx.fillText(l,540,506+i*38));const top=506+(tl.length-1)*38+66;let font=35,ls1,ls2,lineHeight;do{ctx.font=font+"px Lora, Georgia";ls1=wrapText(ctx,current.message,820);ls2=wrapText(ctx,current.wish,820);lineHeight=font*1.44;if((ls1.length+ls2.length)*lineHeight<=1144-top)break;font--}while(font>=23);ctx.fillStyle="#263c2e";let y=top;for(const line of ls1){ctx.fillText(line,540,y);y+=lineHeight}y+=22;for(const line of ls2){ctx.fillText(line,540,y);y+=lineHeight}ctx.font="25px Lora, Georgia";ctx.fillStyle="#77563a";ctx.fillText("With warmth and love,",540,1202);ctx.font="700 35px Playfair, Georgia";ctx.fillStyle="#284332";ctx.fillText("Alexander Njuguna",540,1250);ctx.font="700 14px Raleway, sans-serif";ctx.fillStyle="#a67a39";ctx.fillText("A LITTLE CHRISTMAS MAGIC",540,1295);ctx.font="700 42px Playfair, Georgia";ctx.fillStyle="#f5d594";ctx.fillText("2027",540,1385);return new Promise(res=>c.toBlob(res,"image/png"))}
$("downloadBtn").addEventListener("click",async()=>{const btn=$("downloadBtn");btn.disabled=true;$("downloadStatus").textContent="Creating your card…";try{const blob=await makeCard();if(!blob)throw new Error("Unable to create card");const f=new File([blob],"Christmas-greeting-from-Alexander.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})&&/iPhone|iPad|Android/i.test(navigator.userAgent)){try{await navigator.share({files:[f],title:"My Christmas greeting"});$("downloadStatus").textContent="Your card is ready to save or share.";return}catch(e){if(e.name==="AbortError")return}}
const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),4000);$("downloadStatus").textContent="Your personalized card is ready."}catch(e){$("downloadStatus").textContent="Unable to save this time. You can screenshot your greeting instead."}finally{btn.disabled=false}});
function setMusic(){const audio=$("music");audio.src="christmas-magic.mp3";audio.volume=.38;$("soundBtn").hidden=false;musicReady=true;$("soundBtn").setAttribute("aria-pressed","false")}
$("soundBtn").addEventListener("click",async()=>{if(!musicReady)return;const a=$("music");if(playing){a.pause();playing=false}else{try{await a.play();playing=true}catch{playing=false}}$("soundBtn").setAttribute("aria-pressed",String(playing));$("soundText").textContent=playing?"Music on":"Music off";$("soundBtn").setAttribute("aria-label",playing?"Pause Christmas music":"Play Christmas music")});
setMusic();
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){const snow=$("snow");for(let i=0;i<32;i++){const p=document.createElement("i");p.style.left=(i*73%100)+"%";p.style.width=p.style.height=(2+i%4)+"px";p.style.animationDuration=(9+i%13)+"s";p.style.animationDelay=(-i*1.3)+"s";snow.append(p)}}
