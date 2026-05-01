import type ModuleInstance from '../main.js'
import { getSignal, isInput, isOutput, type KnownResponds } from './wsResponds.type.js'

export function processLine(this: ModuleInstance, line: string): void {
	const elements = line.trim().split(' ') as KnownResponds

	// if it was a responds to a SET command remove the `SET` element and continue
	if (elements[0] === 'SET') elements.shift()

	const property = elements[1]
	switch (property) {
		case 'SIG': {
			const signal = getSignal(elements[3])
			const port = elements[0]
			console.log(port, signal)
			if (isInput(port)) return this.device.setInputSignal(port, signal)
			if (isOutput(port)) return this.device.setOutputSignal(port, signal)
			return
		}
		// case 'STREAM': {
		//     const index = getIndex(elements[0])
		//     const state = getSignal(elements[2])
		//     this.deviceState.output.stream[index] = state
		//     this.setVariableValues({ output_stream_status: this.deviceState.output.stream })
		//     return
		// }
		// case 'VS': {
		//     const outIndex = getIndex(elements[0])
		//     const inIndex = getIndex(elements[2])
		//     this.deviceState.output.route[outIndex] = inIndex
		//     const routeLable = this.deviceState.output.route.map((route) => this.deviceState.input.ports)
		//     this.setVariableValues({ output_video_route: this.deviceState.output.route })
		//     return
		// }
		default:
			// property satisfies never
			break
	}

	this.log('debug', `Unknown Message was received: <${line}>`)
}
