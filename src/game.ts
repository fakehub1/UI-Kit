export type Player = 1 | 2
export type Match = { cells: (Player | 0)[]; hand: number[]; turn: Player; capture: boolean; moves: number; quiet: number; last: string; result?: Player | 'draw' }
type Action = { to: number; from?: number }
export const points = [0,1,2].flatMap(n => {
  const a = n, b = 6 - n
  return [[a,a],[3,a],[b,a],[b,3],[b,b],[3,b],[a,b],[a,3]]
})
export const lines = [0,8,16].flatMap(b => [0,2,4,6].map(i => [b+i,b+i+1,b+(i+2)%8])).concat(Array.from({length:8}, (_,i) => [i,i+8,i+16]))
export const nameOf = (i: number) => `${'abcdefg'[points[i][0]]}${7-points[i][1]}`
const count = (g: Match, p: Player) => g.cells.filter(v => v === p).length
export const other = (p: Player): Player => p === 1 ? 2 : 1
const inMill = (cells: Match['cells'], i: number, p: Player) => lines.some(line => line.includes(i) && line.every(j => cells[j] === p))
const adjacent = (a: number,b: number) => lines.some(l => Math.abs(l.indexOf(a)-l.indexOf(b)) === 1 && l.includes(a) && l.includes(b))
export function actions(g: Match): Action[] {
  if (g.result) return []
  const p = g.turn
  if (g.capture) {
    const all = g.cells.flatMap((v,i) => v === other(p) ? [{to:i}] : [])
    const exposed = all.filter(a => !inMill(g.cells,a.to,other(p)))
    return exposed.length ? exposed : all
  }
  const empty = g.cells.flatMap((v,i) => !v ? [i] : [])
  if (g.hand[p-1]) return empty.map(to => ({to}))
  const fly = count(g,p) === 3
  return g.cells.flatMap((v,from) => v === p ? empty.filter(to => fly || adjacent(from,to)).map(to => ({from,to})) : [])
}
export function start(stage?: number): Match {
  const cells: Match['cells'] = Array(24).fill(0)
  if (stage) {
    const index = ((stage - 1) % 8)
    const innerShift = Math.floor((stage-1)/8)
    const position=(i:number)=>(i&~7)+((i+index+(i>=16?innerShift:0))%8)
    for (const i of [0,1,8,13]) cells[position(i)] = 1
    for (const i of [4,10,17,19]) cells[position(i)] = 2
  }
  return {cells,hand:stage ? [8,8] : [12,12],turn:1,capture:false,moves:0,quiet:0,last:''}
}
export function advance(g: Match, a: Action): Match {
  const next: Match = {...g,cells:[...g.cells],hand:[...g.hand]}
  const p = g.turn, opponent = other(p)
  if (g.capture) {
    next.cells[a.to] = 0
    next.last += `×${nameOf(a.to)}`
    next.quiet = 0
  } else {
    if (a.from !== undefined) next.cells[a.from] = 0
    else next.hand[p-1]--
    next.cells[a.to] = p
    next.last = a.from === undefined ? nameOf(a.to) : `${nameOf(a.from)}–${nameOf(a.to)}`
    next.moves++
    next.quiet = a.from === undefined ? 0 : next.quiet + 1
    if (inMill(next.cells,a.to,p) && count(next,opponent)) {
      next.capture = true
      return next
    }
  }
  next.capture = false
  next.turn = opponent
  if ((!next.hand[opponent-1] && count(next,opponent) < 3) || !actions(next).length) next.result = p
  else if (next.quiet >= 10) next.result = 'draw'
  return next
}
export function machine(g: Match): Action | undefined {
  const candidates = actions(g)
  let best = -Infinity
  let choice: Action | undefined
  for (const a of candidates) {
    const next = advance(g,a)
    const threat = lines.filter(l => l.includes(a.to) && l.filter(i => g.cells[i] === 1).length === 2 && l.some(i => !g.cells[i])).length
    const open = lines.filter(l => l.includes(a.to) && l.every(i => next.cells[i] !== 1)).length
    const score = (next.result === 2 ? 100 : 0) + Number(next.capture)*20 + threat*6 + open + Math.random()*1.8
    if (score > best) { best=score; choice=a }
  }
  return choice
}
