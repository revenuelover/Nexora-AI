# How to evaluate a crypto trading bot backtest

## A high win rate can still lose money

Consider ten hypothetical trades. Eight make 5 USDT each and two lose 25 USDT each. The win rate is 80%, yet gross P&L is −10 USDT. With 1 USDT of total costs per trade, the net result is −20 USDT.

## Rebuild the test before comparing strategies

1. Record the exchange, contract, date range, time zone and candle interval. Keep delisted markets in the historical universe when appropriate.
2. Freeze the rules before the evaluation period. A strategy using a candle close cannot assume it traded earlier inside that candle.
3. Include entry and exit fees, funding at actual settlement times and plausible slippage. If both stop and target occur in one candle, flag the ambiguous sequence or use finer data.
4. Compare the same unseen period with a simple baseline. Repeat with higher costs and a different market regime.
5. Export each fill. Keep deposits and withdrawals separate from trading results.

## Calculate maximum drawdown

For an equity curve of 1,000 → 1,200 → 900 → 1,100 USDT with no external flows, the largest peak-to-trough drop is (1,200 − 900) / 1,200 = **25%**. The account ended above its initial value, yet the path included a substantial drawdown. State whether the curve includes open positions.

[Journal template](../tools/trade-journal.csv) · [Guide home](../README.md)

The CSV contains one synthetic example. Replace it with your own records locally. Never publish private account exports, order identifiers or API credentials.
