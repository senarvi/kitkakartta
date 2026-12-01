export const FMI_WFS_BASE_URL = 'https://opendata.fmi.fi/wfs'
export const FMI_STORED_QUERY_ID = 'fmi::observations::weather::multipointcoverage'
export const FMI_TEMPERATURE_PARAMETER = 't2m'
export const FMI_RAINFALL_PARAMETER = 'r_1h'
export const FMI_RELATIVE_HUMIDITY_PARAMETER = 'rh'
export const FMI_RADAR_WMS_WORKSPACE_URL = 'https://openwms.fmi.fi/geoserver/Radar'
export const FMI_RADAR_WMS_BASE_URL = `${FMI_RADAR_WMS_WORKSPACE_URL}/wms`

export const RADAR_PRODUCT_BY_TIMESPAN_KEY = {
  '1h': {
    wmsLayerName: 'radar_finland_cappi_acrr1h',
  },
  '12h': {
    wmsLayerName: 'radar_finland_cappi_acrr12h',
  },
  '24h': {
    wmsLayerName: 'radar_finland_cappi_acrr24h',
  },
}

export const RAINFALL_TIMESPAN_OPTIONS = {
  '1h': {
    key: '1h',
    label: '1h',
    aggregationHours: 1,
    unitLabel: 'mm',
  },
  '12h': {
    key: '12h',
    label: '12h',
    aggregationHours: 12,
    unitLabel: 'mm',
  },
  '24h': {
    key: '24h',
    label: '24h',
    aggregationHours: 24,
    unitLabel: 'mm',
  },
}

export const DEFAULT_RAINFALL_TIMESPAN_KEY = '1h'

export const FINLAND_BBOX = {
  minLon: 19,
  minLat: 59,
  maxLon: 32,
  maxLat: 71,
}

export const FINLAND_BOUNDS = [
  [FINLAND_BBOX.minLon, FINLAND_BBOX.minLat],
  [FINLAND_BBOX.maxLon, 71.5],
]

export const REQUEST_LOOKBACK_MINUTES = 15
export const REQUEST_TIMESTEP_MINUTES = 10
export const POLL_INTERVAL_MS = 10 * 60 * 1000
export const STALE_THRESHOLD_MS = 30 * 60 * 1000
