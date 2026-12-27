(()=>{
const modal=document.querySelector('#mini'),log=modal.querySelector('.conversation'),intro=log.firstElementChild,form=modal.querySelector('form'),input=form.querySelector('input')
let pending
function say(text,style=''){
 const p=document.createElement('p');p.textContent=text;p.className=style;log.append(p);log.scrollTop=log.scrollHeight;return p
}
document.querySelector('.friend').onclick=()=>{modal.showModal();modal.dataset.pose='nod';input.focus()}
modal.querySelector('.head button').onclick=()=>modal.close()
modal.onclose=()=>{pending?.abort();pending=null;log.replaceChildren(intro);form.reset();form.querySelector('button').disabled=false}
form.onsubmit=e=>{e.preventDefault();ask(input.value.trim())}
function option(label,query){
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>ask(query);modal.querySelector('.ideas').append(b)
}
option('GraphQL','How has he used GraphQL?')
option('YBuy','How does YBuy work?')
option('Relocation','Is he open to relocation?')
function answer(q){
 const items=[['graphql','Yashwanth designed and implemented an authorisation co-processor in Apollo Federation.','federation.html'],['ybuy','YBuy ranks products using application-controlled scoring.','ybuy.html'],['relocat','Yashwanth is based in Manama and open to relocation in Europe.','#contact']]
 const item=items.find(a=>q.toLowerCase().includes(a[0]))
 return item?{text:item[1],source:{url:item[2],label:'Read more'}}:{text:'I don’t have a verified answer. Try a topic below.'}
}
async function ask(question){
 if(!question||pending)return
 input.value='';say(question,'ask');const reply=say('Looking through the portfolio…')
 const request=pending=new AbortController()
 form.querySelector('button').disabled=true;modal.dataset.pose='think'
 try{
 const result=await answer(question,request.signal)
 if(pending!==request)return
 reply.textContent=result.text
 if(result.source){const a=document.createElement('a');a.href=result.source.url;a.textContent=result.source.label+' ↗';a.onclick=()=>modal.close();reply.append(a)}
 const small=document.createElement('small');small.textContent=result.ai?'AI · based on published work':'Portfolio FAQ';reply.append(document.createElement('br'),small)
 if(result.retry){const retry=document.createElement('button');retry.textContent='Retry AI';retry.onclick=()=>ask(question);reply.append(' ',retry)}
 modal.dataset.pose='talk';log.scrollTop=log.scrollHeight
 }finally{if(pending===request){pending=null;form.querySelector('button').disabled=false;input.focus()}}
}
})()
