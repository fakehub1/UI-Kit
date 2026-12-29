import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { actions, advance, machine, nameOf, points, start } from './game'
import type { Match, Player } from './game'
import { FieldKit } from './FieldKit'

export const glyphs: Record<string,string> = {
  map:'M3 6l5-2 8 3 5-2v14l-5 2-8-3-5 2z M8 4v14 M16 7v14', bot:'M5 8h14v12H5z M12 8V4m-2 0h4M2 12v4m20-4v4M9 12v1m6-1v1m-5 4h4', friend:'M12 6a6 6 0 1 0-6 10m12-7a6 6 0 1 1-7 9 6 6 0 0 1 7-9z M7 10h.1 M15 14l2 3m-3 0 2-3', person:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21v-2c0-5 16-5 16 0v2', help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01', settings:'M10 3h4l1 3 3 1 2-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 2h-4l-1-2-2-1-3 1-2-4 2-2v-2l-2-2 2-4 2 1 3-1zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  arrow:'M4 12h15m-6-6 6 6-6 6', back:'M20 12H5m6-6-6 6 6 6', chevron:'m9 5 7 7-7 7', cross:'m6 6 12 12M6 18 18 6', pause:'M9 5v14m6-14v14', play:'m8 4 12 8-12 8z', restart:'M4 11a8 8 0 1 1 1 6M4 5v6h6', undo:'M4 10h10a5 5 0 0 1 0 10h-3M9 5l-5 5 5 5', home:'m2 11 10-8 10 8M5 10v11h14V10m-9 11v-7h4v7', sound:'M4 9h4l5-4v14l-5-4H4z M16 9q4 3 0 6m3-9q6 6 0 12', haptics:'M8 3h8v18H8z M4 7 2 10l2 3-2 4m18-10 2 3-2 3 2 4', rotate:'M4 8a8 8 0 0 1 14-2l2 3m0-5v5h-5m5 7a8 8 0 0 1-14 2l-2-3m0 5v-5h5', trash:'M3 6h18m-14 0 1 15h8l1-15M9 6V3h6v3m-5 4v7m4-7v7', share:'M8 12l8-5m-8 5 8 5M8 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm12-6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0z', lock:'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3', trophy:'M8 4h8v7a4 4 0 0 1-8 0zM8 6H4v2c0 3 2 4 4 4m8-6h4v2c0 3-2 4-4 4m-4 3v5m-4 0h8', shield:'m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6z', target:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM12 2v6m0 8v6M2 12h6m8 0h6', sparkle:'M12 2q1 9 10 10-9 1-10 10Q11 13 2 12 11 11 12 2z', star:'m12 2 3 6.5 7 .9-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-.9z', check:'m5 12 5 5 9-10', grid:'M3 3h18v18H3zM8 8h8v8H8zM12 3v5m0 8v5M3 12h5m8 0h5', clock:'M5 3h14M5 21h14M7 3v3c0 3 5 4 5 6s-5 3-5 6v3m10-18v3c0 3-5 4-5 6s5 3 5 6v3'
}
export function Icon({name,size=24,filled=false}:{name:string;size?:number;filled?:boolean}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={glyphs[name] || glyphs.sparkle}/></svg>
}
export type StoneColor = 'red'|'green'|'dark'|'ivory'
const colors = {red:['#f07857','#a43324','#ffe0b2'],green:['#6cb47b','#265d47','#e1f3c9'],dark:['#56534c','#242421','#f3deae'],ivory:['#fff3d9','#bbaa89','#4b473e']}
export function Stone({tone,x=0,y=0,size=24,angle=0}:{tone:StoneColor;x?:number;y?:number;size?:number;angle?:number}) {
  const id=useId(), [light,dark,mark]=colors[tone]
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size/24})`}>
    <defs><radialGradient id={id} cx=".31" cy=".17" r=".91"><stop stopColor={light}/><stop offset=".55" stopColor={light}/><stop offset="1" stopColor={dark}/></radialGradient></defs>
    <path d="M-23 1C-24-11-12-22 2-22 16-23 25-12 24 1 23 15 12 23-1 23-15 23-23 14-23 1Z" fill="#401a10" opacity=".38" stroke="#401a10" strokeWidth="5" transform="translate(1 3)"/>
    <path d="M-23 1C-24-11-12-22 2-22 16-23 25-12 24 1 23 15 12 23-1 23-15 23-23 14-23 1Z" fill={`url(#${id})`} stroke={dark} strokeWidth="1.6"/>
    <path d="M-18-3q3-13 16-15m-9 2 1-.4M13 16l2-1" fill="none" stroke="#fff5d2" strokeWidth="1.4" opacity=".55" strokeLinecap="round"/>
    {Array.from({length:21},(_,i)=><circle key={i} cx={Math.sin(i*11)*18} cy={Math.cos(i*9)*12} r={i%3===0?.75:.43} fill={i%2?dark:'#fff5cf'} opacity=".32"/>)}
    {tone==='red'?<circle cx="0" cy="0" r="4.2" fill={mark}/>:tone==='green'?<g fill="none" stroke={mark} strokeWidth="1.8"><circle cy="-4.5" r="3"/><circle cx="-4.6" cy="3" r="3"/><circle cx="4.6" cy="3" r="3"/></g>:<path d="M-10-5q2 7 7 5m13-5q-2 7-7 5M4 2a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" stroke={mark} strokeWidth="1.8" fill="none" strokeLinecap="round"/>}
  </g>
}
export function Seal({size=44}:{size?:number}) {
  return <svg width={size} height={size} viewBox="0 0 60 45" aria-hidden="true"><Stone tone="green" x={38} y={22} size={15} angle={18}/><Stone tone="red" x={21} y={25} size={16} angle={-18}/></svg>
}
const xy=(i:number) => [47+points[i][0]*56,47+points[i][1]*56]
const gridPath='M47 48 Q220 44 383 47 Q386 214 383 383 Q220 387 47 383 Q44 217 47 48Z M103 103 Q217 101 327 103 Q330 221 327 327 Q218 330 103 327Z M159 159 Q213 157 271 159 L272 271 Q214 274 159 271Z M47 47L159 159 M383 47L271 159 M383 383L271 271 M47 383L159 271 M215 47L215 159 M383 215L271 215 M215 383L215 271 M47 215L159 215'
export function BoardArt({match, selected, targets=[],coords=false,hero=false}:{match?:Match;selected?:number;targets?:number[];coords?:boolean;hero?:boolean}) {
  const demo: Record<number,StoneColor>={0:'red',1:'green',3:'red',6:'green',9:'red',11:'green',13:'red',16:'green',20:'red',23:'green'}
  return <svg viewBox="0 0 430 430" className="block w-full overflow-visible" aria-hidden="true">
    <path d={gridPath} fill="none" stroke="#fff2d2" strokeWidth="8" opacity=".16" strokeLinejoin="round"/>
    <path d={gridPath} fill="none" stroke="#fff0d1" strokeWidth={hero?2.9:3.4} opacity=".94" strokeLinejoin="round" strokeLinecap="round"/>
    <path d={gridPath} transform="translate(.9 -1.2)" fill="none" stroke="#ffe6ba" strokeDasharray="2 6 18 3" strokeWidth="1.2" opacity=".52"/>
    {points.map((_,i)=>{
      const [x,y]=xy(i), cell=match?.cells[i], tone=hero?demo[i]:cell===1?'dark':cell===2?'ivory':undefined
      return <g key={i}>
        <circle cx={x} cy={y} r="6" fill="#ffedca" opacity=".35"/><circle cx={x} cy={y} r="3.2" fill="#fff2d7"/>
        {selected===i&&<circle cx={x} cy={y} r="23" stroke="#ffd166" strokeWidth="2" fill="none"/>}
        {targets.includes(i)&&<circle cx={x} cy={y} r={match?.capture?22:13} stroke={match?.capture?'#ffd166':'#fff2d7'} strokeDasharray="4 4" strokeWidth="2.5" fill="none"/>}
        {tone&&<Stone x={x} y={y} tone={tone} size={hero?21:17} angle={i*23}/>}
      </g>
    })}
    {coords&&Array.from({length:7},(_,i)=><g key={i} fill="#fffcf4" fontSize="16" textAnchor="middle"><text x={47+i*56} y="415">{'abcdefg'[i]}</text><text x="14" y={52+i*56}>{7-i}</text></g>)}
  </svg>
}

