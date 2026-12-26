// The level unlocks an accessory. No local usage information is processed here.
function pixelLook(level){
  const tier=Math.floor(level/5), count=level%5;
  const jewels=[
    ['골드','#ffcb34','#ff9b18','#ff6543'],['사파이어','#7fd7ff','#4385e6','#183591'],
    ['자수정','#d7a4ff','#9754f4','#6425a0'],['루비','#ff9381','#ec4f45','#a81727'],
    ['에메랄드','#65eabb','#13bb85','#066448']
  ];
  const [stone,light,dark,gem]=jewels[Math.max(0,tier-5)%jewels.length];
  const names=['새싹','꽃','별','유성','행성',stone+' 왕관'];
  const name=names[Math.min(tier,5)];
  const star='<path fill="#ffc729" stroke="#ce6214" stroke-width="3" stroke-linejoin="round" d="M44 3 54 23 77 26 60 42 65 63 44 53 24 63 28 42 11 26 34 23Z"/><path d="m33 31 7-1 4-9" stroke="#fff6b2" stroke-width="5" fill="none"/>';
  let art;
  if(tier===0)art='<path d="M43 64V37" stroke="#27804c" stroke-width="6"/><path fill="#62cc67" stroke="#27804c" stroke-width="3" d="M43 44Q4 47 6 13Q41 11 43 44Q43 9 81 6Q80 41 43 44"/>';
  else if(tier===1)art='<path d="M45 66V39" stroke="#27804c" stroke-width="5"/><path fill="#70c45d" d="M44 63Q45 43 71 41Q68 64 44 63"/>'+[0,72,144,216,288].map(n=>'<circle cx="44" cy="15" r="14" fill="#ff8667" transform="rotate('+n+' 44 29)"/>').join('')+'<circle cx="44" cy="29" r="12" fill="#ffdf53"/>';
  else if(tier===2)art=star;
  else if(tier===3)art='<path fill="#fa6c33" d="M0 2L80 24L74 60L15 46L32 38Z"/><g transform="translate(23 10)scale(.78)">'+star+'</g>';
  else if(tier===4)art='<circle cx="44" cy="34" r="27" fill="#8c73ef"/><ellipse cx="44" cy="34" rx="43" ry="10" transform="rotate(-24 44 34)" stroke="#ffbf33" stroke-width="6" fill="none"/><circle cx="33" cy="23" r="5" fill="white"/>';
  else art='<path d="M11 55V41H7V15H16V22H23V29H30V21H36V11H40V4H49V11H54V21H60V29H67V22H74V15H82V41H78V55H73V62H16V55Z" fill="'+dark+'" stroke="#732f13" stroke-width="4" stroke-linejoin="round"/><path d="M10 18H14V25H21V32H32V24H39V14H43V7H46V14H51V24H57V32H70V25H76V18H79V38H75V49H14V38H10Z" fill="'+light+'"/><path d="M16 51H73V56H16ZM13 29H17V43H13Z" fill="#fff4ac"/><path fill="'+gem+'" d="M40 27H49V32H54V41H49V46H40V41H35V32H40Z"/><path fill="white" d="M40 31H45V36H40Z"/>';
  const shine=[[-4,8],[88,47],[-7,46],[86,6]].slice(0,count).map(([x,y])=>'<path transform="translate('+x+' '+y+')" fill="'+dark+'" d="M-2-6H2V-2H6V2H2V6H-2V2H-6V-2H-2Z"/>').join('');
  return {name,art:art+shine,count};
}
if(typeof module!=='undefined')module.exports=pixelLook;
