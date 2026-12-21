'use strict';
const form=document.getElementById('send'), statusBox=document.getElementById('result'),
  again=document.getElementById('again'), go=document.getElementById('go'),
  topic=document.getElementById('topic'), message=document.getElementById('body');
const selected=new URLSearchParams(location.search).get('topic');
const active=/^https:\/\/formspree\.io\/f\/[a-z0-9]{5,32}$/i.test(form.action);
const preview='Preview only. Message delivery is not connected yet.';
function promptTopic(){
  message.placeholder=['How can we help?', 'What happened? Include the level and device if useful.', 'What went wrong with the Ocean Pack? Leave out payment details.', 'Describe the ad, what concerned you and roughly when it appeared.', 'What would you like to see in Ripple?', 'What would you like to ask about your data?'][topic.selectedIndex];
}
function initialise(){
  form.reset();form.hidden=false;again.hidden=true;
  topic.selectedIndex=selected==='ad'?3:selected==='privacy'?5:0;
  promptTopic();message.setCustomValidity('');
  statusBox.className='';statusBox.textContent=active?'':preview;
  go.disabled=!active;
}
topic.onchange=promptTopic;
message.oninput=()=>message.setCustomValidity('');
again.onclick=()=>{initialise();topic.focus()};
let sending=false;
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!active||sending||form.hidden)return;
  message.setCustomValidity(message.value.trim()?'':'Enter a message.');
  if(!form.reportValidity())return;
  sending=true;go.disabled=true;statusBox.textContent='Sending…';
  const payload=new FormData(form);
  form.elements[0].disabled=true;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{
    const response=await fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:payload,signal:controller.signal,credentials:'omit',redirect:'error'});
    const result=await response.json();
    if(!response.ok||!result||result.ok===false||result.error||result.errors?.length){
      statusBox.textContent='Your message was not accepted. Check your entries and try again later.';return;
    }
    form.reset();form.hidden=true;again.hidden=false;
    statusBox.textContent='Message submitted. Thanks for getting in touch with AQ Game Studio.';
    statusBox.className='success';statusBox.focus();
  }catch{
    statusBox.textContent='We couldn’t confirm delivery. Your text is still here. Check your connection before retrying.';
  }finally{
    clearTimeout(timer);sending=false;form.elements[0].disabled=false;go.disabled=false;
  }
});
initialise();form.elements[0].disabled=false;
