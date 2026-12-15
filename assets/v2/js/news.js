(function(){
  var forms=document.querySelectorAll('form[data-nl]');
  var EM=/^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
  Array.prototype.forEach.call(forms,function(f){
    var btn=f.querySelector('button[type=submit]'),msg=f.querySelector('.nl-msg'),em=f.elements.email;
    em.addEventListener('input',function(){em.closest('.nl-f').classList.remove('bad');});
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var email=em.value.trim();
      if(!EM.test(email)){em.closest('.nl-f').classList.add('bad');msg.textContent='That email address doesn’t look quite right.';em.focus();return;}
      btn.disabled=true;msg.textContent='';
      var name=f.elements.name.value.trim();
      fetch('/api/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
        name:name,email:email,site:f.elements.site?f.elements.site.value.trim():'',company:f.elements.company.value,page:f.getAttribute('data-page')||location.pathname
      })}).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});}).then(function(res){
        if(!res.ok){btn.disabled=false;msg.textContent=res.j&&res.j.error==='busy'?'Too many tries in a row. Give it a minute and try again.':(res.j&&res.j.error==='email'?'That email address doesn’t look quite right.':'Something went wrong on our side. Please try again in a moment.');return;}
        var hi=name?('Thanks, '+name+'. '):'Thanks. ';
        msg.textContent=res.j.again?hi+'You’re already on the list, and your details are updated.':(res.j.confirm?hi+'Check your inbox for a confirm link, then you’re on the list.':hi+'You’re on the list. The next issue of Groundwork will come to '+email+'.');
        f.classList.add('done');
      }).catch(function(){btn.disabled=false;msg.textContent='Couldn’t reach us just now. Check your connection and try again.';});
    });
  });
})();
