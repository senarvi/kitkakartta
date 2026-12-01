function getElementsByLocalName(node, localName) {
  return Array.from(node.getElementsByTagNameNS('*', localName))
}

function getChildElementByLocalName(node, localName) {
  return Array.from(node.children).find((child) => child.localName === localName) ?? null
}

function findLayerElement(xmlDoc, layerName) {
  return (
    getElementsByLocalName(xmlDoc, 'Layer').find((layerElement) => {
      const nameElement = getChildElementByLocalName(layerElement, 'Name')
      return nameElement?.textContent?.trim() === layerName
    }) ?? null
  )
}

// The time dimension is a comma-separated list of instants and/or
// "start/end/period" intervals; the latest time is the end of the last entry.
function parseLatestTimeFromDimension(dimensionText) {
  const lastEntry = dimensionText.split(',').at(-1)?.trim() ?? ''
  const intervalParts = lastEntry.split('/')
  const latestTimeText = intervalParts.length >= 2 ? intervalParts[1] : intervalParts[0]
  const latestTimeEpochMs = Date.parse(latestTimeText)

  if (!latestTimeText || Number.isNaN(latestTimeEpochMs)) {
    return ''
  }

  return new Date(latestTimeEpochMs).toISOString().replace(/\.\d{3}Z$/, 'Z')
}

export function parseRadarCapabilitiesXml(xmlText, layerName) {
  const xmlDoc = new DOMParser().parseFromString(xmlText, 'text/xml')
  const parserErrorNode = xmlDoc.querySelector('parsererror')

  if (parserErrorNode) {
    throw new Error('Failed to parse FMI radar capabilities response')
  }

  const layerElement = findLayerElement(xmlDoc, layerName)

  if (!layerElement) {
    throw new Error(`Missing radar layer ${layerName} in FMI capabilities response`)
  }

  const timeDimensionElement =
    Array.from(layerElement.children).find(
      (child) => child.localName === 'Dimension' && child.getAttribute('name') === 'time',
    ) ?? null
  const latestTimeIso = parseLatestTimeFromDimension(timeDimensionElement?.textContent ?? '')

  if (!latestTimeIso) {
    throw new Error('Missing time dimension in FMI radar capabilities response')
  }

  return {
    latestTimeIso,
  }
}
