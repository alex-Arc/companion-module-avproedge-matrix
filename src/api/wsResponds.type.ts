import type { EDID } from './edid.js'

export type InputPort = `IN${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`
export type OutputPort = `OUT${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`
export type Port = InputPort | OutputPort

type OnOffState = '0' | '1'
type OnOffToggle = 'OFF' | 'ON'

enum OUTPUT_MODE {
	BYPASS = '1',
	SCALER = '3',
}

export type KnownResponds =
	| ['SET']
	| [InputPort, 'TMDS', OnOffToggle]
	| [InputPort, 'EDID', EDID]
	| [InputPort, 'EDID', EDID, 'DATA', string]
	| [InputPort, 'SIG', 'STA', OnOffState]
	| [OutputPort, 'SIG', 'STA', OnOffState]
	| [InputPort, 'VID', 'INF', string]
	| [OutputPort, 'STREAM', OnOffToggle]
	| [OutputPort, 'SGMT', OnOffState]
	| ['GSCALE', `VFMT${0 | 1}`]
	| [OutputPort, OUTPUT_MODE]
	| [OutputPort, 'HPD', OnOffState]
	| [OutputPort, 'EDID', 'DATA', string]
	| [OutputPort, 'VS', InputPort]

/**
 * Returns a zero index
 * @param str
 * @returns
 */
export function getIndex(str: InputPort | OutputPort): number {
	const numberString = str[0] === 'I' ? str.slice(2) : str.slice(3)
	return parseInt(numberString) - 1
}

export function getSignal(str: OnOffState | OnOffToggle): 0 | 1 {
	if (str === '0') return 0
	if (str === '1') return 1
	if (str === 'OFF') return 0
	if (str === 'ON') return 1
	return 0
}

export function isInput(val: string): val is InputPort {
	return val.startsWith('IN')
}

export function isOutput(val: string): val is OutputPort {
	return val.startsWith('OUT')
}
