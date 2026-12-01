## WFS

FMI Open Data WFS service implements the Simple WFS conformance class of the WFS 2.0 specification. The service uses stored queries to select features, areas and times. Stored queries are named and parametrized queries to be used with GetFeature operation.

Useful links:
- FMI Open Data portal: <https://en.ilmatieteenlaitos.fi/open-data>
- FMI Open Data WFS examples and docs: <https://en.ilmatieteenlaitos.fi/open-data-manual-wfs-examples-and-guidelines>

#### Base endpoint

`https://opendata.fmi.fi/wfs`

#### Requesting a [list of stored queries](stored_queries.xml)

`https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=listStoredQueries`

#### Requesting a [description of stored queries](stored_query_descriptions.xml)

`https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=describeStoredQueries`

### Weather Observations

For requesting latest station temperatures, we use the `fmi::observations::weather::multipointcoverage` stored query (Instantaneous Weather Observations):

*Real time weather observations from weather stations. Default set contains wind speed, direction, gust, temperature, relative humidity, dew point, pressure reduced to sea level, one hour precipitation amount, visibility and cloud cover. By default, the data is returned from last 12 hour. At least one location parameter (geoid/place/fmisid/wmo/bbox) has to be given. The data is returned as a multi point coverage format.*

#### Requesting last 12 hours for Helsinki

`https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=fmi::observations::weather::multipointcoverage&place=helsinki`

#### Fetching the temperature, rainfall, and relative humidity observations

Parameters that need to be set:

- Limit results to Finland using `bbox=19,59,32,71` (lon,lat; EPSG:4326).
- Request air temperature, hourly rainfall, and relative humidity with `parameters=t2m,r_1h,rh`.
- Set `timestep` to 10. This means that we get observations every 10 minutes, starting from the start of the hour.
- Set `starttime` to 15 minutes before the current time.

`https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=fmi::observations::weather::multipointcoverage&bbox=19,59,32,71&parameters=t2m,r_1h,rh&timestep=10&starttime=<starttime>`

The example response in [weather_example.xml](weather_example.xml) uses a smaller bounding box to make the XML easier to inspect. In `<gmlcov:MultiPointCoverage>`, `<gmlcov:positions>` is a whitespace-separated sequence of 3-tuples (`latitude longitude unixTime`). `<gml:doubleOrNilReasonTupleList>` is the observation value list, where each item maps to one position tuple. With `parameters=t2m,r_1h,rh`, each tuple has three values in that order: temperature first, hourly rainfall second, and relative humidity third.

For each station, we show the last observed temperature. For 12h or 24h total rainfall, we must request hourly rainfall (`r_1h`) over the time window and sum values per station. For relative humidity, we take the average over the time window.

### Rainfall Radar Data

The radar overlay uses FMI's WMS service. The accumulated precipitation layers are:

- Precipitation amount 1h: `Radar:radar_finland_cappi_acrr1h`
- Precipitation amount 12h: `Radar:radar_finland_cappi_acrr12h`
- Precipitation amount 24h: `Radar:radar_finland_cappi_acrr24h`

To find the latest image, request the capabilities of a single layer. GeoServer exposes each layer as its own virtual service, so the response is small (about 12 kB) compared to the full workspace capabilities (about 400 kB):

`https://openwms.fmi.fi/geoserver/Radar/radar_finland_cappi_acrr1h/wms?service=WMS&version=1.3.0&request=GetCapabilities`

The layer's `<Dimension name="time">` element lists the available times as comma-separated instants or `start/end/period` intervals, for example `2026-11-17T02:25:00.000Z/2026-12-01T08:20:00.000Z/PT5M`. The end of the last entry is the latest available time. The 1h product updates every 5 minutes, and the 12h and 24h products update hourly.

Map images are then requested with `GetMap`:

`https://openwms.fmi.fi/geoserver/Radar/wms?service=WMS&version=1.3.0&request=GetMap&layers=Radar:radar_finland_cappi_acrr1h&styles=&transparent=true&format=image/png&crs=EPSG:3857&width=1024&height=1024&time=<time>&bbox=<bbox>`

FMI's WMS documentation says that direct WMS use is intended for evaluation, and that production services should download the images and serve them themselves.

#### Discontinued WFS Radar Composites

The WFS stored queries `fmi::radar::composite::rr`, `rr1h`, `rr12h` and `rr24h` and the WMS layers `Radar:suomi_rr1h_eureffin`, `suomi_rr12h_eureffin` and `suomi_rr24h_eureffin` stopped receiving new data on 2026-11-18 at 05:00 UTC. The stored queries still respond with HTTP 200 but return no features for later times.
