# pi-scratch

A standalone scratch-chat extension for [pi](https://github.com/earendil-works/pi-coding-agent).

Registers the `/scratch` slash command, which creates a new session file in
`~/.pi/scratch/<timestamp>_<id>/` and switches to it. Useful for ephemeral
chats that shouldn't pollute a project's session history.

## Install

Symlink or copy this directory into pi's user extensions folder:

```sh
git clone git@github.com:ishironin/pi-scratch.git
ln -s "$(pwd)/pi-scratch" ~/.pi/agent/extensions/scratch
```

## Usage

In a pi TUI session:

```
/scratch
```

A new scratch session is created and you are switched into it. The composer
is checked first; if it already has text, you are asked to confirm before
discarding it.
