# How to calculate crypto futures position size with fees

A loss budget is the amount you model losing if a trade reaches its stop. It differs from the margin used to open the position.

For a linear USDT contract with quantity in base units, estimate the loss on one unit first. Assume the fee rate is the same at entry and exit.

1. Choose a possible stop fill. For a long, subtract adverse slippage from the trigger. For a short, add it.
2. Compute loss per unit as `abs(entry − fill) + (entry + fill) × fee rate`.
3. Divide the budget by loss per unit. Round down to the exchange quantity step.

## Worked BTCUSDT example

For a hypothetical 40 USDT budget, 64,100 entry, 63,400 stop and 100 USDT adverse slippage, the modeled exit is 63,300. With 0.05% fees per fill, one BTC would lose 800 + 63.70 = 863.70 USDT.

The raw quantity is about 0.04631 BTC. A step of 0.001 BTC gives **0.046 BTC**. At the modeled exit, the estimated loss is 39.73 USDT. Rounding up to 0.047 BTC would put it at 40.59 USDT.

If even one step exceeds the budget, the calculator returns zero. Check minimum quantities, minimum notional, available collateral and maintenance requirements separately. Actual slippage and funding can exceed the estimate.

[Try the calculator](../README.md#position-size-calculator) · [How leverage changes margin](leverage.md) · [Contract P&L reference](https://www.bybit.com/en/help-center/article/Profit-Loss-calculations-USDT-Contract)
