import type { CompanionActionDefinitions } from '@companion-module/base'
import { ws_refreshStatus } from './api/wsTransmit.js'

export type ActionsSchema = {
	refresh_status: {
		options: never
	}
	set_out_src: {
		options: {
			out: string[]
			in: string
		}
	}
}

export function UpdateActions(): CompanionActionDefinitions<ActionsSchema> {
	return {
		refresh_status: {
			name: 'Get system status',
			description: 'Sends Get Full System Status',
			options: [],
			callback: () => {
				ws_refreshStatus()
			},
		},
		set_out_src: {
			name: 'Set output(s) to a specific input',
			description: 'Set output(s) to a specific input',
			options: [
				{
					id: 'out',
					label: 'Output(s)',
					type: 'multidropdown',
					choices: [
						{ id: 'OUT1', label: 'OUTPUT 1' },
						{ id: 'OUT2', label: 'OUTPUT 2' },
						{ id: 'OUT3', label: 'OUTPUT 3' },
						{ id: 'OUT4', label: 'OUTPUT 4' },
					],
					default: ['OUT1'],
				},
				{
					id: 'in',
					label: 'Input',
					type: 'dropdown',
					choices: [
						{ id: 'IN1', label: 'INPUT 1' },
						{ id: 'IN2', label: 'INPUT 2' },
						{ id: 'IN3', label: 'INPUT 3' },
						{ id: 'IN4', label: 'INPUT 4' },
					],
					default: 'IN1',
				},
			],
			callback: (_actions) => {
				// const outputs = actions.options.out
				// for (const out of outputs) {
				// if (!self.sendAvproCommand(`SET ${out} VS ${actions.options.in}`)) {
				// 	self.log('warn', 'SET VS skipped — not connected')
				// }
				// }
			},
		},
	}
}
