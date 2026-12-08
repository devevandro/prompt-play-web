/** Tabelas e notas dos grupos de `/comandos` (Figma: comma_playback, command_source, command_03). */
export const playbackRows = [
  {
    commands: ['play'],
    description:
      'Starts playback. If no item is selected, plays the first item from the active source.',
  },
  {
    commands: ['play'],
    argument: '[number]',
    description:
      'Plays the item by its 1-based position in the active source list. Example: play 1.',
  },
  {
    commands: ['play'],
    argument: '[name]',
    description:
      'Plays the first item from the active source matching title, artist, station, or city.',
  },
  {
    commands: ['artist'],
    argument: '[name]',
    description:
      'In local music mode, builds an artist-only queue and plays the first matching item.',
  },
  {
    commands: ['play artist'],
    argument: '[name]',
    description: 'Alias for artist [name].',
  },
  {
    commands: ['artist clear'],
    description: 'Clears the artist-only queue and returns next/prev to the full local library.',
  },
  {
    commands: ['resume'],
    description: 'Resumes the current item.',
  },
  {
    commands: ['pause'],
    description: 'Pauses playback.',
  },
  {
    commands: ['stop'],
    description: 'Pauses playback.',
  },
  {
    commands: ['next', 'n'],
    description:
      'Plays the next item from the active queue. In radio mode, this follows the recent list on ls -la and the visible saved/search list on radio list or ls -ra.',
  },
  {
    commands: ['prev', 'p'],
    description:
      'Plays the previous item from the active queue. In radio mode, this follows the recent list on ls -la and the visible saved/search list on radio list or ls -ra.',
  },
  {
    commands: ['shuffle'],
    description: 'Toggles random playback order for the active source.',
  },
  {
    commands: ['repeat'],
    description: 'Toggles repeat for the current item.',
  },
]

export const sourceRows = [
  {
    commands: ['sources'],
    description: 'Lists available player sources and highlights the active one.',
  },
  {
    commands: ['source local'],
    description: 'Uses music files available on the computer.',
  },
  {
    commands: ['source radio'],
    description: 'Uses FM and web radio streams.',
  },
  {
    commands: ['music'],
    description: 'Switches the player to local music mode.',
  },
  {
    commands: ['radio', 'fm'],
    description: 'Switches the player to radio mode.',
  },
]

export const sourceNotes = [
  'Source-specific commands only work in their active mode. For example, radio commands such as [[radio list]], [[radio search]], and [[radio history]] are rejected while the player is in music mode. Music commands such as [[music config]] and [[music list]] are rejected while the player is in radio mode. Use [[source local]] or [[source radio]] to change modes.',
]