export const clay='bg-[#903d29] text-chalk border border-[#77311f] shadow-[0_3px_0_#69301f] hover:bg-[#a64a33]'
export const parchment='bg-[#fff5df] text-ink border border-[#bca483] shadow-[0_3px_0_#aa8765] hover:bg-[#fff9ed]'
export const buttonBase='inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold tracking-wide transition active:translate-y-[2px] disabled:cursor-not-allowed disabled:opacity-60'
const stageTitle=(i:number)=>i===25?'First Shot':i%6===0?'Courtyard Trial':i%5===0?'Close the Mill':i<7?'First Steps':i<19?'Crossroads':'The Long Game'
const utilities=[['person','Profile'],['help','Rules'],['settings','Settings']]
const tags=[['target','No b2 open'],['rotate','Fly @ 3'],['undo','No swing-back'],['friend','2× capture'],['shield','Mill shield'],['grid','Dark 1st'],['target','1-shot rule'],['clock','Clock: 10'],['grid','Side mills only']]
const skins=[['Classic Dirt','#a55034'],['Classroom Blackboard','#2e4a3d'],['Festival Rangoli','#89324d'],['Night Play','#262d47']]
const initialStars:Record<number,number>={1:3,2:3,3:3,4:3}
type Mode='campaign'|'machine'|'friend'
type View='home'|'campaign'|'game'|'kit'
type Panel='Profile'|'Rules'|'Settings'|'Pause'|'Restart'|'Result'
type Options={sound:boolean;haptics:boolean;coordinates:boolean;skin:number}

