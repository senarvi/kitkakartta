# Changelog

All notable changes to this project are recorded in this file.

## [0.3.0] - 2026-12-01

### Fixed

- Radar overlay showed "Unable to load radar overlay right now". FMI's radar composites (WFS stored queries `fmi::radar::composite::rr1h`, `rr12h` and `rr24h` and WMS layers `Radar:suomi_rr*_eureffin`) stopped receiving new data on 2026-11-18 at 05:00 UTC. The overlay now uses the WMS layers `Radar:radar_finland_cappi_acrr1h`, `acrr12h` and `acrr24h`.

### Changed

- The latest radar image time is now read from the WMS layer's capabilities (time dimension) instead of the WFS radar stored queries.
- The map can no longer be rotated accidentally with a two-finger gesture on touch screens. Pinch zoom still works.

[0.3.0]: https://github.com/senarvi/kitkakartta/compare/0.2.0...0.3.0
