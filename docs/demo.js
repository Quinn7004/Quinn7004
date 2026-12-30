const $=s=>document.getElementById(s),seed=['3 月 6 日，项目组召开启动会，确认各部门的联系人和交付时间。随后，项目组向各部门发送资料收集清单。','4 月，项目组完成员工访谈，汇总了工时、培训和职业健康方面的意见。','5 月，管理层审阅报告草稿，并要求进一步核对数据来源。'],titles=['报告编制安排','员工沟通','报告审阅'],pg=[6,12,36],spec=[['召开启动会','启动会通知或会议纪要'],['资料收集清单','资料清单或发送记录'],['员工访谈','访谈记录'],['董事会审议通过','董事会决议或会议纪要']];
let text,active=0,zip;
function show(i){active=i;$('num').textContent='年度可持续发展报告　/　模拟材料　P.'+pg[i];$('title').textContent=titles[i];$('txt').value=text[i];[...$('tabs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
pg.forEach((p,i)=>{let b=document.createElement('button');b.textContent='P.'+p;b.onclick=()=>show(i);$('tabs').append(b)})
function image(i,key){
let c=document.createElement('canvas');c.width=960;c.height=580;let g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,960,580);g.fillStyle='#234985';g.font='24px sans-serif';g.fillText('年度可持续发展报告    /    模拟材料                                     P.'+pg[i],50,65);g.font='bold 36px sans-serif';g.fillText(titles[i],50,137);g.font='27px sans-serif';let start=text[i].indexOf(key);
[...text[i]].forEach((ch,j)=>{let x=50+j%30*28,y=216+Math.floor(j/30)*55;if(j>=start&&j<start+key.length){g.fillStyle='#ffe09c';g.fillRect(x,y-29,28,40)}g.fillStyle='#212c3f';g.fillText(ch,x,y)});return c.toDataURL()}
function render(run){
zip=run?new JSZip():null;$('rows').replaceChildren();let count=0,index='评估问题,状态,文件路径\r\n';
spec.forEach(([key,need],j)=>{let dir='0'+(j+1)+'_'+key,i=run?text.findIndex(t=>t.includes(key)):-1,ok=i>=0,src=ok?image(i,key):'',file=dir+'/'+(ok?'P'+pg[i]+'_'+key+'.png':'待补材料.txt'),description=ok?'关键词匹配，仍需人工核对。':'未匹配到“'+key+'”。请补充'+need+'。';
if(ok)count++;if(run){index+=key+','+(ok?'待复核':'待补')+','+file+'\r\n';if(ok)zip.file(file,src.split(',')[1],{base64:true});else zip.file(file,description)}
let b=document.createElement('button');b.className='row';b.textContent='0'+(j+1)+'　'+key;let s=document.createElement('span');s.textContent=!run?'待匹配':ok?'P.'+pg[i]+' 查看图片 ↗':'待补材料 ↗';s.className=run?(ok?'good':'bad'):'';b.append(s);b.onclick=()=>{let img=document.querySelector('dialog img');img.hidden=!ok;if(ok)img.src=src;$('name').textContent=dir;$('detail').textContent=run?file+'\n'+description:'需要查找：'+need;document.querySelector('dialog').showModal()};$('rows').append(b)});
if(run)zip.file('总目录.csv','\ufeff'+index);$('status').textContent=run?count+' 张图片 · '+(4-count)+' 项待补':'3 页报告 · 4 项问题';$('download').disabled=!run}
$('txt').oninput=e=>{text[active]=e.target.value;render(false)};
$('run').onclick=()=>{render(true);if(innerWidth<760)$('result').scrollIntoView({block:'center'})};
$('download').onclick=async()=>{let a=document.createElement('a');a.href=URL.createObjectURL(await zip.generateAsync({type:'blob'}));a.download='报告佐证_演示.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
$('reset').onclick=()=>{text=seed.slice();show(0);render(false)};$('reset').click()
