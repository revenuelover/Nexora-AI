# Crypto Futures Trading Bot Guide

**Nexora AI for Windows** · Free during beta · Closed-source application

Nexora AI automates crypto futures trading. You set a budget and choose a trading style. The bot selects entries, places stop-loss and take-profit orders and explains the signals behind each trade.

[Product website](https://ai-nexora.top/) · [Terminal overview](https://ai-nexora.top/#screens) · [Position size calculator](#position-size-calculator) · [Backtesting checklist](docs/backtesting.md)

## How an AI trading bot explains a position

**BTCUSDT · Long · 3× · Illustrative example**

Why open a long at 64,100 USDT? In this example, Bitcoin closed above 64,000 on the hourly chart and buyers defended the level on a retest. Three days of net inflows into spot Bitcoin ETFs supported the market view. The trade note pairs that reasoning with the planned exit.

| Entry | Stop trigger | Target |
| ---: | ---: | ---: |
| 64,100 USDT | 63,400 USDT | 66,200 USDT |

The terminal shows the contract, direction, entry, mark price and unrealized P&L. Review the original note alongside the live position to see whether the entry assumptions still hold.

## Trading styles and leverage

| Mode | How entries differ | Exposure |
| --- | --- | --- |
| Light | Applies the strictest entry criteria | More selective trades can still lose money |
| Medium | Considers more setups | Can use more leverage than Light |
| Max | Takes the most aggressive approach | Uses 10× leverage or higher, increasing liquidation risk |

A stop order can fill beyond its trigger. Liquidation can occur before the stop executes. [See how trigger prices differ](docs/stop-loss.md).

## Setting up the Windows beta

Use the in-app guide to review exchange compatibility, allocate a budget and configure controls for impulsive decisions. Before enabling automation, check the leverage and exit settings for your selected mode. The [exchange list](https://ai-nexora.top/#exchanges) covers Binance, Bybit, OKX, Bitget, MEXC, KuCoin, Gate.io, Kraken, BingX and Coinbase.

## Position size calculator

**40 USDT modeled loss budget → 0.046 BTC → 39.73 USDT estimated loss**

Use this standalone tool to check a hypothetical long or short position independently of the bot. The tool runs locally and does not place orders.

[Open the calculator file](tools/position-size.html), use **Download raw file** and open the saved HTML in a browser. It works offline. No wallet, account, API key or software installation is required.

Enter the loss budget for one trade, entry, stop, target, fee rate and a possible adverse fill. The calculator rounds quantity down to the selected step. Try changing leverage while keeping every other field fixed.

**Prefer to check by hand?** [Work through the formula](docs/position-sizing.md).

### Reproduce the BTCUSDT example

| Input | Example | Effect |
| --- | ---: | --- |
| Entry | 64,100 | USDT per BTC |
| Stop trigger | 63,400 | The trigger is 700 below entry |
| Slippage | 100 | Modeled stop fill is 63,300 |
| Fee per fill | 0.05% | Both fills cost 63.70 per BTC in total |
| Loss budget | 40 USDT | Divide by 863.70 USDT of loss per BTC |
| Quantity step | 0.001 BTC | Round down to 0.046 BTC |

The modeled loss is **39.7302 USDT**. A single extra step would raise it to **40.5939 USDT**. Changing leverage alone changes the margin estimate while leaving that loss unchanged.

## What if the bot buys 0.05 BTC instead?

This separate scenario rounds the position up to 0.05 BTC, above the calculated size. The same stop fill now exceeds the 40 USDT budget. Each 100 USDT price move changes gross P&L by 5 USDT.

| Exit scenario | Fill price | Gross P&L | After trading fees |
|:--|--:|--:|--:|
| Stop fills below its trigger | 63,300 | −40.00 | −43.19 |
| Stop fills at its trigger | 63,400 | −35.00 | −38.19 |
| Target fills | 66,200 | +105.00 | +101.74 |

All numbers are hypothetical, in USDT. The last column assumes a 0.05% fee on each fill and zero funding. These scenarios illustrate order mechanics, not historical bot performance.

## Evaluate an automated trading strategy

| Question | Guide |
| --- | --- |
| Why can two bots use the same stop and lose different amounts? | [Position sizing and fees](docs/position-sizing.md) |
| What changes between 3× and 10× leverage? | [Margin and exposure](docs/leverage.md) |
| Why can liquidation happen before a stop triggers? | [Stop-loss orders and mark price](docs/stop-loss.md) |
| Can a high win rate still lose money? | [Backtesting and drawdown](docs/backtesting.md) |
| What should I record for each trade? | [Example trade journal in CSV](tools/trade-journal.csv) |

## What to check in an AI trade note

A useful note records the evidence available **at the time of entry**, what would invalidate the trade and the planned exit. “Momentum looks strong” is impossible to audit. “Price closed above 64,000 on the hourly chart and held the level on a retest” gives you a timeframe and a level to check. Keep the original note when reviewing the outcome.

## Verify the calculations

Run `node --test tests/position-size.test.cjs` from the repository root with Node.js 22 or later. The [tests](tests/position-size.test.cjs) exercise the same function used in the HTML file, including long and short positions, fees, rounding and invalid inputs.

## Scope and authorship

This guide covers linear USDT contracts. Exchange rules vary. Leveraged trading can lead to rapid losses. The examples do not predict returns or calculate a liquidation price.

Maintained by [@revenuelover](https://github.com/revenuelover), developer of Nexora AI. This repository publishes educational material and an offline calculator. The Windows application and its trading engine are distributed separately.