export const libraryRows = [
  {
    commands: ['list', 'ls'],
    description: 'Lists items from the active source.',
  },
  {
    commands: ['ls -la'],
    description:
      'Opens the active source list tab. For radio, this tab shows the 5 most recently played saved radios.',
  },
  {
    commands: ['music -- path'],
    argument: '[path]',
    description:
      'Scans and stores a local music folder. Relative paths are resolved from the app, home, [[~/Music]], and [[~/Downloads]]. The scanned folder becomes the active music folder.',
  },
  {
    commands: ['radio -- path'],
    argument: '[path]',
    description:
      'Not supported. Use [[radio add]] or [[radio search]] to configure radio stations.',
  },
  {
    commands: ['music config'],
    description:
      'Opens the native folder picker, stores the selected music folder, and makes it the active music folder.',
  },
  {
    commands: ['music list'],
    description:
      'Opens the temporary [[music lists]] tab with saved music folders. When no library is configured, it shows suggested [[~/Music]] and [[~/Downloads]] paths.',
  },
  {
    commands: ['music clear', 'music reset'],
    description:
      'Removes saved music folders and cached music lists without removing saved radios or the selected theme.',
  },
  {
    commands: ['radio list', 'ls -ra'],
    description: 'Opens a temporary [[radio list]] tab with saved radios.',
  },
  {
    commands: ['radio search'],
    argument: '[term]',
    description:
      'Searches radio browser for Brazilian stations by name, state, and tag. Example: [[radio search "CBN"]].',
  },
  {
    commands: ['radio add'],
    argument: '[number]',
    description: 'Saves a station from the current search results. Example: [[radio add 1]].',
  },
  {
    commands: ['radio add name'],
    description:
      'Adds a station manually. [[Frequency]] is optional and defaults to [[Stream]]. {{(ADD: CITY - STATE - URL - FREQUENCY)}}.',
  },
  {
    commands: ['radio edit'],
    description:
      'Replaces the details for a saved station while keeping its saved id. {{(EDIT: NUMBER - NAME - CITY - STATE - URL - FREQUENCY)}}.',
  },
  {
    commands: ['radio remove'],
    description:
      'Removes one saved radio and clears it from recent-radio state. {{(REMOVE: NUMBER)}}.',
  },
  {
    commands: ['radio clear'],
    description: 'Removes all saved radios and clears recent-radio state.',
  },
  {
    commands: ['radio export'],
    description: 'Exports saved radios as a timestamped JSON file in downloads.',
  },
  {
    commands: ['radio import'],
    description: 'Imports saved radios from a JSON file through a native open dialog.',
  },
  {
    commands: ['radio import external'],
    description: 'Alias for importing externally prepared radio JSON.',
  },
  {
    commands: ['radio pin'],
    description:
      'Pins a saved radio so it appears in the radio [[ls -la]] list. {{(PIN: NUMBER)}}.',
  },
  {
    commands: ['radio pins'],
    description: 'Lists radios currently pinned for [[ls -la]].',
  },
  {
    commands: ['radio unpin'],
    description: 'Removes one pinned radio from the radio [[ls -la]] list. {{(PIN: NUMBER)}}.',
  },
  {
    commands: ['radio history'],
    description:
      'Opens the temporary [[cat radio_history.txt]] tab with up to 10 valid songs heard during the current app session.',
  },
  {
    commands: ['radio search music'],
    description:
      'Opens a YouTube search in the browser for a radio-history song. {{(SEARCH: NUMBER)}}.',
  },
  {
    commands: ['settings radio.static on'],
    description:
      'Enables the optional tuning sound while radio buffering takes longer than 1 second.',
  },
  {
    commands: ['settings radio.static off'],
    description: 'Disables the optional tuning sound.',
  },
  {
    commands: ['status', 'info'],
    description:
      'Shows active source, current item, creator/city, volume, random/repeat state, and audio API status.',
  },
]

export const libraryNotes = [
  'For radio sources, [[list]], [[ls]], and the [[ls -la]] tab show only the 5 most recently played saved radios. Use [[radio list]] or [[ls -ra]] to view saved radios in a temporary tab. Running [[radio search [term]]] switches that tab into search mode; use [[radio add [number]]] to save a result locally.',
  'Radio stations expose live song metadata when available. Most stations use ICY StreamTitle; the station named [[FM O DIA 100.5]] uses its dedicated live-information endpoint. The player renders [[♫ now playing: unavailable]] when the station does not provide song data. Only valid songs are added to [[radio history]]; programs, empty metadata, and unavailable values are ignored. History is held only in memory for the current session and includes the station name and relative update time.',
  'For local music, scans are persisted in Electron storage under [[prompt-play-music-libraries]]. Stored libraries are refreshed when the player opens so duration and ID3 artist/title/album metadata can be updated without reconfiguring the folder. The active music folder is always the last folder selected with [[music -- path [path]]] or [[music config]]; [[list]], [[ls]], [[ls -la]], [[play]], and the playback queue use only that folder. Previously saved folders remain available in [[music list]], but they are not merged into the active music list.',
  'Saved radios are persisted in Electron storage under [[prompt-play-radios]]. Use [[radio export]] to save the current station list as JSON in downloads, and [[radio import]] or [[radio import external]] to merge a previously exported or externally prepared JSON file into saved radios. Use [[radio pin [number]]] to choose which saved radios appear in radio [[ls -la]]; if no radios are pinned, [[ls -la]] falls back to the 5 most recently played saved radios. Manual station commands use pipe-separated fields:',
  {
    code: 'radio add Name | City | State | URL | Frequency\nradio edit 1 Name | City | State | URL | Frequency',
  },
  '[[Frequency]] can be omitted when the stream has no FM label or codec detail. The optional radio tuning sound setting is persisted under [[prompt-play-settings]]. When a radio stalls or fails to start, the player starts the tuning sound and keeps searching for up to 30 seconds. If the stream does not become playable in that window, playback advances to the next station in the current radio queue.',
]
