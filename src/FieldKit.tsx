import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { BoardArt, Icon, Stone, buttonBase, clay as clayButton, glyphs, parchment } from './App'
import type { StoneColor } from './App'
import { MobileScreens, Stars, SwitchRow } from './MobileScreens'

const ink='#3e3831', paper='#f3ecdd', cream='#fffcf4', clay='#cf6f44', gold='#ffd166'
function Label({x,y,children,fill=ink,size=18}:{x:number;y:number;children:ReactNode;fill?:string;size?:number}) {
  return <text x={x} y={y} fill={fill} textAnchor="middle" fontSize={size} fontFamily="system-ui, sans-serif" fontWeight="650">{children}</text>
}
function Glyph({name,x=0,y=0,size=26,color=ink,filled=false}:{name:string;x?:number;y?:number;size?:number;color?:string;filled?:boolean}) {
  return <path d={glyphs[name]} transform={`translate(${x-size/2} ${y-size/2}) scale(${size/24})`} stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill={filled?color:'none'}/>
}
function Sheet({title,description,id,width=960,height=540,background=paper,children}:{title:string;description:string;id:string;width?:number;height?:number;background?:string;children:ReactNode}) {
  const ref=useRef<SVGSVGElement>(null)
  function download() {
    if(!ref.current)return
    const data=new XMLSerializer().serializeToString(ref.current)
    const url=URL.createObjectURL(new Blob([data],{type:'image/svg+xml;charset=utf-8'}))
    const link=document.createElement('a');link.href=url;link.download=`tant-fant-${id}.svg`;link.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  return <article className="min-w-0 overflow-hidden rounded-2xl border border-[#d5bea0] bg-[#fff8eb] shadow-[0_3px_0_#dbc4a6]">
    <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" role="img" aria-label={title}><rect width={width} height={height} fill={background}/>{children}</svg>
    <div className="flex flex-wrap items-center justify-between gap-2 p-4"><div><h2 className="font-display text-xl font-bold">{title}</h2><p className="mt-0.5 text-sm text-[#684c3c]">{description}</p></div><button onClick={download} aria-label={`Download ${title} SVG`} className="min-h-11 rounded-full border border-[#bf9678] bg-[#f0e0c8] px-3 text-sm font-bold hover:bg-[#e9d1ad]">Download SVG</button></div>
  </article>
}

const indicators=['Selected piece','Slide target','Place target','Flying target','Capture target','Protected mill','Last move','Forbidden opening','Winning mill','Pebble confetti']
const icons=['back','cross','pause','play','restart','undo','home','settings','person','help','map','sound','haptics','rotate','trash','share','lock','trophy','shield','target','sparkle']
const iconLabels=['Back','Close','Pause','Play','Restart','Undo','Home','Settings','Profile','Rules','Campaign','Sound','Haptics','Rotate','Trash','Share','Lock','Trophy','Shield','Capture','Sparkle']
const stages=['Unlocked','Completed','Next to play','Boss','Puzzle','Locked']
const palette=[['Terracotta',clay],['Sunlit dirt','#e08a5f'],['Deep clay','#b35430'],['Chalk',cream],['Parchment',paper],['Charcoal',ink],['Red pebble','#ef5b45'],['Green pebble','#43b06a'],['Warm gold',gold]]
const categories=[
  ['Screens','grid','Mobile screens','Eight portrait layouts, from the home menu to the end of a match.'],
  ['Components','settings','UI components','Try the touch controls, board skins, and campaign states.'],
  ['Foundations','sparkle','Design foundations','Color, type, spacing, and touch targets for the courtyard style.'],
  ['Assets','map','Downloadable assets','PNG textures and SVG sheets ready to use in your game.']
] as const

export function FieldKit({skins,tags}:{skins:string[][];tags:string[][]}) {
  const [category,setCategory]=useState(0)
  return <>
    <section className="overflow-hidden border-b border-[#8e462f] bg-[#a85131] bg-[linear-gradient(100deg,#61260fc2,#5d2c176b),url(/courtyard.png)] bg-cover bg-center text-chalk">
      <div className="relative mx-auto flex max-w-[1190px] items-center justify-between px-5 py-9 sm:px-10 sm:py-11">
        <div className="relative z-10 max-w-[600px]">
          <p className="flex items-center gap-2 text-sm font-extrabold tracking-[.14em] text-[#ffe2a1]"><Icon name="sparkle" size={17}/> MOBILE GAME DESIGN SYSTEM</p>
          <h1 className="mt-2 font-display text-[clamp(2.65rem,7vw,5.2rem)] leading-[1.05] font-black tracking-[-.056em] text-[#fff4db]">Tant Fant <span className="whitespace-nowrap text-[#ffdd9a]">UI Kit</span></h1>
          <p className="mt-3 max-w-[440px] text-base leading-6 text-[#fff5e1]">Portrait screens, tactile controls, and chalk-drawn assets for a Morris game on mobile.</p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-sm font-bold text-[#ffedcb]"><span className="rounded-full border border-[#ffe7b5]/50 bg-[#462411]/40 px-3 py-1.5">390 × 844 reference</span><span className="rounded-full border border-[#ffe7b5]/50 bg-[#462411]/40 px-3 py-1.5">8 mobile screens</span></div>
        </div>
        <div className="pointer-events-none absolute top-[50%] -right-2 hidden w-[330px] -translate-y-1/2 -rotate-[12deg] opacity-85 md:block lg:right-9 lg:w-[385px]" aria-hidden="true">
          <BoardArt hero/>
          <svg viewBox="0 0 90 66" className="absolute -bottom-3 left-4 w-[90px] rotate-[14deg]"><Stone tone="red" x={20} y={26} size={14} angle={14}/><Stone tone="green" x={52} y={45} size={13} angle={-18}/><path d="m64 20 20-10 3 6-21 10z" fill="#f4dab5"/></svg>
        </div>
      </div>
    </section>
    <div className="border-b border-[#d5bea1] bg-[#fbf4e6]">
      <nav aria-label="UI kit sections" className="mx-auto grid max-w-[1190px] grid-cols-2 gap-1 px-5 py-2 sm:flex sm:gap-3 sm:px-10">
        {categories.map(([label,icon],i)=><button key={label} onClick={()=>setCategory(i)} aria-pressed={category===i} className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-xl border px-2 text-sm font-extrabold sm:px-4 ${category===i?'border-[#773621] bg-[#8a422d] text-chalk shadow-[0_2px_0_#673122]':'border-transparent text-[#634638] hover:bg-[#ebdac0]'}`}><Icon name={icon} size={17}/>{label}</button>)}
      </nav>
    </div>
    <section aria-labelledby="kit-category" className="mx-auto w-full max-w-[1190px] px-5 pt-6 pb-10 sm:px-10 sm:pt-8 sm:pb-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div><p className="mb-1 text-sm font-extrabold tracking-[.12em] text-[#8a452e]">0{category+1} / {categories[category][0].toUpperCase()}</p><h2 id="kit-category" className="font-display text-[clamp(1.9rem,5vw,2.65rem)] leading-tight font-black tracking-tight">{categories[category][2]}</h2><p className="mt-1 text-sm leading-6 text-[#654b3d] sm:text-base">{categories[category][3]}</p></div>
        {category===0&&<span className="hidden items-center gap-1.5 rounded-full border border-[#d5bb9a] bg-[#eddfc6] px-3 py-1.5 text-sm font-bold text-[#6b4938] sm:inline-flex"><Icon name="haptics" size={16}/> Portrait layouts</span>}
      </div>
      {category===0&&<MobileScreens/>}
      {category===1&&<ComponentLibrary skins={skins} tags={tags}/>}
      {category===2&&<Foundations/>}
      {category===3&&<AssetGallery skins={skins} tags={tags}/>}
    </section>
  </>
}

function Specimen({title,detail,children}:{title:string;detail:string;children:ReactNode}) {
  return <article className="min-w-0 rounded-2xl border border-[#d5bea0] bg-[#fff8eb] p-4 shadow-[0_3px_0_#ddc6a9] sm:p-5">
    <h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-1 text-sm text-[#654b3d]">{detail}</p>
    <div className="mt-4">{children}</div>
  </article>
}

function ComponentLibrary({skins,tags}:{skins:string[][];tags:string[][]}) {
  const [switches,setSwitches]=useState([true,false,true]), [chapter,setChapter]=useState(0), [skin,setSkin]=useState(0), [rating,setRating]=useState(2), [buttonState,setButtonState]=useState('Default'), [lastButton,setLastButton]=useState('')
  return <div className="grid items-start gap-5 md:grid-cols-2">
    <Specimen title="Action buttons" detail="Primary, secondary, destructive, and text actions.">
      <div className="mb-4 flex flex-wrap gap-1">{['Default','Pressed','Disabled'].map(state=><button key={state} aria-pressed={state===buttonState} onClick={()=>{setButtonState(state);setLastButton('')}} className={`min-h-11 rounded-lg px-3 text-sm font-bold ${state===buttonState?'bg-ink text-chalk':'bg-[#ebddc6]'}`}>{state}</button>)}</div>
      <div className="grid grid-cols-2 gap-3">{['Play Stage','Retry','Discard','Back to home'].map((label,i)=><button key={label} disabled={buttonState==='Disabled'} onClick={()=>setLastButton(`${label} pressed`)} className={`${buttonBase} ${[clayButton,parchment,'border border-[#79271c] bg-[#9e3023] text-chalk shadow-[0_3px_0_#75281d]','text-[#774633] underline'][i]} ${buttonState==='Pressed'?'translate-y-[2px] shadow-none!':''}`}>{label}</button>)}</div>
      <p className="mt-3 min-h-5 text-sm font-semibold text-[#674b3d]" role="status">{lastButton}</p>
    </Specimen>
    <Specimen title="Settings switches" detail="On and off states with a cream pebble thumb.">
      {['Sound','Haptics','Coordinates (a–g, 1–7)'].map((label,i)=><SwitchRow key={label} label={label} checked={switches[i]} onChange={()=>setSwitches(v=>v.map((checked,j)=>j===i?!checked:checked))}/>)}
    </Specimen>
    <Specimen title="Campaign progression" detail="Chapter selection, star ratings, meter, and stage treatments.">
      <div className="grid grid-cols-5 gap-1">{[1,2,3,4,5].map((n,i)=><button key={n} aria-pressed={chapter===i} onClick={()=>setChapter(i)} className={`min-h-11 rounded-lg text-sm font-extrabold ${chapter===i?'bg-ink text-chalk':'bg-[#ecdfc8]'}`}>Ch {n}</button>)}</div>
      <div className="mt-3 grid grid-cols-2 gap-2">{['Completed','Next to play','Puzzle','Locked'].map((label,i)=><div key={label} className={`rounded-xl border p-2.5 text-sm font-bold ${['border-[#a5ad89] bg-[#e1e8ce]','border-[#a75b41] bg-[#f3cab4]','border-[#c6a37a] bg-[#f5e1b9]','border-[#c7b69e] bg-[#e8dfd0]'][i]}`}><span className="flex items-center justify-between gap-1">Stage {chapter*6+i+1}<Icon name={['check','play','sparkle','lock'][i]} size={17}/></span><p className="mt-1">{label}</p></div>)}</div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><label className="text-sm font-bold">Star rating <select className="ml-2 min-h-11 rounded-lg border border-[#c5a587] bg-paper px-2" value={rating} onChange={e=>setRating(Number(e.target.value))}>{[0,1,2,3].map(n=><option key={n} value={n}>{n}/3</option>)}</select></label><Stars rating={rating} size={24}/></div>
      <progress aria-label="Example star progress" value={rating} max={3} className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#e2ceb4] [&::-webkit-progress-bar]:bg-[#e2ceb4] [&::-webkit-progress-value]:bg-[#a64e33] [&::-moz-progress-bar]:bg-[#a64e33]"/>
    </Specimen>
    <Specimen title="Board skins" detail="Change the swatch to preview the chalk contrast.">
      <div className="grid grid-cols-2 gap-2">{skins.map(([label,color],i)=><button key={label} aria-pressed={i===skin} onClick={()=>setSkin(i)} className={`flex min-h-11 items-center gap-2 rounded-lg border px-2 text-left text-sm font-bold ${i===skin?'border-[#8d583e] bg-[#ecd5b7]':'border-[#ddc7aa]'}`}><span style={{background:color}} className="size-4 shrink-0 rounded-full"/>{label}</button>)}</div>
      <div className="mt-3 grid h-48 place-items-center overflow-hidden rounded-xl bg-cover bg-center" style={{backgroundColor:skins[skin][1],backgroundImage:skin===0?'linear-gradient(#4b211240,#4b211240),url(/courtyard.png)':undefined}}><div className="w-44"><BoardArt hero/></div></div>
    </Specimen>
    <Specimen title="Rule badges" detail="Icon and text pairs for match variants and HUD status."><div className="flex flex-wrap gap-2">{tags.map(([icon,label])=><span key={label} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#cfb491] bg-[#f1e3cd] px-2.5 text-sm font-bold"><Icon name={icon} size={17}/>{label}</span>)}</div></Specimen>
  </div>
}

function Foundations() {
  const tokens={colors:Object.fromEntries(palette.map(([name,value])=>[name.toLowerCase().replaceAll(' ','-'),value])),fontFamilies:{display:'Fraunces',body:'DM Sans',accent:'Kalam'},spacing:[4,8,12,16,24,32],minimumTouchTarget:44,mobileReference:{width:390,height:844}}
  return <div className="grid gap-5 md:grid-cols-2">
    <div className="md:col-span-2"><Specimen title="Courtyard palette" detail="Use deep clay or charcoal for text against bright color and parchment."><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{palette.map(([name,color])=><div key={name} className="overflow-hidden rounded-xl border border-[#d8bea2]"><div className="h-12" style={{background:color}}/><div className="p-2 text-sm"><p className="font-extrabold">{name}</p><p className="font-mono text-[#674b3d]">{color.toUpperCase()}</p></div></div>)}</div></Specimen></div>
    <Specimen title="Typography" detail="Rounded display type, readable UI text, and handwritten accents."><div className="grid gap-3"><p className="font-display text-4xl font-extrabold">Fraunces</p><p className="text-xl font-bold">DM Sans · Menus and labels</p><p className="font-chalk text-2xl font-bold">Kalam · Chalk accents</p></div></Specimen>
    <Specimen title="Mobile layout" detail="Use a 390 × 844 portrait frame as a reference, not a fixed viewport."><ul className="grid gap-2 text-sm"><li><strong>44 px</strong> minimum for standard touch targets</li><li><strong>14 px</strong> minimum for body copy and controls</li><li><strong>4, 8, 12, 16, 24, 32 px</strong> spacing scale</li></ul><a className={`${buttonBase} ${parchment} mt-4`} href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(tokens,null,2))}`} download="tant-fant-tokens.json">Download tokens</a></Specimen>
  </div>
}

function AssetGallery({skins,tags}:{skins:string[][];tags:string[][]}) {
  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      <article className="overflow-hidden rounded-2xl border border-[#d5bea0] bg-[#fff8eb] shadow-[0_3px_0_#dbc4a6]">
        <div role="img" aria-label="Sun-warmed dirt and neem-leaf shadows" className="aspect-video bg-[#b35430] bg-[url('/courtyard.png')] bg-cover bg-center"/>
        <div className="flex flex-wrap items-center justify-between gap-2 p-4"><div><h2 className="font-display text-xl font-bold">Courtyard Texture</h2><p className="text-sm text-[#684c3c]">Terracotta dirt and dappled neem shadows.</p></div><a className="inline-flex min-h-11 items-center rounded-full border border-[#bf9678] bg-[#f0e0c8] px-3 text-sm font-bold" href="/courtyard.png" download>Download PNG</a></div>
      </article>
      <Sheet title="Parchment & Edge Props" description="Warm paper, chalk fragments, pebbles and twigs." id="edge-props">
        {Array.from({length:95},(_,i)=><circle key={i} cx={(i*167)%960} cy={(i*113)%540} r={i%4===0?2:1} fill="#8b715d" opacity=".17"/>)}
        <path d="M45 103q94-62 184-47M40 110q99-49 170-51M755 505q66-12 154-52M769 507q56-8 135-41" fill="none" stroke="#b2977d" opacity=".32" strokeWidth="3"/>
        <path d="m601 479 90-29 7 19-91 28z" fill="#e3b654" stroke="#b08b46" strokeWidth="2"/><path d="m732 456 75-49 13 18-77 49z" fill={cream} stroke="#bda78e" strokeWidth="2"/>
        <path d="m785 511 92-24 36-31m-39 32 24 7" fill="none" stroke="#8c694b" strokeWidth="5" strokeLinecap="round"/>
        <Stone tone="dark" x={130} y={448} size={24} angle={19}/><Stone tone="ivory" x={195} y={480} size={17} angle={-26}/><Stone tone="ivory" x={91} y={482} size={9} angle={15}/>
      </Sheet>
      <Sheet title="Pebbles & Cows" id="pebbles" description="A 4 × 3 grid with engraved marks and lifted states." height={960} background="#8a8a8a">
        {(['red','green','dark'] as StoneColor[]).flatMap((tone,row)=>Array.from({length:4},(_,i)=>{
          const x=120+240*i,y=160+320*row,hover=i===3&&row<2
          return <g key={`${row}-${i}`}>{hover&&<ellipse cx={x+6} cy={y+48} rx="59" ry="22" fill="#2a2420" opacity=".34"/>}<Stone tone={row===2&&i>=2?'ivory':tone} x={x} y={y-(hover?27:0)} size={[67,63,70,68][i]} angle={[-12,15,-24,8][i]}/></g>
        }))}
      </Sheet>
      <Sheet title="Board Marks & Effects" id="board-marks" description="Ten chalk states, from selection to the winning mill." background="#ac5738">
        {indicators.map((label,i)=>{
          const x=96+(i%5)*192,y=123+Math.floor(i/5)*250
          return <g key={label} transform={`translate(${x} ${y})`}>
            {i<8&&<circle r="35" stroke={i===0||i===3||i===5?gold:i===4?'#ffaf8b':cream} strokeWidth={i===1?4:3} strokeDasharray={[2,3,6,7].includes(i)?'6 5':undefined} fill={i===1?'#f4d79d':'none'}/>}
            {i===0&&<circle r="43" fill="none" stroke={cream} strokeWidth="2"/>}
            {i===3&&<path d="M-54 10q12-3 17-13m-21 3 15-10m82 23 15-9" stroke={gold} strokeWidth="2" fill="none"/>}
            {i===4&&<Glyph name="target" size={82} color={gold}/>}
            {i===5&&<><Stone tone="dark" size={27}/><Glyph name="shield" x={28} y={28} size={28} color={gold} filled/></>}
            {i===7&&<Glyph name="cross" size={45} color={cream}/>}
            {i===8&&<><path d="M-69 4Q-3-10 69 2" fill="none" stroke={gold} strokeWidth="12" strokeLinecap="round" opacity=".42"/><path d="M-65 3Q-2-8 65 1" fill="none" stroke={cream} strokeWidth="3" strokeLinecap="round"/></>}
            {i>=8&&Array.from({length:i===8?23:18},(_,j)=><ellipse key={j} cx={Math.sin(j*12)*62} cy={Math.cos(j*7)*36} rx={j%3+1} ry={j%2+1} fill={[gold,cream,'#eb674d','#64aa73'][j%4]}/>)}
            <Label x={0} y={88} fill={cream}>{label}</Label>
          </g>
        })}
      </Sheet>
      <Sheet title="Progression & Ratings" id="progression" description="Stars, campaign nodes, meters and metric chips.">
        {[0,1,2,3].map((rating,i)=><g key={i}>{[1,2,3].map((star,j)=><Glyph key={star} name="star" x={72+i*218+j*44} y={63} size={34} color={star<=rating?'#a4612c':'#9c8066'} filled={star<=rating}/>)}<Label x={116+i*218} y={108}>{rating}/3</Label></g>)}
        {[0,40,100].map((n,i)=><g key={n}><rect x={40+i*310} y={140} width="260" height="23" rx="11" fill="#dbc3a5"/>{n>0&&<rect x={40+i*310} y={140} width={260*n/100} height="23" rx="11" fill="#a45436"/>}<Label x={170+i*310} y={184}>{n}%</Label></g>)}
        {stages.map((s,i)=>{const x=58+(i%3)*292,y=212+Math.floor(i/3)*101;return <g key={s}><rect x={x} y={y} width="260" height="83" rx="15" fill={['#fffaed','#d8e4c8','#f0c0a5','#f4d59b','#fff5dc','#ded4c3'][i]} stroke="#ad8b6c" strokeWidth="2"/><Glyph name={['map','star','play','trophy','sparkle','lock'][i]} x={x+34} y={y+41}/><Label x={x+144} y={y+48}>{s}</Label></g>})}
        {['Streak: 3 / 5 best','Move 14','Clock: 7','d1-d2xf6','42 / 90 ★'].map((s,i)=><g key={s}><rect x={18+i*188} y={461} width="170" height="43" rx="21" fill="#e4d0b3"/><Label x={103+i*188} y={488} size={16}>{s}</Label></g>)}
      </Sheet>
      <Sheet title="Controls & Board Skins" id="controls" description="Tactile controls in default, pressed and disabled styles.">
        {['Default','Pressed','Disabled'].map((state,i)=><g key={state}><Label x={160+i*320} y={40}>{state}</Label>{['PLAY STAGE','RETRY','DISCARD','Back to home'].map((s,j)=><g key={s}><rect x={60+i*320} y={58+j*53+(i===1?3:0)} width="200" height="42" rx="21" stroke={i===2?'#b7a693':'#ac7859'} fill={i===2?'#e4d9c9':['#a54d33','#fff9ef','#9f3026','#f3ecdd'][j]}/><Label x={160+i*320} y={85+j*53+(i===1?3:0)} fill={i<2&&(j===0||j===2)?cream:ink} size={16}>{s}</Label></g>)}
          <circle cx={114+i*320} cy="291" r="23" fill="#ead7ba" stroke="#ac8b70"/><Glyph x={114+i*320} y={291} name="settings"/><rect x={160+i*320} y="277" width="57" height="28" rx="14" fill={i===0?'#427d52':'#938879'}/><circle cx={(i===0?203:174)+i*320} cy="291" r="11" fill={cream}/>
        </g>)}
        {[1,2,3,4,5].map((n,i)=><g key={n}><rect x={230+i*100} y="332" width="94" height="38" rx="19" fill={n===1?ink:'#e5d1b3'}/><Label x={277+i*100} y={357} fill={n===1?cream:ink} size={16}>Ch {n}</Label></g>)}
        {skins.map(([title,color],i)=><g key={title}><rect x={35+i*230} y={393} width="200" height="80" rx="11" fill={color}/><Glyph name="grid" color={cream} x={135+i*230} y={433} size={47}/><Label x={135+i*230} y={501} size={16}>{title}</Label></g>)}
      </Sheet>
      <Sheet title="Utility Icons & Rule Badges" id="icons" description="Twenty-one matching line icons and nine rule badges." background={cream}>
        {icons.map((name,i)=>{const x=70+(i%7)*136,y=45+Math.floor(i/7)*93;return <g key={name}><Glyph name={name} x={x} y={y} size={33}/><Label x={x} y={y+35} size={16}>{iconLabels[i]}</Label></g>})}
        {tags.map(([name,label],i)=>{const x=45+(i%3)*302,y=317+Math.floor(i/3)*65;return <g key={label}><rect x={x} y={y} width="260" height="44" rx="22" fill={['#f2d6c5','#e2ead4','#f4e3b5'][i%3]} stroke="#b79578"/><Glyph name={name} x={x+29} y={y+22} size={19}/><Label x={x+143} y={y+28} size={17}>{label}</Label></g>})}
      </Sheet>
      <Sheet title="Match Result Cards" id="results" description="Win, draw and loss in a three-panel sheet." background="#814632">
        {['STAGE CLEARED!','DRAW','SO CLOSE!'].map((s,i)=>{const x=25+320*i;return <g key={s}><rect x={x} y="66" width="270" height="410" rx="22" fill={paper} stroke="#ccaa84" strokeWidth="3"/>
          {i===1?<><Stone tone="dark" x={x+80} y={139} size={20}/><Stone tone="ivory" x={x+190} y={139} size={20}/><Label x={x+135} y={152} size={39}>=</Label></>:[0,1,2].map(n=><Glyph key={n} name="star" x={x+78+n*56} y={140} size={45} color={i===0?'#ae6b28':'#876f59'} filled={i===0}/>)}
          <Label x={x+135} y={222} size={24}>{s}</Label>
          {(i===0?['11 moves','✓ Win the match','✓ No Undo used','✓ 12 moves or fewer']:i===1?['Neither side takes the match.']:['Take a breath and try again.']).map((text,j)=><Label key={text} x={x+135} y={261+j*24} size={16}>{text}</Label>)}
          <rect x={x+25} y="374" width="220" height="43" rx="21" fill="#97452d"/><Label x={x+135} y={401} fill={cream} size={16}>{['NEXT STAGE','RETRY','RETRY STAGE'][i]}</Label><Label x={x+135} y={448} size={16}>{i===0?'Retry   ·   Campaign':'View Board'}</Label>
        </g>})}
      </Sheet>
    </div>
  )
}
