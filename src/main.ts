import { InstanceBase, InstanceStatus, type SomeCompanionConfigField } from '@companion-module/base'
import { GetConfigFields, type ModuleConfig } from './config.js'
import { generateVariableDefinitions, type VariablesSchema } from './variables.js'
import { UpgradeScripts } from './upgrades.js'
import { type FeedbacksSchema } from './feedbacks.js'
import { resolveModel } from './api/models.js'
import { makeURL } from './utils.js'
import { getDeviceInfo } from './api/info.js'
import { wsConnect } from './api/wsConnection.js'
import { DeviceStateHandler } from './api/device.js'
import type { ActionsSchema } from './actions.js'

export type ModuleSchema = {
	config: ModuleConfig
	secrets: undefined
	actions: ActionsSchema
	feedbacks: FeedbacksSchema
	variables: VariablesSchema
}

export { UpgradeScripts }

export default class ModuleInstance extends InstanceBase<ModuleSchema> {
	config!: ModuleConfig
	device = new DeviceStateHandler(this)

	constructor(internal: unknown) {
		super(internal)
	}
	private async applyConnectionConfig(): Promise<void> {
		const host = this.config.host?.trim()
		try {
			this.updateStatus(InstanceStatus.Connecting)

			// Ensure good URL
			const httpUrl = makeURL(host)
			const wsUrl = makeURL(host, true)
			if (!httpUrl || !wsUrl) {
				this.updateStatus(InstanceStatus.BadConfig, 'Invalid host')
				return
			}

			//Get device info
			const { info } = await getDeviceInfo(httpUrl)
			const model = resolveModel(info.modelname)
			this.setVariableDefinitions(generateVariableDefinitions())
			this.device.setModel(model, info.name)
			this.device.setPortAlias(info.portalias)
			wsConnect.bind(this, wsUrl)()
		} catch (e) {
			this.log('error', String(e))
		}
	}

	async init(config: ModuleConfig): Promise<void> {
		// this.setFeedbackDefinitions(generateFeedbacks())
		this.config = config
		await this.applyConnectionConfig()
		// this.updateActions()
		// this.updateFeedbacks()
		// this.updatePresets()
	}

	async destroy(): Promise<void> {
		this.log('debug', 'destroy')
		// await this.avproWs?.destroy()
	}

	async configUpdated(config: ModuleConfig): Promise<void> {
		this.config = config
		await this.applyConnectionConfig()
	}

	getConfigFields(): SomeCompanionConfigField[] {
		return GetConfigFields()
	}
}
