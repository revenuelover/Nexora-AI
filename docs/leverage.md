# Crypto futures leverage explained with 3× and 10× examples

Ask which input the bot holds constant. Two common sizing rules produce very different outcomes.

## Fixed position size

A 0.05 BTC position at 64,100 USDT has 3,205 USDT of exposure. Approximate initial margin is exposure divided by leverage, assuming mark equals entry and excluding fee reserves.

| Leverage | Approximate margin | Gross loss if price falls 700 USDT on a long |
| --- | ---: | ---: |
| 3× | 1,068.33 USDT | 35 USDT |
| 10× | 320.50 USDT | 35 USDT |

The same gross loss consumes a much larger share of the smaller margin. At higher leverage, an isolated position usually has less room before liquidation.

## Fixed margin budget

If a bot uses a full 300 USDT margin budget, 3× gives 900 USDT of nominal exposure and 10× gives 3,000 USDT. A 1% adverse move now costs approximately 9 or 30 USDT respectively, before fees and rounding.

Check whether your bot's budget field means allocated capital, target notional or estimated loss at the stop. Those three inputs are not interchangeable.

[Initial margin reference](https://www.bybit.com/en/help-center/article/Initial-Margin-USDT-Contract) · [Stop orders](stop-loss.md) · [Guide home](../README.md)
