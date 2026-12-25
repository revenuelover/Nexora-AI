# Why a stop-loss can miss its price in crypto futures

A trigger starts an order. A fill is the price at which another trader takes the other side. Those prices can differ.

## What happens at the trigger?

A long position has a stop at 63,400. The trigger fires, but the next available bids only fill the order at an average of 63,300. For 0.05 BTC, the extra 100 USDT move costs 5 USDT before fees.

A stop-market order prioritizes execution and can slip. A stop-limit order restricts price but can remain unfilled if the market moves through its limit.

## Can liquidation occur first?

Yes. An exchange may use mark price for liquidation while an order watches last traded price. If the mark reaches the liquidation threshold first, the stop may not have triggered. Cross-margin accounts can also be affected by other positions.

For a review, export the trigger source, order type, trigger time, fill times, average fill and any rejection message. Compare the mark and last price at the same timestamp. A candle chart alone cannot reconstruct order execution.

[Example exchange liquidation rules](https://www.bybit.com/en/help-center/article/UTA-Trading-Rules-Liquidation-Process) · [Size a position](position-sizing.md) · [Guide home](../README.md)
