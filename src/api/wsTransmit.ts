import { sendCommand } from './wsConnection.js'

export function ws_refreshStatus(): void {
	sendCommand('GET STA')
	sendCommand('GET IN0 SIG STA')
	sendCommand('GET OUT0 SIG STA')
}
