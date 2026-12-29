import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { BoardArt, Icon, MenuCard, Seal, Stone, buttonBase, clay, parchment } from './App'
import { start } from './game'

const screens = [
  ['home','Home menu','Brand & primary navigation','home'],
  ['play','Active play','Game HUD & touch board','grid'],
  ['pause','Pause menu','In-game settings & actions','pause'],
  ['campaign','Campaign map','Chapter filters & stage nodes','map'],
  ['restart','Restart confirmation','Destructive action confirmation','restart'],
  ['win','Stage cleared','Three-star win state','trophy'],
  ['draw','Draw','Neutral result state','friend'],
  ['loss','So close','Loss & retry state','star']
] as const
type Screen = typeof screens[number][0]
const match=start(25)
const toggleLabels=['Sound','Haptics','Coordinates (a–g, 1–7)']
const texture='bg-[#9a4d33] bg-[linear-gradient(#58230e55,#58230e66),url(/courtyard.png)] bg-cover bg-center'
const round='grid size-11 shrink-0 place-items-center rounded-full border border-current/40 bg-black/15'

export function SwitchRow({label,checked,onChange}:{label:string;checked:boolean;onChange:()=>void}) {
  return <label className="flex min-h-12 cursor-pointer items-center justify-between gap-2 border-b border-[#d8c2a7] text-sm font-bold">
    {label}<input role="switch" type="checkbox" checked={checked} onChange={onChange} className="peer sr-only"/>
    <span aria-hidden="true" className="relative h-7 w-12 shrink-0 rounded-full border border-[#726252] bg-[#978471] after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-chalk peer-checked:bg-[#39704b] peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"/>
  </label>
}
export function Stars({rating,size=19}:{rating:number;size?:number}) {
  return <span className="inline-flex items-center gap-1" aria-label={`${rating} of 3 stars`}>{[1,2,3].map(i=><svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0"><path d="m12 2 3 6.5 7 .9-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-.9z" fill={i<=rating?'#ffd166':'none'} stroke="#865629" strokeWidth="1.6" strokeLinejoin="round"/></svg>)}</span>
}

function ScreenCanvas({screen,onNavigate}:{screen:Screen;onNavigate:(next:Screen)=>void}) {
  const [toggles,setToggles]=useState([true,false,true]), [chapter,setChapter]=useState(0), [notice,setNotice]=useState('')
  const nav=(next:Screen)=>{setNotice('');onNavigate(next)}
  const isBoard=screen!=='home'&&screen!=='campaign'
  const result=screen==='win'||screen==='draw'||screen==='loss'
  const overlay=isBoard&&screen!=='play'
  const button=(label:string,click:()=>void,strong=false)=><button className={`${buttonBase} ${strong?clay:parchment} w-full`} onClick={click}>{label}</button>
  return <div className={`relative flex h-full flex-col overflow-hidden px-5 pt-8 pb-7 ${screen==='campaign'?'bg-paper text-ink':`${texture} text-chalk`}`}>
    {screen==='home'&&<>
      <div className="pointer-events-none absolute -top-16 -right-16 w-[245px] rotate-12 opacity-25"><BoardArt/></div>
      <div className="relative mt-[55px] flex flex-col items-center text-center">
        <Seal size={67}/>
        <p className="mt-3 text-xs font-extrabold tracking-[.2em] text-[#fff0c2]">THE COURTYARD EDITION</p>
        <h3 className="mt-1 font-display text-[69px] leading-none font-black tracking-[-.075em] text-[#fff3d8] [text-shadow:2px_3px_0_#793821]">Tant Fant</h3>
        <svg viewBox="0 0 240 12" className="mt-2 w-[237px]" aria-hidden="true"><path d="M2 10Q105-3 238 6M25 11q89-9 199-2" fill="none" stroke="#ffd58c" strokeWidth="2" strokeLinecap="round"/></svg>
        <p className="mt-4 font-chalk text-2xl font-bold text-[#ffe2a1]">Chalk · Pebbles · Morris</p>
      </div>
      <div className="relative mt-[67px] grid gap-3.5">
        <MenuCard icon="map" title="CAMPAIGN" detail="30 Levels" badge="12/90" variant="border-[#d3a354] bg-[#f8e9c6] text-[#513329] shadow-[0_4px_0_#773b23]" onClick={()=>nav('campaign')}/>
        <MenuCard icon="bot" title="PLAY MACHINE" detail="Play against the computer" variant="border-[#e2a17a] bg-[#843b2a] text-[#fff4df] shadow-[0_4px_0_#642b20]" onClick={()=>nav('play')}/>
        <MenuCard icon="friend" title="PLAY A FRIEND" detail="Two players on one device" variant="border-[#d9b18b] bg-[#f2dbbc] text-[#513329] shadow-[0_4px_0_#773b23]" onClick={()=>nav('play')}/>
      </div>
      <nav aria-label="Preview utilities" className="mt-auto flex justify-center gap-8">{[['person','Profile','12 campaign stars'],['help','Rules','Line up three pebbles to make a mill.'],['settings','Settings','Sound, haptics and coordinates are in the Pause preview.']].map(([icon,label,tip])=><button key={label} onClick={()=>setNotice(tip)} className="flex flex-col items-center gap-1.5 rounded-md text-sm font-bold"><span className={round}><Icon name={icon} size={21}/></span>{label}</button>)}</nav>
    </>}

    {isBoard&&<div className="contents">
      <div inert={overlay} className="flex flex-1 flex-col">
        <div className="grid grid-cols-[44px_1fr_44px] items-center gap-2">
          <button className={round} onClick={()=>nav('campaign')} aria-label="Back to Campaign"><Icon name="back" size={21}/></button>
          <div className="text-center"><p className="text-xs font-extrabold tracking-widest text-[#ffe5aa]">CAMPAIGN</p><h3 className="mt-0.5 font-display text-[22px] font-bold">Stage 25 · First Shot</h3></div>
          <button className={round} onClick={()=>nav('pause')} aria-label="Pause"><Icon name="pause" size={21}/></button>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2">{(['dark','ivory'] as const).map((tone,i)=><div key={tone} className={`flex items-center gap-1.5 rounded-xl border-2 bg-paper px-2 py-2.5 text-ink ${i===0?'border-gold':'border-[#c9a888]'}`}><svg viewBox="0 0 50 50" className="size-8 shrink-0" aria-hidden="true"><Stone tone={tone} x={24} y={22} size={17}/></svg><div className="text-sm"><p className="font-extrabold">{i===0?'You':'Machine'}</p><p>Hand 8 · Board 4</p></div></div>)}</div>
        <div className="my-10 -mx-2"><BoardArt match={match} selected={0} targets={[7,15]} coords={toggles[2]}/></div>
        <div className="flex flex-wrap justify-center gap-1.5">{['Dark 1st','1-shot rule','Last: d1-d2xf6'].map(s=><span key={s} className="rounded-full border border-chalk/50 bg-[#3a211a]/70 px-2.5 py-1.5 text-sm font-bold">{s}</span>)}</div>
        <p className="mt-3 text-center font-chalk text-lg text-[#fff0ce]">Follow the chalk to make your move.</p>
        <div className="mt-auto grid grid-cols-2 gap-2 pb-2">{button('Undo · 1 free',()=>setNotice('The playable prototype lets you undo a move.'))}{button('Pause',()=>nav('pause'),true)}</div>
      </div>
      {overlay&&<div className="absolute inset-0 grid place-items-center bg-[#2a1711]/65 px-6 backdrop-blur-[2px]">
        <div className="w-full rounded-[21px] border-2 border-[#c19a76] bg-paper p-5 text-ink shadow-[0_5px_0_#75503a,0_14px_25px_#391b14a0]">
          {screen==='pause'&&<>
            <div className="mb-4 flex items-center justify-between"><h3 className="font-display text-3xl font-black">PAUSED</h3><button onClick={()=>nav('play')} aria-label="Close pause menu" className="grid size-11 place-items-center rounded-full border border-[#ccb08f] bg-[#e9d8be]"><Icon name="cross" size={20}/></button></div>
            <div className="grid gap-2.5">{button('RESUME',()=>nav('play'),true)}{button('RESTART STAGE',()=>nav('restart'))}{button('RULES & TIPS',()=>setNotice('Make a mill: line up three of your pebbles.'))}</div>
            <div className="mt-3">{toggleLabels.map((label,i)=><SwitchRow key={label} label={label} checked={toggles[i]} onChange={()=>setToggles(v=>v.map((checked,j)=>j===i?!checked:checked))}/>)}</div>
            <button onClick={()=>nav('campaign')} className="mt-2 min-h-11 w-full text-sm font-bold text-[#744633] underline">Back to Campaign</button>
          </>}
          {screen==='restart'&&<div className="grid gap-3"><div className="text-[#894834]"><Icon name="restart" size={32}/></div><h3 className="font-display text-3xl font-black">Restart Stage?</h3><p className="mb-1 text-sm">Your moves in this match will be cleared.</p>{button('RESTART STAGE',()=>nav('play'),true)}{button('Keep playing',()=>nav('pause'))}</div>}
          {result&&<div className="grid gap-3 text-center">
            <div className="mx-auto grid min-h-14 place-items-center">{screen==='draw'?<span className="font-display text-5xl text-[#865629]">=</span>:<Stars size={45} rating={screen==='win'?3:0}/>}</div>
            <h3 className="font-display text-[29px] leading-tight font-black">{screen==='win'?'STAGE CLEARED!':screen==='draw'?'DRAW':'SO CLOSE!'}</h3>
            <p className="text-sm font-bold">{screen==='win'?'11 moves':screen==='draw'?'Neither side takes the match.':'Take a breath and try again.'}</p>
            {screen==='win'&&<ul className="grid gap-2 rounded-xl bg-[#e9d9be] p-3 text-left text-sm font-semibold">{['Win the match','No Undo used','12 moves or fewer'].map(s=><li className="flex items-center gap-2" key={s}><Icon name="check" size={17}/>{s}</li>)}</ul>}
            {button(screen==='win'?'NEXT STAGE':screen==='draw'?'RETRY':'RETRY STAGE',()=>nav('play'),true)}
            {screen==='win'?<div className="grid grid-cols-2 gap-2">{button('Retry',()=>nav('play'))}{button('Campaign',()=>nav('campaign'))}</div>:button('View Board',()=>nav('play'))}
          </div>}
        </div>
      </div>}
    </div>}

    {screen==='campaign'&&<>
      <button onClick={()=>nav('home')} className={`${buttonBase} self-start px-1 text-[#814733]`}><Icon name="back" size={20}/> Home</button>
      <p className="mt-5 text-sm font-extrabold tracking-widest text-[#80412e]">THE COURTYARD TRAIL</p>
      <h3 className="mt-2 font-display text-5xl font-black tracking-tight">Campaign</h3>
      <p className="mt-2 text-sm">Thirty stages, one pebble at a time.</p>
      <div className="mt-5 flex items-center justify-between rounded-xl border border-[#cfaf87] bg-[#ffedbe] px-3 py-3 text-sm font-bold"><span>Campaign stars</span><span>★ 12 / 90</span></div>
      <div className="mt-3 h-2.5 rounded-full bg-[#dcc4a4]"><div className="h-full w-[13.33%] rounded-full bg-[#ad5337]"/></div>
      <div className="mt-5 grid grid-cols-5 gap-1">{Array.from({length:5},(_,i)=><button key={i} aria-pressed={chapter===i} onClick={()=>setChapter(i)} className={`min-h-11 rounded-xl text-sm font-extrabold ${chapter===i?'bg-ink text-chalk':'bg-[#e7d7be]'}`}>Ch {i+1}</button>)}</div>
      <div className="mt-5 grid grid-cols-2 gap-2.5">{Array.from({length:6},(_,i)=>{const stage=chapter*6+i+1;return <button key={stage} disabled={stage>5} onClick={()=>nav('play')} className={`min-h-[102px] rounded-xl border p-3 text-left ${stage===5?clay:stage>5?'border-[#cab79e] bg-[#e8dfd0] text-[#665747]':'border-[#a0ac83] bg-[#e1e8cc]'}`}><span className="flex justify-between text-sm font-extrabold">Stage {stage}<Icon name={stage>5?'lock':stage===5?'sparkle':'check'} size={17}/></span><span className="mt-1 block font-display font-bold">{stage===5?'Close the Mill':stage===25?'First Shot':stage>5?'Courtyard Trial':'First Steps'}</span><span className="mt-1 block"><Stars rating={stage<5?3:0} size={16}/></span></button>})}</div>
    </>}

    {notice&&<p role="status" className="absolute inset-x-5 bottom-[103px] z-10 rounded-lg border border-[#d5b997] bg-paper p-2 text-center text-sm font-bold text-ink">{notice}</p>}
    <div aria-hidden="true" className={`pointer-events-none absolute bottom-2.5 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full ${screen==='campaign'?'bg-ink/45':'bg-chalk/70'}`}/>
  </div>
}

function Phone({screen,onNavigate,interactive=false}:{screen:Screen;onNavigate:(next:Screen)=>void;interactive?:boolean}) {
  const ref=useRef<HTMLDivElement>(null), [width,setWidth]=useState(278)
  useEffect(()=>{
    if(!ref.current)return
    const element=ref.current
    setWidth(element.clientWidth)
    const observer=new ResizeObserver(([entry])=>setWidth(entry.contentRect.width))
    observer.observe(element)
    return ()=>observer.disconnect()
  },[])
  return <div className="mx-auto w-full rounded-[30px] border border-[#735043] bg-[#3a2a24] p-[5px] shadow-[0_8px_18px_#5b382731]"><div ref={ref} className="relative aspect-[390/844] overflow-hidden rounded-[25px] bg-[#995035]"><div inert={!interactive} aria-hidden={!interactive?true:undefined} className="absolute top-0 left-0 h-[844px] w-[390px] origin-top-left" style={{transform:`scale(${width/390})`}}><ScreenCanvas screen={screen} onNavigate={onNavigate}/></div></div></div>
}

export function MobileScreens() {
  const [active,setActive]=useState<Screen|null>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const id=useId()
  const selected=screens.find(item=>item[0]===active)
  function open(screen:Screen) {setActive(screen);dialog.current?.showModal()}
  return <>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {screens.map(([screen,title,detail,icon],i)=><article key={screen} className="min-w-0 overflow-hidden rounded-2xl border border-[#d9c3a7] bg-[#fff8eb] shadow-[0_3px_0_#decab0]">
        <div className="flex items-center gap-3 px-4 py-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#dbc3a4] bg-[#f0e2ca] text-[#8a4732]"><Icon name={icon} size={19}/></span><div className="min-w-0 flex-1"><h3 className="font-display text-lg font-extrabold">{title}</h3><p className="text-sm text-[#674b3d]">{detail}</p></div><span className="text-xs font-bold tabular-nums text-[#795344]">{String(i+1).padStart(2,'0')}</span></div>
        <div className="border-y border-[#dbc5a9] bg-[#eadbc1] bg-[radial-gradient(#b28b6638_1px,transparent_1px)] bg-[size:12px_12px] px-6 py-5"><div className="mx-auto max-w-[262px]"><Phone screen={screen} onNavigate={()=>{}}/></div></div>
        <div className="flex items-center justify-between gap-1 px-4 py-2"><span className="text-xs font-bold text-[#674b3d]">390 × 844</span><button className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-extrabold text-[#854631] hover:bg-[#f1e1cc]" aria-label={`Preview ${title}`} onClick={()=>open(screen)}>Preview <Icon name="arrow" size={17}/></button></div>
      </article>)}
    </div>
    <dialog ref={dialog} aria-labelledby={id} onClose={()=>setActive(null)} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}} className="fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-[475px] overflow-y-auto rounded-2xl border border-[#bc987b] bg-[#f7efdf] text-ink shadow-xl backdrop:bg-[#2e170fb5] backdrop:backdrop-blur-sm">
      {selected&&<div className="p-3 sm:p-4"><div className="mb-3 flex items-center justify-between gap-2"><div><h2 id={id} className="font-display text-2xl font-bold">{selected[1]}</h2><p className="text-sm text-[#674b3d]">390 × 844 · Screen preview</p></div><button onClick={()=>dialog.current?.close()} autoFocus aria-label="Close preview" className="grid size-11 place-items-center rounded-full border border-[#c8a98a] bg-[#ebdbc0]"><Icon name="cross" size={21}/></button></div><div className="mx-auto w-full max-w-[400px]"><Phone screen={selected[0]} onNavigate={setActive} interactive/></div></div>}
    </dialog>
  </>
}
