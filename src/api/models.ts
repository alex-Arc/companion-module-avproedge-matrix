export enum KnownModel {
	AC_MX_44X = 'AC-MX-44X',
}

const MATRIX_BY_MODEL: Record<KnownModel, { inputs: number; outputs: number }> = {
	[KnownModel.AC_MX_44X]: { inputs: 4, outputs: 4 },
}

export type ResolvedModel =
	| { known: true; model: KnownModel; inputs: number; outputs: number }
	| { known: false; model: string }

export function resolveModel(reportedModelName: string): ResolvedModel {
	const model = reportedModelName.trim()
	if (isKnownModel(model)) {
		const { inputs, outputs } = MATRIX_BY_MODEL[model]
		return { known: true, model, inputs, outputs }
	}
	return { known: false, model }
}

function isKnownModel(key: string): key is KnownModel {
	return key !== '' && key in MATRIX_BY_MODEL
}
