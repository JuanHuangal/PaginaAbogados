

setTimeout(() => {
  document.querySelectorAll('.textrun').forEach(el => {
    let count = 0;
    const target = +el.getAttribute('data-target');
    const timer = setInterval(() => {
      el.textContent = (count += target/80) >= target 
        ? (clearInterval(timer), target) 
        : Math.floor(count);
    }, 20);
  });
},1 ); 

