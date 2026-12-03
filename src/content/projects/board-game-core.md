---
name: BoardGameCore
pitch: Work in progress — a Ruby gem with the shared backend pieces for turn-based board games, plus a React package for pinging other players.
year: '2024 – now'
kind: In progress
order: 1
stack: [Ruby, Rails, ActionCable, Redis, React]
links:
  - { label: Gem source, href: 'https://github.com/HalfLife7/board_game_core' }
  - { label: Alerts package, href: 'https://www.npmjs.com/package/visual-alert-js' }
---

The gem handles game state and turns, players and their connection status, lobbies, and in-game chat, so each new game only adds its own rules. Real-time updates go out through either Redis pub/sub or ActionCable, and a post-move hook lets a game check for a win after every move. It has an RSpec suite, but the gem isn't finished.

The companion React package, visual-alert-js, lets a player Ctrl+click anywhere on the board to flash an alert at that spot on everyone else's screen, sent over an ActionCable WebSocket channel.
