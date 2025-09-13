
// Small helper for mobile: scroll to section from hash links (if used)
document.addEventListener('DOMContentLoaded', function(){
  if(location.hash){
    var el = document.querySelector(location.hash);
    if(el) el.scrollIntoView({behavior:'smooth'});
  }
});
