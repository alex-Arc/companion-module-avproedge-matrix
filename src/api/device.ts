import type ModuleInstance from '../main.js'
import type { DeviceInfo } from './info.js'
import type { ResolvedModel } from './models.js'
import { isInput, isOutput, type InputPort, type OutputPort } from './wsResponds.type.js'

export type Status = 0 | 1

export class DeviceStateHandler {
	private deviceState = {
		output: {
			signal: [],
			stream: [],
			route: [],
		},
	}

	private deviceName = ''
	private modelName = ''

	private inputCount: number | null = 0
	private outputCount: number | null = 0

	private inputSignal = new Map<InputPort, Status>()
	private outputSignal = new Map<OutputPort, Status>()

	private inputAlias = new Map<InputPort, string>()
	private outputAlias = new Map<OutputPort, string>()

	constructor(private module: ModuleInstance) {}

	setModel(model: ResolvedModel, name: string): void {
		this.deviceName = name
		this.modelName = model.model
		this.inputCount = model.known ? model.inputs : null
		this.outputCount = model.known ? model.outputs : null

		this.module.setVariableValues({ model_name: this.modelName })
		this.module.setVariableValues({ device_name: this.deviceName })
	}

	setPortAlias(alias: DeviceInfo['info']['portalias']): void {
		this.inputAlias.clear()
		this.inputSignal.clear()
		const { inputsID, outputsVideoID } = alias

		// we are receiving more ports that the model actually has so slice it here to clean up variables
		const inputCount = this.inputCount ?? inputsID.length
		const outputCount = this.outputCount ?? outputsVideoID.length

		for (const { port, id } of inputsID.slice(0, inputCount)) {
			const trimPort = port.replaceAll(' ', '')
			if (!isInput(trimPort)) continue
			this.inputAlias.set(trimPort, id)
			this.inputSignal.set(trimPort, 0)
		}

		for (const { port, id } of outputsVideoID.slice(0, outputCount)) {
			const trimPort = port.replaceAll(' ', '')
			if (!isOutput(trimPort)) continue
			this.outputAlias.set(trimPort, id)
			this.outputSignal.set(trimPort, 0)
		}

		this.module.setVariableValues({ input_port: objectFromMap(this.inputAlias) })
		this.module.setVariableValues({ input_signal: objectFromMap(this.inputSignal) })

		this.module.setVariableValues({ output_port: objectFromMap(this.outputAlias) })
		this.module.setVariableValues({ output_signal: objectFromMap(this.outputSignal) })
	}

	setInputSignal(port: InputPort, status: Status): void {
		this.inputSignal.set(port, status)
		this.module.setVariableValues({ input_signal: objectFromMap(this.inputSignal) })
	}

	setOutputSignal(port: OutputPort, status: Status): void {
		this.outputSignal.set(port, status)
		this.module.setVariableValues({ output_signal: objectFromMap(this.outputSignal) })
	}
}

function objectFromMap<A extends string, B>(map: Map<A, B>): Record<A, B> {
	return Object.fromEntries(map) as Record<A, B>
}
