import type { CompanionVariableDefinitions } from '@companion-module/base'
import type { Status } from './api/device.js'
import type { InputPort, OutputPort } from './api/wsResponds.type.js'

export type VariablesSchema = {
	model_name: string
	device_name: string
	input_port: Record<InputPort, string>
	output_port: Record<OutputPort, string>
	input_signal: Record<InputPort, Status>
	output_signal: Record<OutputPort, Status>
}

export function generateVariableDefinitions(): CompanionVariableDefinitions<VariablesSchema> {
	return {
		model_name: { name: 'Reported model name' },
		device_name: { name: 'Device name' },
		input_signal: { name: 'Input signal states' },
		output_signal: { name: 'Output signal states' },
		input_port: { name: 'Input port alias' },
		output_port: { name: 'Output port alias' },
	}
}