export function MenuCard({icon,title,detail,onClick,variant,badge}:{icon:string;title:string;detail:string;onClick:()=>void;variant:string;badge?:string}) {
  return <button onClick={onClick} className={`group flex w-full min-h-[74px] items-center gap-3.5 rounded-[15px] border px-3.5 py-2.5 text-left transition hover:-translate-y-0.5 active:translate-y-0.5 sm:gap-4 sm:px-4 ${variant}`}>
    <span className="grid size-11 shrink-0 place-items-center rounded-[10px] border border-current/25 bg-current/5 sm:size-12"><Icon name={icon} size={24}/></span>
    <span className="min-w-0 flex-1"><span className="block text-[15px] font-extrabold tracking-[.045em] sm:text-base">{title}</span><span className="mt-0.5 block text-sm font-medium">{detail}</span></span>
    {badge&&<span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#ca9a42] bg-[#ffe4a2] px-2 py-1 text-xs font-extrabold text-[#553718] sm:px-2.5"><Icon name="star" size={13} filled/>{badge}</span>}
    <span className="transition group-hover:translate-x-0.5"><Icon name="chevron" size={17}/></span>
  </button>
}

function HeroArt() {
  return <figure className="relative mx-auto hidden w-full max-w-[530px] select-none px-6 pt-6 pb-3 sm:block sm:px-12 lg:pt-0 lg:pb-0">
    <div className="pointer-events-none absolute inset-[4%_2%_12%] rounded-full bg-[#6d2c1c]/20 blur-3xl"/>
    <svg viewBox="0 0 530 475" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
      <path d="M53 90v-32h35m-29 22V64h19M442 52h37v35m-28-28h20v20M47 368v31h31m-25-21v15h15M444 405h35v-31m-26 25h19v-17" stroke="#fff0d0" strokeOpacity=".49" strokeWidth="2" strokeLinecap="round"/>
      <path d="M459 146q13 49-12 66m0 0 2-12m-2 12 13-6M78 318q-26-20-20-40m0 0-7 8m7-8 6 10" stroke="#ffe2aa" strokeOpacity=".72" strokeWidth="2" strokeDasharray="3 5" strokeLinecap="round"/>
      <path d="M403 40q4 18 17 19-14 3-17 20-4-16-17-20 14-3 17-19ZM101 375q2 11 12 14-9 2-12 12-2-8-12-12 10-4 12-14Z" stroke="#ffde9b" strokeWidth="2" opacity=".8"/>
      <path d="m468 308 29-12 4 8-29 11z" fill="#f5dda2" stroke="#96623e" strokeWidth="2"/><path d="m469 308 5-2 3 7-5 2z" fill="#fff1c9"/><path d="m461 320 2-1m34-32 2-1m-24 32 2-1" stroke="#f7dda8" strokeWidth="2"/>
      <Stone tone="red" x={62} y={159} size={12} angle={28}/><Stone tone="green" x={466} y={341} size={13} angle={-25}/>
      {Array.from({length:42},(_,i)=><circle key={i} cx={i%2?24+(i*31)%87:422+(i*13)%95} cy={51+(i*43)%350} r={i%4===0?1.35:.7} fill="#fff0c5" opacity=".5"/>)}
    </svg>
    <div className="relative -rotate-[8deg]"><BoardArt hero/></div>
    <figcaption className="relative mt-1 flex items-center justify-center gap-3 text-center font-chalk text-[16px] text-[#fff3d9] sm:text-[19px]"><span aria-hidden="true" className="h-px w-8 rotate-[-5deg] bg-chalk/55"/>The courtyard is yours.<span aria-hidden="true" className="h-px w-8 rotate-[5deg] bg-chalk/55"/></figcaption>
  </figure>
}

function Dialog({children,title,onClose}:{children:ReactNode;title:string;onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{ref.current?.showModal()},[])
  return <dialog ref={ref} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} aria-labelledby="dialog-title" className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-[440px] overflow-y-auto rounded-[23px] border-2 border-[#bd9169] bg-paper p-5 text-ink shadow-[0_6px_0_#875f47,0_25px_70px_#28140f80] backdrop:bg-[#2e170fb5] backdrop:backdrop-blur-sm sm:p-7">
    <header className="mb-4 flex items-center justify-between gap-3 border-b border-[#d6c2a7] pb-3"><h2 id="dialog-title" className="font-display text-2xl font-bold sm:text-3xl">{title}</h2><button aria-label="Close dialog" className={`${buttonBase} bg-[#eadac1] px-2.5`} onClick={onClose}><Icon name="cross" size={21}/></button></header>
    {children}
  </dialog>
}

export default function App() {
  const [view,setView]=useState<View>('kit'), [panel,setPanel]=useState<Panel|null>(null), [returnPause,setReturnPause]=useState(false)
  const [mode,setMode]=useState<Mode>('campaign'), [stage,setStage]=useState(5), [chapter,setChapter]=useState(0)
  const [stars,setStars]=useState(initialStars), [played,setPlayed]=useState(0), [wins,setWins]=useState(0)
  const [options,setOptions]=useState<Options>({sound:false,haptics:false,coordinates:true,skin:0})
  const [game,setGame]=useState(()=>start()), [history,setHistory]=useState<Match[]>([]), [undo,setUndo]=useState(false), [selected,setSelected]=useState<number>(), [resultHidden,setResultHidden]=useState(false), [notice,setNotice]=useState('')
  const total=Object.values(stars).reduce((sum,s)=>sum+s,0)
  const unlocked=Math.min(30,Math.max(...Object.keys(stars).map(Number),0)+1)
  const legal=actions(game), machineTurn=mode!=='friend'&&game.turn===2
  const won=game.result===1 || (mode==='friend' && game.result===2)
  const score=won?1+Number(!undo)+Number(game.moves<=12):0
  const targetPoints=machineTurn?[]:legal.filter(a=>a.from===selected).map(a=>a.to)
  const boardTargets=game.capture||selected!==undefined?targetPoints:[]
  function changeView(next:View) {setPanel(null);setView(next);window.scrollTo(0,0)}
  function newMatch(nextMode:Mode, n=stage) {
    setMode(nextMode);setStage(n);setGame(start(nextMode==='campaign'?n:undefined));setHistory([]);setSelected(undefined);setUndo(false);setResultHidden(false);setNotice('')
    changeView('game')
  }
  useEffect(()=>{
    if(view!=='game'||panel||!machineTurn||game.result)return
    const t=window.setTimeout(()=>{const a=machine(game);if(a)setGame(advance(game,a))},game.capture?390:560)
    return ()=>clearTimeout(t)
  },[view,panel,game,machineTurn])
  useEffect(()=>{
    if(!game.result)return
    setPlayed(v=>v+1)
    if(won)setWins(v=>v+1)
    if(mode==='campaign'&&score)setStars(v=>({...v,[stage]:Math.max(score,v[stage]||0)}))
    setPanel('Result')
  },[game.result]) // Each match records its result once.
  function feedback() {
    if(options.haptics)navigator.vibrate?.(18)
    if(options.sound) {
      try {
        const ctx=new AudioContext(), oscillator=ctx.createOscillator(), gain=ctx.createGain()
        oscillator.frequency.setValueAtTime(310,ctx.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(110,ctx.currentTime+.09)
        gain.gain.setValueAtTime(.12,ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.1)
        oscillator.connect(gain);gain.connect(ctx.destination);oscillator.start();oscillator.stop(ctx.currentTime+.11);oscillator.onended=()=>{void ctx.close()}
      } catch { /* Audio is optional on unsupported devices. */ }
    }
  }
  function select(i:number) {
    if(machineTurn||game.result)return
    setNotice('')
    const action=legal.find(a=>a.to===i&&a.from===selected)
    if(action) {
      if(!game.capture)setHistory(v=>[...v,game])
      setGame(advance(game,action));setSelected(undefined);feedback()
    } else if(!game.capture&&!game.hand[game.turn-1]&&game.cells[i]===game.turn) {
      setSelected(v=>v===i?undefined:i)
    } else setNotice(game.capture?'Choose an outlined opposing pebble.':game.hand[game.turn-1]?'Choose an empty intersection.':'Choose one of your pebbles, then an outlined intersection.')
  }
  function undoMove() {
    if(!history.length||undo||game.result)return
    setGame(history[history.length-1]);setSelected(undefined);setUndo(true);setNotice('Last move undone.')
  }
  function backToMenu() {changeView(mode==='campaign'?'campaign':'home')}
  function closePanel() {
    if(panel==='Result')setResultHidden(true)
    if(panel==='Restart'||(panel==='Rules'&&returnPause)){setReturnPause(false);setPanel('Pause')}
    else setPanel(null)
  }
  const optionRows=(['sound','haptics','coordinates'] as const).map(k=><label key={k} className="flex min-h-12 cursor-pointer items-center justify-between gap-3 border-b border-[#dfcdb4] py-1 text-sm font-bold">
    {{sound:'Sound',haptics:'Haptics',coordinates:'Coordinates (a–g, 1–7)'}[k]}
    <input type="checkbox" role="switch" checked={options[k]} onChange={e=>setOptions(v=>({...v,[k]:e.target.checked}))} className="peer sr-only"/>
    <span aria-hidden="true" className="relative h-7 w-12 rounded-full border border-[#766854] bg-[#988877] after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-[#fff4da] after:shadow-sm peer-checked:bg-[#39704b] peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"/>
  </label>)
  const isDirt=view==='home'||view==='game'
  return <div className="flex min-h-dvh flex-col">
    <header className="relative z-10 border-b border-[#d4bea2] bg-[#f7efdf]">
      <div className="mx-auto flex min-h-[66px] max-w-[1260px] items-center justify-between gap-2 px-4 sm:min-h-[72px] sm:px-8 lg:px-12">
        <button className="flex min-h-11 items-center gap-1.5 rounded-md text-[#473328]" aria-label="Tant Fant UI Kit" onClick={()=>changeView('kit')}><Seal size={44}/><span className="font-display text-[21px] font-extrabold tracking-tight sm:text-2xl">Tant Fant</span><span className="ml-2 hidden rounded-md border border-[#dbc5a9] bg-[#ecdec6] px-2 py-1 text-xs font-extrabold tracking-wider text-[#664431] sm:inline">UI KIT</span></button>
        <span className="hidden items-center gap-2 text-sm font-bold tracking-wide text-[#79503c] md:flex"><span className="text-[#a75135]" aria-hidden="true">✦</span> The Courtyard Edition</span>
        <button className="flex min-h-11 items-center gap-2 rounded-full border border-[#d7baa0] bg-[#f2e4d0] px-3 text-sm font-bold text-[#674232] hover:bg-[#ead8bc] sm:px-4" onClick={()=>changeView(view==='kit'?'home':'kit')}><Icon name={view==='kit'?'play':'grid'} size={17}/>{view==='kit'?'Play prototype':'Back to UI Kit'}</button>
      </div>
    </header>
    <main className={`relative flex flex-1 flex-col ${isDirt?'text-chalk':''}`} style={isDirt?{backgroundColor:view==='game'?skins[options.skin][1]:'#a85131',backgroundImage:view==='home'||options.skin===0?'linear-gradient(110deg,#53200e55,#5f21102e 58%,#6427104f), url(/courtyard.png)':'radial-gradient(ellipse at top left, #ffffff15, #00000035)',backgroundSize:'cover',backgroundPosition:'center'}:undefined}>
      {view==='home'&&<section className="relative mx-auto grid w-full max-w-[1210px] flex-1 items-center gap-8 px-5 py-11 sm:px-10 sm:py-14 lg:grid-cols-[.92fr_1.08fr] lg:gap-10 lg:px-14 lg:py-16">
        <svg viewBox="0 0 95 86" className="pointer-events-none absolute right-1 top-3 w-[95px] -rotate-6 text-[#ffedbe]/50 sm:hidden" aria-hidden="true"><path d="M10 15h67v66M29 33h29v42M48 15v18M58 54h19M59 15l-17 18m-25 5 1 1m-6-14 1 1m72 35 1 1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        <div className="relative mx-auto w-full max-w-[453px] lg:mx-0">
          <div className="mb-3 flex items-center gap-2.5 text-sm font-extrabold tracking-[.16em] text-[#ffedbd]"><span className="text-gold" aria-hidden="true">✦</span> THE CLASSIC CHALK GAME</div>
          <div className="relative w-fit">
            <h1 className="relative font-display text-[clamp(3.55rem,12vw,6.5rem)] leading-[1.03] font-black tracking-[-.07em] whitespace-nowrap text-[#fff3d8] [text-shadow:2px_4px_0_#78341e] lg:text-[clamp(4.8rem,7.6vw,6.65rem)]">Tant Fant</h1>
            <svg viewBox="0 0 300 17" preserveAspectRatio="none" className="absolute -bottom-[5px] left-[3%] h-2.5 w-[95%] text-[#ffdaa0]" aria-hidden="true"><path d="M2 12Q117-3 296 7M26 16Q161 4 272 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          </div>
          <p className="mt-5 font-chalk text-[23px] font-bold text-[#ffe5ab] sm:text-[27px]">Chalk · Pebbles · Morris</p>
          <p className="mt-1 max-w-[340px] text-[15px] leading-6 text-[#fff4df] sm:text-base">A game of small stones and clever moves, drawn in the dust of a sun-warmed courtyard.</p>
          <div className="mt-6 grid max-w-[425px] gap-3 sm:mt-7">
            <MenuCard icon="map" title="CAMPAIGN" detail="30 Levels" badge={`${total}/90`} variant="border-[#d3a354] bg-[#f8e9c6] text-[#513329] shadow-[0_4px_0_#8a492c]" onClick={()=>{setChapter(Math.floor((unlocked-1)/6));changeView('campaign')}}/>
            <MenuCard icon="bot" title="PLAY MACHINE" detail="Play against the computer" variant="border-[#e2a17a] bg-[#843b2a] text-[#fff4df] shadow-[0_4px_0_#642b20]" onClick={()=>newMatch('machine')}/>
            <MenuCard icon="friend" title="PLAY A FRIEND" detail="Two players on one device" variant="border-[#d9b18b] bg-[#f2dbbc] text-[#513329] shadow-[0_4px_0_#8a492c]" onClick={()=>newMatch('friend')}/>
          </div>
        </div>
        <HeroArt/>
      </section>}

      {view==='campaign'&&<section className="mx-auto w-full max-w-[950px] px-5 py-8 sm:px-10 sm:py-12">
        <button onClick={()=>changeView('home')} className={`${buttonBase} px-0 text-[#80412e]`}><Icon name="back" size={19}/> Back to home</button>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-extrabold tracking-widest text-[#80412e]">THE COURTYARD TRAIL</p><h1 className="mt-2 font-display text-5xl font-black">Campaign</h1><p className="mt-2">Thirty stages, one pebble at a time.</p></div><div className="rounded-xl border border-[#cda978] bg-[#ffe4a2] px-4 py-2 font-bold text-[#573a20]">★ {total} / 90 stars</div></div>
        <progress aria-label="Campaign stars" value={total} max={90} className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#dfc9ac] [&::-webkit-progress-bar]:bg-[#dfc9ac] [&::-webkit-progress-value]:bg-[#a84d34] [&::-moz-progress-bar]:bg-[#a84d34]"/>
        <div className="my-5 flex flex-wrap gap-2" aria-label="Chapters">{Array.from({length:5},(_,i)=><button key={i} aria-pressed={chapter===i} onClick={()=>setChapter(i)} className={`${buttonBase} ${chapter===i?'bg-ink text-chalk':'bg-[#e8d9c0]'}`}>Ch {i+1}</button>)}</div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{Array.from({length:6},(_,i)=>chapter*6+i+1).map(i=><button key={i} onClick={()=>newMatch('campaign',i)} disabled={i>unlocked} className={`min-h-[116px] rounded-2xl border p-4 text-left ${i===unlocked?clay:i>unlocked?'border-[#cabaa4] bg-[#e6dccb] text-[#625748]':parchment}`}><span className="flex items-center justify-between text-sm font-bold">Stage {i}<Icon name={i>unlocked?'lock':i%6===0?'trophy':i%5===0?'sparkle':'map'} size={19}/></span><span className="mt-1 block font-display text-xl font-bold">{stageTitle(i)}</span><span className="mt-2 flex gap-1" aria-label={`${stars[i]||0} of 3 stars`}>{[1,2,3].map(n=><Icon key={n} name="star" size={16} filled={n<=(stars[i]||0)}/>)}</span></button>)}</div>
      </section>}

      {view==='game'&&<section className="mx-auto w-full max-w-[560px] px-4 py-5 sm:px-7">
        <div className="grid grid-cols-[44px_1fr_44px] items-center gap-2">
          <button aria-label="Back" onClick={()=>setPanel(game.result?'Result':'Pause')} className="grid size-11 place-items-center rounded-full border border-chalk/65 bg-[#392614]/30"><Icon name="back"/></button>
          <h1 className="text-center font-display text-xl font-bold sm:text-2xl">{mode==='campaign'?`Stage ${stage} · ${stageTitle(stage)}`:mode==='machine'?'Play Machine':'Play a Friend'}</h1>
          <button aria-label="Pause" onClick={()=>setPanel(game.result?'Result':'Pause')} className="grid size-11 place-items-center rounded-full border border-chalk/65 bg-[#392614]/30"><Icon name="pause"/></button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">{([1,2] as Player[]).map(p=><div key={p} className={`flex min-w-0 items-center gap-1.5 rounded-xl border-2 bg-paper px-1.5 py-2 text-ink sm:gap-2 sm:px-3 ${game.turn===p?'border-gold':'border-[#c4a684]'}`}><svg className="size-8 shrink-0" viewBox="0 0 50 50" aria-hidden="true"><Stone tone={p===1?'dark':'ivory'} x={24} y={23} size={16}/></svg><div><div className="text-sm font-extrabold">{mode==='friend'?p===1?'Dark':'Ivory':p===1?'You':'Machine'}</div><div className="text-sm tabular-nums">Hand {game.hand[p-1]} · Board {game.cells.filter(v=>v===p).length}</div></div></div>)}</div>
        <div aria-label="Morris board" role="group" className="relative mx-auto my-2 w-full max-w-[430px]">
          <BoardArt match={game} selected={selected} targets={boardTargets} coords={options.coordinates}/>
          {points.map((_,i)=>{const [x,y]=xy(i);return <button key={i} aria-label={`${nameOf(i)}${game.cells[i]===1?', dark pebble':game.cells[i]===2?', ivory pebble':', empty'}`} aria-pressed={selected===i} onClick={()=>select(i)} disabled={machineTurn||!!game.result} style={{left:`${x/4.3}%`,top:`${y/4.3}%`}} className="absolute size-[12.8%] max-h-11 max-w-11 -translate-1/2 rounded-full"/>})}
        </div>
        <div className="flex flex-wrap justify-center gap-2">{['Dark 1st','1-shot rule',game.last?`Last: ${game.last}`:`Move ${game.moves}`,`Clock: ${game.quiet}/10`].map(text=><span key={text} className="rounded-full border border-chalk/35 bg-[#302319]/55 px-3 py-1 text-sm font-bold tabular-nums">{text}</span>)}</div>
        <p className="mx-auto mt-3 min-h-11 text-center text-sm font-bold" role="status">{notice || (game.result?'Match finished.':machineTurn?'Machine is thinking…':`${mode==='friend'?(game.turn===1?'Dark':'Ivory'): 'Your turn'} · ${game.capture?'Capture an opposing pebble.':game.hand[game.turn-1]?'Place a pebble on an empty intersection.':'Select a pebble, then choose a target.'}`)}</p>
        <div className="grid grid-cols-2 gap-3">{resultHidden?<><button className={`${buttonBase} ${parchment}`} onClick={backToMenu}>Back to {mode==='campaign'?'Campaign':'Home'}</button><button className={`${buttonBase} ${clay}`} onClick={()=>setPanel('Result')}>View Result</button></>:<><button className={`${buttonBase} ${parchment}`} disabled={undo||!history.length||!!game.result} onClick={undoMove}><Icon name="undo" size={19}/> Undo · {undo?'used':'1 free'}</button><button className={`${buttonBase} ${clay}`} onClick={()=>setPanel(game.result?'Result':'Pause')}><Icon name="pause" size={19}/> Pause</button></>}</div>
      </section>}

      {view==='kit'&&<FieldKit tags={tags} skins={skins}/>}
    </main>
    {view==='kit'?<footer className="border-t border-[#d4bea2] bg-[#f7efdf]"><div className="mx-auto flex max-w-[1190px] flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm font-semibold text-[#674232] sm:px-10"><span>Tant Fant · Mobile UI Kit</span><span>Chalk · Pebbles · Morris</span></div></footer>:<footer className="border-t border-[#d4bea2] bg-[#f7efdf]">
      <div className="mx-auto grid max-w-[1260px] items-center gap-4 px-4 py-3 sm:px-8 md:grid-cols-[1fr_auto_1fr] lg:px-12">
        <div className="hidden items-center gap-2 text-sm font-semibold text-[#75503c] md:flex"><Icon name="sparkle" size={16}/> Drawn in chalk, played with pebbles.</div>
        <nav aria-label="Game utilities" className="flex justify-center gap-7 sm:gap-9">{utilities.map(([icon,label])=><button key={label} className="group flex min-w-12 flex-col items-center gap-1 rounded-md py-1 text-sm font-bold text-[#65412f]" onClick={()=>{setReturnPause(false);setPanel(label as Panel)}}><span className="grid size-11 place-items-center rounded-full border border-[#cda88a] bg-[#f1e2ca] shadow-[0_2px_0_#d8b99a] group-hover:bg-[#ead4b4]"><Icon name={icon} size={20}/></span>{label}</button>)}</nav>
        <div className="hidden text-right font-chalk text-base text-[#75503c] md:block">Made for slow afternoons.</div>
      </div>
    </footer>}
    {panel&&<Dialog key={panel} title={panel==='Pause'?'PAUSED':panel==='Restart'?'Restart this match?':panel==='Result'?game.result==='draw'?'DRAW':won?(mode==='campaign'?'STAGE CLEARED!':`${game.result===1?'DARK':'IVORY'} WINS!`):'SO CLOSE!':panel} onClose={closePanel}>
      {panel==='Profile'&&<div className="space-y-3"><p>Your courtyard record for this session.</p><div className="grid grid-cols-3 gap-2">{[[total,'Stars'],[played,'Matches'],[wins,'Wins']].map(([v,label])=><div key={label} className="rounded-xl bg-[#e8d6ba] p-2 text-center"><strong className="block font-display text-2xl">{v}</strong><span className="text-sm">{label}</span></div>)}</div><p className="text-sm text-[#664c40]">Progress and preferences reset when this page reloads.</p></div>}
      {panel==='Rules'&&<div className="space-y-3 text-sm leading-relaxed"><p><strong>Place.</strong> Dark starts. Take turns placing one of your twelve pebbles on an empty intersection.</p><p><strong>Make a mill.</strong> Line up three pebbles on a marked straight segment to capture one opponent pebble. A pebble in a mill is protected unless all opposing pebbles are in mills.</p><p><strong>Move.</strong> Once your hand is empty, slide along a line to an adjacent point. With three pebbles left, you can fly to any empty point.</p><p><strong>Finish.</strong> Win when your opponent has fewer than three pebbles and none in hand, or no legal move. Ten consecutive slides or flights without a capture are a draw.</p></div>}
      {panel==='Settings'&&<div>{optionRows}<h3 className="mt-4 mb-2 text-sm font-extrabold">Board skin</h3><div className="grid grid-cols-2 gap-2">{skins.map(([label,color],i)=><button key={label} aria-pressed={options.skin===i} onClick={()=>setOptions(v=>({...v,skin:i}))} className={`${buttonBase} justify-start border ${options.skin===i?'border-[#6b3528] bg-[#ead5b6]':'border-[#d7c2a6]'}`}><span style={{background:color}} className="size-4 shrink-0 rounded-full"/>{label}</button>)}</div></div>}
      {panel==='Pause'&&<div className="grid gap-3"><button className={`${buttonBase} ${clay}`} onClick={closePanel}><Icon name="play" size={19}/> RESUME</button><button className={`${buttonBase} ${parchment}`} onClick={()=>setPanel('Restart')}>RESTART {mode==='campaign'?'STAGE':'MATCH'}</button><button className={`${buttonBase} bg-[#eadac1]`} onClick={()=>{setReturnPause(true);setPanel('Rules')}}>RULES & TIPS</button><div>{optionRows}</div><button className="min-h-11 rounded-lg text-sm font-bold text-[#694438] underline" onClick={backToMenu}>Back to {mode==='campaign'?'Campaign':'Home'}</button></div>}
      {panel==='Restart'&&<div className="grid gap-3"><p>Your moves in this match will be cleared.</p><button className={`${buttonBase} ${clay}`} onClick={()=>newMatch(mode)}>Restart</button><button className={`${buttonBase} ${parchment}`} onClick={closePanel}>Keep playing</button></div>}
      {panel==='Result'&&<div className="grid gap-3">
        <div className="flex justify-center gap-2 text-[#8b5a23]">{game.result==='draw'?<span className="font-display text-5xl">=</span>:[1,2,3].map(i=><span key={i} className={i<=score?'rounded-full bg-[#ffe6a5] p-2 text-[#a16423]':'p-2'}><Icon name="star" size={34} filled={i<=score}/></span>)}</div>
        <p className="text-center font-bold tabular-nums">{game.moves} {game.moves===1?'move':'moves'}</p>
        {mode==='campaign'&&won&&<ul className="space-y-2 rounded-xl bg-[#eadbc2] p-3 text-sm font-bold">{[[true,'Win the match'],[!undo,'No Undo used'],[game.moves<=12,'12 moves or fewer']].map(([ok,label])=><li key={String(label)} className="flex items-center gap-2"><Icon name={ok?'check':'cross'} size={17}/>{label}</li>)}</ul>}
        {mode==='campaign'&&won&&stage<30&&<button className={`${buttonBase} ${clay}`} onClick={()=>newMatch('campaign',stage+1)}>NEXT STAGE</button>}
        <div className="grid grid-cols-2 gap-2"><button className={`${buttonBase} ${won?parchment:clay}`} onClick={()=>newMatch(mode)}>{won||game.result==='draw'?'Retry':mode==='campaign'?'Retry Stage':'Retry Match'}</button><button className={`${buttonBase} ${parchment}`} onClick={closePanel}>View Board</button></div>
        <button className="min-h-11 rounded-lg text-sm font-bold underline" onClick={backToMenu}>{mode==='campaign'?'Campaign':'Home'}</button>
      </div>}
    </Dialog>}
  </div>
}
