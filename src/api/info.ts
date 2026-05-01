/* example /do?cmd=status
{
  "info": {
	"websecure": false,
	"webpassword": "",
	"rs232telnetsecure": false,
	"adminpassword": "admin",
	"mac": "18:8a:6a:03:71:93",
	"rs232telnetpassword": "",
	"webuser": "",
	"rs232telnet": 1,
	"deviceAccessKey": "",
	"hardver": "0.10",
	"usb0": "static/192.168.36.119/255.255.255.0",
	"serialnumber": "125025090100048",
	"devicemac": "18:8a:6a:03:71:93",
	"last_updated": "",
	"mcuVersion": "",
	"adminsecure": false,
	"rs232telnetuser": "",
	"usersecure": false,
	"userusername": "user",
	"betaupdatechannel": false,
	"cloudEnable": false,
	"syncproPartnerID": "2f3e4d04-be6a-45a7-b413-973475c1d748",
	"privacyStatus": 1,
	"dns": "1.1.1.1 8.8.8.8 10.121.2.1",
	"virtualnumber": "1.39.00.00",
	"syncproHost": "https://hub.syncpro.io/v1/devices",
	"eth0": "dhcp",
	"userpassword": "user123",
	"modelname": "AC-MX-44X",
	"name": "AC-MX-44X",
	"rs232telnetport": 23,
	"EULAStatus": 1,
	"portalias": "{\"inputsID\":[
		{\"port\":\"IN 1\",\"id\":\"VX 1\"},
		{\"port\":\"IN 2\",\"id\":\"SOLO\"},
		{\"port\":\"IN 3\",\"id\":\"NC\"},
		{\"port\":\"IN 4\",\"id\":\"NC\"},
		{\"port\":\"IN 5\",\"id\":\"\"},
		{\"port\":\"IN 6\",\"id\":\"\"},
		{\"port\":\"IN 7\",\"id\":\"\"},
		{\"port\":\"IN 8\",\"id\":\"\"},
		{\"port\":\"IN 9\",\"id\":\"\"},
		{\"port\":\"IN 10\",\"id\":\"\"},
		{\"port\":\"IN 11\",\"id\":\"\"},
		{\"port\":\"IN 12\",\"id\":\"\"},
		{\"port\":\"IN 13\",\"id\":\"\"},
		{\"port\":\"IN 14\",\"id\":\"\"},
		{\"port\":\"IN 15\",\"id\":\"\"},
		{\"port\":\"IN 16\",\"id\":\"\"}
	],
	\"outputsVideoID\":[
	{\"port\":\"OUT 1\",\"id\":\"NOVASTAR-1\"},
	{\"port\":\"OUT 2\",\"id\":\"NOVASTAR-2\"},
	{\"port\":\"OUT 3\",\"id\":\"NC\"},
	{\"port\":\"OUT 4\",\"id\":\"PREVIEW\"},
	{\"port\":\"OUT 5\",\"id\":\"\"}
	,{\"port\":\"OUT 6\",\"id\":\"\"},
	{\"port\":\"OUT 7\",\"id\":\"\"},
	{\"port\":\"OUT 8\",\"id\":\"\"},
	{\"port\":\"OUT 9\",\"id\":\"\"},
	{\"port\":\"OUT 10\",\"id\":\"\"},
	{\"port\":\"OUT 11\",\"id\":\"\"},
	{\"port\":\"OUT 12\",\"id\":\"\"},
	{\"port\":\"OUT 13\",\"id\":\"\"},
	{\"port\":\"OUT 14\",\"id\":\"\"},
	{\"port\":\"OUT 15\",\"id\":\"\"},
	{\"port\":\"OUT 16\",\"id\":\"\"}],
	\"outputsAudioID\":[{\"port\":\"OUT 1\",\"id\":\"\"},{\"port\":\"OUT 2\",\"id\":\"\"},{\"port\":\"OUT 3\",\"id\":\"\"},{\"port\":\"OUT 4\",\"id\":\"\"},{\"port\":\"OUT 5\",\"id\":\"\"},{\"port\":\"OUT 6\",\"id\":\"\"},{\"port\":\"OUT 7\",\"id\":\"\"},{\"port\":\"OUT 8\",\"id\":\"\"},{\"port\":\"OUT 9\",\"id\":\"\"},{\"port\":\"OUT 10\",\"id\":\"\"},{\"port\":\"OUT 11\",\"id\":\"\"},{\"port\":\"OUT 12\",\"id\":\"\"},{\"port\":\"OUT 13\",\"id\":\"\"},{\"port\":\"OUT 14\",\"id\":\"\"},{\"port\":\"OUT 15\",\"id\":\"\"},{\"port\":\"OUT 16\",\"id\":\"\"}]}",
	"syncproModelID": "ad9e18bc-9195-448f-936b-c3d85438112a",
	"syncproEnable": false,
	"softver": "1.06",
	"deviceID": "",
	"config_version": 1,
	"adminusername": "admin"
  }
}
*/

import Type from 'typebox'
import { Value } from 'typebox/value'

const PortAliasObject = Type.Object({
	inputsID: Type.Array(Type.Object({ port: Type.String(), id: Type.String() })),
	outputsVideoID: Type.Array(Type.Object({ port: Type.String(), id: Type.String() })),
	outputsAudioID: Type.Array(Type.Object({ port: Type.String(), id: Type.String() })),
})

const PortAlias = Type.Codec(Type.String())
	.Decode((value) => {
		if (value.trim() === '') throw new Error('portalias empty')
		return Value.Parse(PortAliasObject, JSON.parse(value))
	})
	.Encode((value) => JSON.stringify(value))

const DeviceInfo = Type.Object({
	info: Type.Object({
		modelname: Type.String(),
		name: Type.String(),
		softver: Type.String(),
		hardver: Type.String(),
		portalias: PortAlias,
	}),
})

export type DeviceInfo = Type.StaticDecode<typeof DeviceInfo>

export async function getDeviceInfo(base: URL): Promise<DeviceInfo> {
	const url = new URL(' /do?cmd=status', base)
	const response = await fetch(url, { method: 'GET' })

	if (!response.ok) throw new Error(`info fetch failed ${response.status} ${response.statusText}`)

	const data = await response.json()

	return Value.Decode(DeviceInfo, data)
}
