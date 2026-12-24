![Nexora AI — Crypto futures trading for Windows · Free beta · Closed source](./overview.svg)

<p align="center">
  <a href="#trade-notes">Trade notes</a> ·
  <a href="#trading-styles">Trading styles</a> ·
  <a href="#position-monitor">Position monitor</a>
</p>

Nexora AI automates crypto futures trades. You choose a budget and a trading style. The app selects entries, places exit orders and explains the signals behind each position.

## Trade notes

**Why did the bot open this position?** Open a trade note to review the market signals and the exit plan together.

| What to check | What the note shows |
| --- | --- |
| Technical analysis | Price levels and indicators that influenced the entry |
| Fundamental analysis | Market news or events considered at entry |
| Exit plan | Entry price, stop-loss and take-profit levels |

## Trading styles

| Style | Entry criteria | Leverage and risk |
| --- | --- | --- |
| 🟢 **Light** | Most selective | Lower relative risk, still subject to losses |
| 🟡 **Medium** | Allows more setups | Can use higher leverage than Light |
| 🔴 **Max** | Most aggressive | Uses 10× leverage or higher, with greater liquidation risk |

## Position monitor

Review the contract, direction, position size, entry price and current mark price. Unrealized PnL changes while a position remains open.

> [!WARNING]
> Leveraged futures can lead to rapid losses. Stop-loss orders may execute at a worse price than expected and cannot guarantee protection against liquidation.

## About this repository

This repository contains product documentation only. The application code, trading algorithms and model weights remain private. The Windows app includes a user guide.
