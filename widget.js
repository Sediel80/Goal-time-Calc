/*! Goal Time Calc — widget.js (dark-only) */
(function(){
  function ready(fn){ if(document.readyState!=="loading") fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function(){
    document.querySelectorAll('.gtc-widget').forEach(function(el){
      var goal = el.getAttribute('data-goal')||'1000000';
      var start = el.getAttribute('data-start')||'0';
      var monthly = el.getAttribute('data-monthly')||'800';
      var rate = el.getAttribute('data-rate')||'7';
      var infl = el.getAttribute('data-infl')||'3';
      var inflOn = el.getAttribute('data-inflon')||'0';
      var url = 'https://goaltimecalc.com/how-long-to-save-1-million?goal='+encodeURIComponent(goal)+'&start='+encodeURIComponent(start)+'&monthly='+encodeURIComponent(monthly)+'&rate='+encodeURIComponent(rate)+'&infl='+encodeURIComponent(infl)+'&inflOn='+encodeURIComponent(inflOn);
      var iframe = document.createElement('iframe');
      iframe.src = url; iframe.title = 'How Long to Save $1,000,000?'; iframe.loading = 'lazy';
      iframe.style.border = '0'; iframe.style.width = '100%'; iframe.style.display = 'block';
      iframe.style.maxWidth = el.getAttribute('data-maxwidth')||'800px'; iframe.height = el.getAttribute('data-height')||'700';
      el.appendChild(iframe);
    });
  });
})();