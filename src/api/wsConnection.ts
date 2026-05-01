import { InstanceStatus } from '@companion-module/base'
import type ModuleInstance from '../main.js'
import { processLine } from './wsResponds.handler.js'
import { ws_refreshStatus } from './wsTransmit.js'

let socket: WebSocket | null = null

export function wsConnect(this: ModuleInstance, host: URL): void {
	const url = new URL('/ws/uart', host)
	console.log('bip-----------------')
	this.log('debug', `WebSocket connecting ${url}`)
	socket?.close()

	try {
		socket = new WebSocket(url)
	} catch (e) {
		const message = e instanceof Error ? e.message : String(e)
		this.log('error', `WebSocket ctor failed: ${message}`)
		// this.scheduleReconnect()
		return
	}

	socket.addEventListener('open', () => {
		this.log('info', 'WebSocket open')
		ws_refreshStatus()
		this.updateStatus(InstanceStatus.Ok)
	})

	socket.addEventListener('error', () => {
		this.log('warn', 'WebSocket error event')
	})

	socket.addEventListener('message', ({ data }: MessageEvent) => {
		if (typeof data != 'string') return // don't handel
		processLine.bind(this, data)()
	})

	socket.addEventListener(
		'close',
		(ev: { code: number; reason?: string | ArrayBuffer | Buffer; wasClean: boolean }) => {
			this.log('debug', `WebSocket closed code=${ev.code} clean=${ev.wasClean}`)
			this.updateStatus(InstanceStatus.Disconnected)
			socket = null
		},
	)
}

export function sendCommand(command: string): boolean {
	if (!socket || !socket?.OPEN) return false
	// for now all addr are 00
	const payload = `\r\nA00 ${command.trim()}\r\n`
	socket.send(payload)
	return true
}
