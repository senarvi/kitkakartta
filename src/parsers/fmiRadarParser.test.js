import { describe, expect, it } from 'vitest'
import { parseRadarCapabilitiesXml } from './fmiRadarParser'

function buildCapabilitiesXml(layersXml) {
  return `
<WMS_Capabilities xmlns="http://www.opengis.net/wms" version="1.3.0">
  <Capability>
    <Layer>
      <Title>FMI radar</Title>
      ${layersXml}
    </Layer>
  </Capability>
</WMS_Capabilities>
`
}

describe('parseRadarCapabilitiesXml', () => {
  it('uses the end of the last time interval of the requested layer', () => {
    const xmlText = buildCapabilitiesXml(`
      <Layer>
        <Name>radar_finland_cappi_acrr12h</Name>
        <Dimension name="time" default="2026-12-01T07:00:00Z" units="ISO8601">2026-11-17T03:00:00.000Z/2026-12-01T07:00:00.000Z/PT5M</Dimension>
      </Layer>
      <Layer>
        <Name>radar_finland_cappi_acrr1h</Name>
        <Dimension name="elevation" default="600.0" units="Meters">600.0</Dimension>
        <Dimension name="time" default="current" units="ISO8601">2026-11-01T00:00:00.000Z/2026-11-10T00:00:00.000Z/PT5M,2026-11-17T02:25:00.000Z/2026-12-01T08:20:00.000Z/PT5M</Dimension>
      </Layer>
    `)

    expect(parseRadarCapabilitiesXml(xmlText, 'radar_finland_cappi_acrr1h')).toEqual({
      latestTimeIso: '2026-12-01T08:20:00Z',
    })
  })

  it('uses the last instant when time dimension is a list of instants', () => {
    const xmlText = buildCapabilitiesXml(`
      <Layer>
        <Name>radar_finland_cappi_acrr24h</Name>
        <Dimension name="time" units="ISO8601">2026-12-01T07:00:00Z,2026-12-01T08:00:00Z</Dimension>
      </Layer>
    `)

    expect(parseRadarCapabilitiesXml(xmlText, 'radar_finland_cappi_acrr24h')).toEqual({
      latestTimeIso: '2026-12-01T08:00:00Z',
    })
  })

  it('throws when the requested layer is missing', () => {
    expect(() =>
      parseRadarCapabilitiesXml(buildCapabilitiesXml(''), 'radar_finland_cappi_acrr1h'),
    ).toThrow('Missing radar layer radar_finland_cappi_acrr1h in FMI capabilities response')
  })

  it('throws when the time dimension is missing or malformed', () => {
    const missingTimeXml = buildCapabilitiesXml(`
      <Layer><Name>radar_finland_cappi_acrr1h</Name></Layer>
    `)
    const malformedTimeXml = buildCapabilitiesXml(`
      <Layer>
        <Name>radar_finland_cappi_acrr1h</Name>
        <Dimension name="time" units="ISO8601">not-a-time</Dimension>
      </Layer>
    `)

    expect(() => parseRadarCapabilitiesXml(missingTimeXml, 'radar_finland_cappi_acrr1h')).toThrow(
      'Missing time dimension in FMI radar capabilities response',
    )
    expect(() => parseRadarCapabilitiesXml(malformedTimeXml, 'radar_finland_cappi_acrr1h')).toThrow(
      'Missing time dimension in FMI radar capabilities response',
    )
  })
})
