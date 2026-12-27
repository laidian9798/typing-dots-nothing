# Typing Dots, Then Nothing

[![make.fun](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![rank](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/laidian9798/typing-dots-nothing/rank.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![reward](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/laidian9798/typing-dots-nothing/reward.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)

> Two minutes of dots, then silence. I checked whether my phone was still connected by sending myself an email.

## The joke

Everyone knows the three typing dots. You watch them bounce for two
minutes, rehearsing replies to a message that hasn't arrived — and then
they vanish. No message. Nothing.

The silence is so total that the doubt flips direction: maybe the problem
isn't them. Maybe *you're* the one who dropped off the network. So you do
the most quietly desperate diagnostic in modern life — you send yourself
an email, just to watch it arrive, just to prove your phone is still
connected to anything at all.

It arrives instantly, of course. The connection was fine. It was never
the connection.

## Run it

Requires Node.js 22+ (standard library only, no dependencies):

```sh
node main.ts
```

This validates the line (1–140 characters, single line, printable ASCII,
story beats in order: dots, then silence, then the self-email) and writes
it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then
reads it back and checks it byte for byte.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Details

- The entry is 109 characters, comfortably inside the 1–140 limit.
- `entry.txt` is UTF-8, a single line, with no trailing newline, so every
  run produces byte-identical output.
- The personal detail is the tell: nobody invents emailing themselves to
  test their own connection. That's not a punchline, that's a confession.

## License

MIT — see [LICENSE](LICENSE).
